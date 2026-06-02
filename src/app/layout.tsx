import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MyPengu | Cozy Social Study",
  description: "Grow an adorable penguin while studying with friends in cozy realtime rooms."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
