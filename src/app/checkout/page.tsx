"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CreditCard,
  Loader2,
  ShieldCheck,
  ShoppingBag,
  Tag,
  Trash2,
} from "lucide-react";
import { toast } from "sonner";
import { ProtectedRoute } from "@/components/auth/ProtectedRoute";
import { useStore } from "@/context/StoreContext";
import { apiFetch } from "@/lib/api";
import { formatCurrency } from "@/lib/utils";

export default function CheckoutPage() {
  const { cart, removeFromCart } = useStore();
  const [couponInput, setCouponInput] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState<{
    code: string;
    discountAmount: number;
  } | null>(null);
  const [validatingCoupon, setValidatingCoupon] = useState(false);
  const [checkingOut, setCheckingOut] = useState(false);

  const regularTotal = cart.reduce((sum, item) => sum + item.price, 0);
  const subtotal = cart.reduce((sum, item) => {
    const eff =
      item.discountPrice && item.discountPrice < item.price ? item.discountPrice : item.price;
    return sum + eff;
  }, 0);
  const productSavings = Math.max(0, regularTotal - subtotal);
  const couponDiscount = appliedCoupon?.discountAmount || 0;
  const finalAmount = Math.max(0.5, subtotal - couponDiscount);

  const handleApplyCoupon = async () => {
    if (!couponInput.trim()) return;
    setValidatingCoupon(true);
    try {
      const res = await apiFetch<{
        data: { code: string; discountAmount: number };
      }>("/api/categories/coupons/validate", {
        method: "POST",
        auth: true,
        body: JSON.stringify({ code: couponInput.trim(), subtotal }),
      });
      setAppliedCoupon(res.data);
      toast.success(`Coupon ${res.data.code} applied (-${formatCurrency(res.data.discountAmount)})`);
    } catch (err) {
      setAppliedCoupon(null);
      toast.error(err instanceof Error ? err.message : "Invalid coupon code");
    } finally {
      setValidatingCoupon(false);
    }
  };

  const handleCheckout = async () => {
    if (cart.length === 0) return;
    setCheckingOut(true);
    try {
      const res = await apiFetch<{ data: { checkoutUrl: string } }>("/api/payments/checkout", {
        method: "POST",
        auth: true,
        body: JSON.stringify({
          items: cart.map((item) => ({ productId: item._id, quantity: 1 })),
          couponCode: appliedCoupon?.code || null,
        }),
      });
      if (res.data?.checkoutUrl) {
        window.location.href = res.data.checkoutUrl;
      } else {
        throw new Error("Could not initialize Stripe checkout session");
      }
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Checkout initiation failed");
      setCheckingOut(false);
    }
  };

  return (
    <ProtectedRoute>
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <h1 className="font-heading text-3xl font-bold tracking-tight text-zinc-950">
          Checkout & Order Summary
        </h1>
        <p className="mt-1 text-sm text-zinc-500">
          Review your digital assets before completing secure Stripe payment.
        </p>

        {cart.length === 0 ? (
          <div className="mt-10 flex flex-col items-center justify-center rounded-3xl border border-dashed border-zinc-300 bg-white py-20 text-center">
            <ShoppingBag className="h-10 w-10 text-zinc-300" />
            <h2 className="mt-4 font-heading text-lg font-bold text-zinc-900">Your cart is empty</h2>
            <p className="mt-1 text-sm text-zinc-500">
              Browse PixelMart to add templates, UI kits, or source code packages.
            </p>
            <Link
              href="/explore"
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"
            >
              Explore Products <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Cart Items */}
            <div className="space-y-4 lg:col-span-7">
              {cart.map((item) => {
                const eff =
                  item.discountPrice && item.discountPrice < item.price
                    ? item.discountPrice
                    : item.price;
                return (
                  <div
                    key={item._id}
                    className="flex items-center gap-4 rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm"
                  >
                    <img
                      src={item.thumbnail}
                      alt={item.name}
                      className="h-20 w-28 shrink-0 rounded-xl object-cover"
                    />
                    <div className="min-w-0 flex-1">
                      <span className="text-[11px] font-semibold uppercase text-indigo-600">
                        {item.category}
                      </span>
                      <Link
                        href={`/products/${item._id}`}
                        className="block truncate font-heading text-base font-bold text-zinc-950 hover:text-indigo-600"
                      >
                        {item.name}
                      </Link>
                      <p className="text-xs text-zinc-500">
                        by {item.sellerName} • {item.fileType} ({item.fileSize})
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-zinc-950">{formatCurrency(eff)}</p>
                      {eff < item.price && (
                        <p className="text-xs text-zinc-400 line-through">
                          {formatCurrency(item.price)}
                        </p>
                      )}
                      <button
                        onClick={() => removeFromCart(item._id)}
                        className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-rose-600 hover:underline"
                      >
                        <Trash2 className="h-3.5 w-3.5" /> Remove
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-5">
              <div className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm">
                <h2 className="font-heading text-lg font-bold text-zinc-950">Order Summary</h2>

                {/* Coupon Input */}
                <div className="mt-5">
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-zinc-500">
                    Promo / Coupon Code (Try: WELCOME15)
                  </label>
                  <div className="flex gap-2">
                    <div className="relative flex-1">
                      <Tag className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
                      <input
                        type="text"
                        value={couponInput}
                        onChange={(e) => setCouponInput(e.target.value.toUpperCase())}
                        placeholder="WELCOME15"
                        className="w-full rounded-xl border border-zinc-200 bg-zinc-50 py-2 pl-9 pr-3 text-sm font-medium uppercase focus:border-indigo-500 focus:bg-white focus:outline-none"
                      />
                    </div>
                    <button
                      type="button"
                      onClick={handleApplyCoupon}
                      disabled={validatingCoupon}
                      className="rounded-xl border border-zinc-200 bg-zinc-950 px-4 py-2 text-xs font-semibold text-white transition hover:bg-indigo-600 disabled:opacity-50"
                    >
                      {validatingCoupon ? "..." : "Apply"}
                    </button>
                  </div>
                </div>

                <dl className="mt-6 space-y-3 border-t border-zinc-100 pt-5 text-sm">
                  <div className="flex justify-between text-zinc-600">
                    <dt>Subtotal ({cart.length} items)</dt>
                    <dd className="font-semibold text-zinc-900">{formatCurrency(subtotal)}</dd>
                  </div>
                  {productSavings > 0 && (
                    <div className="flex justify-between text-emerald-600">
                      <dt>Sale Discount Included</dt>
                      <dd className="font-semibold">-{formatCurrency(productSavings)}</dd>
                    </div>
                  )}
                  <div className="flex justify-between text-emerald-600">
                    <dt>
                      Applicable Coupon{" "}
                      {appliedCoupon ? `(${appliedCoupon.code})` : ""}
                    </dt>
                    <dd className="font-semibold">-{formatCurrency(couponDiscount)}</dd>
                  </div>
                  <div className="flex justify-between border-t border-zinc-100 pt-3 text-base font-bold text-zinc-950">
                    <dt>Final Amount</dt>
                    <dd>{formatCurrency(finalAmount)}</dd>
                  </div>
                </dl>

                <button
                  onClick={handleCheckout}
                  disabled={checkingOut}
                  className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 py-3.5 text-sm font-semibold text-white shadow-md shadow-indigo-600/20 transition hover:bg-indigo-700 disabled:opacity-60"
                >
                  {checkingOut ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>Redirecting to Stripe...</span>
                    </>
                  ) : (
                    <>
                      <CreditCard className="h-4 w-4" />
                      <span>Pay {formatCurrency(finalAmount)} with Stripe</span>
                    </>
                  )}
                </button>

                <p className="mt-4 flex items-center justify-center gap-1.5 text-xs text-zinc-400">
                  <ShieldCheck className="h-4 w-4 text-emerald-500" />
                  Server-verified Stripe Checkout • Instant private download unlock
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </ProtectedRoute>
  );
}
