import { useQuery } from '@tanstack/react-query';
import { userKeys } from '@/lib/queryKeys';
import { searchUsers } from '../services/userApi';

export function useSearchUsers(query: string) {
  return useQuery({
    queryKey: userKeys.search(query),
    queryFn: () => searchUsers(query),
    enabled: query.length >= 1,
  });
}
