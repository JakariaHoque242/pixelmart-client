"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AlertCircle, ArrowRight, Loader2, Sparkles, Star } from "lucide-react";
import { apiFetch } from "@/lib/api";
import { Product } from "@/lib/types";
import { formatCurrency } from "@/lib/utils";

interface RecommendationItem {
  product: Product;
  reason: string;
}

const EXAMPLE_PROMPTS = [
  "Next.js SaaS starter kit with Stripe billing",
  "Figma design system for a fintech mobile app",
  "Pitch deck & 3D icons for a startup launch",
];

export function AIRecommender() {
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [summary, setSummary] = useState<string | null>(null);
  const [recommendations, setRecommendations] = useState<RecommendationItem[]>([]);

  const handleRecommend = async (promptText?: string) => {
    const q = (promptText ?? query).trim();
    if (q.length < 3) {
      setError("Describe what you're building (at least 3 characters).");
      return;
    }

    setQuery(q);
    setLoading(true);
    setError(null);

    try {
      const res = await apiFetch<{
        success: boolean;
        data: { summary: string; recommendations: RecommendationItem[] };
      }>("/api/ai/recommend", {
        method: "POST",
        body: JSON.stringify({ query: q }),
      });

      setSummary(res.data.summary);
      setRecommendations(res.data.recommendations || []);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Could not generate AI recommendations right now. Please try again."
      );
      setSummary(null);
      setRecommendations([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="rounded-3xl border border-indigo-200/70 bg-gradient-to-br from-indigo-950 via-zinc-950 to-zinc-900 p-6 text-white shadow-xl sm:p-10">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-indigo-400/30 bg-indigo-500/15 px-3.5 py-1 text-xs font-semibold text-indigo-300">
            <Sparkles className="h-3.5 w-3.5" />
            <span>AI-Powered Asset Advisor</span>
          </div>
          <h2 className="mt-4 font-heading text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Describe your project. Let AI curate the right digital assets.
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-zinc-300">
            Tell our Gemini-powered recommendation engine what you are designing or coding, and it
            will match live approved products from the PixelMart catalog.
          </p>
        </div>
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleRecommend();
        }}
        className="mt-6 flex flex-col gap-3 sm:flex-row"
      >
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="e.g. I'm building an AI SaaS dashboard in Next.js and need a Figma kit + boilerplate..."
          className="flex-1 rounded-xl border border-white/15 bg-white/10 px-4 py-3.5 text-sm text-white placeholder:text-zinc-400 focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-400/30"
        />
        <button
          type="submit"
          disabled={loading}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-500 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 transition hover:bg-indigo-400 disabled:opacity-60"
        >
          {loading ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>Analyzing Catalog...</span>
            </>
          ) : (
            <>
              <Sparkles className="h-4 w-4" />
              <span>Recommend Assets</span>
            </>
          )}
        </button>
      </form>

      <div className="mt-3 flex flex-wrap items-center gap-2">
        <span className="text-xs text-zinc-400">Try:</span>
        {EXAMPLE_PROMPTS.map((sample) => (
          <button
            key={sample}
            type="button"
            disabled={loading}
            onClick={() => handleRecommend(sample)}
            className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-zinc-300 transition hover:border-indigo-400/50 hover:bg-indigo-500/20 hover:text-white"
          >
            {sample}
          </button>
        ))}
      </div>

      {error && (
        <div className="mt-5 flex items-start gap-3 rounded-xl border border-rose-500/30 bg-rose-500/10 p-4 text-sm text-rose-200">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
          <p>{error}</p>
        </div>
      )}

      {summary && (
        <div className="mt-6 space-y-4">
          <div className="rounded-2xl border border-indigo-400/20 bg-white/5 p-4 text-sm leading-relaxed text-indigo-100">
            {summary}
          </div>

          {recommendations.length > 0 && (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {recommendations.map(({ product, reason }) => {
                const price =
                  product.discountPrice && product.discountPrice < product.price
                    ? product.discountPrice
                    : product.price;
                return (
                  <Link
                    key={product._id}
                    href={`/products/${product._id}`}
                    className="group flex gap-4 rounded-2xl border border-white/10 bg-white/5 p-3.5 transition hover:border-indigo-400/50 hover:bg-white/10"
                  >
                    <img
                      src={product.thumbnail}
                      alt={product.name}
                      className="h-20 w-28 shrink-0 rounded-xl object-cover"
                    />
                    <div className="flex min-w-0 flex-1 flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[11px] font-semibold uppercase tracking-wider text-indigo-300">
                            {product.category}
                          </span>
                          <span className="inline-flex items-center gap-1 text-xs text-amber-300">
                            <Star className="h-3 w-3 fill-current" />
                            {product.averageRating?.toFixed(1) || "New"}
                          </span>
                        </div>
                        <h4 className="mt-0.5 truncate text-sm font-bold text-white group-hover:text-indigo-300">
                          {product.name}
                        </h4>
                        <p className="mt-1 line-clamp-2 text-xs text-zinc-300">{reason}</p>
                      </div>
                      <div className="mt-2 flex items-center justify-between">
                        <span className="text-sm font-bold text-emerald-400">
                          {formatCurrency(price)}
                        </span>
                        <span className="inline-flex items-center gap-1 text-xs font-medium text-indigo-300">
                          Inspect <ArrowRight className="h-3 w-3" />
                        </span>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          )}
        </div>
      )}
    </section>
  );
}
