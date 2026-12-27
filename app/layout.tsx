import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Kyamz Canvas — Creative Tools",
  description: "A simple collection of creative tools by Kyamz.",
  applicationName: "Kyamz Canvas"
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="id"><body>{children}</body></html>;
}
