"use client";
import { ExternalLink } from "lucide-react";
import type { TxStatus } from "~/lib/zod/transferSchema";

interface TransactionStatusProps {
  signature: string;
  status: TxStatus | null;
}

export function TransactionStatus({
  signature,
  status,
}: TransactionStatusProps) {
  return (
    <div className="mt-6 rounded-md border p-4">
      <h2 className="mb-2 font-semibold">Transaction Status</h2>

      <div className="mb-3 flex items-center gap-2">
        {status === "pending" && (
          <>
            <div className="h-2 w-2 animate-pulse rounded-full bg-yellow-500" />
            <span className="text-sm text-yellow-700 dark:text-yellow-300">
              Confirming transaction...
            </span>
          </>
        )}
        {status === "confirmed" && (
          <>
            <div className="h-2 w-2 rounded-full bg-green-500" />
            <span className="text-sm text-green-700 dark:text-green-300">
              Transaction confirmed!
            </span>
          </>
        )}
        {status === "failed" && (
          <>
            <div className="h-2 w-2 rounded-full bg-red-500" />
            <span className="text-sm text-red-700 dark:text-red-300">
              Transaction failed
            </span>
          </>
        )}
      </div>

      <div className="rounded bg-gray-100 p-2 font-mono text-xs break-all dark:bg-gray-800">
        {signature}
      </div>

      <a
        href={`https://explorer.solana.com/tx/${signature}?cluster=devnet`}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-3 inline-flex items-center gap-1 text-sm text-blue-600 hover:underline dark:text-blue-400"
      >
        View on Solana Explorer (Devnet)
        <ExternalLink className="size-4" />
      </a>
    </div>
  );
}
