import { useMutation, useQueryClient, InfiniteData } from '@tanstack/react-query';
import { likePost, unlikePost } from '../services/postApi';
import { feedKeys, postKeys, myKeys } from '@/lib/queryKeys';
import { Post } from '@/types/post';
import { ApiResponse } from '@/types/api';

// Helper: update a post inside paginated feed/list cache
function updatePostInPages(
  pages: { data: { items: Post[] } }[],
  postId: number,
  updater: (post: Post) => Post
) {
  return pages.map((page) => ({
    ...page,
    data: {
      ...page.data,
      items: page.data.items.map((p) => (p.id === postId ? updater(p) : p)),
    },
  }));
}

// Helper: update a post inside paginated saved cache (different shape: items vs posts)
function updatePostInSavedPages(
  pages: { data: { posts: Post[] } }[],
  postId: number,
  updater: (post: Post) => Post
) {
  return pages.map((page) => ({
    ...page,
    data: {
      ...page.data,
      posts: page.data.posts.map((p) => (p.id === postId ? updater(p) : p)),
    },
  }));
}

export function useLikePost() {
  const queryClient = useQueryClient();

  const likeMutation = useMutation({
    mutationFn: (postId: number) => likePost(postId),
    onMutate: async (postId) => {
      // Cancel outgoing refetches
      await queryClient.cancelQueries({ queryKey: feedKeys.all });
      await queryClient.cancelQueries({ queryKey: postKeys.detail(postId) });
      await queryClient.cancelQueries({ queryKey: [...myKeys.all, 'posts'] });
      await queryClient.cancelQueries({ queryKey: [...myKeys.all, 'saved'] });

      // Snapshot previous values
      const prevFeed = queryClient.getQueriesData({ queryKey: feedKeys.all });
      const prevDetail = queryClient.getQueryData(postKeys.detail(postId));
      const prevMyPosts = queryClient.getQueriesData({ queryKey: [...myKeys.all, 'posts'] });
      const prevMySaved = queryClient.getQueriesData({ queryKey: [...myKeys.all, 'saved'] });

      const updater = (p: Post): Post => ({ ...p, likedByMe: true, likeCount: p.likeCount + 1 });

      // Optimistic update feed
      queryClient.setQueriesData<InfiniteData<{ data: { items: Post[] } }>>(
        { queryKey: feedKeys.all },
        (old) => old ? { ...old, pages: updatePostInPages(old.pages, postId, updater) } : old
      );

      // Optimistic update post detail
      queryClient.setQueryData<ApiResponse<Post>>(
        postKeys.detail(postId),
        (old) => old ? { ...old, data: updater(old.data) } : old
      );

      // Optimistic update my posts
      queryClient.setQueriesData<InfiniteData<{ data: { items: Post[] } }>>(
        { queryKey: [...myKeys.all, 'posts'] },
        (old) => old ? { ...old, pages: updatePostInPages(old.pages, postId, updater) } : old
      );

      // Optimistic update my saved
      queryClient.setQueriesData<InfiniteData<{ data: { posts: Post[] } }>>(
        { queryKey: [...myKeys.all, 'saved'] },
        (old) => old ? { ...old, pages: updatePostInSavedPages(old.pages, postId, updater) } : old
      );

      return { prevFeed, prevDetail, prevMyPosts, prevMySaved, postId };
    },
    onError: (_err, postId, context) => {
      if (context?.prevFeed) context.prevFeed.forEach(([key, data]) => queryClient.setQueryData(key, data));
      if (context?.prevDetail) queryClient.setQueryData(postKeys.detail(postId), context.prevDetail);
      if (context?.prevMyPosts) context.prevMyPosts.forEach(([key, data]) => queryClient.setQueryData(key, data));
      if (context?.prevMySaved) context.prevMySaved.forEach(([key, data]) => queryClient.setQueryData(key, data));
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: myKeys.profile() });
    },
  });

  const unlikeMutation = useMutation({
    mutationFn: (postId: number) => unlikePost(postId),
    onMutate: async (postId) => {
      await queryClient.cancelQueries({ queryKey: feedKeys.all });
      await queryClient.cancelQueries({ queryKey: postKeys.detail(postId) });
      await queryClient.cancelQueries({ queryKey: [...myKeys.all, 'posts'] });
      await queryClient.cancelQueries({ queryKey: [...myKeys.all, 'saved'] });

      const prevFeed = queryClient.getQueriesData({ queryKey: feedKeys.all });
      const prevDetail = queryClient.getQueryData(postKeys.detail(postId));
      const prevMyPosts = queryClient.getQueriesData({ queryKey: [...myKeys.all, 'posts'] });
      const prevMySaved = queryClient.getQueriesData({ queryKey: [...myKeys.all, 'saved'] });

      const updater = (p: Post): Post => ({ ...p, likedByMe: false, likeCount: Math.max(0, p.likeCount - 1) });

      queryClient.setQueriesData<InfiniteData<{ data: { items: Post[] } }>>(
        { queryKey: feedKeys.all },
        (old) => old ? { ...old, pages: updatePostInPages(old.pages, postId, updater) } : old
      );

      queryClient.setQueryData<ApiResponse<Post>>(
        postKeys.detail(postId),
        (old) => old ? { ...old, data: updater(old.data) } : old
      );

      queryClient.setQueriesData<InfiniteData<{ data: { items: Post[] } }>>(
        { queryKey: [...myKeys.all, 'posts'] },
        (old) => old ? { ...old, pages: updatePostInPages(old.pages, postId, updater) } : old
      );

      queryClient.setQueriesData<InfiniteData<{ data: { posts: Post[] } }>>(
        { queryKey: [...myKeys.all, 'saved'] },
        (old) => old ? { ...old, pages: updatePostInSavedPages(old.pages, postId, updater) } : old
      );

      return { prevFeed, prevDetail, prevMyPosts, prevMySaved, postId };
    },
    onError: (_err, postId, context) => {
      if (context?.prevFeed) context.prevFeed.forEach(([key, data]) => queryClient.setQueryData(key, data));
      if (context?.prevDetail) queryClient.setQueryData(postKeys.detail(postId), context.prevDetail);
      if (context?.prevMyPosts) context.prevMyPosts.forEach(([key, data]) => queryClient.setQueryData(key, data));
      if (context?.prevMySaved) context.prevMySaved.forEach(([key, data]) => queryClient.setQueryData(key, data));
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: myKeys.profile() });
    },
  });

  const toggleLike = (postId: number, isLiked: boolean) => {
    if (isLiked) {
      unlikeMutation.mutate(postId);
    } else {
      likeMutation.mutate(postId);
    }
  };

  return {
    toggleLike,
    isLoading: likeMutation.isPending || unlikeMutation.isPending,
  };
}

