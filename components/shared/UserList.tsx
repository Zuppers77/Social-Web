'use client';

import { Check } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { UserLikeItem } from '@/types/post';
import { useFollowUser } from '@/features/follow/hooks/useFollowUser';
import Link from 'next/link';
import { getInitial } from '@/lib/getInitial';

interface UserListProps {
  users: UserLikeItem[];
}

export default function UserList({ users }: UserListProps) {
  const { toggleFollow } = useFollowUser();

  if (users.length === 0) {
    return (
      <div className="py-16 text-center">
        <p className="text-muted-foreground">No users found</p>
      </div>
    );
  }

  return (
    <div className="space-y-1">
      {users.map((user) => (
        <div key={user.id} className="flex items-center justify-between px-4 py-3">
          <Link href={`/profile/${user.username}`} className="flex items-center gap-3 min-w-0 flex-1">
            <Avatar className="w-10 h-10 shrink-0">
              <AvatarImage src={user.avatarUrl || undefined} alt={user.username} />
              <AvatarFallback>{getInitial(user.name)}</AvatarFallback>
            </Avatar>
            <div className="min-w-0">
              <p className="text-sm font-semibold truncate">{user.name}</p>
              <p className="text-xs text-muted-foreground truncate">{user.username}</p>
            </div>
          </Link>
          {!user.isMe && (
            <Button
              size="sm"
              variant={user.isFollowedByMe ? 'outline' : 'default'}
              onClick={() => toggleFollow(user.username, user.isFollowedByMe)}
              className="ml-3 min-w-[100px] shrink-0"
            >
              {user.isFollowedByMe ? (
                <><Check size={14} className="mr-1" /> Following</>
              ) : (
                'Follow'
              )}
            </Button>
          )}
        </div>
      ))}
    </div>
  );
}
