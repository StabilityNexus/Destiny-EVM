"use client";

import { useEffect, useState } from "react";
import { useAccount } from "wagmi";
import { ChainNavigation } from "@/components/layout/ChainNavigation";
import { Navigation } from "@/components/layout/Navigation";
import { WalletButton } from "@/components/layout/WalletButton";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

/**
 * Provides the main application layout, displaying navigation and content when the wallet is connected, or prompting the user to connect their wallet otherwise.
 *
 * The gate reads wagmi directly. wagmi starts reconnecting after mount when
 * `ssr: true`, so we wait for that to settle before showing the connect card;
 * otherwise a connected user can land on the card for a moment after a reload.
 *
 * @param children - The content to render within the layout when the wallet is connected
 */
export default function Layout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const { isConnected, status } = useAccount();
  const [walletCheckDone, setWalletCheckDone] = useState(false);

  const isReconnecting = status === "connecting" || status === "reconnecting";

  useEffect(() => {
    if (status === "connected") {
      setWalletCheckDone(true);
      return;
    }

    // With SSR storage wagmi only starts reconnecting from an effect. Give it
    // one short tick to do that before deciding there is no wallet.
    if (status === "reconnecting" || status === "connecting") return;

    const timer = window.setTimeout(() => setWalletCheckDone(true), 150);
    return () => window.clearTimeout(timer);
  }, [status]);

  if (!walletCheckDone || isReconnecting) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-[#F9F6E6]">
        <Card className="w-[90%] max-w-md bg-white/80 backdrop-blur-sm shadow-xl">
          <CardHeader>
            <CardTitle className="text-2xl text-center">
              Checking your wallet
            </CardTitle>
            <CardDescription className="text-center">
              Just a moment while we reconnect you.
            </CardDescription>
          </CardHeader>
        </Card>
      </div>
    );
  }

  if (!isConnected) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-[#F9F6E6]">
        <Card className="w-[90%] max-w-md bg-white/80 backdrop-blur-sm shadow-xl">
          <CardHeader>
            <CardTitle className="text-2xl text-center">
              Wallet Not Connected
            </CardTitle>
            <CardDescription className="text-center">
              Please connect your wallet to view your profile
            </CardDescription>

            <div className="mt-6 flex justify-center">
              <WalletButton />
            </div>
          </CardHeader>
        </Card>
      </div>
    );
  }

  return (
    <div>
      <Navigation />
      {children}
    </div>
  );
}
