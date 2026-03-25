import apiClient from '@/lib/apiClient';
import { ApiResponse } from '@/types/api';

export const followUser = async (username: string): Promise<ApiResponse<null>> => {
  const response = await apiClient.post<ApiResponse<null>>(`/api/follow/${username}`);
  return response.data;
};

export const unfollowUser = async (username: string): Promise<ApiResponse<null>> => {
  const response = await apiClient.delete<ApiResponse<null>>(`/api/follow/${username}`);
  return response.data;
};
