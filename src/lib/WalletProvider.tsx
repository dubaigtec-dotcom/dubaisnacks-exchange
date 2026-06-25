/**
 * WalletProvider — wagmi + RainbowKit
 *
 * Project ID resolution order:
 *  1. window.__WC_PROJECT_ID__  (injected server-side in GoDaddy/Express)
 *  2. import.meta.env.VITE_WALLETCONNECT_PROJECT_ID  (Vercel env var, build-time)
 *  3. /api/config/walletconnect  (runtime API fallback for dev)
 */
import { useState, useEffect, useMemo, type ReactNode } from 'react';
import { WagmiProvider } from 'wagmi';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { RainbowKitProvider, darkTheme } from '@rainbow-me/rainbowkit';
import { createWagmiConfig } from '@/lib/wagmi-config';
import '@rainbow-me/rainbowkit/styles.css';

const queryClient = new QueryClient({
  defaultOptions: { queries: { retry: 1, staleTime: 30_000 } },
});

function getProjectId(): string {
  // 1. Server-injected (GoDaddy/Express SSR)
  if (typeof window !== 'undefined') {
    const w = window as unknown as { __WC_PROJECT_ID__?: string };
    if (w.__WC_PROJECT_ID__) return w.__WC_PROJECT_ID__;
  }
  // 2. Vercel build-time env var (VITE_ prefix exposes it to the client bundle)
  if (import.meta.env.VITE_WALLETCONNECT_PROJECT_ID) {
    return import.meta.env.VITE_WALLETCONNECT_PROJECT_ID as string;
  }
  return '';
}

export default function WalletProvider({ children }: { children: ReactNode }) {
  const [projectId, setProjectId] = useState<string>(() => getProjectId());
  const [ready, setReady] = useState(() => !!getProjectId());

  useEffect(() => {
    if (ready) return;
    // Fallback: fetch from API (dev server or GoDaddy runtime)
    fetch('/api/config/walletconnect')
      .then(r => r.json())
      .then(({ projectId: id }: { projectId: string }) => {
        if (id) setProjectId(id);
        setReady(true);
      })
      .catch(() => setReady(true));
  }, [ready]);

  const wagmiConfig = useMemo(() => {
    if (!ready || !projectId) return null;
    return createWagmiConfig(projectId);
  }, [ready, projectId]);

  if (!wagmiConfig) {
    return (
      <div className="flex min-h-screen items-center justify-center dot-grid">
        <div className="flex flex-col items-center gap-3">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-[#00d4ff] border-t-transparent" />
          <span className="text-xs text-[#8899bb]">Loading wallets...</span>
        </div>
      </div>
    );
  }

  return (
    <WagmiProvider config={wagmiConfig}>
      <QueryClientProvider client={queryClient}>
        <RainbowKitProvider
          theme={darkTheme({
            accentColor: '#00d4ff',
            accentColorForeground: '#080810',
            borderRadius: 'large',
            fontStack: 'system',
            overlayBlur: 'small',
          })}
          appInfo={{
            appName: 'DST Exchange',
            learnMoreUrl: 'https://dubaisnacks.io',
          }}
        >
          {children}
        </RainbowKitProvider>
      </QueryClientProvider>
    </WagmiProvider>
  );
}
