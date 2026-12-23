"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, GitCompare, Heart, Star } from "lucide-react";
import { Product } from "@/lib/types";
import { cn, formatCurrency } from "@/lib/utils";
import { useStore } from "@/context/StoreContext";

export function ProductCard({ product }: { product: Product }) {
  const { toggleWishlist, isInWishlist, toggleCompare, isInCompare } = useStore();
  const wishlisted = isInWishlist(product._id);
  const compared = isInCompare(product._id);

  const hasDiscount =
    typeof product.discountPrice === "number" &&
    product.discountPrice > 0 &&
    product.discountPrice < product.price;

  return (
    <motion.article
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-zinc-200/90 bg-white shadow-sm transition-shadow hover:border-indigo-200 hover:shadow-lg hover:shadow-indigo-950/5"
    >
      {/* Uniform 16:10 Thumbnail */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-zinc-100">
        <Link href={`/products/${product._id}`} className="block h-full w-full">
          <img
            src={product.thumbnail}
            alt={product.name}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </Link>

        {/* Top Badges */}
        <div className="pointer-events-none absolute left-3 top-3 flex flex-wrap items-center gap-1.5">
          <span className="rounded-lg bg-zinc-950/80 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-sm">
            {product.category}
          </span>
          {hasDiscount && (
            <span className="rounded-lg bg-emerald-500 px-2 py-1 text-[11px] font-bold text-white">
              {Math.round(((product.price - (product.discountPrice || 0)) / product.price) * 100)}% OFF
            </span>
          )}
        </div>

        {/* Action Pills */}
        <div className="absolute right-3 top-3 flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => toggleCompare(product)}
            title={compared ? "Remove from compare" : "Compare product"}
            className={cn(
              "flex h-8 w-8 items-center justify-center rounded-lg backdrop-blur-sm transition",
              compared
                ? "bg-indigo-600 text-white"
                : "bg-white/90 text-zinc-700 hover:bg-indigo-600 hover:text-white"
            )}
          >
            <GitCompare className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => toggleWishlist(product._id)}
            title={wishlisted ? "Remove from wishlist" : "Save to wishlist"}
            className={cn(
              "flex h-8 w-8 items-center justify-center rounded-lg backdrop-blur-sm transition",
              wishlisted
                ? "bg-rose-500 text-white"
                : "bg-white/90 text-zinc-700 hover:bg-rose-500 hover:text-white"
            )}
          >
            <Heart className={cn("h-3.5 w-3.5", wishlisted && "fill-current")} />
          </button>
        </div>

        <span className="absolute bottom-3 right-3 rounded-md bg-white/90 px-2 py-0.5 text-[11px] font-semibold uppercase text-zinc-800 backdrop-blur-sm">
          {product.fileType}
        </span>
      </div>

      {/* Equal-height Content Body */}
      <div className="flex flex-1 flex-col p-5">
        <div className="mb-2 flex items-center justify-between gap-2 text-xs text-zinc-500">
          <span className="truncate font-medium text-zinc-600">by {product.sellerName}</span>
          <span className="inline-flex shrink-0 items-center gap-1 font-semibold text-zinc-800">
            <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
            {product.averageRating > 0 ? product.averageRating.toFixed(1) : "New"}
          </span>
        </div>

        <Link href={`/products/${product._id}`} className="group/title">
          <h3 className="line-clamp-1 text-base font-bold text-zinc-950 transition-colors group-hover/title:text-indigo-600">
            {product.name}
          </h3>
        </Link>

        <p className="mt-1.5 line-clamp-2 flex-1 text-sm leading-relaxed text-zinc-500">
          {product.shortDescription}
        </p>

        <div className="mt-5 flex items-center justify-between border-t border-zinc-100 pt-4">
          <div className="flex items-baseline gap-2">
            <span className="text-lg font-bold text-zinc-950">
              {formatCurrency(hasDiscount ? (product.discountPrice as number) : product.price)}
            </span>
            {hasDiscount && (
              <span className="text-xs font-medium text-zinc-400 line-through">
                {formatCurrency(product.price)}
              </span>
            )}
          </div>

          <Link
            href={`/products/${product._id}`}
            className="inline-flex items-center gap-1.5 rounded-xl bg-zinc-950 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-indigo-600"
          >
            <span>View Details</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </motion.article>
  );
}
