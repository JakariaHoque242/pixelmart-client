"use client";

import React, { useState } from "react";
import Link from "next/link";
import { BadgeCheck, Clock, ExternalLink, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { ProfileEditor } from "@/components/profile/ProfileEditor";
import { useAuth } from "@/context/AuthContext";
import { apiFetch } from "@/lib/api";

export default function SellerProfilePage() {
  const { user, refreshUser } = useAuth();
  const [businessName, setBusinessName] = useState("");
  const [websiteUrl, setWebsiteUrl] = useState("");
  const [notes, setNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleRequestVerification = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await apiFetch("/api/users/seller-verification", {
        method: "POST",
        auth: true,
        body: JSON.stringify({ businessName, websiteUrl, notes }),
      });
      toast.success("Verification request submitted!");
      await refreshUser();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Request failed");
    } finally {
      setSubmitting(false);
    }
  };

  const verStatus = user?.sellerVerification?.status || "none";

  return (
    <div className="max-w-3xl space-y-6">
      {user && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-indigo-200 bg-indigo-50/60 p-5">
          <div>
            <p className="font-heading text-base font-bold text-indigo-950">Public Creator Storefront</p>
            <p className="text-xs text-indigo-700">
              Preview how buyers see your public profile and approved digital products.
            </p>
          </div>
          <Link
            href={`/sellers/${user._id}`}
            className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-700"
          >
            View Public Profile <ExternalLink className="h-3.5 w-3.5" />
          </Link>
        </div>
      )}

      <ProfileEditor />

      {/* Optional 4: Seller Verification Badge */}
      <div className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm sm:p-8">
        <div className="flex items-center gap-2.5">
          <BadgeCheck className="h-6 w-6 text-indigo-600" />
          <h2 className="font-heading text-lg font-bold text-zinc-950">
            Verified Creator Badge
          </h2>
        </div>

        {verStatus === "approved" ? (
          <p className="mt-3 rounded-xl bg-emerald-50 p-4 text-sm font-medium text-emerald-800">
            Congratulations! Your seller profile displays the official Verified Creator badge.
          </p>
        ) : verStatus === "pending" ? (
          <p className="mt-3 inline-flex items-center gap-2 rounded-xl bg-amber-50 p-4 text-sm font-medium text-amber-800">
            <Clock className="h-4 w-4" /> Your verification request is currently under Admin review.
          </p>
        ) : (
          <form onSubmit={handleRequestVerification} className="mt-4 space-y-4">
            <p className="text-xs text-zinc-500">
              Submit your studio or business details to receive a Verified Creator badge on your
              public profile and product listings.
            </p>
            <input
              type="text"
              required
              value={businessName}
              onChange={(e) => setBusinessName(e.target.value)}
              placeholder="Studio or Business Name"
              className="w-full rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-2.5 text-sm"
            />
            <input
              type="url"
              value={websiteUrl}
              onChange={(e) => setWebsiteUrl(e.target.value)}
              placeholder="Official Website / Portfolio URL (optional)"
              className="w-full rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-2.5 text-sm"
            />
            <textarea
              rows={3}
              required
              minLength={10}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Briefly describe your creative work or credentials..."
              className="w-full rounded-xl border border-zinc-200 bg-zinc-50 p-3 text-sm"
            />
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center gap-2 rounded-xl bg-zinc-950 px-5 py-2.5 text-xs font-semibold text-white hover:bg-indigo-600 disabled:opacity-50"
            >
              {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
              <span>Request Verification Badge</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
