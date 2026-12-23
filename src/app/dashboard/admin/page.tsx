"use client";

import React, { useEffect, useState } from "react";
import {
  Clock,
  DollarSign,
  Loader2,
  Package,
  ShoppingBag,
  Store,
  Users,
} from "lucide-react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { apiFetch } from "@/lib/api";
import { formatCurrency } from "@/lib/utils";

interface AdminDashboardData {
  stats: {
    totalUsers: number;
    totalSellers: number;
    totalBuyers: number;
    pendingSellerApps: number;
    totalProducts: number;
    approvedProducts: number;
    pendingApprovals: number;
    totalOrders: number;
    paidOrders: number;
    verifiedGrossRevenue: number;
  };
  monthlyRevenue: Array<{ month: string; orders: number; revenue: number }>;
  userRegistrations: Array<{ month: string; users: number }>;
  categoryDistribution: Array<{ category: string; count: number }>;
}

const PIE_COLORS = ["#4f46e5", "#10b981", "#f59e0b", "#ec4899", "#06b6d4", "#8b5cf6", "#ef4444"];

export default function AdminOverviewPage() {
  const [data, setData] = useState<AdminDashboardData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiFetch<{ data: AdminDashboardData }>("/api/dashboard/admin", { auth: true })
      .then((res) => setData(res.data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <Loader2 className="h-7 w-7 animate-spin text-indigo-600" />
      </div>
    );
  }

  const s = data?.stats || {
    totalUsers: 0,
    totalSellers: 0,
    totalBuyers: 0,
    pendingSellerApps: 0,
    totalProducts: 0,
    approvedProducts: 0,
    pendingApprovals: 0,
    totalOrders: 0,
    paidOrders: 0,
    verifiedGrossRevenue: 0,
  };

  return (
    <div className="space-y-8">
      {/* KPI Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: "Total Users", value: s.totalUsers, sub: `${s.totalBuyers} Buyers • ${s.totalSellers} Sellers`, icon: Users, color: "bg-indigo-50 text-indigo-600" },
          { label: "Total Sellers", value: s.totalSellers, sub: `${s.pendingSellerApps} pending apps`, icon: Store, color: "bg-violet-50 text-violet-600" },
          { label: "Total Products", value: s.totalProducts, sub: `${s.approvedProducts} approved`, icon: Package, color: "bg-emerald-50 text-emerald-600" },
          { label: "Pending Approvals", value: s.pendingApprovals, sub: "Products awaiting review", icon: Clock, color: "bg-amber-50 text-amber-600" },
          { label: "Total Orders", value: s.totalOrders, sub: `${s.paidOrders} verified paid`, icon: ShoppingBag, color: "bg-sky-50 text-sky-600" },
          { label: "Verified Gross Revenue", value: formatCurrency(s.verifiedGrossRevenue), sub: "From Stripe-verified orders", icon: DollarSign, color: "bg-emerald-50 text-emerald-600" },
        ].map((card) => {
          const Icon = card.icon;
          return (
            <div key={card.label} className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
                  {card.label}
                </span>
                <span className={`flex h-9 w-9 items-center justify-center rounded-xl ${card.color}`}>
                  <Icon className="h-4 w-4" />
                </span>
              </div>
              <p className="mt-3 font-heading text-2xl font-extrabold text-zinc-950">{card.value}</p>
              <p className="mt-1 text-xs text-zinc-400">{card.sub}</p>
            </div>
          );
        })}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Monthly Revenue */}
        <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm lg:col-span-7">
          <h2 className="font-heading text-base font-bold text-zinc-950">
            Monthly Sales & Verified Revenue
          </h2>
          <p className="text-xs text-zinc-500">Computed via MongoDB Aggregation Pipeline</p>
          <div className="mt-5 h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data?.monthlyRevenue || []}>
                <defs>
                  <linearGradient id="adminRev" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.35} />
                    <stop offset="95%" stopColor="#4f46e5" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f4f4f5" />
                <XAxis dataKey="month" tick={{ fontSize: 12, fill: "#71717a" }} />
                <YAxis tick={{ fontSize: 12, fill: "#71717a" }} />
                <Tooltip />
                <Area
                  type="monotone"
                  dataKey="revenue"
                  name="Revenue ($)"
                  stroke="#4f46e5"
                  strokeWidth={2.5}
                  fill="url(#adminRev)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Category Distribution */}
        <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm lg:col-span-5">
          <h2 className="font-heading text-base font-bold text-zinc-950">
            Product Category Distribution
          </h2>
          <p className="text-xs text-zinc-500">Breakdown across active marketplace categories</p>
          <div className="mt-5 h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data?.categoryDistribution || []}
                  dataKey="count"
                  nameKey="category"
                  cx="50%"
                  cy="50%"
                  innerRadius={55}
                  outerRadius={95}
                  paddingAngle={3}
                >
                  {(data?.categoryDistribution || []).map((_, index) => (
                    <Cell key={index} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* User Registrations Chart */}
      <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm">
        <h2 className="font-heading text-base font-bold text-zinc-950">User Registration Growth</h2>
        <p className="text-xs text-zinc-500">Monthly account registrations from MongoDB</p>
        <div className="mt-5 h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data?.userRegistrations || []}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f4f4f5" />
              <XAxis dataKey="month" tick={{ fontSize: 12, fill: "#71717a" }} />
              <YAxis allowDecimals={false} tick={{ fontSize: 12, fill: "#71717a" }} />
              <Tooltip />
              <Bar dataKey="users" name="New Users" fill="#10b981" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
