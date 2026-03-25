'use client';

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { getInitial } from '@/lib/getInitial';

interface ProfileStats {
  posts: number;
  followers: number;
  following: number;
  likes: number;
}

interface ProfileHeaderProps {
  name: string;
  username: string;
  bio: string | null;
  avatarUrl: string | null;
  stats: ProfileStats;
  actionSlot?: React.ReactNode;
  onClickFollowers?: () => void;
  onClickFollowing?: () => void;
}

export default function ProfileHeader({
  name,
  username,
  bio,
  avatarUrl,
  stats,
  actionSlot,
  onClickFollowers,
  onClickFollowing,
}: ProfileHeaderProps) {
  return (
    <div className="pt-6 md:pt-10 pb-4">
      {/* Top section: avatar + info + action */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-5 md:gap-0 px-4 md:px-0">
        <div className="flex items-center gap-4">
          <Avatar className="w-[72px] h-[72px] shrink-0 border border-neutral-900">
            <AvatarImage src={avatarUrl || undefined} alt={name} />
            <AvatarFallback className="text-2xl font-bold bg-neutral-900/50">{getInitial(name)}</AvatarFallback>
          </Avatar>
          <div className="flex flex-col">
            <h1 className="text-xl font-bold text-white leading-tight">{name}</h1>
            <p className="text-sm text-neutral-400 mt-0.5">{username}</p>
          </div>
        </div>
        
        {/* Actions */}
        {actionSlot && (
          <div className="flex items-center gap-2 w-full md:w-auto">
            {actionSlot}
          </div>
        )}
      </div>

      {/* Bio */}
      {bio && (
        <p className="text-sm text-neutral-200 mt-6 md:mt-8 px-4 md:px-0 leading-relaxed max-w-2xl">
          {bio}
        </p>
      )}

      {/* Stats */}
      <div className="grid grid-cols-4 mt-8 md:mt-10 mb-2 px-4 md:px-0">
        <StatItem label="Post" value={stats.posts} borderRight />
        <StatItem label="Followers" value={stats.followers} onClick={onClickFollowers} borderRight />
        <StatItem label="Following" value={stats.following} onClick={onClickFollowing} borderRight />
        <StatItem label="Likes" value={stats.likes} />
      </div>
    </div>
  );
}

function StatItem({ label, value, onClick, borderRight }: { label: string; value: number; onClick?: () => void; borderRight?: boolean }) {
  const Comp = onClick ? 'button' : 'div';
  return (
    <Comp
      onClick={onClick}
      className={`flex flex-col items-center py-2 ${borderRight ? 'border-r border-neutral-800' : ''} ${onClick ? 'cursor-pointer hover:bg-neutral-900/50 transition-colors rounded-lg' : ''}`}
    >
      <span className="text-md font-bold text-white">{value}</span>
      <span className="text-xs text-neutral-400 mt-1">{label}</span>
    </Comp>
  );
}
