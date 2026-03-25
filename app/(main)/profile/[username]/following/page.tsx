'use client';

import { ArrowLeft } from 'lucide-react';
import { useParams, useRouter } from 'next/navigation';
import UserList from '@/components/shared/UserList';
import { useUserFollowing } from '@/features/follow/hooks/useFollowersList';
import { useInfiniteScroll } from '@/hooks/useInfiniteScroll';

export default function UserFollowingPage() {
  const router = useRouter();
  const params = useParams();
  const username = params.username as string;

  const { data, isFetchingNextPage, hasNextPage, fetchNextPage } = useUserFollowing(username);
  const loadMoreRef = useInfiniteScroll({ isFetchingNextPage, hasNextPage, fetchNextPage });
  const users = data?.pages.flatMap((p) => p.data.users) || [];

  return (
    <div className="max-w-2xl mx-auto">
      <div className="flex items-center gap-3 px-4 py-4 border-b border-border">
        <button onClick={() => router.back()} className="text-muted-foreground hover:text-foreground">
          <ArrowLeft size={20} />
        </button>
        <h1 className="text-lg font-bold">{username}&apos;s Following</h1>
      </div>
      <UserList users={users} />
      <div ref={loadMoreRef} className="h-10" />
    </div>
  );
}
