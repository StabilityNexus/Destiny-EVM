"use client";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "react-hot-toast";
import { WagmiProvider } from "wagmi";
import { useSyncWallet } from "@/hooks/useSyncWallet";
import { config } from "@/lib/walletConfig";

const queryClient = new QueryClient();

function WalletSync({ children }: { children: React.ReactNode }) {
  useSyncWallet();
  return <>{children}</>;
}

/**
 * Wraps child components with the wagmi, React Query and toast providers, and
 * keeps the Zustand wallet mirror in sync for every page, not just the gated
 * ones. That mirror is what other parts of the app read to know whether a
 * wallet is connected.
 */
export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <QueryClientProvider client={queryClient}>
      <WagmiProvider config={config}>
        <WalletSync>{children}</WalletSync>
        <Toaster />
      </WagmiProvider>
    </QueryClientProvider>
  );
}
