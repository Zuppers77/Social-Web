'use client';

import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { closePostDetail, closeLikesModal } from '@/store/slices/uiSlice';
import PostDetailModal from '@/features/post/components/PostDetailModal';
import LikesModal from '@/features/post/components/LikesModal';

export default function GlobalModals() {
  const dispatch = useAppDispatch();
  const { activePostDetailId, activeLikesModalId } = useAppSelector((state) => state.ui);

  return (
    <>
      <PostDetailModal
        postId={activePostDetailId}
        open={activePostDetailId !== null}
        onClose={() => dispatch(closePostDetail())}
      />
      <LikesModal
        postId={activeLikesModalId}
        open={activeLikesModalId !== null}
        onClose={() => dispatch(closeLikesModal())}
      />
    </>
  );
}
