import { useInfiniteQuery } from '@tanstack/react-query';
import { myKeys } from '@/lib/queryKeys';
import { getMyPosts } from '../services/profileApi';

export function useMyPosts() {
  return useInfiniteQuery({
    queryKey: [...myKeys.all, 'posts'],
    queryFn: ({ pageParam = 1 }) => getMyPosts(pageParam),
    getNextPageParam: (lastPage) => {
      const { page, totalPages } = lastPage.data.pagination;
      return page < totalPages ? page + 1 : undefined;
    },
    initialPageParam: 1,
  });
}
