import AuthGuard from '@/components/layout/AuthGuard';

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <AuthGuard requireAuth={false}>
      <div 
        className="flex min-h-screen flex-1 items-center justify-center p-4 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url('/assets/bg-gradient.webp')` }}
      >
        {children}
      </div>
    </AuthGuard>
  );
}
