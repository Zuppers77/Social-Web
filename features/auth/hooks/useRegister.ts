import { useMutation } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { useAppDispatch } from '@/store/hooks';
import { setCredentials } from '@/store/slices/authSlice';
import { registerApi } from '../services/authApi';
import { RegisterRequest } from '../types';
import { toast } from 'sonner';

export function useRegister() {
  const dispatch = useAppDispatch();
  const router = useRouter();

  return useMutation({
    mutationFn: (data: RegisterRequest) => registerApi(data),
    onSuccess: (response) => {
      dispatch(setCredentials({
        token: response.data.token,
        user: response.data.user,
      }));
      toast.success('Registration successful!');
      router.push('/');
    },
    onError: (error: any) => {
      const message = error.response?.data?.message || 'Registration failed. Please try again.';
      toast.error(message);
    },
  });
}
