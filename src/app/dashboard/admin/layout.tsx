"use client";

import React from "react";
import {
  CreditCard,
  LayoutDashboard,
  MessageSquareWarning,
  Package,
  ShoppingBag,
  Store,
  Tag,
  Users,
} from "lucide-react";
import { ProtectedRoute } from "@/components/auth/ProtectedRoute";
import { DashboardNavItem, DashboardShell } from "@/components/dashboard/DashboardShell";

const ADMIN_NAV: DashboardNavItem[] = [
  { href: "/dashboard/admin", label: "Overview", icon: LayoutDashboard },
  { href: "/dashboard/admin/users", label: "Users", icon: Users },
  { href: "/dashboard/admin/sellers", label: "Seller Applications", icon: Store },
  { href: "/dashboard/admin/products", label: "Products", icon: Package },
  { href: "/dashboard/admin/orders", label: "Orders", icon: ShoppingBag },
  { href: "/dashboard/admin/payments", label: "Payments", icon: CreditCard },
  { href: "/dashboard/admin/reviews", label: "Reviews", icon: MessageSquareWarning },
  { href: "/dashboard/admin/coupons", label: "Coupons", icon: Tag },
];

export default function AdminDashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <ProtectedRoute allowedRoles={["admin"]}>
      <DashboardShell roleLabel="Admin" navItems={ADMIN_NAV}>
        {children}
      </DashboardShell>
    </ProtectedRoute>
  );
}
