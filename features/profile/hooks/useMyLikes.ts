import { useInfiniteQuery } from '@tanstack/react-query';
import { myKeys } from '@/lib/queryKeys';
import { getMyLikes } from '../services/profileApi';

export function useMyLikes() {
  return useInfiniteQuery({
    queryKey: [...myKeys.all, 'likes'],
    queryFn: ({ pageParam = 1 }) => getMyLikes(pageParam),
    getNextPageParam: (lastPage) => {
      const { page, totalPages } = lastPage.data.pagination;
      return page < totalPages ? page + 1 : undefined;
    },
    initialPageParam: 1,
  });
}
