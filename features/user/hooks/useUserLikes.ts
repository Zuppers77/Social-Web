import { useInfiniteQuery } from '@tanstack/react-query';
import { userKeys } from '@/lib/queryKeys';
import { getUserLikes } from '../services/userApi';

export function useUserLikes(username: string) {
  return useInfiniteQuery({
    queryKey: [...userKeys.all, 'likes', username],
    queryFn: ({ pageParam = 1 }) => getUserLikes(username, pageParam),
    getNextPageParam: (lastPage) => {
      const { page, totalPages } = lastPage.data.pagination;
      return page < totalPages ? page + 1 : undefined;
    },
    initialPageParam: 1,
    enabled: !!username,
  });
}
