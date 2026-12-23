"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import {
  ArrowLeft,
  BadgeCheck,
  Calendar,
  Download,
  Edit3,
  FileArchive,
  HardDrive,
  Heart,
  Loader2,
  ShieldCheck,
  ShoppingBag,
  Star,
  Tag,
  Trash2,
} from "lucide-react";
import { toast } from "sonner";
import { apiFetch, downloadProtectedAsset } from "@/lib/api";
import { Product, Review } from "@/lib/types";
import { formatCurrency, formatDate } from "@/lib/utils";
import { useAuth } from "@/context/AuthContext";
import { useStore } from "@/context/StoreContext";

export default function ProductDetailsPage() {
  const params = useParams();
  const id = String(params?.id || "");
  const router = useRouter();
  const { user } = useAuth();
  const { addToCart, isInCart, toggleWishlist, isInWishlist } = useStore();

  const [product, setProduct] = useState<Product | null>(null);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [activeImage, setActiveImage] = useState<string>("");
  const [loading, setLoading] = useState(true);
  const [downloading, setDownloading] = useState(false);

  // Review state
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [editingReviewId, setEditingReviewId] = useState<string | null>(null);
  const [submittingReview, setSubmittingReview] = useState(false);

  const loadData = useCallback(async () => {
    try {
      const [pRes, rRes] = await Promise.all([
        apiFetch<{ data: Product }>(`/api/products/${id}`, { auth: true }),
        apiFetch<{ data: Review[] }>(`/api/reviews/product/${id}`),
      ]);
      setProduct(pRes.data);
      setActiveImage(pRes.data.thumbnail);
      setReviews(rRes.data || []);
    } catch {
      setProduct(null);
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    if (id) loadData();
  }, [id, loadData]);

  const handleBuyNow = () => {
    if (!product) return;
    if (!user) {
      toast.info("Please log in to purchase this digital product");
      router.push(`/login?redirect=${encodeURIComponent(`/products/${product._id}`)}`);
      return;
    }
    if (!isInCart(product._id)) {
      addToCart(product);
    }
    router.push("/checkout");
  };

  const handleAddToCart = () => {
    if (!product) return;
    if (!user) {
      toast.info("Please log in to add products to your cart");
      router.push(`/login?redirect=${encodeURIComponent(`/products/${product._id}`)}`);
      return;
    }
    addToCart(product);
  };

  const handleDownload = async () => {
    if (!product) return;
    setDownloading(true);
    try {
      await downloadProtectedAsset(product._id, product.fileName || `${product.slug}.zip`);
      toast.success("Download started!");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Download failed");
    } finally {
      setDownloading(false);
    }
  };

  const handleReviewSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!product) return;
    setSubmittingReview(true);
    try {
      if (editingReviewId) {
        await apiFetch(`/api/reviews/${editingReviewId}`, {
          method: "PATCH",
          auth: true,
          body: JSON.stringify({ rating, comment }),
        });
        toast.success("Review updated!");
      } else {
        await apiFetch("/api/reviews", {
          method: "POST",
          auth: true,
          body: JSON.stringify({ productId: product._id, rating, comment }),
        });
        toast.success("Review submitted!");
      }
      setComment("");
      setRating(5);
      setEditingReviewId(null);
      await loadData();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Could not save review");
    } finally {
      setSubmittingReview(false);
    }
  };

  const handleDeleteReview = async (reviewId: string) => {
    try {
      await apiFetch(`/api/reviews/${reviewId}`, { method: "DELETE", auth: true });
      toast.success("Review deleted");
      await loadData();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Delete failed");
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-[65vh] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-indigo-600" />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-20 text-center">
        <h1 className="font-heading text-2xl font-bold text-zinc-950">Product not found</h1>
        <p className="mt-2 text-sm text-zinc-500">
          This digital product may have been archived or is pending approval.
        </p>
        <Link
          href="/explore"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white"
        >
          <ArrowLeft className="h-4 w-4" /> Back to Explore
        </Link>
      </div>
    );
  }

  const hasDiscount =
    typeof product.discountPrice === "number" &&
    product.discountPrice > 0 &&
    product.discountPrice < product.price;
  const effectivePrice = hasDiscount ? (product.discountPrice as number) : product.price;
  const myReview = user ? reviews.find((r) => r.buyerId === user._id) : null;
  const isOwnProduct = user?._id === product.sellerId;
  const canReview = Boolean(user && product.hasPurchased && !isOwnProduct && (!myReview || editingReviewId));
  const gallery = Array.from(new Set([product.thumbnail, ...(product.previewImages || [])]));

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Link
        href="/explore"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-zinc-500 transition hover:text-indigo-600"
      >
        <ArrowLeft className="h-4 w-4" /> Back to Explore Products
      </Link>

      <div className="mt-6 grid grid-cols-1 gap-10 lg:grid-cols-12">
        {/* Left: Preview Gallery & Full Description */}
        <div className="space-y-8 lg:col-span-8">
          <div className="overflow-hidden rounded-3xl border border-zinc-200 bg-white p-3 shadow-sm">
            <div className="aspect-[16/10] w-full overflow-hidden rounded-2xl bg-zinc-100">
              <img
                src={activeImage || product.thumbnail}
                alt={product.name}
                className="h-full w-full object-cover"
              />
            </div>
            {gallery.length > 1 && (
              <div className="mt-3 flex gap-3 overflow-x-auto pb-1">
                {gallery.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveImage(img)}
                    className={`h-16 w-24 shrink-0 overflow-hidden rounded-xl border-2 transition ${
                      activeImage === img ? "border-indigo-600" : "border-transparent opacity-70 hover:opacity-100"
                    }`}
                  >
                    <img src={img} alt={`Preview ${i + 1}`} className="h-full w-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Description */}
          <div className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm sm:p-8">
            <h2 className="font-heading text-xl font-bold text-zinc-950">About this Digital Asset</h2>
            <p className="mt-3 text-base font-medium text-zinc-700">{product.shortDescription}</p>
            <div className="mt-4 whitespace-pre-line text-sm leading-relaxed text-zinc-600">
              {product.fullDescription}
            </div>

            {product.tags && product.tags.length > 0 && (
              <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-zinc-100 pt-5">
                <Tag className="h-4 w-4 text-zinc-400" />
                {product.tags.map((tag) => (
                  <Link
                    key={tag}
                    href={`/explore?search=${encodeURIComponent(tag)}`}
                    className="rounded-lg bg-zinc-100 px-2.5 py-1 text-xs font-medium text-zinc-700 transition hover:bg-indigo-50 hover:text-indigo-700"
                  >
                    #{tag}
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* Verified Customer Reviews */}
          <div className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm sm:p-8">
            <div className="flex items-center justify-between">
              <h2 className="font-heading text-xl font-bold text-zinc-950">
                Verified Customer Reviews ({reviews.length})
              </h2>
              <div className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-3 py-1 text-sm font-bold text-amber-700">
                <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                {product.averageRating > 0 ? product.averageRating.toFixed(1) : "No ratings yet"}
              </div>
            </div>

            {canReview && (
              <form
                onSubmit={handleReviewSubmit}
                className="mt-6 rounded-2xl border border-indigo-100 bg-indigo-50/40 p-5"
              >
                <h3 className="text-sm font-bold text-zinc-900">
                  {editingReviewId ? "Edit Your Review" : "Write a Verified Buyer Review"}
                </h3>
                <div className="mt-3 flex items-center gap-1.5">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setRating(star)}
                      className="p-0.5"
                    >
                      <Star
                        className={`h-6 w-6 ${
                          star <= rating ? "fill-amber-400 text-amber-400" : "text-zinc-300"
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
                  placeholder="Share your honest experience with this asset..."
                  className="mt-3 w-full rounded-xl border border-zinc-200 bg-white p-3 text-sm focus:border-indigo-500 focus:outline-none"
                />
                <div className="mt-3 flex items-center gap-2">
                  <button
                    type="submit"
                    disabled={submittingReview}
                    className="rounded-xl bg-indigo-600 px-5 py-2 text-xs font-semibold text-white hover:bg-indigo-700 disabled:opacity-60"
                  >
                    {submittingReview
                      ? "Saving..."
                      : editingReviewId
                      ? "Update Review"
                      : "Submit Review"}
                  </button>
                  {editingReviewId && (
                    <button
                      type="button"
                      onClick={() => {
                        setEditingReviewId(null);
                        setComment("");
                        setRating(5);
                      }}
                      className="rounded-xl border border-zinc-200 bg-white px-4 py-2 text-xs font-semibold text-zinc-600"
                    >
                      Cancel
                    </button>
                  )}
                </div>
              </form>
            )}

            <div className="mt-6 space-y-4">
              {reviews.length === 0 ? (
                <p className="text-sm text-zinc-500">
                  No reviews yet. Be the first verified buyer to review this product!
                </p>
              ) : (
                reviews.map((rev) => (
                  <div
                    key={rev._id}
                    className="rounded-2xl border border-zinc-100 bg-zinc-50/70 p-4"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-bold text-zinc-900">{rev.buyerName}</span>
                          <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-700">
                            Verified Purchase
                          </span>
                        </div>
                        <div className="mt-1 flex items-center gap-1 text-amber-400">
                          {Array.from({ length: rev.rating }).map((_, i) => (
                            <Star key={i} className="h-3.5 w-3.5 fill-current" />
                          ))}
                          <span className="ml-2 text-xs text-zinc-400">
                            {formatDate(rev.createdAt)}
                          </span>
                        </div>
                      </div>

                      {user?._id === rev.buyerId && (
                        <div className="flex items-center gap-1.5">
                          <button
                            onClick={() => {
                              setEditingReviewId(rev._id);
                              setRating(rev.rating);
                              setComment(rev.comment);
                            }}
                            className="rounded-lg p-1.5 text-zinc-500 hover:bg-white hover:text-indigo-600"
                            title="Edit review"
                          >
                            <Edit3 className="h-4 w-4" />
                          </button>
                          <button
                            onClick={() => handleDeleteReview(rev._id)}
                            className="rounded-lg p-1.5 text-zinc-500 hover:bg-white hover:text-rose-600"
                            title="Delete review"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      )}
                    </div>
                    <p className="mt-2.5 text-sm leading-relaxed text-zinc-600">{rev.comment}</p>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        {/* Right: Purchase Card & Metadata */}
        <aside className="space-y-6 lg:col-span-4">
          <div className="sticky top-24 rounded-3xl border border-zinc-200 bg-white p-6 shadow-lg shadow-indigo-950/5">
            <span className="inline-block rounded-lg bg-indigo-50 px-3 py-1 text-xs font-bold text-indigo-700">
              {product.category}
            </span>
            <h1 className="mt-3 font-heading text-2xl font-bold tracking-tight text-zinc-950">
              {product.name}
            </h1>

            <div className="mt-4 flex items-baseline gap-3">
              <span className="font-heading text-3xl font-extrabold text-zinc-950">
                {formatCurrency(effectivePrice)}
              </span>
              {hasDiscount && (
                <>
                  <span className="text-base font-medium text-zinc-400 line-through">
                    {formatCurrency(product.price)}
                  </span>
                  <span className="rounded-md bg-emerald-100 px-2 py-0.5 text-xs font-bold text-emerald-700">
                    Save {formatCurrency(product.price - effectivePrice)}
                  </span>
                </>
              )}
            </div>

            {/* Action Buttons */}
            <div className="mt-6 space-y-3">
              {product.hasPurchased ? (
                <button
                  onClick={handleDownload}
                  disabled={downloading}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700 disabled:opacity-60"
                >
                  {downloading ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Download className="h-4 w-4" />
                  )}
                  <span>Download Purchased Asset</span>
                </button>
              ) : (
                <>
                  <button
                    onClick={handleBuyNow}
                    disabled={isOwnProduct}
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 py-3.5 text-sm font-semibold text-white shadow-md shadow-indigo-600/20 transition hover:bg-indigo-700 disabled:opacity-50"
                  >
                    <ShoppingBag className="h-4 w-4" />
                    <span>{isOwnProduct ? "Your Own Product" : "Buy Now"}</span>
                  </button>
                  {!isOwnProduct && (
                    <div className="grid grid-cols-5 gap-2">
                      <button
                        onClick={handleAddToCart}
                        className="col-span-4 rounded-xl border border-zinc-200 bg-white py-3 text-sm font-semibold text-zinc-800 transition hover:border-indigo-300 hover:bg-indigo-50/40"
                      >
                        {isInCart(product._id) ? "In Cart — View Checkout" : "Add to Cart"}
                      </button>
                      <button
                        onClick={() => toggleWishlist(product._id)}
                        className={`flex items-center justify-center rounded-xl border transition ${
                          isInWishlist(product._id)
                            ? "border-rose-200 bg-rose-50 text-rose-600"
                            : "border-zinc-200 bg-white text-zinc-600 hover:text-rose-600"
                        }`}
                        title="Save to Wishlist"
                      >
                        <Heart
                          className={`h-4 w-4 ${isInWishlist(product._id) ? "fill-current" : ""}`}
                        />
                      </button>
                    </div>
                  )}
                </>
              )}
            </div>

            {/* File Metadata */}
            <div className="mt-6 space-y-3 border-t border-zinc-100 pt-5 text-sm">
              <div className="flex items-center justify-between text-zinc-600">
                <span className="inline-flex items-center gap-2">
                  <FileArchive className="h-4 w-4 text-zinc-400" /> File Format
                </span>
                <span className="font-semibold text-zinc-900">{product.fileType}</span>
              </div>
              <div className="flex items-center justify-between text-zinc-600">
                <span className="inline-flex items-center gap-2">
                  <HardDrive className="h-4 w-4 text-zinc-400" /> File Size
                </span>
                <span className="font-semibold text-zinc-900">{product.fileSize}</span>
              </div>
              <div className="flex items-center justify-between text-zinc-600">
                <span className="inline-flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-zinc-400" /> Last Updated
                </span>
                <span className="font-semibold text-zinc-900">
                  {formatDate(product.updatedAt)} {product.version ? `(v${product.version})` : ""}
                </span>
              </div>
              <div className="flex items-center justify-between text-zinc-600">
                <span className="inline-flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 text-emerald-500" /> Sales
                </span>
                <span className="font-semibold text-zinc-900">{product.totalSales} verified</span>
              </div>
            </div>

            {/* Seller Card */}
            <div className="mt-6 border-t border-zinc-100 pt-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                Created By
              </p>
              <Link
                href={`/sellers/${product.sellerId}`}
                className="mt-2.5 flex items-center gap-3 rounded-2xl border border-zinc-100 bg-zinc-50 p-3 transition hover:border-indigo-200 hover:bg-indigo-50/30"
              >
                <img
                  src={
                    product.sellerInfo?.image ||
                    product.sellerImage ||
                    `https://ui-avatars.com/api/?name=${encodeURIComponent(product.sellerName)}&background=4f46e5&color=fff`
                  }
                  alt={product.sellerName}
                  className="h-11 w-11 rounded-xl object-cover"
                />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5">
                    <span className="truncate text-sm font-bold text-zinc-950">
                      {product.sellerInfo?.storeName || product.sellerName}
                    </span>
                    {product.sellerInfo?.isVerified && (
                      <BadgeCheck className="h-4 w-4 shrink-0 text-indigo-600" />
                    )}
                  </div>
                  <span className="text-xs font-medium text-indigo-600">View public profile →</span>
                </div>
              </Link>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
