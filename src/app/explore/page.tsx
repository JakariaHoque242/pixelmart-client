"use client";

import React, { Suspense, useCallback, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { ChevronLeft, ChevronRight, PackageSearch, RotateCcw, SlidersHorizontal } from "lucide-react";
import { apiFetch } from "@/lib/api";
import { Category, PaginationMeta, Product } from "@/lib/types";
import { ProductCard } from "@/components/marketplace/ProductCard";
import { SearchBar } from "@/components/marketplace/SearchBar";

function ExploreContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const search = searchParams.get("search") || "";
  const category = searchParams.get("category") || "all";
  const minPrice = searchParams.get("minPrice") || "";
  const maxPrice = searchParams.get("maxPrice") || "";
  const rating = searchParams.get("rating") || "";
  const fileType = searchParams.get("fileType") || "all";
  const sort = searchParams.get("sort") || "newest";
  const page = Number(searchParams.get("page") || 1);

  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [fileTypes, setFileTypes] = useState<string[]>([]);
  const [pagination, setPagination] = useState<PaginationMeta>({
    total: 0,
    page: 1,
    limit: 9,
    totalPages: 1,
  });
  const [loading, setLoading] = useState(true);

  const updateParams = useCallback(
    (updates: Record<string, string | number | null>) => {
      const next = new URLSearchParams(searchParams.toString());
      Object.entries(updates).forEach(([key, val]) => {
        if (val === null || val === "" || val === "all") {
          next.delete(key);
        } else {
          next.set(key, String(val));
        }
      });
      if (!("page" in updates)) {
        next.set("page", "1");
      }
      router.push(`/explore?${next.toString()}`);
    },
    [router, searchParams]
  );

  useEffect(() => {
    apiFetch<{ data: Category[] }>("/api/categories")
      .then((res) => setCategories(res.data || []))
      .catch(() => {});
  }, []);

  useEffect(() => {
    let active = true;
    setLoading(true);
    const qs = new URLSearchParams();
    if (search) qs.set("search", search);
    if (category && category !== "all") qs.set("category", category);
    if (minPrice) qs.set("minPrice", minPrice);
    if (maxPrice) qs.set("maxPrice", maxPrice);
    if (rating) qs.set("rating", rating);
    if (fileType && fileType !== "all") qs.set("fileType", fileType);
    if (sort) qs.set("sort", sort);
    qs.set("page", String(page));
    qs.set("limit", "9");

    apiFetch<{
      data: Product[];
      meta?: { fileTypes?: string[] };
      pagination: PaginationMeta;
    }>(`/api/products?${qs.toString()}`)
      .then((res) => {
        if (!active) return;
        setProducts(res.data || []);
        if (res.meta?.fileTypes) setFileTypes(res.meta.fileTypes);
        if (res.pagination) setPagination(res.pagination);
      })
      .catch(() => {
        if (active) setProducts([]);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [search, category, minPrice, maxPrice, rating, fileType, sort, page]);

  const resetAll = () => router.push("/explore");

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Header & Inline Search */}
      <div className="flex flex-col gap-5 border-b border-zinc-200 pb-8 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-indigo-600">
            Marketplace Catalog
          </span>
          <h1 className="mt-1 font-heading text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl">
            Explore Digital Products
          </h1>
          <p className="mt-1.5 text-sm text-zinc-500">
            Showing {pagination.total} approved creative assets ready for instant download.
          </p>
        </div>

        <div className="w-full max-w-md">
          <SearchBar
            variant="inline"
            initialValue={search}
            onSearch={(kw) => updateParams({ search: kw })}
          />
        </div>
      </div>

      {/* Filters + Grid */}
      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Sidebar Filters */}
        <aside className="space-y-6 lg:col-span-3">
          <div className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between border-b border-zinc-100 pb-3">
              <span className="inline-flex items-center gap-2 text-sm font-bold text-zinc-900">
                <SlidersHorizontal className="h-4 w-4 text-indigo-600" />
                Filters
              </span>
              <button
                onClick={resetAll}
                className="inline-flex items-center gap-1 text-xs font-semibold text-zinc-500 hover:text-indigo-600"
              >
                <RotateCcw className="h-3.5 w-3.5" /> Reset
              </button>
            </div>

            <div className="mt-4 space-y-5">
              {/* Category */}
              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-zinc-500">
                  Category
                </label>
                <select
                  value={category}
                  onChange={(e) => updateParams({ category: e.target.value })}
                  className="w-full rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-2 text-sm text-zinc-800 focus:border-indigo-500 focus:bg-white focus:outline-none"
                >
                  <option value="all">All Categories</option>
                  {categories.map((cat) => (
                    <option key={cat._id} value={cat.name}>
                      {cat.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Price Range */}
              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-zinc-500">
                  Price Range (USD)
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="number"
                    min={0}
                    placeholder="Min $"
                    defaultValue={minPrice}
                    onBlur={(e) => updateParams({ minPrice: e.target.value })}
                    className="w-full rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-2 text-sm focus:border-indigo-500 focus:bg-white focus:outline-none"
                  />
                  <input
                    type="number"
                    min={0}
                    placeholder="Max $"
                    defaultValue={maxPrice}
                    onBlur={(e) => updateParams({ maxPrice: e.target.value })}
                    className="w-full rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-2 text-sm focus:border-indigo-500 focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              {/* Rating */}
              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-zinc-500">
                  Minimum Rating
                </label>
                <select
                  value={rating}
                  onChange={(e) => updateParams({ rating: e.target.value })}
                  className="w-full rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-2 text-sm text-zinc-800 focus:border-indigo-500 focus:bg-white focus:outline-none"
                >
                  <option value="">Any Rating</option>
                  <option value="4.5">4.5 ★ & above</option>
                  <option value="4">4.0 ★ & above</option>
                  <option value="3">3.0 ★ & above</option>
                </select>
              </div>

              {/* File Type */}
              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-zinc-500">
                  File Type
                </label>
                <select
                  value={fileType}
                  onChange={(e) => updateParams({ fileType: e.target.value })}
                  className="w-full rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-2 text-sm text-zinc-800 focus:border-indigo-500 focus:bg-white focus:outline-none"
                >
                  <option value="all">All File Types</option>
                  {(fileTypes.length > 0 ? fileTypes : ["ZIP", "FIG", "PDF", "PPTX", "SVG"]).map(
                    (ft) => (
                      <option key={ft} value={ft}>
                        {ft}
                      </option>
                    )
                  )}
                </select>
              </div>
            </div>
          </div>
        </aside>

        {/* Results Grid */}
        <div className="lg:col-span-9">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-zinc-200 bg-white px-4 py-3 shadow-sm">
            <p className="text-sm text-zinc-600">
              {search ? (
                <>
                  Results for <span className="font-bold text-zinc-950">“{search}”</span> (
                  {pagination.total})
                </>
              ) : (
                <>
                  Page <span className="font-bold text-zinc-950">{pagination.page}</span> of{" "}
                  {pagination.totalPages} ({pagination.total} assets)
                </>
              )}
            </p>
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-zinc-500">Sort by:</span>
              <select
                value={sort}
                onChange={(e) => updateParams({ sort: e.target.value })}
                className="rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-1.5 text-sm font-medium text-zinc-800 focus:border-indigo-500 focus:outline-none"
              >
                <option value="newest">Recently Added</option>
                <option value="best_selling">Best Selling / Most Popular</option>
                <option value="price_asc">Price: Low to High</option>
                <option value="price_desc">Price: High to Low</option>
              </select>
            </div>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {Array.from({ length: 6 }).map((_, idx) => (
                <div key={idx} className="h-88 animate-pulse rounded-2xl bg-zinc-200/70" />
              ))}
            </div>
          ) : products.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-zinc-300 bg-white px-6 py-20 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-zinc-100 text-zinc-400">
                <PackageSearch className="h-7 w-7" />
              </div>
              <h3 className="mt-4 font-heading text-lg font-bold text-zinc-900">
                No matching digital products found
              </h3>
              <p className="mt-1 max-w-sm text-sm text-zinc-500">
                Try adjusting your search keywords, price range, or category filters.
              </p>
              <button
                onClick={resetAll}
                className="mt-5 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700"
              >
                Clear All Filters
              </button>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
                {products.map((product) => (
                  <ProductCard key={product._id} product={product} />
                ))}
              </div>

              {/* Challenge 2: Pagination Controls */}
              {pagination.totalPages > 1 && (
                <div className="mt-10 flex items-center justify-center gap-2">
                  <button
                    disabled={pagination.page <= 1}
                    onClick={() => updateParams({ page: pagination.page - 1 })}
                    className="inline-flex items-center gap-1 rounded-xl border border-zinc-200 bg-white px-3.5 py-2 text-sm font-semibold text-zinc-700 transition hover:bg-zinc-50 disabled:opacity-40"
                  >
                    <ChevronLeft className="h-4 w-4" /> Prev
                  </button>
                  {Array.from({ length: pagination.totalPages }, (_, i) => i + 1).map((p) => (
                    <button
                      key={p}
                      onClick={() => updateParams({ page: p })}
                      className={`h-10 w-10 rounded-xl text-sm font-semibold transition ${
                        p === pagination.page
                          ? "bg-indigo-600 text-white shadow-sm"
                          : "border border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-50"
                      }`}
                    >
                      {p}
                    </button>
                  ))}
                  <button
                    disabled={pagination.page >= pagination.totalPages}
                    onClick={() => updateParams({ page: pagination.page + 1 })}
                    className="inline-flex items-center gap-1 rounded-xl border border-zinc-200 bg-white px-3.5 py-2 text-sm font-semibold text-zinc-700 transition hover:bg-zinc-50 disabled:opacity-40"
                  >
                    Next <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default function ExplorePage() {
  return (
    <Suspense fallback={<div className="min-h-[70vh]" />}>
      <ExploreContent />
    </Suspense>
  );
}
