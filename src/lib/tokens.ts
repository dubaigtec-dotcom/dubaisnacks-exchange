export const TOKENS: Record<string, { symbol: string; name: string; logo: string; price: number }> = {
  DST:  { symbol: 'DST',  name: 'Dubai Snacks Token', logo: '/assets/images/ba7b4a090294a652e4016ad3eac45a32.png',                                                    price: 0.0042 },
  BNB:  { symbol: 'BNB',  name: 'BNB',                logo: 'https://assets.coingecko.com/coins/images/825/small/bnb-icon2_2x.png',                                   price: 580    },
  ETH:  { symbol: 'ETH',  name: 'Ethereum',           logo: 'https://assets.coingecko.com/coins/images/279/small/ethereum.png',                                        price: 3400   },
  WETH: { symbol: 'WETH', name: 'Wrapped ETH',        logo: 'https://assets.coingecko.com/coins/images/2518/small/weth.png',                                           price: 3400   },
  USDC: { symbol: 'USDC', name: 'USD Coin',           logo: 'https://assets.coingecko.com/coins/images/6319/small/usdc.png',                                           price: 1      },
  USDT: { symbol: 'USDT', name: 'Tether',             logo: 'https://assets.coingecko.com/coins/images/325/small/Tether.png',                                          price: 1      },
  CAKE: { symbol: 'CAKE', name: 'PancakeSwap',        logo: 'https://assets.coingecko.com/coins/images/12632/small/pancakeswap-cake-logo.png',                         price: 2.1    },
};

export const TRENDING_TOKENS = ['ETH', 'WETH', 'USDC', 'BNB', 'USDT'];
