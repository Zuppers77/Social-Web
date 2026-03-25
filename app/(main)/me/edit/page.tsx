'use client';

import { useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Camera } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import Image from 'next/image';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import AuthGuard from '@/components/layout/AuthGuard';
import { useMyProfile } from '@/features/profile/hooks/useMyProfile';
import { useUpdateProfile } from '@/features/profile/hooks/useUpdateProfile';
import { getInitial } from '@/lib/getInitial';

const editProfileSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  username: z.string().min(1, 'Username is required'),
  phone: z.string().optional(),
  bio: z.string().optional(),
});

type EditProfileValues = z.infer<typeof editProfileSchema>;

const INPUT_CLASS =
  'h-12 bg-neutral-950 border-neutral-800 rounded-xl px-4 text-white placeholder:text-neutral-500 focus-visible:border-neutral-600 focus-visible:ring-0 focus-visible:ring-offset-0 transition-colors';

function FormField({
  id,
  label,
  error,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <Label htmlFor={id} className="text-sm font-semibold text-white">
        {label}
      </Label>
      {children}
      {error && <p className="text-xs font-medium text-destructive">{error}</p>}
    </div>
  );
}

export default function EditProfilePage() {
  const router = useRouter();
  const { data: profileData, isLoading } = useMyProfile();
  const updateProfile = useUpdateProfile();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [avatarPreview, setAvatarPreview] = useState<string | null>(null);
  const [avatarFile, setAvatarFile] = useState<File | null>(null);

  const profile = profileData?.data?.profile;

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<EditProfileValues>({
    resolver: zodResolver(editProfileSchema),
    values: profile
      ? {
          name: profile.name,
          username: profile.username,
          phone: profile.phone || '',
          bio: profile.bio || '',
        }
      : undefined,
  });

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setAvatarFile(file);
    setAvatarPreview(URL.createObjectURL(file));
  };

  const onSubmit = (values: EditProfileValues) => {
    const formData = new FormData();
    formData.append('name', values.name);
    formData.append('username', values.username);
    if (values.phone) formData.append('phone', values.phone);
    if (values.bio) formData.append('bio', values.bio);
    if (avatarFile) formData.append('avatar', avatarFile);

    updateProfile.mutate(formData, {
      onSuccess: () => router.push('/me'),
    });
  };

  if (isLoading) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-6">
        <div className="flex items-center gap-3 mb-8">
          <Skeleton className="w-6 h-6 rounded-full bg-neutral-900" />
          <Skeleton className="h-6 w-28 bg-neutral-900" />
        </div>
        
        <div className="flex flex-col md:flex-row gap-8 md:gap-12">
          <div className="flex flex-col items-center gap-3 shrink-0 mx-auto md:mx-0">
            <Skeleton className="w-24 h-24 rounded-full bg-neutral-900" />
            <Skeleton className="h-10 w-36 rounded-full bg-neutral-900" />
          </div>
          <div className="flex-1 space-y-5">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="flex flex-col gap-2">
                <Skeleton className="h-4 w-24 bg-neutral-900" />
                <Skeleton className="h-12 w-full rounded-xl bg-neutral-900" />
              </div>
            ))}
            <Skeleton className="h-12 w-full rounded-full bg-neutral-900 mt-2" />
          </div>
        </div>
      </div>
    );
  }

  if (!profile) return null;

  const displayAvatar = avatarPreview || profile.avatarUrl;

  return (
    <AuthGuard requireAuth={true}>
      <div className="max-w-2xl mx-auto px-4 py-6 pb-24">
        {/* Header */}
        <div className="flex items-center gap-3 mb-8">
          <button
            onClick={() => router.back()}
            className="text-neutral-400 hover:text-white transition-colors"
          >
            <ArrowLeft size={22} />
          </button>
          <h1 className="text-lg font-bold text-white">Edit Profile</h1>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col md:flex-row gap-8 md:gap-12">
          {/* Avatar section */}
          <div className="flex flex-col items-center gap-3 mb-2 shrink-0 md:self-start mx-auto md:mx-0">
            <div className="relative group">
              <div className="w-24 h-24 rounded-full overflow-hidden ring-2 ring-neutral-800">
                {displayAvatar ? (
                  <Image
                    src={displayAvatar}
                    alt={profile.name}
                    width={96}
                    height={96}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full bg-neutral-800 flex items-center justify-center text-3xl font-bold text-white">
                    {getInitial(profile.name)}
                  </div>
                )}
              </div>
              <div
                onClick={() => fileInputRef.current?.click()}
                className="absolute inset-0 rounded-full bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
              >
                <Camera size={22} className="text-white" />
              </div>
            </div>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/png,image/jpeg,image/webp"
              className="hidden"
              onChange={handleAvatarChange}
            />
            <Button
              type="button"
              variant="outline"
              onClick={() => fileInputRef.current?.click()}
              className="h-10 px-6 rounded-full border-neutral-700 bg-transparent text-white hover:bg-neutral-900 font-semibold text-sm"
            >
              Change Photo
            </Button>
          </div>

          {/* Form fields */}
          <div className="flex-1 flex flex-col gap-6">
            <FormField id="name" label="Name" error={errors.name?.message}>
              <Input
                id="name"
                placeholder="Enter your name"
                className={`${INPUT_CLASS} ${errors.name ? 'border-destructive' : ''}`}
                {...register('name')}
              />
            </FormField>

            <FormField id="username" label="Username" error={errors.username?.message}>
              <Input
                id="username"
                placeholder="Enter your username"
                className={`${INPUT_CLASS} ${errors.username ? 'border-destructive' : ''}`}
                {...register('username')}
              />
            </FormField>

            <FormField id="email" label="Email">
              <Input
                id="email"
                value={profile.email}
                disabled
                className={`${INPUT_CLASS} opacity-50 cursor-not-allowed`}
              />
            </FormField>

            <FormField id="phone" label="Number Phone">
              <Input
                id="phone"
                placeholder="Enter your phone number"
                className={INPUT_CLASS}
                {...register('phone')}
              />
            </FormField>

            <FormField id="bio" label="Bio">
              <Textarea
                id="bio"
                placeholder="Create your bio"
                rows={4}
                className="min-h-24 bg-neutral-950 border-neutral-800 rounded-xl px-4 py-3 text-white placeholder:text-neutral-500 focus-visible:border-neutral-600 focus-visible:ring-0 focus-visible:ring-offset-0 transition-colors resize-none"
                {...register('bio')}
              />
            </FormField>

            <Button
              type="submit"
              disabled={updateProfile.isPending}
              className="w-full h-12 rounded-full bg-primary-300 hover:bg-primary-300/90 text-white font-bold text-base mt-2"
            >
              {updateProfile.isPending ? 'Saving...' : 'Save Changes'}
            </Button>
          </div>
        </form>
      </div>
    </AuthGuard>
  );
}
