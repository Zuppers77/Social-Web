import { useMutation, useQueryClient, InfiniteData } from '@tanstack/react-query';
import { feedKeys, userKeys, postKeys, myKeys } from '@/lib/queryKeys';
import { deletePost } from '../services/postApi';
import { Post } from '@/types/post';
import { toast } from 'sonner';

export function useDeletePost() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (postId: number) => deletePost(postId),
    onMutate: async (postId) => {
      await queryClient.cancelQueries({ queryKey: feedKeys.all });

      const prevFeed = queryClient.getQueryData<InfiniteData<any>>(feedKeys.all);

      queryClient.setQueriesData<InfiniteData<any>>(
        { queryKey: feedKeys.all },
        (old) => {
          if (!old) return old;
          return {
            ...old,
            pages: old.pages.map((page) => ({
              ...page,
              data: {
                ...page.data,
                items: page.data.items.filter((p: Post) => p.id !== postId),
              },
            })),
          };
        }
      );

      return { prevFeed };
    },
    onError: (err, _postId, context) => {
      if (context?.prevFeed) {
        queryClient.setQueriesData({ queryKey: feedKeys.all }, context.prevFeed);
      }
      const message = (err as any).response?.data?.message || 'Failed to delete post';
      toast.error(message);
    },
    onSuccess: () => {
      toast.success('Post successfully deleted');
    },
    onSettled: (_, __, postId) => {
      queryClient.invalidateQueries({ queryKey: feedKeys.all });
      queryClient.invalidateQueries({ queryKey: userKeys.all });
      queryClient.invalidateQueries({ queryKey: postKeys.detail(postId) });
      queryClient.invalidateQueries({ queryKey: [...myKeys.all, 'posts'] });
      queryClient.invalidateQueries({ queryKey: myKeys.profile() });
    },
  });
}
