'use client';

import { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { LayoutGrid, Heart } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import ProfileHeader from '@/components/shared/ProfileHeader';
import PostGrid from '@/components/shared/PostGrid';
import { useUserProfile } from '@/features/user/hooks/useUserProfile';
import { useUserPosts } from '@/features/user/hooks/useUserPosts';
import { useUserLikes } from '@/features/user/hooks/useUserLikes';
import { useFollowUser } from '@/features/follow/hooks/useFollowUser';
import { useInfiniteScroll } from '@/hooks/useInfiniteScroll';
import { Skeleton } from '@/components/ui/skeleton';
import { Send, CheckCircle2 } from 'lucide-react';
import { useAppSelector } from '@/store/hooks';

export default function FriendsProfilePage() {
  const params = useParams();
  const router = useRouter();
  const username = params.username as string;

  const { data: profileData, isLoading } = useUserProfile(username);
  const userPosts = useUserPosts(username);
  const userLikes = useUserLikes(username);
  const { toggleFollow } = useFollowUser();
  const [activeTab, setActiveTab] = useState('gallery');
  const user = useAppSelector((state) => state.auth.user);
  const isLoggedIn = !!user;

  const postsLoadMore = useInfiniteScroll({
    isFetchingNextPage: userPosts.isFetchingNextPage,
    hasNextPage: userPosts.hasNextPage,
    fetchNextPage: userPosts.fetchNextPage,
  });

  const likesLoadMore = useInfiniteScroll({
    isFetchingNextPage: userLikes.isFetchingNextPage,
    hasNextPage: userLikes.hasNextPage,
    fetchNextPage: userLikes.fetchNextPage,
  });

  const profile = profileData?.data;
  const posts = userPosts.data?.pages.flatMap((p) => p.data.posts) || [];
  const liked = userLikes.data?.pages.flatMap((p) => p.data.posts) || [];

  if (profile?.isMe) {
    router.replace('/me');
    return null;
  }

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

  if (!profile) {
    return (
      <div className="py-20 text-center flex flex-col items-center justify-center">
        <p className="text-neutral-400 text-sm">User not found</p>
        <Button variant="link" onClick={() => router.back()} className="text-primary-300 mt-2">
          Go Back
        </Button>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto">
      <ProfileHeader
        name={profile.name}
        username={profile.username}
        bio={profile.bio}
        avatarUrl={profile.avatarUrl}
        stats={{
          posts: profile.counts.post,
          followers: profile.counts.followers,
          following: profile.counts.following,
          likes: profile.counts.likes,
        }}
        onClickFollowers={() => router.push(`/profile/${username}/followers`)}
        onClickFollowing={() => router.push(`/profile/${username}/following`)}
        actionSlot={
          isLoggedIn ? (
            <>
              <Button
                variant={profile.isFollowing ? 'outline' : 'default'}
                onClick={() => toggleFollow(profile.username, profile.isFollowing)}
                className={`flex-1 md:flex-none h-[38px] px-6 rounded-full font-bold transition-all ${
                  profile.isFollowing 
                    ? 'border-neutral-700 bg-transparent text-white hover:bg-neutral-900' 
                    : 'bg-primary-300 text-white hover:bg-primary-300/90'
                }`}
              >
                {profile.isFollowing ? (
                  <div className="flex items-center gap-2">
                    <CheckCircle2 size={18} />
                    <span>Following</span>
                  </div>
                ) : (
                  'Follow'
                )}
              </Button>
              <Button variant="outline" size="icon" className="h-[38px] w-[38px] shrink-0 rounded-full border-neutral-700 bg-transparent text-white hover:bg-neutral-900 transition-colors">
                <Send size={16} />
              </Button>
            </>
          ) : undefined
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
            value="liked" 
            className="flex items-center justify-center gap-2 h-full rounded-none data-[state=active]:bg-transparent border-transparent data-[state=active]:border-transparent data-[state=active]:border-b-2 data-[state=active]:border-b-white data-[state=active]:shadow-none data-[state=active]:text-white text-neutral-400 font-bold transition-none"
          >
            <Heart size={18} /> Liked
          </TabsTrigger>
        </TabsList>

        <TabsContent value="gallery" className="mt-0">
          {posts.length === 0 ? (
            <div className="py-20 text-center text-neutral-400 text-sm">
              No posts yet
            </div>
          ) : (
            <>
              <PostGrid posts={posts} />
              <div ref={postsLoadMore} className="h-10" />
            </>
          )}
        </TabsContent>

        <TabsContent value="liked" className="mt-0">
          {liked.length === 0 ? (
            <div className="py-20 text-center text-neutral-400 text-sm">
              No liked posts yet
            </div>
          ) : (
            <>
              <PostGrid posts={liked} />
              <div ref={likesLoadMore} className="h-10" />
            </>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}
