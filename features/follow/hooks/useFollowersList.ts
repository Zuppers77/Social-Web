import { useInfiniteQuery } from '@tanstack/react-query';
import { myKeys, userKeys } from '@/lib/queryKeys';
import { getMyFollowers, getMyFollowing } from '@/features/profile/services/profileApi';
import { getUserFollowers, getUserFollowing } from '@/features/user/services/userApi';

export function useMyFollowers() {
  return useInfiniteQuery({
    queryKey: [...myKeys.all, 'followers'],
    queryFn: ({ pageParam = 1 }) => getMyFollowers(pageParam),
    getNextPageParam: (lastPage) => {
      const { page, totalPages } = lastPage.data.pagination;
      return page < totalPages ? page + 1 : undefined;
    },
    initialPageParam: 1,
  });
}

export function useMyFollowing() {
  return useInfiniteQuery({
    queryKey: [...myKeys.all, 'following'],
    queryFn: ({ pageParam = 1 }) => getMyFollowing(pageParam),
    getNextPageParam: (lastPage) => {
      const { page, totalPages } = lastPage.data.pagination;
      return page < totalPages ? page + 1 : undefined;
    },
    initialPageParam: 1,
  });
}

export function useUserFollowers(username: string) {
  return useInfiniteQuery({
    queryKey: userKeys.followers(username),
    queryFn: ({ pageParam = 1 }) => getUserFollowers(username, pageParam),
    getNextPageParam: (lastPage) => {
      const { page, totalPages } = lastPage.data.pagination;
      return page < totalPages ? page + 1 : undefined;
    },
    initialPageParam: 1,
    enabled: !!username,
  });
}

export function useUserFollowing(username: string) {
  return useInfiniteQuery({
    queryKey: userKeys.following(username),
    queryFn: ({ pageParam = 1 }) => getUserFollowing(username, pageParam),
    getNextPageParam: (lastPage) => {
      const { page, totalPages } = lastPage.data.pagination;
      return page < totalPages ? page + 1 : undefined;
    },
    initialPageParam: 1,
    enabled: !!username,
  });
}
