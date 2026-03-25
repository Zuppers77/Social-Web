import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { postKeys, feedKeys } from '@/lib/queryKeys';
import { getPostComments, addComment } from '../services/postApi';
import { Comment, Post } from '@/types/post';
import { ApiResponse } from '@/types/api';
import { useAppSelector } from '@/store/hooks';

export function usePostComments(postId: number | null) {
  return useQuery({
    queryKey: postKeys.comments(postId!),
    queryFn: () => getPostComments(postId!),
    enabled: postId !== null,
  });
}

export function useAddComment(postId: number) {
  const queryClient = useQueryClient();
  const user = useAppSelector((state) => state.auth.user);

  return useMutation({
    mutationFn: (text: string) => addComment(postId, text),
    onMutate: async (text) => {
      await queryClient.cancelQueries({ queryKey: postKeys.comments(postId) });
      await queryClient.cancelQueries({ queryKey: postKeys.detail(postId) });

      const prevComments = queryClient.getQueryData(postKeys.comments(postId));
      const prevDetail = queryClient.getQueryData(postKeys.detail(postId));

      // Optimistic: insert a temporary comment
      if (user) {
        const tempComment: Comment = {
          id: Date.now(),
          text,
          createdAt: new Date().toISOString(),
          author: {
            id: user.id,
            username: user.username,
            name: user.name,
            avatarUrl: user.avatarUrl ?? null,
          },
        };

        queryClient.setQueryData(postKeys.comments(postId), (old: unknown) => {
          if (!old || typeof old !== 'object') return old;
          const data = old as { data: { comments: Comment[] } };
          return {
            ...data,
            data: {
              ...data.data,
              comments: [...data.data.comments, tempComment],
            },
          };
        });

        // Optimistic: increment comment count on post detail
        queryClient.setQueryData<ApiResponse<Post>>(
          postKeys.detail(postId),
          (old) => old ? { ...old, data: { ...old.data, commentCount: old.data.commentCount + 1 } } : old
        );
      }

      return { prevComments, prevDetail };
    },
    onError: (_err, _text, context) => {
      if (context?.prevComments) queryClient.setQueryData(postKeys.comments(postId), context.prevComments);
      if (context?.prevDetail) queryClient.setQueryData(postKeys.detail(postId), context.prevDetail);
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: postKeys.comments(postId) });
      queryClient.invalidateQueries({ queryKey: postKeys.detail(postId) });
      queryClient.invalidateQueries({ queryKey: feedKeys.all });
    },
  });
}
