import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Sidebar } from "@/components/sidebar";
import { SessionProvider } from "next-auth/react";
import { auth } from "@/lib/auth";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Todo List App",
  description: "A simple todo list application with categories",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const session = await auth()
  const isAuthenticated = !!session?.user

  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <SessionProvider session={session}>
          {isAuthenticated ? (
            <div className="flex h-screen">
              <Sidebar userName={session?.user?.name || undefined} userEmail={session?.user?.email || undefined} />
              <main className="flex-1 overflow-y-auto p-8">
                {children}
              </main>
            </div>
          ) : (
            <main className="h-screen">
              {children}
            </main>
          )}
        </SessionProvider>
      </body>
    </html>
  );
}
