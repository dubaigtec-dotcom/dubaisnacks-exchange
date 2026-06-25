import { http, createConfig } from 'wagmi';
import { bsc, mainnet, polygon, arbitrum } from 'wagmi/chains';
import { connectorsForWallets } from '@rainbow-me/rainbowkit';
import {
  metaMaskWallet,
  walletConnectWallet,
  binanceWallet,
  trustWallet,
  coinbaseWallet,
  rainbowWallet,
  okxWallet,
} from '@rainbow-me/rainbowkit/wallets';

export function createWagmiConfig(projectId: string) {
  const connectors = connectorsForWallets(
    [
      {
        groupName: 'Popular',
        wallets: [
          metaMaskWallet,
          trustWallet,
          coinbaseWallet,
          binanceWallet,
          walletConnectWallet,
        ],
      },
      {
        groupName: 'More',
        wallets: [
          rainbowWallet,
          okxWallet,
        ],
      },
    ],
    {
      appName: 'DST Exchange',
      projectId,
    }
  );

  return createConfig({
    chains: [bsc, mainnet, polygon, arbitrum],
    connectors,
    transports: {
      [bsc.id]:      http('https://bsc-dataseed.binance.org/'),
      [mainnet.id]:  http(),
      [polygon.id]:  http(),
      [arbitrum.id]: http(),
    },
  });
}

export const SUPPORTED_CHAINS = [
  { id: bsc.id,      name: 'BNB Smart Chain', symbol: 'BNB',   color: '#F3BA2F', shortName: 'BSC'   },
  { id: mainnet.id,  name: 'Ethereum',        symbol: 'ETH',   color: '#627EEA', shortName: 'ETH'   },
  { id: polygon.id,  name: 'Polygon',         symbol: 'MATIC', color: '#8247E5', shortName: 'MATIC' },
  { id: arbitrum.id, name: 'Arbitrum',        symbol: 'ARB',   color: '#28A0F0', shortName: 'ARB'   },
];
