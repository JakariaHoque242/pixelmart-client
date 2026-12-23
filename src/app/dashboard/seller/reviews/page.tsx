"use client";

import React, { useEffect, useState } from "react";
import { Loader2, Star } from "lucide-react";
import { apiFetch } from "@/lib/api";
import { Product, Review } from "@/lib/types";
import { formatDate } from "@/lib/utils";

export default function SellerReviewsPage() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [productId, setProductId] = useState("all");
  const [rating, setRating] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiFetch<{ data: Product[] }>("/api/products/seller/my-products?limit=50", { auth: true })
      .then((res) => setProducts(res.data || []))
      .catch(() => {});
  }, []);

  useEffect(() => {
    setLoading(true);
    const qs = new URLSearchParams();
    if (productId && productId !== "all") qs.set("productId", productId);
    if (rating) qs.set("rating", rating);

    apiFetch<{ data: Review[] }>(`/api/reviews/seller/list?${qs.toString()}`, { auth: true })
      .then((res) => setReviews(res.data || []))
      .catch(() => setReviews([]))
      .finally(() => setLoading(false));
  }, [productId, rating]);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm">
        <select
          value={productId}
          onChange={(e) => setProductId(e.target.value)}
          className="rounded-xl border border-zinc-200 bg-zinc-50 px-3.5 py-2 text-sm"
        >
          <option value="all">All My Products</option>
          {products.map((p) => (
            <option key={p._id} value={p._id}>
              {p.name}
            </option>
          ))}
        </select>

        <select
          value={rating}
          onChange={(e) => setRating(e.target.value)}
          className="rounded-xl border border-zinc-200 bg-zinc-50 px-3.5 py-2 text-sm"
        >
          <option value="">All Ratings</option>
          {[5, 4, 3, 2, 1].map((r) => (
            <option key={r} value={String(r)}>
              {r} Stars
            </option>
          ))}
        </select>
        <span className="ml-auto text-xs text-zinc-400">
          Customer reviews are read-only for Sellers
        </span>
      </div>

      {loading ? (
        <div className="flex min-h-[40vh] items-center justify-center">
          <Loader2 className="h-7 w-7 animate-spin text-indigo-600" />
        </div>
      ) : reviews.length === 0 ? (
        <div className="rounded-2xl border border-zinc-200 bg-white p-12 text-center text-sm text-zinc-400">
          No customer reviews match the selected filter.
        </div>
      ) : (
        <div className="space-y-4">
          {reviews.map((rev) => (
            <div key={rev._id} className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="font-bold text-zinc-950">{rev.productName}</p>
                  <p className="text-xs text-zinc-500">
                    Reviewed by <strong>{rev.buyerName}</strong> • {formatDate(rev.createdAt)}
                  </p>
                </div>
                <div className="flex items-center gap-0.5 text-amber-400">
                  {Array.from({ length: rev.rating }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" />
                  ))}
                </div>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-zinc-600">{rev.comment}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
