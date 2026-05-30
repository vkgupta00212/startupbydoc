import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Startup By DOC",
  description: "India's Startup Pulse",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}