import { useState, useCallback, type Dispatch, type SetStateAction } from 'react';
import { ArrowUpDown, Settings, ChevronRight, Wallet, TrendingUp, ChevronLeft } from 'lucide-react';
import { useAccount } from 'wagmi';
import { TOKENS, TRENDING_TOKENS } from '@/lib/tokens';

// ─── Token selector modal ──────────────────────────────────────────────────────
function TokenModal({ onSelect, onClose }: { onSelect: (sym: string) => void; onClose: () => void }) {
  const [q, setQ] = useState('');
  const filtered = Object.keys(TOKENS).filter(k =>
    k.toLowerCase().includes(q.toLowerCase()) ||
    TOKENS[k].name.toLowerCase().includes(q.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-[300] flex items-center justify-center p-4" onClick={onClose}>
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" />
      <div
        className="relative w-full max-w-sm rounded-2xl border border-[#1a1a3e] bg-[#0d1128] p-5 shadow-2xl fade-in"
        onClick={e => e.stopPropagation()}
      >
        <div className="mb-4 flex items-center justify-between">
          <h3 className="font-bold text-white">Select Token</h3>
          <button onClick={onClose} className="text-[#8899bb] hover:text-white text-xl leading-none">×</button>
        </div>
        <input
          autoFocus
          type="text"
          value={q}
          onChange={e => setQ(e.target.value)}
          placeholder="Search name or paste address"
          className="mb-3 w-full rounded-xl border border-[#1a1a3e] bg-[#0a0a1a] px-4 py-2.5 text-sm text-white placeholder-[#8899bb] outline-none focus:border-[#00d4ff44]"
        />
        <div className="flex flex-col gap-1 max-h-72 overflow-y-auto">
          {filtered.map(sym => (
            <button
              key={sym}
              onClick={() => { onSelect(sym); onClose(); }}
              className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-left hover:bg-[#1a1a3e] transition-colors"
            >
              <img
                src={TOKENS[sym].logo}
                alt={sym}
                className="h-8 w-8 rounded-full object-contain bg-[#1a1a3e]"
                onError={e => { (e.target as HTMLImageElement).src = '/assets/images/ba7b4a090294a652e4016ad3eac45a32.png'; }}
              />
              <div>
                <div className="text-sm font-semibold text-white">{sym}</div>
                <div className="text-xs text-[#8899bb]">{TOKENS[sym].name}</div>
              </div>
              <div className="ml-auto text-xs text-[#8899bb]">${TOKENS[sym].price.toLocaleString()}</div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── Props ─────────────────────────────────────────────────────────────────────
interface SwapWidgetProps {
  fromToken: string | null;
  toToken: string | null;
  fromAmt: string;
  toAmt: string;
  setFromToken: Dispatch<SetStateAction<string | null>>;
  setToToken: Dispatch<SetStateAction<string | null>>;
  setFromAmt: Dispatch<SetStateAction<string>>;
  setToAmt: Dispatch<SetStateAction<string>>;
}

// ─── Main swap widget ──────────────────────────────────────────────────────────
export default function SwapWidget({
  fromToken, toToken, fromAmt, toAmt,
  setFromToken, setToToken, setFromAmt, setToAmt,
}: SwapWidgetProps) {
  const { isConnected, address } = useAccount();
  const primaryAddress = address ?? '';

  const [slippage,     setSlippage]     = useState('Auto');
  const [showSettings, setShowSettings] = useState(false);
  const [tokenModal,   setTokenModal]   = useState<'from' | 'to' | null>(null);
  const [trendIdx,     setTrendIdx]     = useState(0);

  const computeOut = useCallback((val: string, from: string | null, to: string | null) => {
    if (!val || !from || !to) return '';
    const f = TOKENS[from]?.price ?? 0;
    const t = TOKENS[to]?.price ?? 0;
    if (!t) return '';
    const out = (parseFloat(val) * f) / t;
    return isNaN(out) ? '' : out.toFixed(6);
  }, []);

  const handleFromChange = (v: string) => {
    setFromAmt(v);
    setToAmt(computeOut(v, fromToken, toToken));
  };

  const handleSwapTokens = () => {
    const prevFrom = fromToken;
    const prevTo   = toToken;
    const prevFromAmt = fromAmt;
    const prevToAmt   = toAmt;
    setFromToken(prevTo);
    setToToken(prevFrom);
    setFromAmt(prevToAmt);
    setToAmt(prevFromAmt);
  };

  const visibleTrending = TRENDING_TOKENS.slice(trendIdx, trendIdx + 4);

  const TokenButton = ({ sym, onClick }: { sym: string | null; onClick: () => void }) => (
    <button
      onClick={onClick}
      className="flex items-center gap-2 rounded-xl border border-[#1a1a3e] bg-[#0a0a1a] px-3 py-2 text-sm font-semibold text-white transition-all hover:border-[#00d4ff44] hover:bg-[#111830] shrink-0"
    >
      {sym ? (
        <>
          <img
            src={TOKENS[sym]?.logo}
            alt={sym}
            className="h-5 w-5 rounded-full object-contain"
            onError={e => { (e.target as HTMLImageElement).src = '/assets/images/ba7b4a090294a652e4016ad3eac45a32.png'; }}
          />
          <span>{sym}</span>
        </>
      ) : (
        <span className="text-[#8899bb]">Select Token</span>
      )}
      <ChevronRight size={14} className="text-[#8899bb]" />
    </button>
  );

  return (
    <>
      <div className="flex w-full max-w-[460px] flex-col rounded-2xl border border-[#1a1a3e] bg-[#0d1128] shadow-2xl">

        {/* Trending bar */}
        <div className="flex items-center gap-2 border-b border-[#1a1a3e] px-4 py-2.5">
          <TrendingUp size={13} className="text-[#00d4ff] shrink-0" />
          <span className="text-xs font-medium text-[#8899bb] shrink-0">Trending</span>
          <div className="flex items-center gap-1 overflow-hidden flex-1">
            {visibleTrending.map(sym => (
              <button
                key={sym}
                onClick={() => setFromToken(sym)}
                className="flex items-center gap-1.5 rounded-lg border border-[#1a1a3e] bg-[#0a0a1a] px-2.5 py-1 text-xs font-medium text-white hover:border-[#00d4ff44] transition-colors shrink-0"
              >
                <img
                  src={TOKENS[sym]?.logo}
                  alt={sym}
                  className="h-4 w-4 rounded-full object-contain"
                  onError={e => { (e.target as HTMLImageElement).src = '/assets/images/ba7b4a090294a652e4016ad3eac45a32.png'; }}
                />
                {sym}
              </button>
            ))}
          </div>
          <div className="flex gap-1 shrink-0">
            <button
              onClick={() => setTrendIdx(Math.max(0, trendIdx - 1))}
              disabled={trendIdx === 0}
              className="rounded p-0.5 text-[#8899bb] hover:text-white disabled:opacity-30 transition-colors"
            >
              <ChevronLeft size={14} />
            </button>
            <button
              onClick={() => setTrendIdx(Math.min(TRENDING_TOKENS.length - 4, trendIdx + 1))}
              disabled={trendIdx >= TRENDING_TOKENS.length - 4}
              className="rounded p-0.5 text-[#8899bb] hover:text-white disabled:opacity-30 transition-colors"
            >
              <ChevronRight size={14} />
            </button>
          </div>
        </div>

        {/* Swap header */}
        <div className="flex items-center justify-between px-4 pt-4 pb-2">
          <span className="text-base font-bold text-white">Swap</span>
          <div className="relative">
            <button
              onClick={() => setShowSettings(s => !s)}
              className="flex items-center gap-1.5 rounded-lg border border-[#1a1a3e] bg-[#0a0a1a] px-2.5 py-1.5 text-xs text-[#8899bb] hover:border-[#00d4ff44] hover:text-white transition-all"
            >
              <Settings size={12} />
              {slippage}
            </button>
            {showSettings && (
              <>
                <div className="fixed inset-0 z-40" onClick={() => setShowSettings(false)} />
                <div className="absolute right-0 top-full z-50 mt-2 w-56 rounded-xl border border-[#1a1a3e] bg-[#0d1128] p-4 shadow-2xl fade-in">
                  <p className="mb-2 text-xs font-semibold text-white">Slippage Tolerance</p>
                  <div className="flex gap-2">
                    {['Auto', '0.5%', '1%', '3%'].map(s => (
                      <button
                        key={s}
                        onClick={() => { setSlippage(s); setShowSettings(false); }}
                        className={`flex-1 rounded-lg py-1.5 text-xs font-medium transition-colors ${
                          slippage === s
                            ? 'bg-[#00d4ff] text-[#080810]'
                            : 'border border-[#1a1a3e] text-[#8899bb] hover:text-white'
                        }`}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
              </>
            )}
          </div>
        </div>

        {/* Pay panel */}
        <div className="mx-4 rounded-xl border border-[#1a1a3e] bg-[#0a0a1a] p-4">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-xs text-[#8899bb]">Pay</span>
            <button className="flex items-center gap-1 text-xs text-[#00d4ff] hover:text-[#00bfe8] transition-colors">
              <Wallet size={11} />
              {primaryAddress ? `${primaryAddress.slice(0,6)}...${primaryAddress.slice(-4)}` : 'Select wallet'}
            </button>
          </div>
          <div className="flex items-center gap-3">
            <input
              type="number"
              value={fromAmt}
              onChange={e => handleFromChange(e.target.value)}
              placeholder="0.00"
              className="flex-1 bg-transparent text-3xl font-bold text-white outline-none placeholder-[#2a3050] min-w-0"
            />
            <TokenButton sym={fromToken} onClick={() => setTokenModal('from')} />
          </div>
          {fromToken && fromAmt && (
            <div className="mt-1.5 text-xs text-[#8899bb]">
              ≈ ${(parseFloat(fromAmt) * (TOKENS[fromToken]?.price ?? 0)).toLocaleString(undefined, { maximumFractionDigits: 2 })}
            </div>
          )}
        </div>

        {/* Swap direction button */}
        <div className="flex justify-center py-1 relative z-10">
          <button
            onClick={handleSwapTokens}
            className="flex h-8 w-8 items-center justify-center rounded-xl border border-[#1a1a3e] bg-[#0d1128] text-[#8899bb] transition-all hover:border-[#00d4ff44] hover:text-[#00d4ff] hover:rotate-180 duration-300"
          >
            <ArrowUpDown size={14} />
          </button>
        </div>

        {/* Receive panel */}
        <div className="mx-4 rounded-xl border border-[#1a1a3e] bg-[#0a0a1a] p-4">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-xs text-[#8899bb]">Receive</span>
            <button className="flex items-center gap-1 text-xs text-[#00d4ff] hover:text-[#00bfe8] transition-colors">
              <Wallet size={11} />
              Select wallet
            </button>
          </div>
          <div className="flex items-center gap-3">
            <input
              type="number"
              value={toAmt}
              readOnly
              placeholder="0.00"
              className="flex-1 bg-transparent text-3xl font-bold text-white outline-none placeholder-[#2a3050] min-w-0 cursor-default"
            />
            <TokenButton sym={toToken} onClick={() => setTokenModal('to')} />
          </div>
          {toToken && toAmt && (
            <div className="mt-1.5 text-xs text-[#8899bb]">
              ≈ ${(parseFloat(toAmt) * (TOKENS[toToken]?.price ?? 0)).toLocaleString(undefined, { maximumFractionDigits: 2 })}
            </div>
          )}
        </div>

        {/* Route summary (when tokens selected) */}
        {fromToken && toToken && fromAmt && parseFloat(fromAmt) > 0 && (
          <div className="mx-4 mt-3 rounded-xl border border-[#1a1a3e] bg-[#0a0a1a] px-4 py-3 fade-in">
            <div className="flex items-center justify-between text-xs">
              <span className="text-[#8899bb]">Rate</span>
              <span className="text-white">
                1 {fromToken} = {((TOKENS[fromToken]?.price ?? 0) / (TOKENS[toToken]?.price ?? 1)).toFixed(6)} {toToken}
              </span>
            </div>
            <div className="mt-1.5 flex items-center justify-between text-xs">
              <span className="text-[#8899bb]">Route</span>
              <span className="text-[#00d4ff]">LI.FI · Best Price</span>
            </div>
            <div className="mt-1.5 flex items-center justify-between text-xs">
              <span className="text-[#8899bb]">Slippage</span>
              <span className="text-white">{slippage}</span>
            </div>
          </div>
        )}

        {/* CTA button */}
        <div className="p-4">
          {!isConnected ? (
            <button
              className="w-full rounded-xl bg-[#00d4ff] py-3.5 text-sm font-bold text-[#080810] transition-all hover:bg-[#00bfe8] hover:shadow-[0_0_20px_rgba(0,212,255,0.4)] active:scale-[0.98]"
              onClick={() => window.dispatchEvent(new CustomEvent('open-wallet-modal'))}
            >
              Connect Wallet
            </button>
          ) : !fromToken || !toToken ? (
            <button disabled className="w-full rounded-xl bg-[#1a1a3e] py-3.5 text-sm font-bold text-[#8899bb] cursor-not-allowed">
              Select Tokens
            </button>
          ) : !fromAmt || parseFloat(fromAmt) === 0 ? (
            <button disabled className="w-full rounded-xl bg-[#1a1a3e] py-3.5 text-sm font-bold text-[#8899bb] cursor-not-allowed">
              Enter Amount
            </button>
          ) : (
            <button className="w-full rounded-xl bg-[#00d4ff] py-3.5 text-sm font-bold text-[#080810] transition-all hover:bg-[#00bfe8] hover:shadow-[0_0_20px_rgba(0,212,255,0.4)] active:scale-[0.98]">
              Swap {fromToken} → {toToken}
            </button>
          )}
        </div>
      </div>

      {/* Token modals */}
      {tokenModal === 'from' && (
        <TokenModal
          onSelect={sym => {
            setFromToken(sym);
            setToAmt(computeOut(fromAmt, sym, toToken));
          }}
          onClose={() => setTokenModal(null)}
        />
      )}
      {tokenModal === 'to' && (
        <TokenModal
          onSelect={sym => {
            setToToken(sym);
            setToAmt(computeOut(fromAmt, fromToken, sym));
          }}
          onClose={() => setTokenModal(null)}
        />
      )}
    </>
  );
}
