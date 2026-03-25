'use client';

import Link from 'next/link';
import { useAppSelector } from '@/store/hooks';
import { useFeed } from '@/features/feed/hooks/useFeed';
import { useInfiniteScroll } from '@/hooks/useInfiniteScroll';
import PostCard from '@/features/feed/components/PostCard';

export default function FeedPage() {
  const user = useAppSelector((state) => state.auth.user);
  const { data, fetchNextPage, hasNextPage, isFetchingNextPage, isLoading, isError } = useFeed();

  const loadMoreRef = useInfiniteScroll({
    isFetchingNextPage,
    hasNextPage,
    fetchNextPage,
  });

  const posts = data?.pages.flatMap((page) => page.data.items) || [];

  if (!user) {
    return (
      <div className="flex flex-col items-center justify-center py-20 gap-4">
        <h1 className="text-display-xs font-bold">Timeline</h1>
        <p className="text-muted-foreground text-center">
          Silakan login terlebih dahulu untuk melihat feed timeline.
        </p>
        <Link href="/login" className="text-primary font-medium hover:underline">
          Login sekarang
        </Link>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="py-6 space-y-4">
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="animate-pulse">
            <div className="flex items-center gap-3 p-4">
              <div className="w-10 h-10 rounded-full bg-muted" />
              <div className="space-y-2">
                <div className="h-3 w-24 bg-muted rounded" />
                <div className="h-2 w-16 bg-muted rounded" />
              </div>
            </div>
            <div className="w-full aspect-square bg-muted" />
          </div>
        ))}
      </div>
    );
  }

  if (isError) {
    return (
      <div className="py-20 text-center">
        <p className="text-muted-foreground">Failed to load feed. Please try again.</p>
      </div>
    );
  }

  return (
    <div className="py-2">
      {posts.length === 0 ? (
        <div className="py-20 text-center">
          <h2 className="text-lg font-semibold">No posts yet</h2>
          <p className="text-sm text-muted-foreground mt-1">
            Follow some users to see their posts in your timeline.
          </p>
        </div>
      ) : (
        posts.map((post) => (
          <PostCard
            key={post.id}
            post={post}
          />
        ))
      )}

      {/* Infinite scroll trigger */}
      <div ref={loadMoreRef} className="h-10 flex items-center justify-center">
        {isFetchingNextPage && (
          <p className="text-sm text-muted-foreground">Loading more...</p>
        )}
      </div>
    </div>
  );
}
