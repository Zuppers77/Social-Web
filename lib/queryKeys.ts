// React Query keys

export const authKeys = {
  all: ['auth'] as const,
  me: () => [...authKeys.all, 'me'] as const,
};

export const feedKeys = {
  all: ['feed'] as const,
  list: (page?: number) => [...feedKeys.all, 'list', page] as const,
};

export const userKeys = {
  all: ['users'] as const,
  search: (q: string) => [...userKeys.all, 'search', q] as const,
  profile: (username: string) => [...userKeys.all, 'profile', username] as const,
  posts: (username: string, page?: number) => [...userKeys.all, 'posts', username, page] as const,
  likes: (username: string, page?: number) => [...userKeys.all, 'likes', username, page] as const,
  followers: (username: string) => [...userKeys.all, 'followers', username] as const,
  following: (username: string) => [...userKeys.all, 'following', username] as const,
};

export const postKeys = {
  all: ['posts'] as const,
  detail: (id: number) => [...postKeys.all, 'detail', id] as const,
  explore: (page?: number) => [...postKeys.all, 'explore', page] as const,
  comments: (id: number, page?: number) => [...postKeys.all, 'comments', id, page] as const,
  likedBy: (id: number, page?: number) => [...postKeys.all, 'likedBy', id, page] as const,
};

export const myKeys = {
  all: ['my'] as const,
  profile: () => [...myKeys.all, 'profile'] as const,
  posts: (page?: number) => [...myKeys.all, 'posts', page] as const,
  likes: (page?: number) => [...myKeys.all, 'likes', page] as const,
  saved: (page?: number) => [...myKeys.all, 'saved', page] as const,
  followers: (page?: number) => [...myKeys.all, 'followers', page] as const,
  following: (page?: number) => [...myKeys.all, 'following', page] as const,
};
