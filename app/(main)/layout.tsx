import Header from '@/components/layout/Header';
import BottomNav from '@/components/layout/BottomNav';

export default function MainLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header />
      <main className="flex-1 pb-16 max-w-4xl mx-auto w-full px-4">
        {children}
      </main>
      <BottomNav />
    </>
  );
}
