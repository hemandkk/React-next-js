import React from "react";
import { Inter } from "next/font/google";
import "./globals.css";
import { ClerkProvider } from "@clerk/nextjs";
import { Toaster } from "sonner";
import Header from "@/components/Header";
import Image from "next/image";
/* const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
}); */
const inter = Inter({
  subsets: ["latin"],
});

export const metadata = {
  title: "Create Next App",
  description: "AI recipes Platform",
};

export default function RootLayout({ children }) {
  return (
    <ClerkProvider >
      
      <html lang="en" suppressHydrationWarning>
       <head>
          <link rel="icon" href="/logo.png" sizes="any" />
       </head>
      <body className={`${inter.className} antialiased`}>
         <Header />
        <main className="min-h-screen">{children}</main>
       <Toaster richColors /> 
       
        <footer className="py-8 px-4 border-t">
          <div className="max-w-6xl mx-auto flex justify-center items-center gap-6">
            <div className="flex items-center gap-3">
                <Image
                  src="/logo.png"
                  alt="Servd Logo"
                  width={48}
                  height={48}
                  className="w-14"
                />
              </div>
              <p className="text-stone-500 text-sm">Hemand </p>
          </div>
        </footer>
      </body>
      
    </html></ClerkProvider>
  );
}
