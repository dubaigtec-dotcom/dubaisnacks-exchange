import { useState, useEffect } from 'react';
import { ExternalLink, ChevronDown, Copy, Check, LogOut, Search, Wallet } from 'lucide-react';
import { useAccount, useDisconnect, useChainId, useSwitchChain, useBalance } from 'wagmi';
import { useConnectModal } from '@rainbow-me/rainbowkit';
import { SUPPORTED_CHAINS } from '@/lib/wagmi-config';

// ─── Selector de red ───────────────────────────────────────────────────────────
function NetworkSelector() {
  const chainId = useChainId();
  const { switchChain } = useSwitchChain();
  const [open, setOpen] = useState(false);
  const current = SUPPORTED_CHAINS.find(c => c.id === chainId) ?? SUPPORTED_CHAINS[0];

  return (
    <div className="relative">
      <button
        onClick={() => setOpen(o => !o)}
        className="flex items-center gap-2 rounded-xl border border-[#1a1a3e] bg-[#0d1128] px-3 py-2 text-sm font-medium text-white transition-all hover:border-[#00d4ff44] hover:bg-[#111830]"
      >
        <span className="h-2 w-2 rounded-full" style={{ backgroundColor: current.color }} />
        <span className="hidden sm:inline text-xs">{current.shortName}</span>
        <ChevronDown size={13} className={`text-[#8899bb] transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setOpen(false)} />
          <div className="absolute right-0 top-full z-50 mt-2 w-52 rounded-xl border border-[#1a1a3e] bg-[#0d1128] p-1 shadow-2xl">
            {SUPPORTED_CHAINS.map(chain => (
              <button
                key={chain.id}
                onClick={() => { switchChain?.({ chainId: chain.id }); setOpen(false); }}
                className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors hover:bg-[#1a1a3e] ${chain.id === chainId ? 'text-[#00d4ff]' : 'text-white'}`}
              >
                <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: chain.color }} />
                <span>{chain.name}</span>
                {chain.id === chainId && <Check size={12} className="ml-auto text-[#00d4ff]" />}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

// ─── Botón de wallet conectada ─────────────────────────────────────────────────
function ConnectedWalletButton() {
  const { address } = useAccount();
  const { disconnect } = useDisconnect();
  const { openConnectModal } = useConnectModal();
  const chainId = useChainId();
  const { data: balance } = useBalance({ address, chainId });
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const short = address ? `${address.slice(0, 6)}...${address.slice(-4)}` : '';

  const copy = () => {
    if (!address) return;
    navigator.clipboard.writeText(address);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="relative">
      <button
        onClick={() => setOpen(o => !o)}
        className="flex items-center gap-2 rounded-xl border border-[#00d4ff44] bg-[#0d1128] px-3 py-2 text-sm font-medium text-[#00d4ff] transition-all hover:border-[#00d4ff] hover:shadow-[0_0_12px_rgba(0,212,255,0.2)]"
      >
        <span className="h-2 w-2 rounded-full bg-green-400 animate-pulse" />
        <span className="hidden sm:inline">{short}</span>
        <Wallet size={13} />
      </button>

      {open && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setOpen(false)} />
          <div className="absolute right-0 top-full z-50 mt-2 w-64 rounded-xl border border-[#1a1a3e] bg-[#0d1128] p-2 shadow-2xl">

            {/* Dirección */}
            <div className="mb-1 rounded-xl border border-[#1a1a3e] bg-[#0a0a1a] px-3 py-2.5">
              <div className="flex items-center justify-between mb-1">
                <span className="text-[10px] font-semibold text-[#8899bb] uppercase tracking-wide">Wallet conectada</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs text-white">
                  {address?.slice(0, 10)}...{address?.slice(-6)}
                </span>
                <button onClick={copy} className="text-[#8899bb] hover:text-white transition-colors">
                  {copied ? <Check size={12} className="text-green-400" /> : <Copy size={12} />}
                </button>
              </div>
              {balance && (
                <div className="mt-1 text-xs text-[#8899bb]">
                  {parseFloat(balance.formatted).toFixed(4)} {balance.symbol}
                </div>
              )}
            </div>

            <div className="my-1 border-t border-[#1a1a3e]" />

            {/* Añadir otra wallet */}
            <button
              onClick={() => { openConnectModal?.(); setOpen(false); }}
              className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-[#00d4ff] hover:bg-[#1a1a3e] transition-colors"
            >
              <Wallet size={13} />
              Cambiar wallet
            </button>

            {/* Desconectar */}
            <button
              onClick={() => { disconnect(); setOpen(false); }}
              className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-red-400 hover:bg-[#1a1a3e] transition-colors"
            >
              <LogOut size={13} />
              Desconectar
            </button>
          </div>
        </>
      )}
    </div>
  );
}

