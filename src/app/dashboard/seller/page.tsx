"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  Clock,
  DollarSign,
  Loader2,
  Package,
  Star,
  TrendingUp,
  XCircle,
} from "lucide-react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { apiFetch } from "@/lib/api";
import { Product } from "@/lib/types";
import { formatCurrency } from "@/lib/utils";

interface SellerDashboardData {
  stats: {
    totalProducts: number;
    approvedProducts: number;
    pendingProducts: number;
    rejectedProducts: number;
    totalSales: number;
    grossSales: number;
    platformCommission: number;
    estimatedEarnings: number;
    averageRating: number;
  };
  monthlyChart: Array<{ month: string; sales: number; gross: number; earnings: number }>;
  bestSellingProducts: Product[];
}

export default function SellerOverviewPage() {
  const [data, setData] = useState<SellerDashboardData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiFetch<{ data: SellerDashboardData }>("/api/dashboard/seller", { auth: true })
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

  const stats = data?.stats || {
    totalProducts: 0,
    approvedProducts: 0,
    pendingProducts: 0,
    rejectedProducts: 0,
    totalSales: 0,
    grossSales: 0,
    platformCommission: 0,
    estimatedEarnings: 0,
    averageRating: 0,
  };

  return (
    <div className="space-y-8">
      {/* KPI Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: "Total Products", value: stats.totalProducts, icon: Package, color: "bg-indigo-50 text-indigo-600" },
          { label: "Approved", value: stats.approvedProducts, icon: CheckCircle2, color: "bg-emerald-50 text-emerald-600" },
          { label: "Pending Review", value: stats.pendingProducts, icon: Clock, color: "bg-amber-50 text-amber-600" },
          { label: "Rejected", value: stats.rejectedProducts, icon: XCircle, color: "bg-rose-50 text-rose-600" },
          { label: "Verified Sales", value: stats.totalSales, icon: TrendingUp, color: "bg-violet-50 text-violet-600" },
          { label: "Estimated Net Earnings", value: formatCurrency(stats.estimatedEarnings), icon: DollarSign, color: "bg-emerald-50 text-emerald-600" },
          { label: "Gross Sales", value: formatCurrency(stats.grossSales), icon: DollarSign, color: "bg-zinc-100 text-zinc-700" },
          { label: "Average Rating", value: stats.averageRating > 0 ? `${stats.averageRating} ★` : "—", icon: Star, color: "bg-amber-50 text-amber-600" },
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
            </div>
          );
        })}
      </div>

      {/* Monthly Sales & Earnings Chart */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm lg:col-span-8">
          <h2 className="font-heading text-base font-bold text-zinc-950">
            Monthly Sales & Net Earnings (90%)
          </h2>
          <p className="text-xs text-zinc-500">Dynamically aggregated from verified paid orders</p>
          <div className="mt-6 h-72 w-full">
            {!data?.monthlyChart?.length ? (
              <div className="flex h-full items-center justify-center text-sm text-zinc-400">
                No verified sales recorded yet.
              </div>
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data.monthlyChart}>
                  <defs>
                    <linearGradient id="sellerEarnings" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#4f46e5" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f4f4f5" />
                  <XAxis dataKey="month" tick={{ fontSize: 12, fill: "#71717a" }} />
                  <YAxis tick={{ fontSize: 12, fill: "#71717a" }} />
                  <Tooltip />
                  <Area
                    type="monotone"
                    dataKey="earnings"
                    name="Net Earnings ($)"
                    stroke="#4f46e5"
                    strokeWidth={2.5}
                    fillOpacity={1}
                    fill="url(#sellerEarnings)"
                  />
                  <Area
                    type="monotone"
                    dataKey="gross"
                    name="Gross Sales ($)"
                    stroke="#10b981"
                    strokeWidth={2}
                    fillOpacity={0}
                  />
                </AreaChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>

        {/* Best Selling Products */}
        <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm lg:col-span-4">
          <div className="flex items-center justify-between">
            <h2 className="font-heading text-base font-bold text-zinc-950">Best-Selling Assets</h2>
            <Link href="/dashboard/seller/products" className="text-xs font-semibold text-indigo-600 hover:underline">
              Manage
            </Link>
          </div>
          <div className="mt-4 space-y-3">
            {!data?.bestSellingProducts?.length ? (
              <p className="py-8 text-center text-sm text-zinc-400">No products published yet.</p>
            ) : (
              data.bestSellingProducts.map((p) => (
                <div
                  key={p._id}
                  className="flex items-center gap-3 rounded-xl border border-zinc-100 bg-zinc-50 p-3"
                >
                  <img
                    src={p.thumbnail}
                    alt={p.name}
                    className="h-11 w-14 shrink-0 rounded-lg object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-bold text-zinc-900">{p.name}</p>
                    <p className="text-xs text-zinc-500">
                      {p.totalSales} sales • {formatCurrency(p.discountPrice ?? p.price)}
                    </p>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
