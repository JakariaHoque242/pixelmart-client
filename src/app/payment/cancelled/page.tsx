"use client";

import React, { Suspense, useEffect } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { AlertCircle } from "lucide-react";
import { apiFetch } from "@/lib/api";

function CancelledContent() {
  const params = useSearchParams();
  const orderId = params.get("order_id");

  useEffect(() => {
    if (orderId) {
      apiFetch("/api/payments/cancel", {
        method: "POST",
        auth: true,
        body: JSON.stringify({ orderId }),
      }).catch(() => {});
    }
  }, [orderId]);

  return (
    <div className="mx-auto flex min-h-[70vh] max-w-lg flex-col items-center justify-center px-4 text-center">
      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-amber-100 text-amber-600">
        <AlertCircle className="h-9 w-9" />
      </div>
      <h1 className="mt-5 font-heading text-3xl font-bold text-zinc-950">Payment Cancelled</h1>
      <p className="mt-2 text-sm text-zinc-500">
        Your checkout session was cancelled before completion. Your cart items are still saved if
        you wish to try again.
      </p>
      <div className="mt-7 flex gap-3">
        <Link
          href="/checkout"
          className="rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"
        >
          Return to Checkout
        </Link>
        <Link
          href="/explore"
          className="rounded-xl border border-zinc-200 bg-white px-5 py-2.5 text-sm font-semibold text-zinc-700 hover:bg-zinc-50"
        >
          Explore Products
        </Link>
      </div>
    </div>
  );
}

export default function PaymentCancelledPage() {
  return (
    <Suspense fallback={<div className="min-h-[60vh]" />}>
      <CancelledContent />
    </Suspense>
  );
}
