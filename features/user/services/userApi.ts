import apiClient from '@/lib/apiClient';
import { ApiResponse } from '@/types/api';
import { SearchUser, Post, UserLikeItem } from '@/types/post';
import { PublicUserProfile } from '@/types/user';

interface SearchUsersResponse {
  users: SearchUser[];
  pagination: { page: number; limit: number; total: number; totalPages: number };
}

export const searchUsers = async (q: string, page: number = 1): Promise<ApiResponse<SearchUsersResponse>> => {
  const response = await apiClient.get<ApiResponse<SearchUsersResponse>>('/api/users/search', {
    params: { q, page },
  });
  return response.data;
};

// --- Public User Profile ---
export const getUserProfile = async (username: string): Promise<ApiResponse<PublicUserProfile>> => {
  const response = await apiClient.get<ApiResponse<PublicUserProfile>>(`/api/users/${username}`);
  return response.data;
};

// --- User Posts ---
interface UserPostsResponse {
  posts: Post[];
  pagination: { page: number; limit: number; total: number; totalPages: number };
}

export const getUserPosts = async (username: string, page: number = 1): Promise<ApiResponse<UserPostsResponse>> => {
  const response = await apiClient.get<ApiResponse<UserPostsResponse>>(`/api/users/${username}/posts`, {
    params: { page },
  });
  return response.data;
};

// --- User Likes ---
export const getUserLikes = async (username: string, page: number = 1): Promise<ApiResponse<UserPostsResponse>> => {
  const response = await apiClient.get<ApiResponse<UserPostsResponse>>(`/api/users/${username}/likes`, {
    params: { page },
  });
  return response.data;
};

// --- User Followers ---
interface FollowListResponse {
  users: UserLikeItem[];
  pagination: { page: number; limit: number; total: number; totalPages: number };
}

export const getUserFollowers = async (username: string, page: number = 1): Promise<ApiResponse<FollowListResponse>> => {
  const response = await apiClient.get<ApiResponse<FollowListResponse>>(`/api/users/${username}/followers`, {
    params: { page },
  });
  return response.data;
};

// --- User Following ---
export const getUserFollowing = async (username: string, page: number = 1): Promise<ApiResponse<FollowListResponse>> => {
  const response = await apiClient.get<ApiResponse<FollowListResponse>>(`/api/users/${username}/following`, {
    params: { page },
  });
  return response.data;
};
