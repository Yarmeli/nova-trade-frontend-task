"use client";
import { useState, useEffect } from "react";
import { CoinGeckoSchema } from "~/lib/zod/transferSchema";

export function useSolPrice() {
  const [solPrice, setSolPrice] = useState<number | null>(null);

  useEffect(() => {
    fetch(
      "https://api.coingecko.com/api/v3/simple/price?ids=solana&vs_currencies=usd",
    )
      .then((res) => res.json())
      .then((data: unknown) => {
        const parsed = CoinGeckoSchema.safeParse(data);
        if (parsed.success) setSolPrice(parsed.data.solana.usd);
        else setSolPrice(null);
      })
      .catch(() => setSolPrice(null));
  }, []);

  return solPrice;
}
