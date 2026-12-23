"use client";

import React, { useEffect, useState } from "react";
import { Loader2, Star, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { apiFetch } from "@/lib/api";
import { Review } from "@/lib/types";
import { formatDate } from "@/lib/utils";

export default function AdminReviewsPage() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    try {
      const res = await apiFetch<{ data: Review[] }>("/api/reviews/admin/all?limit=50", {
        auth: true,
      });
      setReviews(res.data || []);
    } catch {
      // Ignore
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const handleModerateRemove = async (id: string) => {
    const moderationReason = prompt(
      "Enter the moderation reason for removing this review (min 5 chars):"
    );
    if (!moderationReason || moderationReason.trim().length < 5) {
      toast.error("A valid moderation reason is required.");
      return;
    }
    try {
      await apiFetch(`/api/reviews/admin/${id}/remove`, {
        method: "PATCH",
        auth: true,
        body: JSON.stringify({ moderationReason: moderationReason.trim() }),
      });
      toast.success("Review removed and moderation reason recorded.");
      await load();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to remove review");
    }
  };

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
        <h2 className="font-heading text-lg font-bold text-zinc-950">Review Moderation</h2>
        <p className="text-xs text-zinc-500">
          Remove reviews that violate platform guidelines. A moderation reason is mandatory.
        </p>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-zinc-100 bg-zinc-50/70 text-xs uppercase text-zinc-500">
            <tr>
              <th className="px-5 py-3.5">Reviewer</th>
              <th className="px-5 py-3.5">Product</th>
              <th className="px-5 py-3.5">Rating</th>
              <th className="px-5 py-3.5">Comment</th>
              <th className="px-5 py-3.5">Date</th>
              <th className="px-5 py-3.5 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-100">
            {reviews.map((rev) => (
              <tr key={rev._id} className="align-top hover:bg-zinc-50/50">
                <td className="px-5 py-4 font-bold text-zinc-900">{rev.buyerName}</td>
                <td className="px-5 py-4 font-medium text-indigo-600">{rev.productName}</td>
                <td className="px-5 py-4">
                  <span className="inline-flex items-center gap-1 font-bold text-amber-600">
                    <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" /> {rev.rating}
                  </span>
                </td>
                <td className="max-w-md px-5 py-4 text-zinc-600">{rev.comment}</td>
                <td className="px-5 py-4 text-zinc-500">{formatDate(rev.createdAt)}</td>
                <td className="px-5 py-4 text-right">
                  <button
                    onClick={() => handleModerateRemove(rev._id)}
                    className="inline-flex items-center gap-1 rounded-xl border border-rose-200 bg-rose-50 px-3 py-1.5 text-xs font-semibold text-rose-700 hover:bg-rose-100"
                  >
                    <Trash2 className="h-3.5 w-3.5" /> Remove
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
