import { z } from "zod";
import { PublicKey } from "@solana/web3.js";

export const TransferSchema = z.object({
  amount: z
    .string()
    .min(1, "Amount is required")
    .refine((val) => !isNaN(Number(val)) && Number(val) > 0, {
      message: "Enter a valid amount greater than 0",
    }),
  toAddress: z
    .string()
    .min(1, "Address is required")
    .refine(
      (address) => {
        try {
          new PublicKey(address);
          return true;
        } catch {
          return false;
        }
      },
      {
        message: "Enter a valid Solana address",
      },
    ),
});

export const CoinGeckoSchema = z.object({
  solana: z.object({ usd: z.number() }),
});

export type TransferFormData = z.infer<typeof TransferSchema>;

export const txStatusSchema = z.enum(["pending", "confirmed", "failed"]);

export type TxStatus = z.infer<typeof txStatusSchema>;
