"use client";

import React, { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { BadgeCheck, Calendar, ExternalLink, Loader2, Package } from "lucide-react";
import { apiFetch } from "@/lib/api";
import { Product } from "@/lib/types";
import { formatDate } from "@/lib/utils";
import { ProductCard } from "@/components/marketplace/ProductCard";

interface PublicSeller {
  _id: string;
  name: string;
  image?: string;
  bio?: string;
  createdAt: string;
  isVerified?: boolean;
  sellerApplication?: {
    storeName?: string;
    storeDescription?: string;
    portfolioUrl?: string;
  };
}

export default function PublicSellerPage() {
  const params = useParams();
  const id = String(params?.id || "");
  const [seller, setSeller] = useState<PublicSeller | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiFetch<{ data: { seller: PublicSeller; products: Product[] } }>(
      `/api/users/sellers/${id}/public`
    )
      .then((res) => {
        setSeller(res.data.seller);
        setProducts(res.data.products || []);
      })
      .catch(() => setSeller(null))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-indigo-600" />
      </div>
    );
  }

  if (!seller) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-20 text-center">
        <h1 className="font-heading text-2xl font-bold text-zinc-950">Creator not found</h1>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm sm:p-10">
        <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center">
          <img
            src={
              seller.image ||
              `https://ui-avatars.com/api/?name=${encodeURIComponent(seller.name)}&background=4f46e5&color=fff`
            }
            alt={seller.name}
            className="h-24 w-24 rounded-3xl object-cover ring-4 ring-indigo-50"
          />
          <div className="flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="font-heading text-2xl font-bold text-zinc-950 sm:text-3xl">
                {seller.sellerApplication?.storeName || seller.name}
              </h1>
              {seller.isVerified && (
                <span className="inline-flex items-center gap-1 rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">
                  <BadgeCheck className="h-4 w-4" /> Verified Creator
                </span>
              )}
            </div>
            <p className="mt-1 text-sm font-medium text-zinc-500">by {seller.name}</p>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-600">
              {seller.sellerApplication?.storeDescription || seller.bio || "Independent PixelMart creator."}
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-4 text-xs font-medium text-zinc-500">
              <span className="inline-flex items-center gap-1.5">
                <Package className="h-4 w-4 text-indigo-500" /> {products.length} Approved Assets
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-4 w-4 text-indigo-500" /> Joined {formatDate(seller.createdAt)}
              </span>
              {seller.sellerApplication?.portfolioUrl && (
                <a
                  href={seller.sellerApplication.portfolioUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-indigo-600 hover:underline"
                >
                  Portfolio <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          </div>
        </div>
      </div>

      <h2 className="mt-12 font-heading text-2xl font-bold text-zinc-950">
        Published Digital Products ({products.length})
      </h2>
      {products.length === 0 ? (
        <p className="mt-4 text-sm text-zinc-500">No approved products published yet.</p>
      ) : (
        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
