import { useMutation, useQueryClient } from '@tanstack/react-query';
import { myKeys } from '@/lib/queryKeys';
import { updateMyProfile, getMyProfile } from '../services/profileApi';
import { toast } from 'sonner';
import { useAppDispatch } from '@/store/hooks';
import { updateUser } from '@/store/slices/authSlice';

export function useUpdateProfile() {
  const queryClient = useQueryClient();
  const dispatch = useAppDispatch();

  return useMutation({
    mutationFn: (formData: FormData) => updateMyProfile(formData),
    onSuccess: async () => {
      queryClient.invalidateQueries({ queryKey: myKeys.profile() });
      toast.success('Profile successfully updated!');

      try {
        const response = await getMyProfile();
        if (response.data && response.data.profile) {
          const profileData = response.data.profile;
          dispatch(updateUser({
            id: profileData.id,
            name: profileData.name,
            username: profileData.username,
            email: profileData.email,
            phone: profileData.phone,
            avatarUrl: profileData.avatarUrl,
          }));
        }
      } catch (e) {
        console.error('Failed to sync updated profile to Redux', e);
      }
    },
    onError: (error: any) => {
      const message = error.response?.data?.message || 'Failed to update profile';
      toast.error(message);
    },
  });
}
