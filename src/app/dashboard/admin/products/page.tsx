"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  Archive,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Eye,
  Loader2,
  Trash2,
  XCircle,
} from "lucide-react";
import { toast } from "sonner";
import { apiFetch } from "@/lib/api";
import { PaginationMeta, Product } from "@/lib/types";
import { formatCurrency, formatDate } from "@/lib/utils";

export default function AdminProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [pagination, setPagination] = useState<PaginationMeta>({ total: 0, page: 1, limit: 10, totalPages: 1 });
  const [statusFilter, setStatusFilter] = useState("");
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const qs = new URLSearchParams({ page: String(page), limit: "10" });
      if (statusFilter) qs.set("status", statusFilter);
      const res = await apiFetch<{ data: Product[]; pagination: PaginationMeta }>(
        `/api/products/admin/all?${qs.toString()}`,
        { auth: true }
      );
      setProducts(res.data || []);
      if (res.pagination) setPagination(res.pagination);
    } catch {
      // Ignore
    } finally {
      setLoading(false);
    }
  }, [page, statusFilter]);

  useEffect(() => {
    load();
  }, [load]);

  const updateStatus = async (id: string, status: "approved" | "rejected" | "archived") => {
    let rejectionReason = "";
    if (status === "rejected") {
      rejectionReason = prompt("Provide a clear rejection reason for the Seller (min 5 chars):") || "";
      if (rejectionReason.trim().length < 5) {
        toast.error("A rejection reason (at least 5 characters) is required.");
        return;
      }
    }
    try {
      const res = await apiFetch<{ message: string }>(`/api/products/admin/${id}/status`, {
        method: "PATCH",
        auth: true,
        body: JSON.stringify({ status, rejectionReason }),
      });
      toast.success(res.message);
      await load();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to update product");
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Permanently delete this product?")) return;
    try {
      await apiFetch(`/api/products/admin/${id}`, { method: "DELETE", auth: true });
      toast.success("Product deleted");
      await load();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Delete failed");
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center gap-2">
        {["", "pending", "approved", "rejected", "archived"].map((st) => (
          <button
            key={st || "all"}
            onClick={() => {
              setStatusFilter(st);
              setPage(1);
            }}
            className={`rounded-xl px-4 py-2 text-xs font-semibold capitalize transition ${
              statusFilter === st
                ? "bg-indigo-600 text-white"
                : "border border-zinc-200 bg-white text-zinc-600 hover:bg-zinc-50"
            }`}
          >
            {st || "All Products"}
          </button>
        ))}
      </div>

      <div className="overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm">
        {loading ? (
          <div className="flex justify-center py-16">
            <Loader2 className="h-7 w-7 animate-spin text-indigo-600" />
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-zinc-100 bg-zinc-50/70 text-xs uppercase text-zinc-500">
                <tr>
                  <th className="px-5 py-3.5">Product</th>
                  <th className="px-5 py-3.5">Seller</th>
                  <th className="px-5 py-3.5">Category</th>
                  <th className="px-5 py-3.5">Price</th>
                  <th className="px-5 py-3.5">Status</th>
                  <th className="px-5 py-3.5">Submitted</th>
                  <th className="px-5 py-3.5 text-right">Moderation</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-100">
                {products.map((p) => (
                  <tr key={p._id} className="hover:bg-zinc-50/50">
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <img src={p.thumbnail} alt={p.name} className="h-10 w-14 rounded-lg object-cover" />
                        <div>
                          <p className="font-bold text-zinc-900">{p.name}</p>
                          {p.rejectionReason && (
                            <p className="text-xs text-rose-600">Reason: {p.rejectionReason}</p>
                          )}
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-4 text-zinc-600">{p.sellerName}</td>
                    <td className="px-5 py-4 text-zinc-600">{p.category}</td>
                    <td className="px-5 py-4 font-semibold text-zinc-900">
                      {formatCurrency(p.discountPrice ?? p.price)}
                    </td>
                    <td className="px-5 py-4">
                      <span
                        className={`rounded-full px-2.5 py-1 text-[11px] font-bold uppercase ${
                          p.status === "approved"
                            ? "bg-emerald-100 text-emerald-700"
                            : p.status === "pending"
                            ? "bg-amber-100 text-amber-700"
                            : p.status === "rejected"
                            ? "bg-rose-100 text-rose-700"
                            : "bg-zinc-200 text-zinc-700"
                        }`}
                      >
                        {p.status}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-zinc-500">{formatDate(p.createdAt)}</td>
                    <td className="px-5 py-4 text-right">
                      <div className="inline-flex items-center gap-1">
                        <Link
                          href={`/products/${p._id}`}
                          className="rounded-lg p-1.5 text-zinc-500 hover:bg-zinc-100 hover:text-indigo-600"
                          title="View"
                        >
                          <Eye className="h-4 w-4" />
                        </Link>
                        {p.status !== "approved" && (
                          <button
                            onClick={() => updateStatus(p._id, "approved")}
                            className="rounded-lg p-1.5 text-emerald-600 hover:bg-emerald-50"
                            title="Approve"
                          >
                            <CheckCircle2 className="h-4 w-4" />
                          </button>
                        )}
                        {p.status !== "rejected" && (
                          <button
                            onClick={() => updateStatus(p._id, "rejected")}
                            className="rounded-lg p-1.5 text-rose-600 hover:bg-rose-50"
                            title="Reject with reason"
                          >
                            <XCircle className="h-4 w-4" />
                          </button>
                        )}
                        <button
                          onClick={() => updateStatus(p._id, "archived")}
                          className="rounded-lg p-1.5 text-zinc-500 hover:bg-zinc-100"
                          title="Archive"
                        >
                          <Archive className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(p._id)}
                          className="rounded-lg p-1.5 text-zinc-400 hover:bg-rose-50 hover:text-rose-600"
                          title="Delete"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {pagination.totalPages > 1 && (
        <div className="flex items-center justify-between text-xs text-zinc-500">
          <span>
            Page {pagination.page} of {pagination.totalPages} ({pagination.total} products)
          </span>
          <div className="flex gap-2">
            <button
              disabled={page <= 1}
              onClick={() => setPage((p) => p - 1)}
              className="inline-flex items-center gap-1 rounded-lg border border-zinc-200 bg-white px-3 py-1.5 font-semibold disabled:opacity-40"
            >
              <ChevronLeft className="h-3.5 w-3.5" /> Prev
            </button>
            <button
              disabled={page >= pagination.totalPages}
              onClick={() => setPage((p) => p + 1)}
              className="inline-flex items-center gap-1 rounded-lg border border-zinc-200 bg-white px-3 py-1.5 font-semibold disabled:opacity-40"
            >
              Next <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
