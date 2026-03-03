import type { Metadata } from "next";
import "./globals.css";
// import 'jsvectormap/dist/css/jsvectormap.css';
import 'flatpickr/dist/flatpickr.min.css';
import AppLayout from '@/components/AppLayout';

export const metadata: Metadata = {
  title: "A6 Stern",
  description: "Construction site documentation and inspection",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <AppLayout>{children}</AppLayout>
      </body>
    </html>
  );
}