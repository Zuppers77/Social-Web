import apiClient from '@/lib/apiClient';
import { ApiResponse } from '@/types/api';
import { MyProfile } from '@/types/user';
import { Post, UserLikeItem } from '@/types/post';

// --- My Profile ---
export const getMyProfile = async (): Promise<ApiResponse<MyProfile>> => {
  const response = await apiClient.get<ApiResponse<MyProfile>>('/api/me');
  return response.data;
};

// --- Update My Profile ---
export const updateMyProfile = async (formData: FormData): Promise<ApiResponse<unknown>> => {
  const response = await apiClient.patch<ApiResponse<unknown>>('/api/me', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return response.data;
};

// --- My Posts ---
interface MyPostsResponse {
  items: Post[];
  pagination: { page: number; limit: number; total: number; totalPages: number };
}

export const getMyPosts = async (page: number = 1): Promise<ApiResponse<MyPostsResponse>> => {
  const response = await apiClient.get<ApiResponse<MyPostsResponse>>('/api/me/posts', {
    params: { page },
  });
  return response.data;
};

// --- My Saved ---
interface MySavedResponse {
  posts: Post[];
  pagination: { page: number; limit: number; total: number; totalPages: number };
}

export const getMySaved = async (page: number = 1): Promise<ApiResponse<MySavedResponse>> => {
  const response = await apiClient.get<ApiResponse<MySavedResponse>>('/api/me/saved', {
    params: { page },
  });
  return response.data;
};

// --- My Likes ---
interface MyLikesResponse {
  posts: Post[];
  pagination: { page: number; limit: number; total: number; totalPages: number };
}

export const getMyLikes = async (page: number = 1): Promise<ApiResponse<MyLikesResponse>> => {
  const response = await apiClient.get<ApiResponse<MyLikesResponse>>('/api/me/likes', {
    params: { page },
  });
  return response.data;
};

// --- My Followers ---

interface FollowListResponse {
  users: UserLikeItem[];
  pagination: { page: number; limit: number; total: number; totalPages: number };
}

export const getMyFollowers = async (page: number = 1): Promise<ApiResponse<FollowListResponse>> => {
  const response = await apiClient.get<ApiResponse<FollowListResponse>>('/api/me/followers', {
    params: { page },
  });
  return response.data;
};

// --- My Following ---
export const getMyFollowing = async (page: number = 1): Promise<ApiResponse<FollowListResponse>> => {
  const response = await apiClient.get<ApiResponse<FollowListResponse>>('/api/me/following', {
    params: { page },
  });
  return response.data;
};
