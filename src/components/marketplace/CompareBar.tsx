"use client";

import React, { useState } from "react";
import Link from "next/link";
import { GitCompare, Star, Trash2, X } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { formatCurrency } from "@/lib/utils";

export function CompareBar() {
  const { compareList, toggleCompare, clearCompare } = useStore();
  const [open, setOpen] = useState(false);

  if (compareList.length === 0) return null;

  return (
    <>
      <div className="fixed bottom-5 right-5 z-40 flex items-center gap-3 rounded-2xl border border-zinc-200 bg-zinc-950 px-4 py-3 text-white shadow-2xl">
        <GitCompare className="h-4 w-4 text-indigo-400" />
        <span className="text-sm font-semibold">Compare ({compareList.length}/3)</span>
        <button
          onClick={() => setOpen(true)}
          className="rounded-xl bg-indigo-600 px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-indigo-500"
        >
          View Table
        </button>
        <button
          onClick={clearCompare}
          className="rounded-lg p-1 text-zinc-400 transition hover:bg-zinc-800 hover:text-white"
          title="Clear comparison"
        >
          <Trash2 className="h-4 w-4" />
        </button>
      </div>

      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/60 p-4 backdrop-blur-sm">
          <div className="max-h-[90vh] w-full max-w-4xl overflow-auto rounded-3xl border border-zinc-200 bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-zinc-100 pb-4">
              <div>
                <h3 className="font-heading text-xl font-bold text-zinc-950">
                  Product Comparison
                </h3>
                <p className="text-xs text-zinc-500">Compare up to 3 digital products side-by-side</p>
              </div>
              <button
                onClick={() => setOpen(false)}
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-zinc-200 text-zinc-600 hover:bg-zinc-100"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-zinc-100">
                    <th className="w-36 py-3 pr-4 text-xs font-semibold uppercase tracking-wider text-zinc-400">
                      Attribute
                    </th>
                    {compareList.map((p) => (
                      <th key={p._id} className="min-w-[200px] px-3 py-3 align-top">
                        <div className="relative">
                          <img
                            src={p.thumbnail}
                            alt={p.name}
                            className="aspect-[16/10] w-full rounded-xl object-cover"
                          />
                          <button
                            onClick={() => toggleCompare(p)}
                            className="absolute right-2 top-2 rounded-lg bg-zinc-950/75 p-1 text-white hover:bg-rose-600"
                            title="Remove"
                          >
                            <X className="h-3.5 w-3.5" />
                          </button>
                        </div>
                        <Link
                          href={`/products/${p._id}`}
                          onClick={() => setOpen(false)}
                          className="mt-2 block font-bold text-zinc-950 hover:text-indigo-600"
                        >
                          {p.name}
                        </Link>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-100">
                  <tr>
                    <td className="py-3 pr-4 font-medium text-zinc-500">Price</td>
                    {compareList.map((p) => (
                      <td key={p._id} className="px-3 py-3 font-bold text-zinc-950">
                        {formatCurrency(p.discountPrice ?? p.price)}
                        {p.discountPrice && p.discountPrice < p.price && (
                          <span className="ml-2 text-xs font-normal text-zinc-400 line-through">
                            {formatCurrency(p.price)}
                          </span>
                        )}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 font-medium text-zinc-500">Category</td>
                    {compareList.map((p) => (
                      <td key={p._id} className="px-3 py-3 text-zinc-700">
                        {p.category}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 font-medium text-zinc-500">Creator</td>
                    {compareList.map((p) => (
                      <td key={p._id} className="px-3 py-3 text-zinc-700">
                        {p.sellerName}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 font-medium text-zinc-500">File Format</td>
                    {compareList.map((p) => (
                      <td key={p._id} className="px-3 py-3 text-zinc-700">
                        {p.fileType} ({p.fileSize})
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 font-medium text-zinc-500">Rating</td>
                    {compareList.map((p) => (
                      <td key={p._id} className="px-3 py-3">
                        <span className="inline-flex items-center gap-1 font-semibold text-zinc-900">
                          <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                          {p.averageRating > 0 ? p.averageRating.toFixed(1) : "New"}
                        </span>
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 font-medium text-zinc-500">Total Sales</td>
                    {compareList.map((p) => (
                      <td key={p._id} className="px-3 py-3 text-zinc-700">
                        {p.totalSales} purchases
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
