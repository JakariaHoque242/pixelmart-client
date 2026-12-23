"use client";

import React from "react";
import {
  Heart,
  LayoutDashboard,
  ShoppingBag,
  Star,
  User,
} from "lucide-react";
import { ProtectedRoute } from "@/components/auth/ProtectedRoute";
import { DashboardNavItem, DashboardShell } from "@/components/dashboard/DashboardShell";

const BUYER_NAV: DashboardNavItem[] = [
  { href: "/dashboard/buyer", label: "Overview", icon: LayoutDashboard },
  { href: "/dashboard/buyer/purchases", label: "My Purchases", icon: ShoppingBag },
  { href: "/dashboard/buyer/reviews", label: "My Reviews", icon: Star },
  { href: "/dashboard/buyer/wishlist", label: "Wishlist", icon: Heart },
  { href: "/dashboard/buyer/profile", label: "Profile", icon: User },
];

export default function BuyerDashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <ProtectedRoute allowedRoles={["buyer"]}>
      <DashboardShell roleLabel="Buyer" navItems={BUYER_NAV}>
        {children}
      </DashboardShell>
    </ProtectedRoute>
  );
}
