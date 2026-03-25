'use client';

import Image from 'next/image';
import { Post } from '@/types/post';
import { useAppDispatch } from '@/store/hooks';
import { openPostDetail } from '@/store/slices/uiSlice';

interface PostGridProps {
  posts: Post[];
}

export default function PostGrid({ posts }: PostGridProps) {
  const dispatch = useAppDispatch();
  if (posts.length === 0) return null;

  return (
    <div className="grid grid-cols-3 gap-0.5">
      {posts.map((post) => (
        <button
          key={post.id}
          onClick={() => dispatch(openPostDetail(post.id))}
          className="relative aspect-square overflow-hidden"
        >
          <Image
            src={post.imageUrl}
            alt={post.caption || 'Post'}
            fill
            className="object-cover hover:opacity-80 transition-opacity"
            sizes="(max-width: 768px) 33vw, 200px"
          />
        </button>
      ))}
    </div>
  );
}