// ─── Header principal ──────────────────────────────────────────────────────────
export default function Header() {
  const { isConnected } = useAccount();
  const { openConnectModal } = useConnectModal();
  const [searchValue, setSearchValue] = useState('');

  // Escuchar evento de "abrir modal de wallet" desde SwapWidget
  useEffect(() => {
    const handler = () => openConnectModal?.();
    window.addEventListener('open-wallet-modal', handler);
    return () => window.removeEventListener('open-wallet-modal', handler);
  }, [openConnectModal]);

  return (
    <header className="sticky top-0 z-50 border-b border-[#1a1a3e] bg-[#080810]/90 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-[1400px] items-center gap-3 px-4">

        {/* Logo */}
        <a href="/" className="flex shrink-0 items-center gap-2 mr-2">
          <img
            src="/assets/images/ba7b4a090294a652e4016ad3eac45a32.png"
            alt="DST Exchange"
            className="h-8 w-8 rounded-full object-contain"
          />
          <span className="hidden sm:block text-sm font-bold tracking-wide text-white">
            DST <span className="text-[#00d4ff]">Exchange</span>
          </span>
        </a>

        {/* Nav */}
        <nav className="hidden md:flex items-center gap-1 text-sm text-[#8899bb]">
          <a href="#" className="rounded-lg px-3 py-1.5 hover:bg-[#1a1a3e] hover:text-white transition-colors">Transacciones</a>
          <a href="#" className="rounded-lg px-3 py-1.5 hover:bg-[#1a1a3e] hover:text-white transition-colors">Verificar Token</a>
        </nav>

        {/* Buscador */}
        <div className="flex flex-1 items-center mx-2">
          <div className="relative w-full max-w-md">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#8899bb]" />
            <input
              type="text"
              value={searchValue}
              onChange={e => setSearchValue(e.target.value)}
              placeholder="Buscar token o pegar dirección"
              className="w-full rounded-xl border border-[#1a1a3e] bg-[#0d1128] py-2 pl-9 pr-10 text-sm text-white placeholder-[#8899bb] outline-none transition-all focus:border-[#00d4ff44] focus:shadow-[0_0_0_1px_rgba(0,212,255,0.2)]"
            />
            <kbd className="absolute right-3 top-1/2 -translate-y-1/2 rounded border border-[#1a1a3e] bg-[#1a1a3e] px-1.5 py-0.5 text-[10px] text-[#8899bb]">/</kbd>
          </div>
        </div>

        {/* Controles derecha */}
        <div className="flex items-center gap-2 shrink-0">
          {isConnected && <NetworkSelector />}

          {isConnected ? (
            <ConnectedWalletButton />
          ) : (
            <button
              onClick={() => openConnectModal?.()}
              className="flex items-center gap-2 rounded-xl bg-[#00d4ff] px-4 py-2 text-sm font-semibold text-[#080810] transition-all hover:bg-[#00bfe8] hover:shadow-[0_0_16px_rgba(0,212,255,0.4)] active:scale-95"
            >
              <Wallet size={14} />
              <span>Conectar Wallet</span>
            </button>
          )}

          <a
            href="https://dubaisnacks.io"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden lg:flex items-center gap-1 rounded-xl border border-[#1a1a3e] bg-[#0d1128] px-3 py-2 text-xs text-[#8899bb] hover:border-[#00d4ff44] hover:text-white transition-all"
          >
            <ExternalLink size={12} />
            dubaisnacks.io
          </a>
        </div>
      </div>
    </header>
  );
}
