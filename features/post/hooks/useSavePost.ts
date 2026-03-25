import { useMutation, useQueryClient, InfiniteData } from '@tanstack/react-query';
import { savePost, unsavePost } from '../services/postApi';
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

// Helper: update a post inside paginated saved cache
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

export function useSavePost() {
  const queryClient = useQueryClient();

  const saveMutation = useMutation({
    mutationFn: (postId: number) => savePost(postId),
    onMutate: async (postId) => {
      await queryClient.cancelQueries({ queryKey: feedKeys.all });
      await queryClient.cancelQueries({ queryKey: postKeys.detail(postId) });
      await queryClient.cancelQueries({ queryKey: [...myKeys.all, 'posts'] });
      await queryClient.cancelQueries({ queryKey: [...myKeys.all, 'saved'] });

      const prevFeed = queryClient.getQueriesData({ queryKey: feedKeys.all });
      const prevDetail = queryClient.getQueryData(postKeys.detail(postId));
      const prevMyPosts = queryClient.getQueriesData({ queryKey: [...myKeys.all, 'posts'] });
      const prevMySaved = queryClient.getQueriesData({ queryKey: [...myKeys.all, 'saved'] });

      const updater = (p: Post): Post => ({ ...p, savedByMe: true });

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
      queryClient.invalidateQueries({ queryKey: [...myKeys.all, 'saved'] });
    },
  });

  const unsaveMutation = useMutation({
    mutationFn: (postId: number) => unsavePost(postId),
    onMutate: async (postId) => {
      await queryClient.cancelQueries({ queryKey: feedKeys.all });
      await queryClient.cancelQueries({ queryKey: postKeys.detail(postId) });
      await queryClient.cancelQueries({ queryKey: [...myKeys.all, 'posts'] });
      await queryClient.cancelQueries({ queryKey: [...myKeys.all, 'saved'] });

      const prevFeed = queryClient.getQueriesData({ queryKey: feedKeys.all });
      const prevDetail = queryClient.getQueryData(postKeys.detail(postId));
      const prevMyPosts = queryClient.getQueriesData({ queryKey: [...myKeys.all, 'posts'] });
      const prevMySaved = queryClient.getQueriesData({ queryKey: [...myKeys.all, 'saved'] });

      const updater = (p: Post): Post => ({ ...p, savedByMe: false });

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
      queryClient.invalidateQueries({ queryKey: [...myKeys.all, 'saved'] });
    },
  });

  const toggleSave = (postId: number, isSaved: boolean) => {
    if (isSaved) {
      unsaveMutation.mutate(postId);
    } else {
      saveMutation.mutate(postId);
    }
  };

  return {
    toggleSave,
    isLoading: saveMutation.isPending || unsaveMutation.isPending,
  };
}
