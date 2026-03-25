'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import Link from 'next/link';
import BrandLogo from '@/components/shared/BrandLogo';
import { Eye, EyeOff } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { registerSchema, RegisterFormValues } from '../schemas/authSchema';
import { useRegister } from '../hooks/useRegister';

export default function RegisterForm() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const registerMutation = useRegister();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
  });

  const onSubmit = (data: RegisterFormValues) => {
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { confirmPassword, ...payload } = data;
    registerMutation.mutate(payload);
  };

  return (
    <div className="w-full max-w-[523px] mx-auto bg-black/20 backdrop-blur-2xl border border-neutral-900 rounded-2xl p-8 flex flex-col gap-8 shadow-2xl my-8">
      <div className="flex flex-col items-center gap-4">
        <BrandLogo />
        <h1 className="text-display-xs font-bold">Register</h1>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5">
        <div className="flex flex-col">
          <Label htmlFor="name" className="text-sm font-bold">Name</Label>
          <Input 
            id="name" 
            placeholder="Enter your name" 
            className={`h-12 bg-neutral-950 border-neutral-800 rounded-xl px-4 ${errors.name ? 'border-destructive focus-visible:ring-destructive' : ''}`}
            {...register('name')} 
          />
          {errors.name && <p className="text-xs font-medium text-destructive">{errors.name.message}</p>}
        </div>

        <div className="flex flex-col">
          <Label htmlFor="username" className="text-sm font-bold">Username</Label>
          <Input 
            id="username" 
            placeholder="Enter your username" 
            className={`h-12 bg-neutral-950 border-neutral-800 rounded-xl px-4 ${errors.username ? 'border-destructive focus-visible:ring-destructive' : ''}`}
            {...register('username')} 
          />
          {errors.username && <p className="text-xs font-medium text-destructive">{errors.username.message}</p>}
        </div>

        <div className="flex flex-col">
          <Label htmlFor="email" className="text-sm font-bold">Email</Label>
          <Input 
            id="email" 
            type="email" 
            placeholder="Enter your email" 
            className={`h-12 bg-neutral-950 border-neutral-800 rounded-xl px-4 ${errors.email ? 'border-destructive focus-visible:ring-destructive' : ''}`}
            {...register('email')} 
          />
          {errors.email && <p className="text-xs font-medium text-destructive">{errors.email.message}</p>}
        </div>

        <div className="flex flex-col">
          <Label htmlFor="phone" className="text-sm font-bold">Number Phone</Label>
          <Input 
            id="phone" 
            placeholder="Enter your number phone" 
            className={`h-12 bg-neutral-950 border-neutral-800 rounded-xl px-4 ${errors.phone ? 'border-destructive focus-visible:ring-destructive' : ''}`}
            {...register('phone')} 
          />
          {errors.phone && <p className="text-xs font-medium text-destructive">{errors.phone.message}</p>}
        </div>

        <div className="flex flex-col">
          <Label htmlFor="password" className="text-sm font-bold">Password</Label>
          <div className="relative">
            <Input
              id="password"
              type={showPassword ? 'text' : 'password'}
              placeholder="Enter your password"
              className={`h-12 bg-neutral-950 border-neutral-800 rounded-xl px-4 pr-12 ${errors.password ? 'border-destructive focus-visible:ring-destructive' : ''}`}
              {...register('password')}
            />
            <button
              type="button"
              className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
          {errors.password && <p className="text-xs font-medium text-destructive">{errors.password.message}</p>}
        </div>

        <div className="flex flex-col">
          <Label htmlFor="confirmPassword" className="text-sm font-bold">Confirm Password</Label>
          <div className="relative">
            <Input
              id="confirmPassword"
              type={showConfirmPassword ? 'text' : 'password'}
              placeholder="Enter your confirm password"
              className={`h-12 bg-neutral-950 border-neutral-800 rounded-xl px-4 pr-12 ${errors.confirmPassword ? 'border-destructive focus-visible:ring-destructive' : ''}`}
              {...register('confirmPassword')}
            />
            <button
              type="button"
              className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
            >
              {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
          {errors.confirmPassword && <p className="text-xs font-medium text-destructive">{errors.confirmPassword.message}</p>}
        </div>

        <Button 
          type="submit" 
          className="bg-primary-300 w-full h-12 rounded-full font-bold text-base mt-2" 
          disabled={registerMutation.isPending}
        >
          {registerMutation.isPending ? 'Loading...' : 'Submit'}
        </Button>
      </form>

      <p className="text-center text-md font-semibold mt-1">
        Already have an account?{' '}
        <Link href="/login" className="text-primary-200 hover:text-primary-300 transition-colors">
          Log in
        </Link>
      </p>
    </div>
  );
}
