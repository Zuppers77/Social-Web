"use client";

import { formatRelativeTime } from "@/lib/formatDate";
import { Comment as CommentType } from "@/types/post";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import Link from "next/link";
import { getInitial } from "@/lib/getInitial";
import { Trash2 } from "lucide-react";
import { useAppSelector, useAppDispatch } from "@/store/hooks";
import { openConfirmDialog } from "@/store/slices/uiSlice";

interface CommentItemProps {
  comment: CommentType;
  postId: number;
}

export default function CommentItem({ comment, postId }: CommentItemProps) {
  const user = useAppSelector((state) => state.auth.user);
  const dispatch = useAppDispatch();

  const isOwner = user?.id === comment.author.id;
  return (
    <div className="flex gap-3 py-3 group">
      <Link href={`/profile/${comment.author.username}`} className="shrink-0">
        <Avatar className="w-8 h-8 hover:opacity-80 transition-opacity">
          <AvatarImage
            src={comment.author.avatarUrl || undefined}
            alt={comment.author.username}
          />
          <AvatarFallback>{getInitial(comment.author.name)}</AvatarFallback>
        </Avatar>
      </Link>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <Link
            href={`/profile/${comment.author.username}`}
            className="text-sm font-semibold hover:underline"
          >
            {comment.author.username}
          </Link>
          <span className="text-xs text-muted-foreground">
            {formatRelativeTime(comment.createdAt)}
          </span>
        </div>
        <p className="text-sm mt-0.5">{comment.text}</p>
      </div>
      {isOwner && (
        <button
          onClick={() =>
            dispatch(
              openConfirmDialog({
                title: "Delete Comment",
                message:
                  "Are you sure you want to delete this comment? This action cannot be undone.",
                actionType: "DELETE_COMMENT",
                actionPayload: { commentId: comment.id, postId },
              }),
            )
          }
          className="p-1.5 text-muted-foreground hover:text-destructive transition-colors shrink-0 opacity-0 group-hover:opacity-100"
          title="Hapus komentar"
        >
          <Trash2 size={16} />
        </button>
      )}
    </div>
  );
}
