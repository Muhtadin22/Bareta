import type { Metadata } from "next";
import { AdminDashboard } from "@/components/sections/AdminDashboard";

export const metadata: Metadata = {
  title: "Admin Panel",
  description: "Panel admin internal Baretta Motoart untuk mengelola website dan data booking.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminPage() {
  return <AdminDashboard />;
}
