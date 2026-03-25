import { useMutation, useQueryClient } from '@tanstack/react-query';
import { followUser, unfollowUser } from '../services/followApi';
import { userKeys, feedKeys, myKeys, postKeys } from '@/lib/queryKeys';

export function useFollowUser() {
  const queryClient = useQueryClient();

  const followMutation = useMutation({
    mutationFn: (username: string) => followUser(username),
    onMutate: async (username) => {
      await queryClient.cancelQueries({ queryKey: userKeys.profile(username) });
      const prevProfile = queryClient.getQueryData(userKeys.profile(username));

      // Optimistic: set isFollowing = true and increment follower count
      queryClient.setQueryData(userKeys.profile(username), (old: unknown) => {
        if (!old || typeof old !== 'object') return old;
        const data = old as Record<string, unknown>;
        if (!data.data || typeof data.data !== 'object') return old;
        const profile = data.data as Record<string, unknown>;
        const counts = profile.counts as Record<string, number> | undefined;
        return {
          ...data,
          data: {
            ...profile,
            isFollowing: true,
            counts: counts ? { ...counts, followers: counts.followers + 1 } : counts,
          },
        };
      });

      return { prevProfile, username };
    },
    onError: (_err, username, context) => {
      if (context?.prevProfile) {
        queryClient.setQueryData(userKeys.profile(username), context.prevProfile);
      }
    },
    onSettled: (_data, _err, username) => {
      queryClient.invalidateQueries({ queryKey: userKeys.profile(username) });
      queryClient.invalidateQueries({ queryKey: userKeys.followers(username) });
      queryClient.invalidateQueries({ queryKey: feedKeys.all });
      queryClient.invalidateQueries({ queryKey: myKeys.all });
      queryClient.invalidateQueries({ queryKey: postKeys.all });
    },
  });

  const unfollowMutation = useMutation({
    mutationFn: (username: string) => unfollowUser(username),
    onMutate: async (username) => {
      await queryClient.cancelQueries({ queryKey: userKeys.profile(username) });
      const prevProfile = queryClient.getQueryData(userKeys.profile(username));

      // Optimistic: set isFollowing = false and decrement follower count
      queryClient.setQueryData(userKeys.profile(username), (old: unknown) => {
        if (!old || typeof old !== 'object') return old;
        const data = old as Record<string, unknown>;
        if (!data.data || typeof data.data !== 'object') return old;
        const profile = data.data as Record<string, unknown>;
        const counts = profile.counts as Record<string, number> | undefined;
        return {
          ...data,
          data: {
            ...profile,
            isFollowing: false,
            counts: counts ? { ...counts, followers: Math.max(0, counts.followers - 1) } : counts,
          },
        };
      });

      return { prevProfile, username };
    },
    onError: (_err, username, context) => {
      if (context?.prevProfile) {
        queryClient.setQueryData(userKeys.profile(username), context.prevProfile);
      }
    },
    onSettled: (_data, _err, username) => {
      queryClient.invalidateQueries({ queryKey: userKeys.profile(username) });
      queryClient.invalidateQueries({ queryKey: userKeys.followers(username) });
      queryClient.invalidateQueries({ queryKey: feedKeys.all });
      queryClient.invalidateQueries({ queryKey: myKeys.all });
      queryClient.invalidateQueries({ queryKey: postKeys.all });
    },
  });

  const toggleFollow = (username: string, isFollowing: boolean) => {
    if (isFollowing) {
      unfollowMutation.mutate(username);
    } else {
      followMutation.mutate(username);
    }
  };

  return {
    toggleFollow,
    isLoading: followMutation.isPending || unfollowMutation.isPending,
  };
}
