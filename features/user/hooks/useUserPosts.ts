import { useInfiniteQuery } from '@tanstack/react-query';
import { userKeys } from '@/lib/queryKeys';
import { getUserPosts } from '../services/userApi';

export function useUserPosts(username: string) {
  return useInfiniteQuery({
    queryKey: [...userKeys.all, 'posts', username],
    queryFn: ({ pageParam = 1 }) => getUserPosts(username, pageParam),
    getNextPageParam: (lastPage) => {
      const { page, totalPages } = lastPage.data.pagination;
      return page < totalPages ? page + 1 : undefined;
    },
    initialPageParam: 1,
    enabled: !!username,
  });
}
