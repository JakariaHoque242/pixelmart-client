import React from "react";
import Link from "next/link";
import { XCircle } from "lucide-react";

export default function PaymentFailedPage() {
  return (
    <div className="mx-auto flex min-h-[70vh] max-w-lg flex-col items-center justify-center px-4 text-center">
      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-rose-100 text-rose-600">
        <XCircle className="h-9 w-9" />
      </div>
      <h1 className="mt-5 font-heading text-3xl font-bold text-zinc-950">Payment Failed</h1>
      <p className="mt-2 text-sm text-zinc-500">
        We could not complete your payment. No charges were finalized. Please review your payment
        method and try again.
      </p>
      <div className="mt-7 flex gap-3">
        <Link
          href="/checkout"
          className="rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"
        >
          Retry Checkout
        </Link>
        <Link
          href="/explore"
          className="rounded-xl border border-zinc-200 bg-white px-5 py-2.5 text-sm font-semibold text-zinc-700 hover:bg-zinc-50"
        >
          Back to Marketplace
        </Link>
      </div>
    </div>
  );
}
