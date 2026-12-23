"use client";

import React, { useEffect, useState } from "react";
import { DollarSign, Loader2, Percent, Wallet } from "lucide-react";
import { apiFetch } from "@/lib/api";
import { formatCurrency, formatDate } from "@/lib/utils";

interface SellerSalesResponse {
  sales: Array<{
    orderId: string;
    orderNumber: string;
    productName: string;
    purchaseDate: string;
    grossSale: number;
    commission: number;
    netEarnings: number;
  }>;
  summary: {
    totalGrossSales: number;
    totalCommission: number;
    totalNetEarnings: number;
    totalUnitsSold: number;
  };
}

export default function SellerEarningsPage() {
  const [data, setData] = useState<SellerSalesResponse | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiFetch<{ data: SellerSalesResponse }>("/api/orders/seller/sales", { auth: true })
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

  const summary = data?.summary || {
    totalGrossSales: 0,
    totalCommission: 0,
    totalNetEarnings: 0,
    totalUnitsSold: 0,
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
        <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase text-zinc-500">Total Gross Sales</span>
            <DollarSign className="h-5 w-5 text-indigo-600" />
          </div>
          <p className="mt-3 font-heading text-3xl font-extrabold text-zinc-950">
            {formatCurrency(summary.totalGrossSales)}
          </p>
          <p className="mt-1 text-xs text-zinc-500">{summary.totalUnitsSold} verified paid sales</p>
        </div>

        <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase text-zinc-500">
              Platform Commission (10%)
            </span>
            <Percent className="h-5 w-5 text-rose-500" />
          </div>
          <p className="mt-3 font-heading text-3xl font-extrabold text-rose-600">
            -{formatCurrency(summary.totalCommission)}
          </p>
          <p className="mt-1 text-xs text-zinc-500">Flat 10% PixelMart marketplace fee</p>
        </div>

        <div className="rounded-2xl border border-emerald-200 bg-emerald-50/50 p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase text-emerald-700">
              Estimated Net Earnings (90%)
            </span>
            <Wallet className="h-5 w-5 text-emerald-600" />
          </div>
          <p className="mt-3 font-heading text-3xl font-extrabold text-emerald-700">
            {formatCurrency(summary.totalNetEarnings)}
          </p>
          <p className="mt-1 text-xs text-emerald-700/80">Calculated from verified paid orders</p>
        </div>
      </div>

      <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm">
        <h2 className="font-heading text-base font-bold text-zinc-950">Verified Earnings Ledger</h2>
        <div className="mt-4 space-y-3">
          {!data?.sales?.length ? (
            <p className="py-8 text-center text-sm text-zinc-400">No earnings history yet.</p>
          ) : (
            data.sales.map((item, idx) => (
              <div
                key={`${item.orderId}-${idx}`}
                className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-zinc-100 bg-zinc-50 p-4 text-sm"
              >
                <div>
                  <p className="font-bold text-zinc-900">{item.productName}</p>
                  <p className="text-xs text-zinc-500">
                    {item.orderNumber} • {formatDate(item.purchaseDate)}
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-emerald-700">+{formatCurrency(item.netEarnings)}</p>
                  <p className="text-xs text-zinc-400">
                    Gross {formatCurrency(item.grossSale)} (Fee {formatCurrency(item.commission)})
                  </p>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
