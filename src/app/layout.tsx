import type { Metadata } from "next";
import "./globals.css";
import DashboardLayout from "@/components/Layout/DashboardLayout";

export const metadata: Metadata = {
  title: "Crowdfunding Platform",
  description: "Next Generation Full Stack Crowdfunding Dashboard",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <DashboardLayout>
          {children}
        </DashboardLayout>
      </body>
    </html>
  );
}
