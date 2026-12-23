"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  DollarSign,
  Download,
  Loader2,
  ShoppingBag,
  Star,
} from "lucide-react";
import { toast } from "sonner";
import { apiFetch, downloadProtectedAsset } from "@/lib/api";
import { Order } from "@/lib/types";
import { formatCurrency, formatDate } from "@/lib/utils";

interface BuyerDashboardData {
  stats: {
    totalPurchases: number;
    totalSpent: number;
    downloadableProducts: number;
    totalReviews: number;
  };
  recentOrders: Order[];
  recentDownloads: Array<{
    orderId: string;
    orderNumber: string;
    productId: string;
    productName: string;
    thumbnail: string;
    fileType: string;
    fileSize: string;
    purchasedAt: string;
  }>;
}

export default function BuyerOverviewPage() {
  const [data, setData] = useState<BuyerDashboardData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiFetch<{ data: BuyerDashboardData }>("/api/dashboard/buyer", { auth: true })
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
    totalPurchases: 0,
    totalSpent: 0,
    downloadableProducts: 0,
    totalReviews: 0,
  };

  return (
    <div className="space-y-8">
      {/* Stat Cards */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {[
          { label: "Total Purchases", value: stats.totalPurchases, icon: ShoppingBag, color: "bg-indigo-50 text-indigo-600" },
          { label: "Total Amount Spent", value: formatCurrency(stats.totalSpent), icon: DollarSign, color: "bg-emerald-50 text-emerald-600" },
          { label: "Downloadable Assets", value: stats.downloadableProducts, icon: Download, color: "bg-amber-50 text-amber-600" },
          { label: "Reviews Submitted", value: stats.totalReviews, icon: Star, color: "bg-rose-50 text-rose-600" },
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

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Recent Purchases */}
        <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <h2 className="font-heading text-base font-bold text-zinc-950">Recent Purchases</h2>
            <Link href="/dashboard/buyer/purchases" className="text-xs font-semibold text-indigo-600 hover:underline">
              View all
            </Link>
          </div>
          <div className="mt-4 space-y-3">
            {!data?.recentOrders?.length ? (
              <p className="py-6 text-center text-sm text-zinc-400">No orders yet.</p>
            ) : (
              data.recentOrders.map((order) => (
                <div
                  key={order._id}
                  className="flex items-center justify-between rounded-xl border border-zinc-100 bg-zinc-50 p-3.5 text-sm"
                >
                  <div>
                    <p className="font-bold text-zinc-900">{order.orderNumber}</p>
                    <p className="text-xs text-zinc-500">
                      {formatDate(order.createdAt)} • {order.items.length} item(s)
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-zinc-950">{formatCurrency(order.totalAmount)}</p>
                    <span
                      className={`inline-block rounded-full px-2 py-0.5 text-[10px] font-bold uppercase ${
                        order.paymentStatus === "paid"
                          ? "bg-emerald-100 text-emerald-700"
                          : "bg-amber-100 text-amber-700"
                      }`}
                    >
                      {order.paymentStatus}
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Instant Downloads */}
        <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm">
          <h2 className="font-heading text-base font-bold text-zinc-950">Ready to Download</h2>
          <div className="mt-4 space-y-3">
            {!data?.recentDownloads?.length ? (
              <p className="py-6 text-center text-sm text-zinc-400">
                Purchased digital assets will appear here for instant download.
              </p>
            ) : (
              data.recentDownloads.map((item, idx) => (
                <div
                  key={`${item.orderId}-${item.productId}-${idx}`}
                  className="flex items-center justify-between gap-3 rounded-xl border border-zinc-100 bg-zinc-50 p-3"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <img
                      src={item.thumbnail}
                      alt={item.productName}
                      className="h-11 w-14 shrink-0 rounded-lg object-cover"
                    />
                    <div className="min-w-0">
                      <p className="truncate text-sm font-bold text-zinc-900">{item.productName}</p>
                      <p className="text-xs text-zinc-500">
                        {item.fileType} • {item.fileSize}
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() =>
                      downloadProtectedAsset(item.productId, `${item.productName}.zip`).catch((e) =>
                        toast.error(e.message)
                      )
                    }
                    className="inline-flex shrink-0 items-center gap-1 rounded-xl bg-indigo-600 px-3 py-2 text-xs font-semibold text-white hover:bg-indigo-700"
                  >
                    <Download className="h-3.5 w-3.5" /> Download
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
