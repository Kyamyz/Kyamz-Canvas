import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "IQC Maker — Chat Mockup Studio",
  description: "Create polished, customizable chat screenshot mockups with IQC Maker.",
  applicationName: "IQC Maker"
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="id"><body>{children}</body></html>;
}
