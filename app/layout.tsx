import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "KALNET AI — Study Topic Explainer",
  description:
    "AI-powered tool that explains any study topic in simple, student-friendly language.",
  icons: { icon: "/favicon.ico" },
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
