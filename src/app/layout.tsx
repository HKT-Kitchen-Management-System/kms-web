import type { Metadata } from "next";
import 'react-tooltip/dist/react-tooltip.css'
import { Inter } from "next/font/google";
import "./globals.css";
import '@fontsource/roboto/300.css';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';
import '@fontsource/roboto/700.css';
import { colors } from "@/theme";
import { ClerkProvider } from '@clerk/nextjs'


const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "KMS",
  description: "HKT Kitchen Management System",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider>
      <html lang="en">
        <body style={{ backgroundColor: colors.background }} className={inter.className}>{children}</body>
      </html>
    </ClerkProvider>
  );
}
