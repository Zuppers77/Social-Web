import { useState } from 'react';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { useLikePost } from '@/features/post/hooks/useLikePost';
import { useSavePost } from '@/features/post/hooks/useSavePost';
import { useDeletePost } from '@/features/post/hooks/useDeletePost';
import { openPostDetail, openLikesModal, openConfirmDialog } from '@/store/slices/uiSlice';
import { Post } from '@/types/post';

export function usePostCardLogic(post: Post) {
  const [isExpanded, setIsExpanded] = useState(false);
  const dispatch = useAppDispatch();
  const user = useAppSelector((state) => state.auth.user);
  const { toggleLike, isLoading: isLikeLoading } = useLikePost();
  const { toggleSave, isLoading: isSaveLoading } = useSavePost();
  const deletePost = useDeletePost();

  const isOwner = user?.id === post.author.id;

  const handleToggleLike = () => toggleLike(post.id, post.likedByMe);
  const handleToggleSave = () => toggleSave(post.id, !!post.savedByMe);

  const handleDelete = () => {
    dispatch(openConfirmDialog({
      title: 'Delete Post',
      message: 'Are you sure you want to delete this post? This action cannot be undone.',
      actionType: 'DELETE_POST',
      actionPayload: post.id,
    }));
  };

  const handleExpand = () => setIsExpanded(true);
  const handleOpenDetail = () => dispatch(openPostDetail(post.id));
  const handleOpenLikes = () => dispatch(openLikesModal(post.id));

  return {
    isExpanded,
    isOwner,
    isLikeLoading,
    isSaveLoading,
    isDeletePending: deletePost.isPending,
    handleToggleLike,
    handleToggleSave,
    handleDelete,
    handleExpand,
    handleOpenDetail,
    handleOpenLikes,
  };
}
