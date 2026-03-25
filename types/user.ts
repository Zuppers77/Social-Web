export interface User {
  id: number;
  name: string;
  username: string;
  email: string;
  phone: string;
  avatarUrl: string | null;
}

export interface MyProfileStats {
  posts: number;
  followers: number;
  following: number;
  likes: number;
}

export interface MyProfile {
  profile: {
    id: number;
    name: string;
    username: string;
    email: string;
    phone: string;
    bio: string | null;
    avatarUrl: string | null;
    createdAt: string;
  };
  stats: MyProfileStats;
}

export interface PublicUserProfile {
  id: number;
  name: string;
  username: string;
  bio: string | null;
  avatarUrl: string | null;
  email: string;
  phone: string;
  counts: {
    post: number;
    followers: number;
    following: number;
    likes: number;
  };
  isFollowing: boolean;
  isMe: boolean;
}
