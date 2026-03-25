import { useQuery } from '@tanstack/react-query';
import { postKeys } from '@/lib/queryKeys';
import { getPostLikes } from '../services/postApi';

export function usePostLikes(postId: number | null, page: number = 1) {
  return useQuery({
    queryKey: postKeys.likedBy(postId!, page),
    queryFn: () => getPostLikes(postId!, page),
    enabled: postId !== null,
  });
}
