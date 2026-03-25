import apiClient from '@/lib/apiClient';
import { ApiResponse } from '@/types/api';
import { Post } from '@/types/post';

interface FeedResponse {
  items: Post[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export const getFeed = async (page: number = 1, limit: number = 10): Promise<ApiResponse<FeedResponse>> => {
  const response = await apiClient.get<ApiResponse<FeedResponse>>('/api/feed', {
    params: { page, limit },
  });
  return response.data;
};
