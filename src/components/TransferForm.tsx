"use client";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useWallet, useConnection } from "@solana/wallet-adapter-react";
import {
  PublicKey,
  Transaction,
  SystemProgram,
  LAMPORTS_PER_SOL,
} from "@solana/web3.js";
import { toast } from "sonner";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "~/components/ui/form";
import { Input } from "~/components/ui/input";
import { Button } from "~/components/ui/button";
import {
  TransferSchema,
  type TransferFormData,
  type TxStatus,
} from "~/lib/zod/transferSchema";
import { useSolPrice } from "~/lib/hooks/useSolPrice";

interface TransferFormProps {
  onTransactionSubmit: (signature: string) => void;
  onTransactionStatusChange: (status: TxStatus) => void;
}

export function TransferForm({
  onTransactionSubmit,
  onTransactionStatusChange,
}: TransferFormProps) {
  const solPrice = useSolPrice();
  const { publicKey, sendTransaction } = useWallet();
  const { connection } = useConnection();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<TransferFormData>({
    resolver: zodResolver(TransferSchema),
    defaultValues: {
      amount: "",
      toAddress: "",
    },
  });

  const handleSend = async (data: TransferFormData) => {
    if (!publicKey) {
      toast.error("Please connect your wallet first");
      return;
    }

    setIsSubmitting(true);

    try {
      // Parse the destination address
      const destinationPubkey = new PublicKey(data.toAddress);

      // Convert SOL amount to lamports
      const lamports = Math.floor(Number(data.amount) * LAMPORTS_PER_SOL);

      // Create the transfer transaction
      const transaction = new Transaction().add(
        SystemProgram.transfer({
          fromPubkey: publicKey,
          toPubkey: destinationPubkey,
          lamports,
        }),
      );

      // Get the latest blockhash
      const { blockhash, lastValidBlockHeight } =
        await connection.getLatestBlockhash();

      transaction.recentBlockhash = blockhash;
      transaction.feePayer = publicKey;

      // Sign and send the transaction
      const signature = await sendTransaction(transaction, connection);

      onTransactionSubmit(signature);
      onTransactionStatusChange("pending");

      // Wait for confirmation
      await connection.confirmTransaction({
        signature,
        blockhash,
        lastValidBlockHeight,
      });

      onTransactionStatusChange("confirmed");
      toast.success("Transaction confirmed successfully!");
    } catch (error) {
      console.error("Transaction error:", error);
      onTransactionStatusChange("failed");
      if (error instanceof Error) {
        toast.error(`Transaction failed: ${error.message}`);
      } else {
        toast.error("Transaction failed. Please try again.");
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const watchedAmount = form.watch("amount");

  return (
    <div>
      {!publicKey && (
        <div className="mb-4 rounded-md bg-yellow-50 p-3 text-sm text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-200">
          Please connect your Phantom wallet to send transactions.
        </div>
      )}

      <Form {...form}>
        <form onSubmit={form.handleSubmit(handleSend)} className="space-y-4">
          <FormField
            control={form.control}
            name="amount"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Amount (in SOL)</FormLabel>
                <FormControl>
                  <Input
                    type="number"
                    min="0"
                    step="any"
                    placeholder="0.0"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="toAddress"
            render={({ field }) => (
              <FormItem>
                <FormLabel>To Wallet Address</FormLabel>
                <FormControl>
                  <Input
                    type="text"
                    placeholder="Enter Solana address"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {solPrice &&
            watchedAmount &&
            !isNaN(Number(watchedAmount)) &&
            Number(watchedAmount) > 0 && (
              <div className="rounded-md bg-blue-50 p-3 text-sm text-blue-800 dark:bg-blue-900/20 dark:text-blue-200">
                You are transferring {watchedAmount} SOL (~$
                {(Number(watchedAmount) * solPrice).toFixed(2)} USD)
              </div>
            )}

          <Button
            type="submit"
            className="w-full"
            disabled={!publicKey || isSubmitting}
          >
            {isSubmitting ? "Sending..." : "Send SOL"}
          </Button>
        </form>
      </Form>
    </div>
  );
}
