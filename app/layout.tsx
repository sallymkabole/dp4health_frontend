import type { Metadata } from "next";
import SiteNav from "@/components/SiteNav";
import "./globals.css";

export const metadata: Metadata = {
  title: "dp4health - Digital Platform for Health & Nutrition",
  description:
    "NLP-powered health and nutrition guidance for African communities speaking low-resource languages.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body suppressHydrationWarning>
        <SiteNav />
        {children}
      </body>
    </html>
  );
}
