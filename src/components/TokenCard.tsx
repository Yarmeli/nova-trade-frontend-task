/* eslint-disable @next/next/no-img-element */
import React from "react";
import {
  Card,
  CardContent,
  CardTitle,
  CardDescription,
} from "~/components/ui/card";

export type TokenCardProps = {
  metadata: {
    image: string;
    name: string;
    symbol: string;
    mint: string;
    metadataUrl: string;
    description?: string;
    website?: string;
    twitter?: string;
    telegram?: string;
    createdOn?: string;
  };
};

export const TokenCard: React.FC<TokenCardProps> = ({ metadata }) => (
  <Card className="flex flex-row items-center gap-4 p-4">
    <img
      src={metadata.image}
      alt={metadata.symbol}
      width={48}
      height={48}
      className="rounded"
    />
    <CardContent className="flex-1 p-0">
      <CardTitle className="font-semibold">
        {metadata.name} ({metadata.symbol})
      </CardTitle>
      <div className="text-xs text-gray-600">Mint: {metadata.mint}</div>
      {metadata.description && (
        <CardDescription className="mt-1">
          {metadata.description}
        </CardDescription>
      )}
      <div className="mt-1 flex flex-wrap gap-2">
        {metadata.website && (
          <a
            href={metadata.website}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-blue-600 underline"
          >
            Website
          </a>
        )}
        {metadata.twitter && (
          <a
            href={metadata.twitter}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-blue-600 underline"
          >
            Twitter
          </a>
        )}
        {metadata.telegram && (
          <a
            href={metadata.telegram}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-blue-600 underline"
          >
            Telegram
          </a>
        )}
      </div>
      <div className="mt-1 flex flex-wrap items-baseline justify-between gap-2">
        {metadata.createdOn ? (
          <div className="mt-1 text-xs text-gray-700">
            Created on: {metadata.createdOn}
          </div>
        ) : (
          <div></div>
        )}
        <a
          href={metadata.metadataUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs text-blue-600 underline"
        >
          Metadata
        </a>
      </div>
    </CardContent>
  </Card>
);
