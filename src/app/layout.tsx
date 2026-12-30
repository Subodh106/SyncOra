import type { Metadata } from "next";
import { Geist, Geist_Mono ,Poppins, Inter } from "next/font/google";
import "./globals.css";
import { Provider } from "@/providers/provider";
import { Toaster } from "@/components/ui/toast";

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
      className={`${poppins.className} h-full antialiased`}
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
