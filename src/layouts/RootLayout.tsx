import { Helmet } from '@dr.pogodin/react-helmet';
import { type ReactElement } from 'react';
import { ScrollRestoration } from 'react-router-dom';
import Website from '@/layouts/Website';

/**
 * Root layout — single-page exchange app.
 * Header and footer are rendered inside the page (within WagmiProvider context).
 */
interface RootLayoutProps {
  children: ReactElement;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <Website>
      <Helmet>
        <title>DST Exchange — Dubai Snacks Token Swap</title>
        <meta name="description" content="Swap Dubai Snacks Token (DST) and other crypto assets on BNB Smart Chain. Powered by LI.FI." />
      </Helmet>
      <ScrollRestoration />
      {children}
    </Website>
  );
}
