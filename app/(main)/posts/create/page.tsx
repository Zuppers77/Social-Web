'use client';

import { useRef, useState, useCallback, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft, CloudUpload, Trash2 } from 'lucide-react';
import Image from 'next/image';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import AuthGuard from '@/components/layout/AuthGuard';
import { useCreatePost } from '@/features/post/hooks/useCreatePost';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { setDraft, clearDraft } from '@/store/slices/draftSlice';
import { dataURLtoFile } from '@/lib/fileUtils';

const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
const ACCEPTED_TYPES = ['image/png', 'image/jpeg', 'image/webp'];

export default function CreatePostPage() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const draft = useAppSelector((state) => state.draft);
  const createPost = useCreatePost();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(draft.imageBase64);
  const [caption, setCaption] = useState(draft.caption);
  const [imageError, setImageError] = useState<string | null>(null);
  const [captionError, setCaptionError] = useState<string | null>(null);
  const [isDragOver, setIsDragOver] = useState(false);

  // Initialize file from base64 if it exists in draft
  useEffect(() => {
    if (draft.imageBase64 && !imageFile) {
      try {
        const file = dataURLtoFile(draft.imageBase64, 'draft-image.jpg');
        setImageFile(file);
      } catch (e) {
        console.error('Failed to restore image from draft', e);
      }
    }
  }, [draft.imageBase64, imageFile]);

  const validateAndSetImage = (file: File) => {
    if (!ACCEPTED_TYPES.includes(file.type)) {
      setImageError('Only PNG, JPG, or WEBP files are allowed');
      return;
    }
    if (file.size > MAX_FILE_SIZE) {
      setImageError('File size must be less than 5MB');
      return;
    }
    setImageError(null);
    setImageFile(file);
    
    // Convert to base64 for persistent draft state
    const reader = new FileReader();
    reader.onload = (e) => {
      const base64 = e.target?.result as string;
      setImagePreview(base64);
      dispatch(setDraft({ imageBase64: base64, caption }));
    };
    reader.readAsDataURL(file);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) validateAndSetImage(file);
  };

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    const file = e.dataTransfer.files?.[0];
    if (file) validateAndSetImage(file);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [caption, dispatch]);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  }, []);

  const handleDragLeave = useCallback(() => {
    setIsDragOver(false);
  }, []);

  const handleCaptionChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const value = e.target.value;
    setCaption(value);
    if (value.trim()) setCaptionError(null);
    // Auto-save to Redux Draft
    dispatch(setDraft({ imageBase64: imagePreview, caption: value }));
  };

  const clearImage = () => {
    setImageFile(null);
    setImagePreview(null);
    setImageError(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
    // Clear image from draft, but keep the caption
    dispatch(setDraft({ imageBase64: null, caption }));
  };

  const changeImage = () => {
    fileInputRef.current?.click();
  };

  const handleSubmit = () => {
    let hasError = false;

    if (!imageFile) {
      setImageError('Please select an image');
      hasError = true;
    }

    if (!caption.trim()) {
      setCaptionError('Caption is required');
      hasError = true;
    }

    if (hasError) return;

    const formData = new FormData();
    formData.append('image', imageFile!);
    if (caption.trim()) formData.append('caption', caption.trim());

    createPost.mutate(formData, {
      onSuccess: () => {
        dispatch(clearDraft());
        router.push('/me');
      },
    });
  };

  return (
    <AuthGuard requireAuth={true}>
      <div className="max-w-xl mx-auto px-4 py-6 pb-24">
        {/* Header */}
        <div className="flex items-center gap-3 mb-8">
          <button onClick={() => router.back()} className="text-neutral-400 hover:text-white transition-colors">
            <ArrowLeft size={22} />
          </button>
          <h1 className="text-lg font-bold text-white">Add Post</h1>
        </div>

        {/* Photo */}
        <div className="mb-6">
          <Label className="text-sm font-semibold text-white mb-2 block">Photo</Label>

          <input
            ref={fileInputRef}
            type="file"
            accept="image/png,image/jpeg,image/webp"
            className="hidden"
            onChange={handleFileChange}
          />

          {!imagePreview ? (
            <div className="flex flex-col">
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                onDrop={handleDrop}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                className={`w-full border-2 border-dashed rounded-2xl p-10 flex flex-col items-center justify-center gap-4 transition-all cursor-pointer bg-neutral-950/50 ${
                  isDragOver
                    ? 'border-primary-300 bg-primary-500/10'
                    : imageError
                    ? 'border-destructive'
                    : 'border-neutral-800 hover:border-neutral-700'
                }`}
              >
                <div className="w-12 h-12 rounded-xl bg-neutral-900 flex items-center justify-center border border-neutral-800">
                  <CloudUpload size={24} className="text-white" />
                </div>
                <div className="flex flex-col items-center gap-1">
                  <p className="text-sm text-neutral-400">
                    <span className="text-primary-300 font-bold">Click to upload</span> or drag and drop
                  </p>
                  <p className="text-xs text-neutral-500 font-medium">PNG or JPG (max. 5mb)</p>
                </div>
              </button>
              {imageError && <p className="text-xs font-medium text-destructive mt-2">{imageError}</p>}
            </div>
          ) : (
            <div className="w-full bg-neutral-950 border border-neutral-800 rounded-xl p-4 pb-12 flex flex-col items-center gap-4">
              <div className="relative w-full aspect-square md:aspect-video rounded-xl overflow-hidden">
                <Image
                  src={imagePreview}
                  alt="Preview"
                  fill
                  className="object-contain"
                  unoptimized
                />
              </div>
              
              <div className="flex items-center justify-center gap-4 w-full">
                <Button 
                  type="button" 
                  variant="outline" 
                  onClick={changeImage}
                  className="flex-1 max-w-[160px] h-11 rounded-xl border-neutral-900 bg-neutral-900/50 text-white hover:bg-neutral-800 hover:text-white transition-colors gap-2"
                >
                  <CloudUpload size={18} />
                  <span>Change Image</span>
                </Button>
                <Button 
                  type="button" 
                  variant="outline" 
                  onClick={clearImage}
                  className="flex-1 max-w-[160px] h-11 rounded-xl border-neutral-900 bg-neutral-900/50 text-destructive hover:bg-neutral-800 hover:text-destructive transition-colors gap-2"
                >
                  <Trash2 size={18} />
                  <span>Delete Image</span>
                </Button>
              </div>
            </div>
          )}
        </div>

        {/* Caption */}
        <div className="mb-8">
          <Label htmlFor="caption" className="text-sm font-semibold text-white mb-2 block">Caption</Label>
          <div className="flex flex-col gap-1.5">
            <Textarea
              id="caption"
              placeholder="Create your caption"
              rows={4}
              value={caption}
              onChange={handleCaptionChange}
              className={`min-h-32 bg-neutral-950 border-neutral-800 rounded-xl px-4 py-3 text-white placeholder:text-neutral-500 focus-visible:border-neutral-600 focus-visible:ring-0 focus-visible:ring-offset-0 transition-colors resize-none ${captionError ? 'border-destructive' : ''}`}
            />
            {captionError && <p className="text-xs font-medium text-destructive mt-2">{captionError}</p>}
          </div>
        </div>

        {/* Share Button */}
        <Button
          className="w-full h-12 bg-primary-300 hover:bg-primary-300/90 text-white font-bold text-base rounded-full transition-all shadow-lg shadow-primary-500/20"
          onClick={handleSubmit}
          disabled={createPost.isPending}
        >
          {createPost.isPending ? 'Sharing...' : 'Share'}
        </Button>
      </div>
    </AuthGuard>
  );
}
