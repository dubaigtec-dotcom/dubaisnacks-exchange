import { ArrowRight, Shuffle } from 'lucide-react';
import { TOKENS } from '@/lib/tokens';

interface RoutePanelProps {
  fromToken: string | null;
  toToken: string | null;
  fromAmt: string;
}

export default function RoutePanel({ fromToken, toToken, fromAmt }: RoutePanelProps) {
  const hasRoute = fromToken && toToken && fromAmt && parseFloat(fromAmt) > 0;

  return (
    <div className="hidden lg:flex flex-col rounded-2xl border border-[#1a1a3e] bg-[#0d1128] p-6 h-full min-h-[420px]">
      {hasRoute ? (
        <div className="fade-in">
          <h3 className="mb-4 text-sm font-semibold text-white">Route</h3>
          <div className="flex flex-col gap-3">
            {/* Route visualization */}
            <div className="flex items-center gap-2 rounded-xl border border-[#1a1a3e] bg-[#0a0a1a] p-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#1a1a3e] overflow-hidden">
                {fromToken && TOKENS[fromToken]?.logo ? (
                  <img src={TOKENS[fromToken].logo} alt={fromToken} className="h-6 w-6 rounded-full object-contain" onError={e => { (e.target as HTMLImageElement).style.display='none'; }} />
                ) : (
                  <span className="text-xs font-bold text-[#00d4ff]">{fromToken}</span>
                )}
              </div>
              <div className="flex flex-1 items-center gap-1">
                <div className="h-px flex-1 border-t border-dashed border-[#1a1a3e]" />
                <div className="rounded-lg border border-[#00d4ff22] bg-[#00d4ff11] px-2 py-0.5 text-[10px] text-[#00d4ff]">LI.FI</div>
                <div className="h-px flex-1 border-t border-dashed border-[#1a1a3e]" />
              </div>
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#1a1a3e] overflow-hidden">
                {toToken && TOKENS[toToken]?.logo ? (
                  <img src={TOKENS[toToken].logo} alt={toToken} className="h-6 w-6 rounded-full object-contain" onError={e => { (e.target as HTMLImageElement).style.display='none'; }} />
                ) : (
                  <span className="text-xs font-bold text-[#f0a500]">{toToken}</span>
                )}
              </div>
            </div>

            {/* Protocol hops */}
            <div className="space-y-2">
              {['PancakeSwap', 'LI.FI Bridge'].map((protocol, i) => (
                <div key={i} className="flex items-center gap-2 rounded-lg border border-[#1a1a3e] bg-[#0a0a1a] px-3 py-2">
                  <Shuffle size={12} className="text-[#8899bb]" />
                  <span className="text-xs text-[#8899bb]">{protocol}</span>
                  <ArrowRight size={10} className="ml-auto text-[#1a1a3e]" />
                </div>
              ))}
            </div>

            <div className="mt-2 rounded-xl border border-[#00d4ff22] bg-[#00d4ff08] p-3">
              <p className="text-xs text-[#00d4ff] font-medium mb-1">Best Route Selected</p>
              <p className="text-[11px] text-[#8899bb]">Optimized for minimum slippage and gas fees across BNB Smart Chain.</p>
            </div>
          </div>
        </div>
      ) : (
        <div className="flex flex-1 flex-col items-center justify-center text-center">
          <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-[#1a1a3e] bg-[#0a0a1a]">
            <Shuffle size={22} className="text-[#8899bb]" />
          </div>
          <p className="text-sm font-medium text-white">Route will appear here</p>
          <p className="mt-2 text-xs text-[#8899bb] leading-relaxed max-w-[180px]">
            Once a quote is available, you will see the selected path and protocol hops.
          </p>
        </div>
      )}
    </div>
  );
}
