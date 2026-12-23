"use client";

import React, { useEffect, useState } from "react";
import { Download, Loader2, Sparkles } from "lucide-react";
import { toast } from "sonner";
import { apiFetch, downloadProtectedAsset } from "@/lib/api";
import { Order } from "@/lib/types";
import { formatCurrency, formatDate } from "@/lib/utils";

export default function BuyerPurchasesPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiFetch<{ data: Order[] }>("/api/orders/my-orders", { auth: true })
      .then((res) => setOrders(res.data || []))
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
    <div className="rounded-2xl border border-zinc-200 bg-white shadow-sm">
      <div className="border-b border-zinc-100 p-6">
        <h2 className="font-heading text-lg font-bold text-zinc-950">My Purchases & Downloads</h2>
        <p className="text-xs text-zinc-500">
          View order details, transaction IDs, product update notes, and securely download your
          assets.
        </p>
      </div>

      {orders.length === 0 ? (
        <div className="p-12 text-center text-sm text-zinc-500">
          You have not placed any orders yet.
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-zinc-100 bg-zinc-50/70 text-xs uppercase text-zinc-500">
              <tr>
                <th className="px-6 py-3.5">Order ID</th>
                <th className="px-6 py-3.5">Date</th>
                <th className="px-6 py-3.5">Purchased Products</th>
                <th className="px-6 py-3.5">Total</th>
                <th className="px-6 py-3.5">Payment</th>
                <th className="px-6 py-3.5">Order Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100">
              {orders.map((order) => (
                <tr key={order._id} className="align-top hover:bg-zinc-50/50">
                  <td className="px-6 py-4">
                    <p className="font-bold text-zinc-900">{order.orderNumber}</p>
                    {order.transactionId && (
                      <p className="mt-0.5 font-mono text-[11px] text-zinc-400">
                        TX: {order.transactionId.slice(0, 18)}...
                      </p>
                    )}
                  </td>
                  <td className="px-6 py-4 text-zinc-600">{formatDate(order.createdAt)}</td>
                  <td className="px-6 py-4">
                    <div className="space-y-2.5">
                      {order.items.map((item) => (
                        <div key={item.productId} className="flex items-center justify-between gap-3">
                          <div>
                            <p className="font-semibold text-zinc-900">{item.productName}</p>
                            {item.updateNotes && (
                              <p className="mt-0.5 inline-flex items-center gap-1 text-[11px] text-indigo-600">
                                <Sparkles className="h-3 w-3" />
                                v{item.latestVersion || "1.0"}: {item.updateNotes}
                              </p>
                            )}
                          </div>
                          {order.paymentStatus === "paid" && (
                            <button
                              onClick={() =>
                                downloadProtectedAsset(item.productId, item.fileName).catch((e) =>
                                  toast.error(e.message)
                                )
                              }
                              className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-indigo-700"
                            >
                              <Download className="h-3 w-3" /> Download
                            </button>
                          )}
                        </div>
                      ))}
                    </div>
                  </td>
                  <td className="px-6 py-4 font-bold text-zinc-950">
                    {formatCurrency(order.totalAmount)}
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`rounded-full px-2.5 py-1 text-[11px] font-bold uppercase ${
                        order.paymentStatus === "paid"
                          ? "bg-emerald-100 text-emerald-700"
                          : order.paymentStatus === "pending"
                          ? "bg-amber-100 text-amber-700"
                          : "bg-rose-100 text-rose-700"
                      }`}
                    >
                      {order.paymentStatus}
                    </span>
                  </td>
                  <td className="px-6 py-4 capitalize text-zinc-600">{order.orderStatus}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
