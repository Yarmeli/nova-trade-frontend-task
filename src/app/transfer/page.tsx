"use client";
import React, { useState } from "react";
import { TransferForm } from "~/components/TransferForm";
import { TransactionStatus } from "~/components/TransactionStatus";
import type { TxStatus } from "~/lib/zod/transferSchema";

export default function TransferPage() {
  const [txSignature, setTxSignature] = useState<string | null>(null);
  const [txStatus, setTxStatus] = useState<TxStatus | null>(null);

  const handleTransactionSubmit = (signature: string) => {
    setTxSignature(signature);
  };

  const handleStatusChange = (status: TxStatus) => {
    setTxStatus(status);
  };

  return (
    <div className="mx-auto max-w-md p-6">
      <h1 className="mb-4 text-2xl font-bold">Transfer SOL</h1>

      <TransferForm
        onTransactionSubmit={handleTransactionSubmit}
        onTransactionStatusChange={handleStatusChange}
      />

      {txSignature && (
        <TransactionStatus signature={txSignature} status={txStatus} />
      )}
    </div>
  );
}
