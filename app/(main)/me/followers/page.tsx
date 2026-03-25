'use client';

import { ArrowLeft } from 'lucide-react';
import { useRouter } from 'next/navigation';
import AuthGuard from '@/components/layout/AuthGuard';
import UserList from '@/components/shared/UserList';
import { useMyFollowers } from '@/features/follow/hooks/useFollowersList';
import { useInfiniteScroll } from '@/hooks/useInfiniteScroll';

export default function MyFollowersPage() {
  const router = useRouter();
  const { data, isFetchingNextPage, hasNextPage, fetchNextPage } = useMyFollowers();

  const loadMoreRef = useInfiniteScroll({ isFetchingNextPage, hasNextPage, fetchNextPage });
  const users = data?.pages.flatMap((p) => p.data.users) || [];

  return (
    <AuthGuard requireAuth={true}>
      <div className="max-w-2xl mx-auto">
        <div className="flex items-center gap-3 px-4 py-4 border-b border-border">
          <button onClick={() => router.back()} className="text-muted-foreground hover:text-foreground">
            <ArrowLeft size={20} />
          </button>
          <h1 className="text-lg font-bold">Followers</h1>
        </div>
        <UserList users={users} />
        <div ref={loadMoreRef} className="h-10" />
      </div>
    </AuthGuard>
  );
}
