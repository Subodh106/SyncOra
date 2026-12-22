import type { Metadata } from "next";
import { Geist, Geist_Mono ,Poppins, Inter } from "next/font/google";
import "./globals.css";
import { Provider } from "@/providers/provider";
import { Toaster } from "@/components/ui/toast";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const inter = Inter({
  variable:"--font-inter",
  subsets:["latin"],
  display:"swap"
}) 

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ['400', '500', '600', '700'],
  display:"swap"
})

export const metadata: Metadata = {
  title: "SyncOra | Organization",
  description: "Organize workspaces, projects, tasks, meetings, and discussions.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      suppressHydrationWarning
      lang="en"
      className={`${inter.className} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Provider>
          <Toaster/>
          {children}
        </Provider>
      </body>
    </html>
  );
}
