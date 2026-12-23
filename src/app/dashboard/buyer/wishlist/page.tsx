"use client";

import React, { useEffect, useState } from "react";
import { Heart, Loader2 } from "lucide-react";
import { apiFetch } from "@/lib/api";
import { Product } from "@/lib/types";
import { ProductCard } from "@/components/marketplace/ProductCard";

export default function BuyerWishlistPage() {
  const [items, setItems] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiFetch<{ data: Product[] }>("/api/users/wishlist", { auth: true })
      .then((res) => setItems(res.data || []))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <Loader2 className="h-7 w-7 animate-spin text-indigo-600" />
      </div>
    );
  }

  return (
    <div>
      {items.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-zinc-300 bg-white py-16 text-center">
          <Heart className="h-10 w-10 text-zinc-300" />
          <p className="mt-3 font-heading text-base font-bold text-zinc-900">Your wishlist is empty</p>
          <p className="mt-1 text-sm text-zinc-500">
            Tap the heart icon on any digital product to save it for later.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {items.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
