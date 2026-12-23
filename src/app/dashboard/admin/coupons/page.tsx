"use client";

import React, { useEffect, useState } from "react";
import { Loader2, PlusCircle, Tag, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { apiFetch } from "@/lib/api";
import { formatDate } from "@/lib/utils";

interface CouponRecord {
  code: string;
  discountType: "percentage" | "fixed";
  discountValue: number;
  minOrderAmount: number;
  maxUses: number;
  usedCount: number;
  expiresAt: string;
  isActive: boolean;
}

export default function AdminCouponsPage() {
  const [coupons, setCoupons] = useState<CouponRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);

  const [code, setCode] = useState("");
  const [discountType, setDiscountType] = useState<"percentage" | "fixed">("percentage");
  const [discountValue, setDiscountValue] = useState("15");
  const [minOrderAmount, setMinOrderAmount] = useState("20");
  const [maxUses, setMaxUses] = useState("100");
  const [expiresAt, setExpiresAt] = useState("2027-12-31");

  const load = async () => {
    try {
      const res = await apiFetch<{ data: CouponRecord[] }>("/api/categories/coupons/list", {
        auth: true,
      });
      setCoupons(res.data || []);
    } catch {
      // Ignore
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setCreating(true);
    try {
      await apiFetch("/api/categories/coupons", {
        method: "POST",
        auth: true,
        body: JSON.stringify({
          code: code.trim().toUpperCase(),
          discountType,
          discountValue: Number(discountValue),
          minOrderAmount: Number(minOrderAmount),
          maxUses: Number(maxUses),
          expiresAt: new Date(expiresAt).toISOString(),
        }),
      });
      toast.success("Coupon created!");
      setCode("");
      await load();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to create coupon");
    } finally {
      setCreating(false);
    }
  };

  const handleDelete = async (couponCode: string) => {
    try {
      await apiFetch(`/api/categories/coupons/${couponCode}`, { method: "DELETE", auth: true });
      toast.success("Coupon deleted");
      await load();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Delete failed");
    }
  };

  return (
    <div className="space-y-6">
      <form
        onSubmit={handleCreate}
        className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm"
      >
        <h2 className="font-heading text-base font-bold text-zinc-950">Create Promotional Coupon</h2>
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          <input
            type="text"
            required
            value={code}
            onChange={(e) => setCode(e.target.value.toUpperCase())}
            placeholder="CODE (e.g. LAUNCH20)"
            className="rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-2 text-sm uppercase"
          />
          <select
            value={discountType}
            onChange={(e) => setDiscountType(e.target.value as "percentage" | "fixed")}
            className="rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-2 text-sm"
          >
            <option value="percentage">Percentage (%)</option>
            <option value="fixed">Fixed ($)</option>
          </select>
          <input
            type="number"
            required
            min="1"
            value={discountValue}
            onChange={(e) => setDiscountValue(e.target.value)}
            placeholder="Value"
            className="rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-2 text-sm"
          />
          <input
            type="number"
            min="0"
            value={minOrderAmount}
            onChange={(e) => setMinOrderAmount(e.target.value)}
            placeholder="Min Order ($)"
            className="rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-2 text-sm"
          />
          <input
            type="number"
            min="1"
            value={maxUses}
            onChange={(e) => setMaxUses(e.target.value)}
            placeholder="Max Uses"
            className="rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-2 text-sm"
          />
          <input
            type="date"
            required
            value={expiresAt}
            onChange={(e) => setExpiresAt(e.target.value)}
            className="rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-2 text-sm"
          />
        </div>
        <button
          type="submit"
          disabled={creating}
          className="mt-4 inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-xs font-semibold text-white hover:bg-indigo-700 disabled:opacity-50"
        >
          {creating ? <Loader2 className="h-4 w-4 animate-spin" /> : <PlusCircle className="h-4 w-4" />}
          <span>Create Coupon</span>
        </button>
      </form>

      <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm">
        <h2 className="font-heading text-base font-bold text-zinc-950">Active Coupons</h2>
        {loading ? (
          <div className="flex justify-center py-10">
            <Loader2 className="h-6 w-6 animate-spin text-indigo-600" />
          </div>
        ) : (
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {coupons.map((c) => (
              <div
                key={c.code}
                className="flex items-start justify-between rounded-2xl border border-zinc-200 bg-zinc-50 p-4"
              >
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-100 px-2.5 py-1 font-mono text-xs font-bold text-indigo-700">
                    <Tag className="h-3.5 w-3.5" /> {c.code}
                  </span>
                  <p className="mt-2 text-sm font-bold text-zinc-950">
                    {c.discountType === "percentage" ? `${c.discountValue}% OFF` : `$${c.discountValue} OFF`}
                  </p>
                  <p className="mt-0.5 text-xs text-zinc-500">
                    Min order: ${c.minOrderAmount} • Used {c.usedCount}/{c.maxUses}
                  </p>
                  <p className="text-xs text-zinc-400">Expires {formatDate(c.expiresAt)}</p>
                </div>
                <button
                  onClick={() => handleDelete(c.code)}
                  className="rounded-lg p-1.5 text-zinc-400 hover:bg-rose-50 hover:text-rose-600"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
