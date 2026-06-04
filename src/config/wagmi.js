import { createConfig, http } from "wagmi";
import { defineChain } from "viem";
import { injected } from "wagmi/connectors";

export const dtuTestnet = defineChain({
  id: 420420417,
  name: "Polkadot Testnet",
  nativeCurrency: {
    decimals: 18,
    name: "Polkadot",
    symbol: "PAS",
  },
  rpcUrls: {
    default: {
      http: [
        "https://services.polkadothub-rpc.com/testnet"
      ]
    }
  },
});

export const config = createConfig({
  chains: [dtuTestnet],

  connectors: [
    injected()
  ],

  transports: {
    [dtuTestnet.id]: http(
      "https://services.polkadothub-rpc.com/testnet"
    )
  }
}); 