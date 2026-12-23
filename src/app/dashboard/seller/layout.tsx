"use client";

import React from "react";
import {
  DollarSign,
  LayoutDashboard,
  Package,
  PlusCircle,
  Star,
  TrendingUp,
  User,
} from "lucide-react";
import { ProtectedRoute } from "@/components/auth/ProtectedRoute";
import { DashboardNavItem, DashboardShell } from "@/components/dashboard/DashboardShell";

const SELLER_NAV: DashboardNavItem[] = [
  { href: "/dashboard/seller", label: "Overview", icon: LayoutDashboard },
  { href: "/dashboard/seller/products/add", label: "Add Product", icon: PlusCircle },
  { href: "/dashboard/seller/products", label: "My Products", icon: Package },
  { href: "/dashboard/seller/sales", label: "Sales", icon: TrendingUp },
  { href: "/dashboard/seller/earnings", label: "Earnings", icon: DollarSign },
  { href: "/dashboard/seller/reviews", label: "Reviews", icon: Star },
  { href: "/dashboard/seller/profile", label: "Seller Profile", icon: User },
];

export default function SellerDashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <ProtectedRoute allowedRoles={["seller"]}>
      <DashboardShell roleLabel="Seller" navItems={SELLER_NAV}>
        {children}
      </DashboardShell>
    </ProtectedRoute>
  );
}
