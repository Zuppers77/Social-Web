"use client";

import Image from "next/image";
import {
  X,
  MessageCircle,
  Trash2,
  Heart,
  Send,
  Bookmark,
  BookmarkCheck,
  MoreHorizontal,
  Smile,
} from "lucide-react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Drawer, DrawerContent, DrawerTitle } from "@/components/ui/drawer";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ScrollArea } from "@/components/ui/scroll-area";
import { getInitial } from "@/lib/getInitial";
import { Input } from "@/components/ui/input";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { formatRelativeTime } from "@/lib/formatDate";
import { usePostDetailLogic } from "../hooks/usePostDetailLogic";
import CommentItem from "./CommentItem";
import { useState, useRef, useEffect } from "react";

const QUICK_EMOJIS = [
  "😀",
  "😅",
  "🥰",
  "😇",
  "🙂",
  "😋",
  "🤪",
  "🤐",
  "😏",
  "🤗",
  "😪",
  "🙄",
  "🤫",
  "😴",
  "🥵",
  "😫",
  "😭",
  "😱",
];

interface PostDetailModalProps {
  postId: number | null;
  open: boolean;
  onClose: () => void;
}

export default function PostDetailModal({
  postId,
  open,
  onClose,
}: PostDetailModalProps) {
  const isDesktop = useMediaQuery("(min-width: 768px)");
  const [showEmojis, setShowEmojis] = useState(false);
  const emojiRef = useRef<HTMLDivElement>(null);

  // Close emoji picker when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        emojiRef.current &&
        !emojiRef.current.contains(event.target as Node)
      ) {
        setShowEmojis(false);
      }
    }

    if (showEmojis) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [showEmojis]);

  const {
    post,
    comments,
    isOwner,
    commentText,
    setCommentText,
    isDeletePending,
    isCommentPending,
    handleToggleLike,
    handleToggleSave,
    handleDelete,
    handleAddComment,
  } = usePostDetailLogic(postId, onClose);

  const CommentsList = (
    <div className="flex-1 min-h-0 overflow-hidden">
      <ScrollArea className="h-full px-6">
        {comments.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 opacity-80">
            <p className="text-lg font-bold text-white mb-1">No Comments yet</p>
            <p className="text-sm text-neutral-400">Start the conversation</p>
          </div>
        ) : (
          <div className="divide-y divide-neutral-900 pb-2">
            {comments.map((comment) => (
              <CommentItem
                key={comment.id}
                comment={comment}
                postId={postId!}
              />
            ))}
          </div>
        )}
      </ScrollArea>
    </div>
  );

  const CommentInput = (
    <div
      className="p-6 pt-2 pb-4 md:pb-6 bg-neutral-950 relative"
      ref={emojiRef}
    >
      {/* Emoji Picker Popup */}
      {showEmojis && (
        <div className="absolute bottom-full left-6 mb-2 bg-neutral-950 border border-neutral-800 rounded-[18px] p-4 shadow-2xl z-50">
          <div className="grid grid-cols-6 gap-x-2 gap-y-2">
            {QUICK_EMOJIS.map((emoji, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setCommentText((prev: string) => prev + emoji)}
                className="text-xl hover:scale-110 active:scale-95 transition-transform"
              >
                {emoji}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="flex items-center gap-3">
        <button
          onClick={() => setShowEmojis(!showEmojis)}
          className={`flex items-center justify-center w-12 h-12 rounded-[14px] border transition-colors shrink-0 ${showEmojis ? "bg-neutral-900 border-neutral-700" : "bg-neutral-950 border-neutral-800 hover:bg-neutral-900"}`}
        >
          <Smile className="text-white" size={24} />
        </button>
        <div className="flex-1 flex items-center border border-neutral-800 bg-neutral-950 rounded-[14px] px-4 h-12 focus-within:border-neutral-600 transition-colors shrink-0">
          <Input
            placeholder="Add Comment"
            value={commentText}
            onChange={(e) => setCommentText(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleAddComment()}
            className="flex-1 border-0 focus-visible:ring-0 px-0 shadow-none bg-transparent h-full text-sm min-w-0"
          />
          <button
            onClick={handleAddComment}
            disabled={!commentText.trim() || isCommentPending}
            className="text-primary-300 font-bold ml-3 shrink-0 disabled:opacity-50 hover:text-primary-400 transition-colors tracking-wide"
          >
            Post
          </button>
        </div>
      </div>
    </div>
  );

  if (isDesktop) {
    return (
      <Dialog open={open} onOpenChange={(v) => !v && onClose()}>
        <DialogContent
          className="max-w-6xl w-[95vw] p-0 gap-0 max-h-[90vh] bg-transparent border-none shadow-none"
          aria-describedby={undefined}
          showCloseButton={false}
        >
          <DialogTitle className="sr-only">Post Detail</DialogTitle>
          {/* Floating close button */}
          <button
            onClick={onClose}
            className="absolute -top-10 right-0 text-white hover:text-neutral-300 transition-colors p-1 z-50"
          >
            <X size={24} />
          </button>

          {post && (
            <div className="flex flex-col md:flex-row md:h-[85vh] max-h-[800px] bg-neutral-950 border border-neutral-900 rounded-2xl overflow-hidden shadow-2xl">
              {/* Image side */}
              <div className="relative w-full md:w-[55%] aspect-square md:aspect-auto bg-black shrink-0 border-r border-neutral-900">
                <Image
                  src={post.imageUrl}
                  alt={post.caption || "Post image"}
                  fill
                  priority
                  className="object-contain"
                  sizes="(max-width: 768px) 100vw, 60vw"
                />
              </div>

              {/* Detail side */}
              <div className="flex flex-col w-full md:w-[45%] h-full min-h-0 overflow-hidden bg-neutral-950">
                {/* Author header */}
                <div className="p-6 pb-2 shrink-0">
                  <div className="flex items-start justify-between">
                    <div className="flex gap-3.5 items-center">
                      <Avatar className="w-11 h-11">
                        <AvatarImage
                          src={post.author.avatarUrl || undefined}
                          alt={post.author.username}
                        />
                        <AvatarFallback>
                          {getInitial(post.author.name)}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex flex-col">
                        <span className="text-md font-bold text-white">
                          {post.author.name}
                        </span>
                        <span className="text-xs text-neutral-400 mt-0.5 leading-none">
                          {formatRelativeTime(post.createdAt)}
                        </span>
                      </div>
                    </div>
                    {isOwner && (
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <button
                            className="text-neutral-400 hover:text-white transition-colors p-1"
                            title="More options"
                          >
                            <MoreHorizontal size={20} />
                          </button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="w-[140px]">
                          <DropdownMenuItem
                            onClick={handleDelete}
                            disabled={isDeletePending}
                            variant="destructive"
                            className="cursor-pointer"
                          >
                            <Trash2 size={16} className="mr-2" />
                            Delete Post
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    )}
                  </div>
                  {/* Caption */}
                  {post.caption && (
                    <div className="mt-4 text-sm text-neutral-200 leading-relaxed tracking-wide">
                      <p>{post.caption}</p>
                    </div>
                  )}
                  {/* Comments Subheader */}
                  <div className="mt-6 font-bold text-white text-md tracking-tight">
                    Comments
                  </div>
                </div>

                {/* Comments List */}
                {CommentsList}

                {/* Bottom section */}
                <div className="shrink-0 border-t border-neutral-900">
                  {/* Actions & Stats */}
                  <div className="flex items-center justify-between px-6 py-4">
                    <div className="flex items-center gap-5">
                      <button
                        onClick={handleToggleLike}
                        className="flex items-center gap-2 text-sm font-semibold transition-colors disabled:opacity-50"
                      >
                        <Heart
                          size={24}
                          className={`transition-transform ${post.likedByMe ? "fill-red-500 text-red-500 scale-110" : "text-white hover:text-red-500"}`}
                        />
                        <span className="text-sm">{post.likeCount}</span>
                      </button>
                      <div className="flex items-center gap-2 text-sm font-semibold">
                        <MessageCircle size={24} className="text-white" />
                        <span className="text-sm">{post.commentCount}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm font-semibold">
                        <Send size={24} className="text-white" />
                        <span className="text-sm">{post.commentCount}</span>
                      </div>
                    </div>
                    <button
                      onClick={handleToggleSave}
                      className="text-neutral-400 hover:text-white transition-colors"
                    >
                      {post.savedByMe ? (
                        <BookmarkCheck
                          size={26}
                          className="fill-white text-white"
                        />
                      ) : (
                        <Bookmark size={26} className="text-white" />
                      )}
                    </button>
                  </div>

                  {/* Add comment form */}
                  {CommentInput}
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    );
  }

  return (
    <Drawer open={open} onOpenChange={(v) => !v && onClose()}>
      <DrawerContent className="bg-neutral-950 border-neutral-900 rounded-t-2xl max-h-[85vh] flex flex-col">
        {/* Floating Close Button */}
        <button
          onClick={onClose}
          className="absolute -top-12 right-4 text-white hover:text-neutral-300 transition-colors p-2"
        >
          <X size={24} />
        </button>

        <div className="flex items-center p-6 pb-2 shrink-0">
          <DrawerTitle className="text-xl font-bold tracking-tight text-white">
            Comments
          </DrawerTitle>
        </div>

        {CommentsList}

        <div className="shrink-0">{CommentInput}</div>
      </DrawerContent>
    </Drawer>
  );
}
