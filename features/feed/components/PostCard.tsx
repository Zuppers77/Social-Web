'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Heart, MessageCircle, Send, Bookmark, BookmarkCheck, MoreHorizontal, Trash2 } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { formatRelativeTime } from '@/lib/formatDate';
import { getInitial } from '@/lib/getInitial';
import { Post } from '@/types/post';
import { usePostCardLogic } from '../hooks/usePostCardLogic';

interface PostCardProps {
  post: Post;
}

export default function PostCard({ post }: PostCardProps) {
  const {
    isExpanded,
    isOwner,
    isLikeLoading,
    isSaveLoading,
    isDeletePending,
    handleToggleLike,
    handleToggleSave,
    handleDelete,
    handleExpand,
    handleOpenDetail,
    handleOpenLikes,
  } = usePostCardLogic(post);

  return (
    <article className="max-w-xl mx-auto border-b border-border pb-4">
      {/* Author */}
      <div className="flex items-center gap-3 p-4 pb-2">
        <Link href={`/profile/${post.author.username}`} className="shrink-0">
          <Avatar className="w-10 h-10 border border-border">
            <AvatarImage src={post.author.avatarUrl || undefined} alt={post.author.username} />
            <AvatarFallback>{getInitial(post.author.name)}</AvatarFallback>
          </Avatar>
        </Link>
        <div>
          <Link href={`/profile/${post.author.username}`} className="text-sm font-semibold hover:underline">
            {post.author.username}
          </Link>
          <p className="text-xs text-muted-foreground">{formatRelativeTime(post.createdAt)}</p>
        </div>
        
        {isOwner && (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button 
                className="ml-auto p-2 text-muted-foreground hover:text-foreground outline-none shrink-0"
                title="More options"
              >
                <MoreHorizontal size={20} />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-[140px]">
              <DropdownMenuItem 
                onClick={handleDelete} 
                disabled={isDeletePending}
                variant="destructive"
                className="cursor-pointer"
              >
                <Trash2 size={16} className="mr-2" />
                Delete Post
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        )}
      </div>

      {/* Image */}
      <div
        className="relative w-full aspect-square cursor-pointer overflow-hidden max-w-[calc(100%-24px)] mx-auto rounded-xl"
        onClick={handleOpenDetail}
      >
        <Image
          src={post.imageUrl}
          alt={post.caption || 'Post image'}
          fill
          priority
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 640px"
        />
      </div>

      {/* Actions */}
      <div className="flex items-center justify-between px-3 pt-3">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5">
            <button
              onClick={handleToggleLike}
              disabled={isLikeLoading}
              className="flex items-center text-sm font-semibold transition-colors disabled:opacity-50"
            >
              <Heart
                size={22}
                className={`transition-transform ${post.likedByMe ? 'fill-red-500 text-red-500 scale-110' : 'text-foreground hover:text-red-500'}`}
              />
            </button>
            <button onClick={handleOpenLikes} className="text-sm font-semibold hover:underline">
               {post.likeCount}
            </button>
          </div>
          
          <button
            onClick={handleOpenDetail}
            className="flex items-center gap-1.5 text-sm font-semibold text-foreground hover:opacity-80 transition-opacity"
          >
            <MessageCircle size={22} />
            <span>{post.commentCount}</span>
          </button>
          
          <button className="flex items-center gap-1.5 text-sm font-semibold text-foreground hover:opacity-80 transition-opacity">
            <Send size={22} />
            <span>{post.commentCount}</span>
          </button>
        </div>
        <button
          onClick={handleToggleSave}
          disabled={isSaveLoading}
          className="text-muted-foreground hover:text-foreground transition-colors disabled:opacity-50"
        >
          {post.savedByMe ? (
            <BookmarkCheck size={22} className="fill-foreground text-foreground" />
          ) : (
            <Bookmark size={22} />
          )}
        </button>
      </div>

      {/* Caption */}
      <div className="px-3 pt-2">
        <Link href={`/profile/${post.author.username}`} className="font-bold text-sm hover:underline block mb-1">
          {post.author.username}
        </Link>
        <p className={`text-sm tracking-wide text-neutral-200 ${!isExpanded ? 'line-clamp-2' : ''}`}>
          {post.caption}
        </p>
        {post.caption && post.caption.length > 80 && !isExpanded && (
          <button
            onClick={handleExpand}
            className="text-sm font-semibold text-primary-300 mt-1"
          >
            Show More
          </button>
        )}
      </div>
    </article>
  );
}
