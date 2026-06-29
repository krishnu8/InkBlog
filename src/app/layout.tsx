import type { Metadata } from "next";
import { bricolage, inter, playfair, sourceSerif } from "@/lib/fonts";
import { TooltipProvider } from "@/components/ui/tooltip";
import "./globals.css";

export const metadata: Metadata = {
  title: "inkBlog - AI-Powered Stories for the Modern Internet",
  description: "A premium AI-native publishing platform for the future internet.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${bricolage.variable} ${inter.variable} ${playfair.variable} ${sourceSerif.variable} antialiased`}
    >
      <body className="font-sans min-h-full flex flex-col">
        <TooltipProvider>{children}</TooltipProvider>
      </body>
    </html>
  );
}
