import { useInfiniteQuery } from '@tanstack/react-query';
import { myKeys } from '@/lib/queryKeys';
import { getMySaved } from '../services/profileApi';

export function useMySaved() {
  return useInfiniteQuery({
    queryKey: [...myKeys.all, 'saved'],
    queryFn: ({ pageParam = 1 }) => getMySaved(pageParam),
    getNextPageParam: (lastPage) => {
      const { page, totalPages } = lastPage.data.pagination;
      return page < totalPages ? page + 1 : undefined;
    },
    initialPageParam: 1,
  });
}
