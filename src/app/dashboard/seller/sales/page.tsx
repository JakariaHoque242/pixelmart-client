"use client";

import React, { useEffect, useState } from "react";
import { Loader2 } from "lucide-react";
import { apiFetch } from "@/lib/api";
import { formatCurrency, formatDate } from "@/lib/utils";

interface SellerSaleRow {
  orderId: string;
  orderNumber: string;
  buyerName: string;
  purchaseDate: string;
  productName: string;
  quantity: number;
  grossSale: number;
  commission: number;
  netEarnings: number;
}

export default function SellerSalesPage() {
  const [sales, setSales] = useState<SellerSaleRow[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiFetch<{ data: { sales: SellerSaleRow[] } }>("/api/orders/seller/sales", { auth: true })
      .then((res) => setSales(res.data?.sales || []))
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

  return (
    <div className="overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm">
      <div className="border-b border-zinc-100 p-6">
        <h2 className="font-heading text-lg font-bold text-zinc-950">Verified Product Sales</h2>
        <p className="text-xs text-zinc-500">
          Only successfully paid orders containing your digital products are shown below.
        </p>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-zinc-100 bg-zinc-50/70 text-xs uppercase text-zinc-500">
            <tr>
              <th className="px-5 py-3.5">Order ID</th>
              <th className="px-5 py-3.5">Product</th>
              <th className="px-5 py-3.5">Purchase Date</th>
              <th className="px-5 py-3.5">Qty</th>
              <th className="px-5 py-3.5">Gross Sale</th>
              <th className="px-5 py-3.5">Commission (10%)</th>
              <th className="px-5 py-3.5">Net Earnings (90%)</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-100">
            {sales.length === 0 ? (
              <tr>
                <td colSpan={7} className="py-12 text-center text-zinc-400">
                  No paid sales recorded yet.
                </td>
              </tr>
            ) : (
              sales.map((row, i) => (
                <tr key={`${row.orderId}-${i}`} className="hover:bg-zinc-50/60">
                  <td className="px-5 py-4 font-bold text-zinc-900">{row.orderNumber}</td>
                  <td className="px-5 py-4 font-medium text-zinc-800">{row.productName}</td>
                  <td className="px-5 py-4 text-zinc-500">{formatDate(row.purchaseDate)}</td>
                  <td className="px-5 py-4 text-zinc-700">{row.quantity}</td>
                  <td className="px-5 py-4 font-semibold text-zinc-900">
                    {formatCurrency(row.grossSale)}
                  </td>
                  <td className="px-5 py-4 text-rose-600">-{formatCurrency(row.commission)}</td>
                  <td className="px-5 py-4 font-bold text-emerald-700">
                    {formatCurrency(row.netEarnings)}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
