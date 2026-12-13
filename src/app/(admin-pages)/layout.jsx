
"use client";

import { useState } from "react";
import { Geist, Geist_Mono } from "next/font/google";
import "../globals.css";

import Sidebar from "@/components/admin/Sidebar";
import Header from "@/components/admin/Header";
import { AuthProvider } from "@/app/(admin-pages)/context/AuthContext";
import { AdminSocketProvider } from "@/app/(admin-pages)/context/AdminSocketContext";
import { Toaster, toast } from 'sonner';


const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export default function AdminLayout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full">
        <AuthProvider>
          <AdminSocketProvider>
            <div className="min-h-screen bg-[#f5f6fa]">
              <Sidebar
                open={sidebarOpen}
                setOpen={setSidebarOpen}
              />

              <Header setSidebarOpen={setSidebarOpen} />
              <Toaster position="top-right" richColors closeButton expand={true} />

              <main className="lg:ml-[255px] pt-[65px] min-h-screen">
                {children}
              </main>
            </div>
          </AdminSocketProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
