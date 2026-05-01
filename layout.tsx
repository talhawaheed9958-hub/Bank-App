import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "BankApp – Secure Digital Banking",
  description: "Modern banking at your fingertips",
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
