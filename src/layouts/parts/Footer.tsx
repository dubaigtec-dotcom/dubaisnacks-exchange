export default function Footer() {
  return (
    <footer className="border-t border-[#1a1a3e] bg-[#080810]/80 py-4 px-4">
      <div className="mx-auto flex max-w-[1400px] flex-col items-center justify-between gap-2 sm:flex-row">
        <div className="flex items-center gap-2 text-xs text-[#8899bb]">
          <img
            src="/assets/images/ba7b4a090294a652e4016ad3eac45a32.png"
            alt="DST"
            className="h-5 w-5 rounded-full object-contain"
          />
          <span>© {new Date().getFullYear()} Dubai Snacks Token</span>
          <span className="hidden sm:inline">·</span>
          <span className="hidden sm:inline">DST on BNB Smart Chain</span>
        </div>
        <div className="flex items-center gap-4 text-xs text-[#8899bb]">
          <a href="https://dubaisnacks.io" target="_blank" rel="noopener noreferrer" className="hover:text-[#00d4ff] transition-colors">dubaisnacks.io</a>
          <a href="https://bscscan.com" target="_blank" rel="noopener noreferrer" className="hover:text-[#00d4ff] transition-colors">BscScan</a>
          <a href="https://pancakeswap.finance" target="_blank" rel="noopener noreferrer" className="hover:text-[#00d4ff] transition-colors">PancakeSwap</a>
          <span className="text-[#1a1a3e]">|</span>
          <span className="text-[#555] text-[10px]">Not financial advice. DYOR.</span>
        </div>
      </div>
    </footer>
  );
}
