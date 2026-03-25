import { useMutation, useQueryClient } from '@tanstack/react-query';
import { feedKeys, postKeys } from '@/lib/queryKeys';
import { deleteComment } from '../services/postApi';
import { toast } from 'sonner';
import { Comment, Post } from '@/types/post';
import { ApiResponse } from '@/types/api';

export const useDeleteComment = (postId: number) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (commentId: number) => deleteComment(commentId),
    onMutate: async (commentId) => {
      await queryClient.cancelQueries({ queryKey: postKeys.comments(postId) });
      await queryClient.cancelQueries({ queryKey: postKeys.detail(postId) });

      const prevComments = queryClient.getQueryData(postKeys.comments(postId));
      const previousPostDetail = queryClient.getQueryData(postKeys.detail(postId));

      // Optimistic: remove comment from list
      queryClient.setQueryData(postKeys.comments(postId), (old: unknown) => {
        if (!old || typeof old !== 'object') return old;
        const data = old as { data: { comments: Comment[] } };
        return {
          ...data,
          data: { ...data.data, comments: data.data.comments.filter((c) => c.id !== commentId) },
        };
      });

      // Optimistic: decrement comment count on post detail
      queryClient.setQueryData<ApiResponse<Post>>(
        postKeys.detail(postId),
        (old) => old ? { ...old, data: { ...old.data, commentCount: Math.max(0, old.data.commentCount - 1) } } : old
      );

      return { prevComments, previousPostDetail };
    },
    onError: (err, _commentId, context) => {
      if (context?.prevComments) queryClient.setQueryData(postKeys.comments(postId), context.prevComments);
      if (context?.previousPostDetail) queryClient.setQueryData(postKeys.detail(postId), context.previousPostDetail);
      const message = (err as any).response?.data?.message || 'Failed to delete comment';
      toast.error(message);
    },
    onSuccess: () => {
      toast.success('Comment successfully deleted');
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: postKeys.comments(postId) });
      queryClient.invalidateQueries({ queryKey: feedKeys.all });
      queryClient.invalidateQueries({ queryKey: postKeys.detail(postId) });
    },
  });
};
