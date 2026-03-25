import { useMutation, useQueryClient } from '@tanstack/react-query';
import { createPost } from '../services/postApi';
import { feedKeys, myKeys, userKeys } from '@/lib/queryKeys';
import { useAppSelector } from '@/store/hooks';
import { toast } from 'sonner';

export const useCreatePost = () => {
  const queryClient = useQueryClient();
  const user = useAppSelector((state) => state.auth.user);

  return useMutation({
    mutationFn: (formData: FormData) => createPost(formData),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: feedKeys.all });
      queryClient.invalidateQueries({ queryKey: [...myKeys.all, 'posts'] });
      queryClient.invalidateQueries({ queryKey: myKeys.profile() });
      if (user?.username) {
        queryClient.invalidateQueries({ queryKey: userKeys.profile(user.username) });
        queryClient.invalidateQueries({ queryKey: userKeys.posts(user.username) });
      }
      toast.success('Post successfully created!');
    },
    onError: (error: any) => {
      const message = error.response?.data?.message || 'Failed to create post';
      toast.error(message);
    },
  });
};
