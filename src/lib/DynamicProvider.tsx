/**
 * DynamicProvider — alias de WalletProvider para compatibilidad con index.tsx.
 * Usa RainbowKit + wagmi en lugar de Dynamic SDK (que pesaba 196MB y mataba el build).
 * Soporta: MetaMask, Trust Wallet, Binance Wallet, Coinbase Wallet, WalletConnect.
 */
export { default } from '@/lib/WalletProvider';
