'use client';

import { X, CheckCircle2 } from 'lucide-react';
import Link from 'next/link';
import { getInitial } from '@/lib/getInitial';
import {
  Dialog,
  DialogContent,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  Drawer,
  DrawerContent,
  DrawerTitle,
} from '@/components/ui/drawer';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Button } from '@/components/ui/button';
import { usePostLikes } from '../hooks/usePostLikes';
import { useFollowUser } from '@/features/follow/hooks/useFollowUser';
import { useMediaQuery } from '@/hooks/useMediaQuery';

interface LikesModalProps {
  postId: number | null;
  open: boolean;
  onClose: () => void;
}

export default function LikesModal({ postId, open, onClose }: LikesModalProps) {
  const isDesktop = useMediaQuery("(min-width: 768px)");
  const { data } = usePostLikes(open ? postId : null);
  const { toggleFollow } = useFollowUser();

  const users = data?.data.users || [];

  const UserListContent = (
    <div className="px-6 pb-6 pt-2 flex flex-col gap-6">
      {users.length === 0 ? (
        <p className="text-sm text-muted-foreground text-center py-4">No likes yet</p>
      ) : (
        users.map((user) => (
          <div key={user.id} className="flex items-center justify-between w-full">
            <div className="flex items-center gap-3.5">
              <Link href={`/profile/${user.username}`} onClick={onClose} className="shrink-0 flex items-center justify-center">
                <Avatar className="w-11 h-11 hover:opacity-80 transition-opacity">
                  <AvatarImage src={user.avatarUrl || undefined} alt={user.username} />
                  <AvatarFallback>{getInitial(user.name)}</AvatarFallback>
                </Avatar>
              </Link>
              <div className="flex flex-col">
                <Link href={`/profile/${user.username}`} onClick={onClose} className="text-md font-bold text-white hover:underline">
                  {user.name}
                </Link>
                <p className="text-xs text-neutral-400 leading-tight mt-0.5">{user.username}</p>
              </div>
            </div>
            {!user.isMe && (
              <Button
                size="sm"
                variant={user.isFollowedByMe ? 'outline' : 'default'}
                onClick={() => toggleFollow(user.username, user.isFollowedByMe)}
                className={
                  user.isFollowedByMe
                  ? "min-w-[110px] h-[34px] rounded-full border-neutral-700 bg-transparent text-white hover:bg-neutral-900 hover:text-white font-semibold transition-all"
                  : "min-w-[100px] h-[34px] rounded-full bg-primary-300 text-white hover:bg-primary-300/90 font-bold tracking-wide transition-all"
                }
              >
                {user.isFollowedByMe ? (
                  <><CheckCircle2 size={16} className="mr-1.5 opacity-80" /> Following</>
                ) : (
                  'Follow'
                )}
              </Button>
            )}
          </div>
        ))
      )}
    </div>
  );

  if (isDesktop) {
    return (
      <Dialog open={open} onOpenChange={(v) => !v && onClose()}>
        <DialogContent showCloseButton={false} className="max-w-xl w-[95vw] p-0 gap-0 bg-neutral-950 border-neutral-900 rounded-2xl shadow-2xl" aria-describedby={undefined}>
          {/* Header */}
          <div className="flex items-center justify-between p-6 pb-4 relative">
            <DialogTitle className="text-xl font-bold tracking-tight text-white">Likes</DialogTitle>
            <button onClick={onClose} className="absolute -top-10 right-0 text-white hover:text-neutral-300 transition-colors p-1">
              <X size={22} />
            </button>
          </div>

          {/* Users list */}
          <ScrollArea className="max-h-[60vh] md:max-h-[460px]">
            {UserListContent}
          </ScrollArea>
        </DialogContent>
      </Dialog>
    );
  }

  return (
    <Drawer open={open} onOpenChange={(v) => !v && onClose()}>
      <DrawerContent className="bg-neutral-950 border-neutral-900 rounded-t-2xl max-h-[85vh]">
        {/* Floating Close Button for Mobile Drawer */}
        <button 
          onClick={onClose} 
          className="absolute -top-12 right-4 text-white hover:text-neutral-300 transition-colors p-2"
        >
          <X size={22} />
        </button>
        
        <div className="flex items-center justify-between p-6 pb-2">
          <DrawerTitle className="text-xl font-bold tracking-tight text-white">Likes</DrawerTitle>
        </div>
        
        <ScrollArea className="overflow-y-auto w-full">
          {UserListContent}
        </ScrollArea>
      </DrawerContent>
    </Drawer>
  );
}

