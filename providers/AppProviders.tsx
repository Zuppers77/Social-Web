'use client';

import { Provider } from 'react-redux';
import { QueryClientProvider } from '@tanstack/react-query';
import { store } from '@/store/store';
import { queryClient } from '@/lib/queryClient';
import AuthHydrator from './AuthHydrator';
import GlobalModals from '@/components/providers/GlobalModals';
import GlobalConfirmDialog from '@/components/providers/GlobalConfirmDialog';
import { Toaster } from '@/components/ui/sonner';

export default function AppProviders({ children }: { children: React.ReactNode }) {
  return (
    <Provider store={store}>
      <QueryClientProvider client={queryClient}>
        <AuthHydrator>
          {children}
          <GlobalModals />
          <GlobalConfirmDialog />
          <Toaster position="top-right" richColors />
        </AuthHydrator>
      </QueryClientProvider>
    </Provider>
  );
}
