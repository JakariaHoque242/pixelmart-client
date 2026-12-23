"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Loader2,
  Store,
  XCircle,
} from "lucide-react";
import { toast } from "sonner";
import { ProtectedRoute } from "@/components/auth/ProtectedRoute";
import { apiFetch } from "@/lib/api";
import { useAuth } from "@/context/AuthContext";

interface SellerAppState {
  role: string;
  application: {
    status: "none" | "pending" | "approved" | "rejected";
    storeName?: string;
    storeDescription?: string;
    portfolioUrl?: string;
    expertise?: string;
    rejectionReason?: string;
  };
}

export default function BecomeASellerPage() {
  const { refreshUser } = useAuth();
  const [state, setState] = useState<SellerAppState | null>(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const [storeName, setStoreName] = useState("");
  const [storeDescription, setStoreDescription] = useState("");
  const [portfolioUrl, setPortfolioUrl] = useState("");
  const [expertise, setExpertise] = useState("Website Templates & UI Kits");

  const loadStatus = async () => {
    try {
      const res = await apiFetch<{ data: SellerAppState }>("/api/users/seller-application", {
        auth: true,
      });
      setState(res.data);
    } catch {
      // Ignore
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadStatus();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await apiFetch("/api/users/seller-application", {
        method: "POST",
        auth: true,
        body: JSON.stringify({
          storeName,
          storeDescription,
          portfolioUrl,
          expertise,
        }),
      });
      toast.success("Seller application submitted for Admin review!");
      await refreshUser();
      await loadStatus();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Could not submit application");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <ProtectedRoute>
      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-zinc-200 bg-white p-7 shadow-sm sm:p-10">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600">
              <Store className="h-6 w-6" />
            </div>
            <div>
              <h1 className="font-heading text-2xl font-bold text-zinc-950 sm:text-3xl">
                Become a PixelMart Seller
              </h1>
              <p className="text-sm text-zinc-500">
                Publish digital assets, reach global buyers, and keep 90% of every verified sale.
              </p>
            </div>
          </div>

          {loading ? (
            <div className="flex justify-center py-14">
              <Loader2 className="h-7 w-7 animate-spin text-indigo-600" />
            </div>
          ) : state?.role === "seller" || state?.application?.status === "approved" ? (
            <div className="mt-8 rounded-2xl border border-emerald-200 bg-emerald-50/70 p-6">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-emerald-600" />
                <div>
                  <h2 className="font-heading text-lg font-bold text-emerald-950">
                    Your Seller Account is Approved!
                  </h2>
                  <p className="mt-1 text-sm text-emerald-800">
                    You now have full access to the Seller Dashboard to upload digital products and
                    track your earnings.
                  </p>
                  <Link
                    href="/dashboard/seller"
                    className="mt-4 inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700"
                  >
                    Open Seller Dashboard <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          ) : state?.role === "admin" ? (
            <div className="mt-8 rounded-2xl border border-zinc-200 bg-zinc-50 p-6 text-sm text-zinc-600">
              You are logged in as an <strong>Admin</strong>. You can review seller applications
              directly from the{" "}
              <Link href="/dashboard/admin/sellers" className="font-semibold text-indigo-600 underline">
                Admin Seller Applications
              </Link>{" "}
              panel.
            </div>
          ) : state?.application?.status === "pending" ? (
            <div className="mt-8 rounded-2xl border border-amber-200 bg-amber-50/70 p-6">
              <div className="flex items-start gap-3">
                <Clock className="mt-0.5 h-6 w-6 shrink-0 text-amber-600" />
                <div>
                  <h2 className="font-heading text-lg font-bold text-amber-950">
                    Application Under Review (Pending)
                  </h2>
                  <p className="mt-1 text-sm text-amber-800">
                    Store Name: <strong>{state.application.storeName}</strong>
                  </p>
                  <p className="mt-1 text-sm text-amber-800">
                    Our Admin team is reviewing your portfolio. Once approved, your role will
                    automatically upgrade from Buyer to Seller.
                  </p>
                </div>
              </div>
            </div>
          ) : (
            <>
              {state?.application?.status === "rejected" && (
                <div className="mt-6 rounded-2xl border border-rose-200 bg-rose-50 p-5">
                  <div className="flex items-start gap-3">
                    <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-600" />
                    <div className="text-sm text-rose-800">
                      <p className="font-bold">Previous application was rejected</p>
                      <p className="mt-1">
                        Reason: {state.application.rejectionReason || "Did not meet criteria."}
                      </p>
                      <p className="mt-1 text-xs">You may update your details and re-apply below.</p>
                    </div>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} className="mt-7 space-y-5">
                <div>
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-zinc-600">
                    Store / Studio Name *
                  </label>
                  <input
                    type="text"
                    required
                    minLength={2}
                    value={storeName}
                    onChange={(e) => setStoreName(e.target.value)}
                    placeholder="e.g. Prism UI Studio"
                    className="w-full rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-2.5 text-sm focus:border-indigo-500 focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-zinc-600">
                    Primary Specialty *
                  </label>
                  <input
                    type="text"
                    required
                    value={expertise}
                    onChange={(e) => setExpertise(e.target.value)}
                    placeholder="Website Templates, Figma UI Kits, Next.js Source Code..."
                    className="w-full rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-2.5 text-sm focus:border-indigo-500 focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-zinc-600">
                    Store Description *
                  </label>
                  <textarea
                    rows={4}
                    required
                    minLength={15}
                    value={storeDescription}
                    onChange={(e) => setStoreDescription(e.target.value)}
                    placeholder="Tell us about the digital products you plan to publish on PixelMart..."
                    className="w-full rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-2.5 text-sm focus:border-indigo-500 focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-zinc-600">
                    Portfolio / GitHub / Dribbble URL (Optional)
                  </label>
                  <input
                    type="url"
                    value={portfolioUrl}
                    onChange={(e) => setPortfolioUrl(e.target.value)}
                    placeholder="https://dribbble.com/yourstudio"
                    className="w-full rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-2.5 text-sm focus:border-indigo-500 focus:bg-white focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 disabled:opacity-60"
                >
                  {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
                  <span>Submit Seller Application</span>
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    </ProtectedRoute>
  );
}
