import { useQuery } from '@tanstack/react-query';
import { myKeys } from '@/lib/queryKeys';
import { getMyProfile } from '../services/profileApi';

export function useMyProfile() {
  return useQuery({
    queryKey: myKeys.profile(),
    queryFn: getMyProfile,
  });
}
