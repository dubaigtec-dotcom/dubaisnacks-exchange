import { useState, lazy, Suspense } from 'react';
import { Helmet } from '@dr.pogodin/react-helmet';
import WalletProvider from '@/lib/WalletProvider';

// Lazy load — componentes pesados se cargan después del primer render
const Header      = lazy(() => import('@/layouts/parts/Header'));
const Footer      = lazy(() => import('@/layouts/parts/Footer'));
const SwapWidget  = lazy(() => import('@/components/SwapWidget'));
const RoutePanel  = lazy(() => import('@/components/RoutePanel'));
const QuotesPanel = lazy(() => import('@/components/QuotesPanel'));

function HeaderSkeleton() {
  return <div className="sticky top-0 z-50 h-14 border-b border-[#1a1a3e] bg-[#080810]/90 backdrop-blur-md" />;
}

function PanelSkeleton() {
  return <div className="h-64 rounded-2xl border border-[#1a1a3e] bg-[#0d1128] animate-pulse" />;
}

function WidgetSkeleton() {
  return <div className="h-96 w-full max-w-[460px] rounded-2xl border border-[#1a1a3e] bg-[#0d1128] animate-pulse" />;
}

// ─── App interior ──────────────────────────────────────────────────────────────
function ExchangeApp() {
  const [fromToken, setFromToken] = useState<string | null>(null);
  const [toToken,   setToToken]   = useState<string | null>('DST');
  const [fromAmt,   setFromAmt]   = useState('');
  const [toAmt,     setToAmt]     = useState('');

  return (
    <div className="flex min-h-screen flex-col dot-grid">
      <Suspense fallback={<HeaderSkeleton />}>
        <Header />
      </Suspense>

      <main className="flex flex-1 flex-col items-center justify-center px-4 py-8">
        <h1 className="sr-only">DST Exchange — Dubai Snacks Token Swap</h1>

        <div className="w-full max-w-[1200px]">
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1fr_460px_1fr] lg:items-start">

            <Suspense fallback={<PanelSkeleton />}>
              <RoutePanel fromToken={fromToken} toToken={toToken} fromAmt={fromAmt} />
            </Suspense>

            <div className="flex justify-center">
              <Suspense fallback={<WidgetSkeleton />}>
                <SwapWidget
                  fromToken={fromToken}
                  toToken={toToken}
                  fromAmt={fromAmt}
                  toAmt={toAmt}
                  setFromToken={setFromToken}
                  setToToken={setToToken}
                  setFromAmt={setFromAmt}
                  setToAmt={setToAmt}
                />
              </Suspense>
            </div>

            <Suspense fallback={<PanelSkeleton />}>
              <QuotesPanel fromToken={fromToken} toToken={toToken} fromAmt={fromAmt} toAmt={toAmt} />
            </Suspense>
          </div>

          <div className="mt-6 flex justify-center">
            <a
              href="https://li.fi"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-full border border-[#1a1a3e] bg-[#0d1128]/80 px-4 py-1.5 text-xs text-[#8899bb] hover:border-[#00d4ff44] hover:text-white transition-all"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#00d4ff] animate-pulse" />
              Powered by LI.FI · Cross-chain swap aggregator
            </a>
          </div>
        </div>
      </main>

      <Suspense fallback={null}>
        <Footer />
      </Suspense>
    </div>
  );
}

// ─── Página principal ──────────────────────────────────────────────────────────
export default function HomePage() {
  return (
    <>
      <Helmet>
        <title>DST Exchange — Dubai Snacks Token Swap</title>
        <meta name="description" content="Intercambia Dubai Snacks Token (DST) y otros activos cripto en BNB Smart Chain. Impulsado por el agregador cross-chain LI.FI." />
        <link rel="canonical" href="https://exchange.dubaisnacks.io/" />
        <meta property="og:title" content="DST Exchange — Dubai Snacks Token Swap" />
        <meta property="og:description" content="Swap DST en BNB Smart Chain. Powered by LI.FI." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://exchange.dubaisnacks.io/" />
      </Helmet>

      <WalletProvider>
        <ExchangeApp />
      </WalletProvider>
    </>
  );
}
