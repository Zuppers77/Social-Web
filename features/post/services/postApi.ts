import apiClient from '@/lib/apiClient';
import { ApiResponse } from '@/types/api';
import { Post, Comment, UserLikeItem } from '@/types/post';

// --- Create Post ---
export const createPost = async (formData: FormData): Promise<ApiResponse<Post>> => {
  const response = await apiClient.post<ApiResponse<Post>>('/api/posts', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return response.data;
};

// --- Post Detail ---
export const getPostDetail = async (id: number): Promise<ApiResponse<Post>> => {
  const response = await apiClient.get<ApiResponse<Post>>(`/api/posts/${id}`);
  return response.data;
};

// --- Delete Post ---
export const deletePost = async (id: number): Promise<ApiResponse<null>> => {
  const response = await apiClient.delete<ApiResponse<null>>(`/api/posts/${id}`);
  return response.data;
};

// --- Like / Unlike ---
export const likePost = async (id: number): Promise<ApiResponse<null>> => {
  const response = await apiClient.post<ApiResponse<null>>(`/api/posts/${id}/like`);
  return response.data;
};

export const unlikePost = async (id: number): Promise<ApiResponse<null>> => {
  const response = await apiClient.delete<ApiResponse<null>>(`/api/posts/${id}/like`);
  return response.data;
};

// --- Save / Unsave ---
export const savePost = async (id: number): Promise<ApiResponse<null>> => {
  const response = await apiClient.post<ApiResponse<null>>(`/api/posts/${id}/save`);
  return response.data;
};

export const unsavePost = async (id: number): Promise<ApiResponse<null>> => {
  const response = await apiClient.delete<ApiResponse<null>>(`/api/posts/${id}/save`);
  return response.data;
};

// --- Post Likes list ---
interface PostLikesResponse {
  users: UserLikeItem[];
  pagination: { page: number; limit: number; total: number; totalPages: number };
}

export const getPostLikes = async (id: number, page: number = 1): Promise<ApiResponse<PostLikesResponse>> => {
  const response = await apiClient.get<ApiResponse<PostLikesResponse>>(`/api/posts/${id}/likes`, {
    params: { page },
  });
  return response.data;
};

// --- Comments ---
interface PostCommentsResponse {
  comments: Comment[];
  pagination: { page: number; limit: number; total: number; totalPages: number };
}

export const getPostComments = async (id: number, page: number = 1): Promise<ApiResponse<PostCommentsResponse>> => {
  const response = await apiClient.get<ApiResponse<PostCommentsResponse>>(`/api/posts/${id}/comments`, {
    params: { page },
  });
  return response.data;
};

export const addComment = async (postId: number, text: string): Promise<ApiResponse<Comment>> => {
  const response = await apiClient.post<ApiResponse<Comment>>(`/api/posts/${postId}/comments`, { text });
  return response.data;
};

export const deleteComment = async (commentId: number): Promise<ApiResponse<null>> => {
  const response = await apiClient.delete<ApiResponse<null>>(`/api/comments/${commentId}`);
  return response.data;
};
