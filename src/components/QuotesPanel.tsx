import { Shield } from 'lucide-react';

interface QuotesPanelProps {
  fromToken: string | null;
  toToken: string | null;
  fromAmt: string;
  toAmt: string;
}

const MOCK_QUOTES = [
  { protocol: 'LI.FI',        output: 1.0000, gas: '$0.12', time: '~15s',  badge: 'Best',   color: '#00d4ff' },
  { protocol: 'PancakeSwap',  output: 0.9987, gas: '$0.08', time: '~12s',  badge: null,     color: '#8899bb' },
  { protocol: 'Uniswap V3',   output: 0.9971, gas: '$0.21', time: '~20s',  badge: null,     color: '#8899bb' },
];

export default function QuotesPanel({ fromToken, toToken, fromAmt, toAmt }: QuotesPanelProps) {
  const hasQuotes = fromToken && toToken && fromAmt && parseFloat(fromAmt) > 0 && toAmt;
  const outNum = parseFloat(toAmt || '0');

  return (
    <div className="hidden lg:flex flex-col rounded-2xl border border-[#1a1a3e] bg-[#0d1128] p-6 h-full min-h-[420px]">
      {hasQuotes ? (
        <div className="fade-in">
          <h3 className="mb-4 text-sm font-semibold text-white">Quotes</h3>
          <div className="flex flex-col gap-2">
            {MOCK_QUOTES.map((q, i) => (
              <div
                key={i}
                className={`rounded-xl border p-3 transition-all cursor-pointer ${
                  i === 0
                    ? 'border-[#00d4ff44] bg-[#00d4ff08] hover:border-[#00d4ff]'
                    : 'border-[#1a1a3e] bg-[#0a0a1a] hover:border-[#1a1a3e88]'
                }`}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-semibold" style={{ color: q.color }}>{q.protocol}</span>
                    {q.badge && (
                      <span className="rounded-full bg-[#00d4ff] px-1.5 py-0.5 text-[9px] font-bold text-[#080810]">{q.badge}</span>
                    )}
                  </div>
                  <span className="text-xs font-bold text-white">
                    {(outNum * q.output).toFixed(6)} {toToken}
                  </span>
                </div>
                <div className="flex items-center gap-3 text-[10px] text-[#8899bb]">
                  <span>Gas: {q.gas}</span>
                  <span>·</span>
                  <span>{q.time}</span>
                  {i === 0 && <span className="ml-auto text-[#00d4ff]">Selected</span>}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-4 rounded-xl border border-[#1a1a3e] bg-[#0a0a1a] p-3">
            <div className="flex items-center gap-2 mb-2">
              <Shield size={12} className="text-[#00d4ff]" />
              <span className="text-xs font-medium text-white">Execution Quality</span>
            </div>
            <div className="space-y-1.5">
              {[
                { label: 'Price Impact', value: '< 0.01%', ok: true },
                { label: 'Min. Received', value: `${(outNum * 0.995).toFixed(4)} ${toToken}`, ok: true },
                { label: 'Network Fee',  value: '~$0.12',  ok: true },
              ].map(row => (
                <div key={row.label} className="flex items-center justify-between text-[11px]">
                  <span className="text-[#8899bb]">{row.label}</span>
                  <span className={row.ok ? 'text-green-400' : 'text-red-400'}>{row.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div className="flex flex-1 flex-col items-center justify-center text-center">
          <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-[#1a1a3e] bg-[#0a0a1a]">
            <Shield size={22} className="text-[#8899bb]" />
          </div>
          <p className="text-sm font-medium text-white">Quotes will appear here</p>
          <p className="mt-2 text-xs text-[#8899bb] leading-relaxed max-w-[180px]">
            Enter an amount to compare live outputs, gas, and execution quality.
          </p>
        </div>
      )}
    </div>
  );
}
