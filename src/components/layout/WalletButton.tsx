"use client";

import { AlertTriangle, ChevronDown } from "lucide-react";
import { toast } from "react-hot-toast";
import type { Address } from "viem";
import { useBalance, useSwitchChain } from "wagmi";
import { polygonAmoy } from "wagmi/chains";
import { useWalletLink, WalletLinkButton } from "@stability-nexus/walletlink";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

function NativeBalance({ address, chainId }: { address: Address; chainId: number }) {
  const { data } = useBalance({ address, chainId });

  if (!data) return null;

  return (
    <span className="hidden text-sm font-semibold text-[#2c3e2d] lg:inline">
      {Number(data.formatted).toFixed(4)} {data.symbol}
    </span>
  );
}

/**
 * The drop-in WalletLink button plus the two things it does not ship: a chain
 * selector, and a way out when the wallet sits on a chain this app does not
 * know. RainbowKit used to handle both, and also showed the native balance,
 * so the balance is kept here with wagmi's useBalance.
 */
export function WalletButton() {
  const { isConnected, chain, address } = useWalletLink();
  const { chains, switchChain } = useSwitchChain();

  const wrongNetwork = isConnected && !chain;

  const changeChain = (chainId: number) =>
    switchChain(
      { chainId },
      {
        onError: (error) =>
          toast.error(
            error.message.includes("Unrecognized") ||
              error.message.includes("not support")
              ? "Your wallet does not support this network. Try MetaMask for custom chains."
              : error.message || "Could not switch network. Please try again.",
          ),
      },
    );

  return (
    <div className="flex items-center gap-1.5 sm:gap-2">
      {wrongNetwork && (
        <button
          type="button"
          onClick={() => changeChain(polygonAmoy.id)}
          className="flex items-center gap-1 rounded-full border-2 border-red-500 bg-white px-2.5 py-1.5 text-xs font-bold text-red-600 transition-colors hover:bg-red-50 sm:px-3 sm:py-2 sm:text-sm"
        >
          <AlertTriangle size={15} strokeWidth={2.2} />
          Wrong network
        </button>
      )}

      {isConnected && chain && (
        <>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button
                type="button"
                className="flex items-center gap-1 rounded-full border-2 border-[#BAD8B6] bg-white px-2.5 py-1.5 text-xs font-bold text-[#2c3e2d] transition-colors hover:bg-[#BAD8B6]/30 sm:px-3 sm:py-2 sm:text-sm"
              >
                <span className="max-w-[110px] truncate">{chain.name}</span>
                <ChevronDown size={13} strokeWidth={2.2} className="opacity-70" />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              {chains.map((item) => (
                <DropdownMenuItem key={item.id} onSelect={() => changeChain(item.id)}>
                  {item.name}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

          {address && <NativeBalance address={address} chainId={chain.id} />}
        </>
      )}

      <WalletLinkButton />
    </div>
  );
}
