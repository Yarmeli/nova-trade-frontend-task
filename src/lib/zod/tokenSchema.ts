import { z } from "zod";

export const TokenSchema = z.object({
  name: z.string(),
  symbol: z.string(),
  uri: z.string().url(),
  mint: z.string(),
});

export type Token = z.infer<typeof TokenSchema>;

const TokenMetadataSchema = z.object({
  name: z.string(),
  symbol: z.string(),
  description: z.string().optional(),
  image: z.string().url(),
  showName: z
    .boolean({
      coerce: true,
    })
    .optional(),
  createdOn: z.string().optional(),
  twitter: z.string().optional(),
  website: z.string().optional(),
  telegram: z.string().optional(),
});

export type TokenMetadata = z.infer<typeof TokenMetadataSchema>;

export function parseToken(raw: string): Token | null {
  try {
    const parsed: unknown = JSON.parse(raw);
    const result = TokenSchema.safeParse(parsed);
    if (result.success) return result.data;
    return null;
  } catch {
    return null;
  }
}

export async function fetchTokenMetadata(
  uri: string,
): Promise<TokenMetadata | null> {
  try {
    const res = await fetch(uri);
    const data: unknown = await res.json();
    const meta = TokenMetadataSchema.safeParse(data);
    return meta.success ? meta.data : null;
  } catch {
    return null;
  }
}
