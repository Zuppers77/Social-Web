import apiClient from '@/lib/apiClient';
import { ApiResponse } from '@/types/api';
import { LoginRequest, RegisterRequest, AuthResponse } from '../types';

export const loginApi = async (data: LoginRequest): Promise<ApiResponse<AuthResponse>> => {
  const response = await apiClient.post<ApiResponse<AuthResponse>>('/api/auth/login', data);
  return response.data;
};

export const registerApi = async (data: RegisterRequest): Promise<ApiResponse<AuthResponse>> => {
  const response = await apiClient.post<ApiResponse<AuthResponse>>('/api/auth/register', data);
  return response.data;
};
