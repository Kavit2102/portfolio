import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Kavit Desai | Portfolio",
  description: "System Engineer | AI & Full-Stack Developer",
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
