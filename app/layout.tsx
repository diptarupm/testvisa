import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Turkey e-Visa — Apply Online",
  description: "Apply for your Turkey e-visa in minutes.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
