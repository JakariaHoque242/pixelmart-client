"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Edit3, Eye, Loader2, PlusCircle, Trash2, X } from "lucide-react";
import { toast } from "sonner";
import { apiFetch } from "@/lib/api";
import { Product } from "@/lib/types";
import { formatCurrency, formatDate } from "@/lib/utils";

export default function SellerMyProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<Product | null>(null);
  const [editPrice, setEditPrice] = useState("");
  const [editVersion, setEditVersion] = useState("");
  const [editNotes, setEditNotes] = useState("");
  const [saving, setSaving] = useState(false);

  const load = async () => {
    try {
      const res = await apiFetch<{ data: Product[] }>("/api/products/seller/my-products?limit=50", {
        auth: true,
      });
      setProducts(res.data || []);
    } catch {
      // Ignore
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const handleDelete = async (id: string) => {
    if (!confirm("Delete or archive this product?")) return;
    try {
      const res = await apiFetch<{ message: string }>(`/api/products/${id}`, {
        method: "DELETE",
        auth: true,
      });
      toast.success(res.message || "Product removed");
      await load();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Action failed");
    }
  };

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    setSaving(true);
    try {
      const res = await apiFetch<{ message: string }>(`/api/products/${editing._id}`, {
        method: "PATCH",
        auth: true,
        body: JSON.stringify({
          price: Number(editPrice),
          version: editVersion,
          updateNotes: editNotes,
        }),
      });
      toast.success(res.message);
      setEditing(null);
      await load();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Update failed");
    } finally {
      setSaving(false);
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
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-zinc-500">Manage your digital products and monitor approval statuses.</p>
        <Link
          href="/dashboard/seller/products/add"
          className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-xs font-semibold text-white hover:bg-indigo-700"
        >
          <PlusCircle className="h-4 w-4" /> Add New Product
        </Link>
      </div>

      <div className="overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-zinc-100 bg-zinc-50/70 text-xs uppercase text-zinc-500">
              <tr>
                <th className="px-5 py-3.5">Product</th>
                <th className="px-5 py-3.5">Category</th>
                <th className="px-5 py-3.5">Price</th>
                <th className="px-5 py-3.5">Sales</th>
                <th className="px-5 py-3.5">Rating</th>
                <th className="px-5 py-3.5">Status</th>
                <th className="px-5 py-3.5">Created</th>
                <th className="px-5 py-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100">
              {products.length === 0 ? (
                <tr>
                  <td colSpan={8} className="py-12 text-center text-zinc-400">
                    You have not uploaded any products yet.
                  </td>
                </tr>
              ) : (
                products.map((p) => (
                  <tr key={p._id} className="hover:bg-zinc-50/60">
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <img src={p.thumbnail} alt={p.name} className="h-10 w-14 rounded-lg object-cover" />
                        <div>
                          <p className="font-bold text-zinc-900">{p.name}</p>
                          {p.status === "rejected" && p.rejectionReason && (
                            <p className="mt-0.5 text-xs text-rose-600">
                              Rejection Reason: {p.rejectionReason}
                            </p>
                          )}
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-4 text-zinc-600">{p.category}</td>
                    <td className="px-5 py-4 font-semibold text-zinc-900">
                      {formatCurrency(p.discountPrice ?? p.price)}
                    </td>
                    <td className="px-5 py-4 text-zinc-700">{p.totalSales}</td>
                    <td className="px-5 py-4 text-zinc-700">
                      {p.averageRating > 0 ? `${p.averageRating.toFixed(1)} ★` : "—"}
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
                          title="View Details"
                        >
                          <Eye className="h-4 w-4" />
                        </Link>
                        <button
                          onClick={() => {
                            setEditing(p);
                            setEditPrice(String(p.price));
                            setEditVersion(p.version || "1.0.0");
                            setEditNotes(p.updateNotes || "");
                          }}
                          className="rounded-lg p-1.5 text-zinc-500 hover:bg-zinc-100 hover:text-indigo-600"
                          title="Update Product"
                        >
                          <Edit3 className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(p._id)}
                          className="rounded-lg p-1.5 text-zinc-500 hover:bg-zinc-100 hover:text-rose-600"
                          title="Delete / Archive"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Edit Modal */}
      {editing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/60 p-4 backdrop-blur-sm">
          <form
            onSubmit={handleUpdate}
            className="w-full max-w-md space-y-4 rounded-3xl bg-white p-6 shadow-2xl"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-heading text-lg font-bold text-zinc-950">Update Product</h3>
              <button type="button" onClick={() => setEditing(null)}>
                <X className="h-5 w-5 text-zinc-400" />
              </button>
            </div>
            <p className="text-xs text-zinc-500">
              Updating price returns the product to Pending for Admin re-approval. Updating version
              & release notes notifies existing buyers.
            </p>
            <div>
              <label className="mb-1 block text-xs font-semibold uppercase text-zinc-500">
                Regular Price ($)
              </label>
              <input
                type="number"
                step="0.01"
                required
                value={editPrice}
                onChange={(e) => setEditPrice(e.target.value)}
                className="w-full rounded-xl border border-zinc-200 px-3.5 py-2 text-sm"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold uppercase text-zinc-500">
                Version
              </label>
              <input
                type="text"
                value={editVersion}
                onChange={(e) => setEditVersion(e.target.value)}
                className="w-full rounded-xl border border-zinc-200 px-3.5 py-2 text-sm"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold uppercase text-zinc-500">
                Update / Release Notes
              </label>
              <textarea
                rows={3}
                value={editNotes}
                onChange={(e) => setEditNotes(e.target.value)}
                className="w-full rounded-xl border border-zinc-200 p-3 text-sm"
              />
            </div>
            <button
              type="submit"
              disabled={saving}
              className="w-full rounded-xl bg-indigo-600 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700 disabled:opacity-50"
            >
              {saving ? "Saving..." : "Save Changes"}
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
