import { useState } from 'react';
import { useAppSelector, useAppDispatch } from '@/store/hooks';
import { usePostDetail } from './usePostDetail';
import { usePostComments, useAddComment } from './usePostComments';
import { useDeletePost } from './useDeletePost';
import { useLikePost } from './useLikePost';
import { useSavePost } from './useSavePost';

export function usePostDetailLogic(postId: number | null, onClose: () => void) {
  const [commentText, setCommentText] = useState('');
  const user = useAppSelector((state) => state.auth.user);
  const dispatch = useAppDispatch();
  const { data: postData } = usePostDetail(postId);
  const { data: commentsData } = usePostComments(postId);
  const addComment = useAddComment(postId || 0);
  const deletePost = useDeletePost();
  const { toggleLike } = useLikePost();
  const { toggleSave } = useSavePost();

  const post = postData?.data;
  const comments = commentsData?.data.comments || [];
  const isOwner = user?.id === post?.author.id;

  const handleToggleLike = () => {
    if (post) toggleLike(post.id, post.likedByMe);
  };

  const handleToggleSave = () => {
    if (post) toggleSave(post.id, !!post.savedByMe);
  };

  const handleDelete = () => {
    if (postId) {
      dispatch({ 
        type: 'ui/openConfirmDialog', 
        payload: {
          title: 'Delete Post',
          message: 'Are you sure you want to delete this post? This action cannot be undone.',
          actionType: 'DELETE_POST',
          actionPayload: postId,
        }
      });
      onClose();
    }
  };

  const handleAddComment = () => {
    if (!commentText.trim() || !postId) return;
    addComment.mutate(commentText.trim(), {
      onSuccess: () => setCommentText(''),
    });
  };

  return {
    post,
    comments,
    isOwner,
    commentText,
    setCommentText,
    isDeletePending: deletePost.isPending,
    isCommentPending: addComment.isPending,
    handleToggleLike,
    handleToggleSave,
    handleDelete,
    handleAddComment,
  };
}
