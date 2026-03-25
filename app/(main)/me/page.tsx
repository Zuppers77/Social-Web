'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { LayoutGrid, Bookmark, Send } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import AuthGuard from '@/components/layout/AuthGuard';
import ProfileHeader from '@/components/shared/ProfileHeader';
import PostGrid from '@/components/shared/PostGrid';
import { useMyProfile } from '@/features/profile/hooks/useMyProfile';
import { useMyPosts } from '@/features/profile/hooks/useMyPosts';
import { useMySaved } from '@/features/profile/hooks/useMySaved';
import { useInfiniteScroll } from '@/hooks/useInfiniteScroll';
import { Skeleton } from '@/components/ui/skeleton';

export default function MyProfilePage() {
  const router = useRouter();
  const { data: profileData, isLoading } = useMyProfile();
  const myPosts = useMyPosts();
  const mySaved = useMySaved();
  const [activeTab, setActiveTab] = useState('gallery');

  const postsLoadMore = useInfiniteScroll({
    isFetchingNextPage: myPosts.isFetchingNextPage,
    hasNextPage: myPosts.hasNextPage,
    fetchNextPage: myPosts.fetchNextPage,
  });

  const savedLoadMore = useInfiniteScroll({
    isFetchingNextPage: mySaved.isFetchingNextPage,
    hasNextPage: mySaved.hasNextPage,
    fetchNextPage: mySaved.fetchNextPage,
  });

  const profile = profileData?.data;
  const posts = myPosts.data?.pages.flatMap((p) => p.data.items) || [];
  const saved = mySaved.data?.pages.flatMap((p) => p.data.posts) || [];

  if (isLoading) {
    return (
      <div className="max-w-2xl mx-auto pt-6 md:pt-10 pb-4">
        {/* Header Skeleton */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-5 md:gap-0 px-4 md:px-0">
          <div className="flex items-center gap-4">
            <Skeleton className="w-[72px] h-[72px] rounded-full bg-neutral-900" />
            <div className="flex flex-col space-y-2.5">
              <Skeleton className="h-5 w-36 bg-neutral-900" />
              <Skeleton className="h-4 w-24 bg-neutral-900" />
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Skeleton className="h-[38px] w-full md:w-28 rounded-full bg-neutral-900" />
            <Skeleton className="h-[38px] w-[38px] rounded-full shrink-0 bg-neutral-900" />
          </div>
        </div>
        
        {/* Bio Skeleton */}
        <div className="mt-8 px-4 md:px-0 space-y-2">
          <Skeleton className="h-4 w-full max-w-sm bg-neutral-900" />
          <Skeleton className="h-4 w-64 bg-neutral-900" />
        </div>

        {/* Stats Skeleton */}
        <div className="grid grid-cols-4 mt-10 px-4 md:px-0">
          {[1,2,3,4].map(i => (
            <div key={i} className={`flex flex-col items-center py-2 ${i < 4 ? 'border-r border-neutral-800' : ''}`}>
              <Skeleton className="h-6 w-10 bg-neutral-900 mb-2" />
              <Skeleton className="h-3 w-16 bg-neutral-900" />
            </div>
          ))}
        </div>
        
        {/* Tabs Skeleton */}
        <div className="mt-6 border-b border-neutral-800 grid grid-cols-2 h-12">
          <Skeleton className="m-2 bg-neutral-900 rounded-lg" />
          <Skeleton className="m-2 bg-neutral-900 rounded-lg" />
        </div>
      </div>
    );
  }

  if (!profile) return null;

  return (
    <AuthGuard requireAuth={true}>
      <div className="max-w-2xl mx-auto">
        <ProfileHeader
          name={profile.profile.name}
          username={profile.profile.username}
          bio={profile.profile.bio}
          avatarUrl={profile.profile.avatarUrl}
          stats={profile.stats}
          onClickFollowers={() => router.push('/me/followers')}
          onClickFollowing={() => router.push('/me/following')}
          actionSlot={
            <>
              <Button variant="outline" className="flex-1 md:flex-none h-[38px] px-6 rounded-full border-neutral-700 bg-transparent text-white hover:bg-neutral-900 transition-colors font-semibold" asChild>
                <Link href="/me/edit">Edit Profile</Link>
              </Button>
              <Button variant="outline" size="icon" className="h-[38px] w-[38px] shrink-0 rounded-full border-neutral-700 bg-transparent text-white hover:bg-neutral-900 transition-colors">
                <Send size={16} />
              </Button>
            </>
          }
        />

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full mt-2">
          <TabsList className="w-full grid grid-cols-2 bg-transparent h-12 border-b border-t-0 border-neutral-800 rounded-none p-0 mb-1">
            <TabsTrigger 
              value="gallery" 
              className="flex items-center justify-center gap-2 h-full rounded-none data-[state=active]:bg-transparent border-transparent data-[state=active]:border-transparent data-[state=active]:border-b-2 data-[state=active]:border-b-white data-[state=active]:shadow-none data-[state=active]:text-white text-neutral-400 font-bold transition-none"
            >
              <LayoutGrid size={18} /> Gallery
            </TabsTrigger>
            <TabsTrigger 
              value="saved" 
              className="flex items-center justify-center gap-2 h-full rounded-none data-[state=active]:bg-transparent border-transparent data-[state=active]:border-transparent data-[state=active]:border-b-2 data-[state=active]:border-b-white data-[state=active]:shadow-none data-[state=active]:text-white text-neutral-400 font-bold transition-none"
            >
              <Bookmark size={18} /> Saved
            </TabsTrigger>
          </TabsList>

          <TabsContent value="gallery" className="mt-0">
            {posts.length === 0 ? (
              <div className="py-20 text-center flex flex-col items-center justify-center px-4">
                <h2 className="text-md font-bold text-white mb-2">Your story starts here</h2>
                <p className="text-sm text-neutral-400 max-w-sm mb-6 leading-relaxed">
                  Share your first post and let the world see your moments, passions, and memories. Make this space truly yours.
                </p>
                <Button className="rounded-full bg-primary-300 text-white hover:bg-primary-300/90 font-bold h-11 px-8 tracking-wide" asChild>
                  <Link href="/posts/create">Upload My First Post</Link>
                </Button>
              </div>
            ) : (
              <>
                <PostGrid posts={posts} />
                <div ref={postsLoadMore} className="h-10" />
              </>
            )}
          </TabsContent>

          <TabsContent value="saved" className="mt-0">
            {saved.length === 0 ? (
              <div className="py-20 text-center text-neutral-400 text-sm">
                No saved posts yet
              </div>
            ) : (
              <>
                <PostGrid posts={saved} />
                <div ref={savedLoadMore} className="h-10" />
              </>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </AuthGuard>
  );
}
