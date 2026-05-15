import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "TraceLedger",
  description: "On-chain supply chain traceability",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
