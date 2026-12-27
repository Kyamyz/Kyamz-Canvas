import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Canvas All — Creative Workspace",
  description: "One creative workspace for many canvas tools. Create, edit, and explore with Canvas All.",
  applicationName: "Canvas All"
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="id"><body>{children}</body></html>;
}
