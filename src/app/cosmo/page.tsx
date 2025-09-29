"use client";
import React, { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { Input } from "~/components/ui/input";
import { Button } from "~/components/ui/button";
import { ScrollArea } from "~/components/ui/scroll-area";
import { TokenCard } from "~/components/TokenCard";
import {
  type Token,
  type TokenMetadata,
  parseToken,
  fetchTokenMetadata,
} from "~/lib/zod/tokenSchema";

const DEFAULT_MAX_TOKENS = 50;

export default function CosmoPage() {
  const [tokensWithMetadata, setTokensWithMetadata] = useState<
    (Token & { metadata: TokenMetadata | null })[]
  >([]);
  const [connected, setConnected] = useState<boolean>(false);
  const [maxTokens, setMaxTokens] = useState<number>(DEFAULT_MAX_TOKENS);
  const maxTokensRef = useRef(maxTokens);
  const wsRef = useRef<WebSocket | null>(null);

  // Connect/disconnect websocket
  const connect = () => {
    if (wsRef.current) return;
    let ws: WebSocket;
    try {
      ws = new window.WebSocket("ws://127.0.0.1:8080/connect");
    } catch (error) {
      toast.error("Failed to connect to server", {
        description: error instanceof Error ? error.message : "Unknown error",
      });
      return;
    }
    wsRef.current = ws;
    ws.onopen = () => {
      setConnected(true);
      toast.success("Connected successfully");
    };
    ws.onclose = () => {
      setConnected(false);
      wsRef.current = null;
      toast.info("Disconnected from server");
    };
    ws.onerror = () => {
      setConnected(false);
      toast.error("Failed to connect to server");
    };
    // WebSocket message handling
    ws.onmessage = async (event: MessageEvent<string>) => {
      const token = parseToken(event.data);
      if (token) {
        const metadata = await fetchTokenMetadata(token.uri);
        setTokensWithMetadata((prev) => {
          const newTokens = [{ ...token, metadata: metadata ?? null }, ...prev];
          // use ref.current to get the max tokens
          return newTokens.slice(0, maxTokensRef.current);
        });
      }
    };
  };

  const disconnect = () => {
    if (wsRef.current) {
      wsRef.current.close(1000);
      wsRef.current = null;
      setConnected(false);
    }
  };

  useEffect(() => {
    setTokensWithMetadata((prev) => prev.slice(0, maxTokens));
    maxTokensRef.current = maxTokens;
  }, [maxTokens]);

  return (
    <div className="mx-auto max-w-2xl p-6">
      <h1 className="mb-4 text-center text-2xl font-bold">
        Cosmo: Live New Solana Tokens
      </h1>
      <div className="mb-4 flex flex-wrap items-center gap-4 text-sm text-gray-500">
        <span>
          WebSocket status: {connected ? "Connected" : "Disconnected"}
        </span>
        <Button
          onClick={connected ? disconnect : connect}
          variant={connected ? "destructive" : "default"}
        >
          {connected ? "Disconnect" : "Connect"}
        </Button>
        <label className="flex items-center gap-2">
          Max tokens:
          <Input
            type="number"
            min={1}
            max={200}
            value={maxTokens}
            onChange={(e) => setMaxTokens(Number(e.target.value))}
            className="w-20"
          />
        </label>
      </div>
      <ScrollArea className="max-h-[400px] overflow-y-auto rounded border bg-white/80 p-2">
        <ul className="space-y-4">
          {tokensWithMetadata.length === 0 && (
            <li className="text-center text-gray-500">
              No tokens yet. Connect to the server to see new tokens.
            </li>
          )}
          {tokensWithMetadata.map((token) => (
            <li key={token.mint}>
              <TokenCard
                metadata={{
                  ...token.metadata,
                  image: token.metadata?.image ?? "",
                  name: token.metadata?.name ?? token.name,
                  symbol: token.metadata?.symbol ?? token.symbol,
                  mint: token.mint,
                  metadataUrl: token.uri,
                }}
              />
            </li>
          ))}
        </ul>
      </ScrollArea>
    </div>
  );
}
