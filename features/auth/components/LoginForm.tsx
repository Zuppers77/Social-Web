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
import { loginSchema, LoginFormValues } from '../schemas/authSchema';
import { useLogin } from '../hooks/useLogin';

export default function LoginForm() {
  const [showPassword, setShowPassword] = useState(false);
  const login = useLogin();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = (data: LoginFormValues) => {
    login.mutate(data);
  };

  return (
    <div className="w-full max-w-[446px] mx-auto bg-black/20 backdrop-blur-2xl border border-neutral-900 rounded-2xl p-8 flex flex-col gap-8 shadow-2xl">
      <div className="flex flex-col items-center gap-4">
        <BrandLogo />
        <h1 className="text-display-xs font-bold">Welcome Back!</h1>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5">
        <div className="flex flex-col">
          <Label htmlFor="email" className="text-sm font-bold">Email</Label>
          <Input
            id="email"
            type="email"
            placeholder="Enter your email"
            className={`h-12 bg-neutral-950 border-neutral-800 rounded-xl px-4 ${errors.email ? 'border-destructive focus-visible:ring-destructive' : ''}`}
            {...register('email')}
          />
          {errors.email && (
            <p className="text-xs font-medium text-destructive">{errors.email.message}</p>
          )}
        </div>

        <div className="flex flex-col">
          <Label htmlFor="password" className="text-sm font-bold">Password</Label>
          <div className="relative">
            <Input
              id="password"
              type={showPassword ? 'text' : 'password'}
              placeholder="Enter your password"
              className={`h-12 bg-neutral-950 border-neutral-800 rounded-xl px-4 ${errors.password ? 'border-destructive focus-visible:ring-destructive' : ''}`}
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
          {errors.password && (
            <p className="text-xs font-medium text-destructive">{errors.password.message}</p>
          )}
        </div>

        <Button 
          type="submit" 
          className="bg-primary-300 w-full h-12 rounded-full font-bold text-base mt-2" 
          disabled={login.isPending}
        >
          {login.isPending ? 'Loading...' : 'Login'}
        </Button>
      </form>

      <p className="text-center text-md font-semibold mt-1">
        Don&apos;t have an account?{' '}
        <Link href="/register" className="text-primary-200 hover:text-primary-300 transition-colors">
          Register
        </Link>
      </p>
    </div>
  );
}
