import "~/styles/globals.css";

import { type Metadata } from "next";
import { Geist } from "next/font/google";
import Navbar from "~/components/Navbar";
import { Toaster } from "~/components/ui/sonner";
import { SolanaProvider } from "~/components/providers/solana";

export const metadata: Metadata = {
  title: "Nova Trade Trial Task",
  description: "Nova Trade Trial Task",
  icons: [{ rel: "icon", url: "/logo.png" }],
};

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
});

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${geist.variable}`}>
      <SolanaProvider>
        <body className="flex min-h-screen flex-col">
          <Navbar />
          <main className="flex h-full flex-grow">{children}</main>
        </body>
        <Toaster richColors theme="light" />
      </SolanaProvider>
    </html>
  );
}
