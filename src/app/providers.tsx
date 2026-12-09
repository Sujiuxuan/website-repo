'use client';

import { ReactNode } from 'react';
import { ThemeProvider } from '@/lib/theme.tsx';

export function Providers({ children }: { children: ReactNode }) {
  return <ThemeProvider>{children}</ThemeProvider>;
}