"use client";

import React, { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, Download, Loader2, XCircle } from "lucide-react";
import { toast } from "sonner";
import { ProtectedRoute } from "@/components/auth/ProtectedRoute";
import { apiFetch, downloadProtectedAsset } from "@/lib/api";
import { useStore } from "@/context/StoreContext";
import { Order } from "@/lib/types";
import { formatCurrency } from "@/lib/utils";

function PaymentSuccessContent() {
  const params = useSearchParams();
  const sessionId = params.get("session_id");
  const { clearCart } = useStore();

  const [verifying, setVerifying] = useState(true);
  const [order, setOrder] = useState<Order | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!sessionId) {
      setError("Missing Stripe session ID.");
      setVerifying(false);
      return;
    }

    apiFetch<{ data: Order }>("/api/payments/verify", {
      method: "POST",
      auth: true,
      body: JSON.stringify({ sessionId }),
    })
      .then((res) => {
        setOrder(res.data);
        clearCart();
        toast.success("Payment verified! Your downloads are unlocked.");
      })
      .catch((err) => {
        setError(err instanceof Error ? err.message : "Payment verification failed");
      })
      .finally(() => setVerifying(false));
  }, [sessionId, clearCart]);

  if (verifying) {
    return (
      <div className="flex min-h-[65vh] flex-col items-center justify-center gap-3 px-4">
        <Loader2 className="h-9 w-9 animate-spin text-indigo-600" />
        <p className="font-heading text-base font-bold text-zinc-900">
          Verifying payment with Stripe...
        </p>
      </div>
    );
  }

  if (error || !order) {
    return (
      <div className="mx-auto max-w-lg px-4 py-20 text-center">
        <XCircle className="mx-auto h-14 w-14 text-rose-500" />
        <h1 className="mt-4 font-heading text-2xl font-bold text-zinc-950">
          Verification Failed
        </h1>
        <p className="mt-2 text-sm text-zinc-500">{error}</p>
        <Link
          href="/dashboard/buyer/purchases"
          className="mt-6 inline-block rounded-xl bg-indigo-600 px-6 py-2.5 text-sm font-semibold text-white"
        >
          Check My Purchases
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-14 sm:px-6">
      <div className="rounded-3xl border border-emerald-200 bg-white p-8 shadow-sm">
        <div className="text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-600">
            <CheckCircle2 className="h-9 w-9" />
          </div>
          <h1 className="mt-4 font-heading text-3xl font-bold text-zinc-950">
            Payment Successful!
          </h1>
          <p className="mt-2 text-sm text-zinc-500">
            Order <strong className="text-zinc-900">{order.orderNumber}</strong> • Paid{" "}
            <strong className="text-emerald-700">{formatCurrency(order.totalAmount)}</strong>
          </p>
        </div>

        <div className="mt-8 space-y-3 border-t border-zinc-100 pt-6">
          <h2 className="text-xs font-bold uppercase tracking-wider text-zinc-400">
            Your Instant Downloads
          </h2>
          {order.items.map((item) => (
            <div
              key={item.productId}
              className="flex items-center justify-between gap-4 rounded-2xl border border-zinc-100 bg-zinc-50 p-4"
            >
              <div className="min-w-0">
                <p className="truncate font-bold text-zinc-950">{item.productName}</p>
                <p className="text-xs text-zinc-500">
                  {item.fileType} • {item.fileSize}
                </p>
              </div>
              <button
                onClick={() =>
                  downloadProtectedAsset(item.productId, item.fileName || "asset.zip").catch((e) =>
                    toast.error(e.message)
                  )
                }
                className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-700"
              >
                <Download className="h-3.5 w-3.5" /> Download
              </button>
            </div>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            href="/dashboard/buyer/purchases"
            className="rounded-xl bg-zinc-950 px-5 py-2.5 text-sm font-semibold text-white hover:bg-zinc-800"
          >
            Go to My Purchases
          </Link>
          <Link
            href="/explore"
            className="rounded-xl border border-zinc-200 px-5 py-2.5 text-sm font-semibold text-zinc-700 hover:bg-zinc-50"
          >
            Continue Exploring
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function PaymentSuccessPage() {
  return (
    <ProtectedRoute>
      <Suspense fallback={<div className="min-h-[60vh]" />}>
        <PaymentSuccessContent />
      </Suspense>
    </ProtectedRoute>
  );
}
