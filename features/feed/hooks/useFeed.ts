import { useInfiniteQuery } from '@tanstack/react-query';
import { feedKeys } from '@/lib/queryKeys';
import { getFeed } from '../services/feedApi';

export function useFeed() {
  return useInfiniteQuery({
    queryKey: feedKeys.all,
    queryFn: ({ pageParam = 1 }) => getFeed(pageParam, 10),
    getNextPageParam: (lastPage) => {
      const { page, totalPages } = lastPage.data.pagination;
      return page < totalPages ? page + 1 : undefined;
    },
    initialPageParam: 1,
  });
}
