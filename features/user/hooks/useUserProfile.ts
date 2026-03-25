import { useQuery } from '@tanstack/react-query';
import { userKeys } from '@/lib/queryKeys';
import { getUserProfile } from '../services/userApi';

export function useUserProfile(username: string) {
  return useQuery({
    queryKey: userKeys.profile(username),
    queryFn: () => getUserProfile(username),
    enabled: !!username,
  });
}
