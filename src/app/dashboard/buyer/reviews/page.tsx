"use client";

import React, { useEffect, useState } from "react";
import { Edit3, Loader2, Star, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { apiFetch } from "@/lib/api";
import { Review } from "@/lib/types";
import { formatDate } from "@/lib/utils";

interface PendingReviewProduct {
  productId: string;
  productName: string;
  thumbnail: string;
}

export default function BuyerReviewsPage() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [pendingProducts, setPendingProducts] = useState<PendingReviewProduct[]>([]);
  const [loading, setLoading] = useState(true);

  const [selectedProductId, setSelectedProductId] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [saving, setSaving] = useState(false);

  const load = async () => {
    try {
      const res = await apiFetch<{
        data: { reviews: Review[]; pendingReviewProducts: PendingReviewProduct[] };
      }>("/api/reviews/my-reviews", { auth: true });
      setReviews(res.data.reviews || []);
      setPendingProducts(res.data.pendingReviewProducts || []);
    } catch {
      // Ignore
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      if (editingId) {
        await apiFetch(`/api/reviews/${editingId}`, {
          method: "PATCH",
          auth: true,
          body: JSON.stringify({ rating, comment }),
        });
        toast.success("Review updated");
      } else {
        if (!selectedProductId) {
          toast.error("Please select a purchased product");
          return;
        }
        await apiFetch("/api/reviews", {
          method: "POST",
          auth: true,
          body: JSON.stringify({ productId: selectedProductId, rating, comment }),
        });
        toast.success("Review submitted!");
      }
      setEditingId(null);
      setSelectedProductId("");
      setRating(5);
      setComment("");
      await load();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Could not save review");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await apiFetch(`/api/reviews/${id}`, { method: "DELETE", auth: true });
      toast.success("Review deleted");
      await load();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Delete failed");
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
    <div className="space-y-6">
      {(pendingProducts.length > 0 || editingId) && (
        <form
          onSubmit={handleSubmit}
          className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm"
        >
          <h2 className="font-heading text-base font-bold text-zinc-950">
            {editingId ? "Edit Your Review" : "Review a Purchased Product"}
          </h2>

          {!editingId && (
            <div className="mt-4">
              <label className="mb-1.5 block text-xs font-semibold uppercase text-zinc-500">
                Select Purchased Product
              </label>
              <select
                required
                value={selectedProductId}
                onChange={(e) => setSelectedProductId(e.target.value)}
                className="w-full rounded-xl border border-zinc-200 bg-zinc-50 px-3.5 py-2.5 text-sm focus:border-indigo-500 focus:bg-white focus:outline-none"
              >
                <option value="">Choose a product...</option>
                {pendingProducts.map((p) => (
                  <option key={p.productId} value={p.productId}>
                    {p.productName}
                  </option>
                ))}
              </select>
            </div>
          )}

          <div className="mt-4 flex items-center gap-1.5">
            {[1, 2, 3, 4, 5].map((s) => (
              <button key={s} type="button" onClick={() => setRating(s)}>
                <Star
                  className={`h-6 w-6 ${
                    s <= rating ? "fill-amber-400 text-amber-400" : "text-zinc-300"
                  }`}
                />
              </button>
            ))}
          </div>

          <textarea
            rows={3}
            required
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder="Write your feedback..."
            className="mt-3 w-full rounded-xl border border-zinc-200 bg-zinc-50 p-3 text-sm focus:border-indigo-500 focus:bg-white focus:outline-none"
          />

          <div className="mt-4 flex gap-2">
            <button
              type="submit"
              disabled={saving}
              className="rounded-xl bg-indigo-600 px-5 py-2 text-xs font-semibold text-white hover:bg-indigo-700 disabled:opacity-50"
            >
              {saving ? "Saving..." : editingId ? "Update Review" : "Submit Review"}
            </button>
            {editingId && (
              <button
                type="button"
                onClick={() => {
                  setEditingId(null);
                  setComment("");
                  setRating(5);
                }}
                className="rounded-xl border border-zinc-200 px-4 py-2 text-xs font-semibold text-zinc-600"
              >
                Cancel
              </button>
            )}
          </div>
        </form>
      )}

      <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm">
        <h2 className="font-heading text-lg font-bold text-zinc-950">
          My Submitted Reviews ({reviews.length})
        </h2>
        <div className="mt-4 space-y-4">
          {reviews.length === 0 ? (
            <p className="py-8 text-center text-sm text-zinc-400">
              You have not submitted any reviews yet.
            </p>
          ) : (
            reviews.map((rev) => (
              <div
                key={rev._id}
                className="flex items-start justify-between gap-4 rounded-xl border border-zinc-100 bg-zinc-50 p-4"
              >
                <div>
                  <p className="font-bold text-zinc-950">{rev.productName}</p>
                  <div className="mt-1 flex items-center gap-1 text-amber-400">
                    {Array.from({ length: rev.rating }).map((_, i) => (
                      <Star key={i} className="h-3.5 w-3.5 fill-current" />
                    ))}
                    <span className="ml-2 text-xs text-zinc-400">{formatDate(rev.createdAt)}</span>
                  </div>
                  <p className="mt-2 text-sm text-zinc-600">{rev.comment}</p>
                </div>
                <div className="flex shrink-0 gap-1">
                  <button
                    onClick={() => {
                      setEditingId(rev._id);
                      setRating(rev.rating);
                      setComment(rev.comment);
                    }}
                    className="rounded-lg p-2 text-zinc-500 hover:bg-white hover:text-indigo-600"
                  >
                    <Edit3 className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => handleDelete(rev._id)}
                    className="rounded-lg p-2 text-zinc-500 hover:bg-white hover:text-rose-600"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
