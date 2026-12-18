import { http } from "wagmi";
import { polygonAmoy, sepolia } from "wagmi/chains";
import { createWalletLinkConfig } from "@stability-nexus/walletlink";

export const config = createWalletLinkConfig({
  chains: [sepolia, polygonAmoy],
  transports: {
    [sepolia.id]: http(),
    [polygonAmoy.id]: http(),
  },
  ssr: true,
});
