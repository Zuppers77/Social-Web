'use client';

import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { closeConfirmDialog, clearConfirmDialog } from '@/store/slices/uiSlice';
import { useDeletePost } from '@/features/post/hooks/useDeletePost';
import { useDeleteComment } from '@/features/post/hooks/useDeleteComment';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';

export default function GlobalConfirmDialog() {
  const dispatch = useAppDispatch();
  const { isOpen, title, message, actionType, actionPayload } = useAppSelector((state) => state.ui.confirmDialog);

  const { mutate: deletePost, isPending: isDeletingPost } = useDeletePost();
  
  const commentPostId = actionType === 'DELETE_COMMENT' ? actionPayload.postId : 0;
  const { mutate: deleteComment, isPending: isDeletingComment } = useDeleteComment(commentPostId);

  const handleConfirm = () => {
    if (actionType === 'DELETE_POST') {
      deletePost(actionPayload as number, {
        onSuccess: () => {
          handleClose();
        }
      });
    } else if (actionType === 'DELETE_COMMENT') {
      deleteComment(actionPayload.commentId as number, {
        onSuccess: () => {
          handleClose();
        }
      });
    }
  };

  const handleClose = () => {
    dispatch(closeConfirmDialog());
    setTimeout(() => {
      dispatch(clearConfirmDialog());
    }, 300);
  };

  const isProcessing = isDeletingPost || isDeletingComment;

  return (
    <AlertDialog open={isOpen} onOpenChange={(open) => !open && handleClose()}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>{title}</AlertDialogTitle>
          <AlertDialogDescription>
            {message}
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel disabled={isProcessing}>Cancel</AlertDialogCancel>
          <AlertDialogAction 
            onClick={(e) => {
              e.preventDefault();
              handleConfirm();
            }}
            disabled={isProcessing}
            className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
          >
            {isProcessing ? 'Processing...' : 'Continue'}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
