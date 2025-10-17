import type { Metadata } from "next";
import { Providers } from "./providers";
import "./globals.css";

export const metadata: Metadata = {
  title: "Abstract Contract Studio",
  description: "Streamline Smart Contract Development on Abstract Testnet",
  keywords: ["Abstract", "Smart Contracts", "Web3", "Blockchain", "AGW"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-gray-900 text-white antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
