"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  BadgeCheck,
  Code2,
  Download,
  FileText,
  Layers,
  Lock,
  Palette,
  Quote,
  ShieldCheck,
  Sparkles,
  Star,
  TrendingUp,
  Zap,
} from "lucide-react";
import { apiFetch } from "@/lib/api";
import { CreatorSummary, Product, Review } from "@/lib/types";
import { SearchBar } from "@/components/marketplace/SearchBar";
import { ProductCard } from "@/components/marketplace/ProductCard";
import { AIRecommender } from "@/components/marketplace/AIRecommender";
import { FadeInSection } from "@/components/ui/MotionPrimitives";

const ASSET_TYPE_CARDS = [
  {
    title: "Website Templates",
    subtitle: "Next.js, React & Tailwind",
    icon: Layers,
    color: "bg-indigo-50 text-indigo-600 border-indigo-100",
    href: "/explore?category=Website+Templates",
  },
  {
    title: "Figma UI Kits",
    subtitle: "Auto-layout Design Systems",
    icon: Palette,
    color: "bg-emerald-50 text-emerald-600 border-emerald-100",
    href: "/explore?category=UI+Kits",
  },
  {
    title: "Source Code",
    subtitle: "Full-Stack SaaS Boilerplates",
    icon: Code2,
    color: "bg-amber-50 text-amber-600 border-amber-100",
    href: "/explore?category=Source+Code",
  },
  {
    title: "E-Books & Decks",
    subtitle: "Pitch Decks & Guides",
    icon: FileText,
    color: "bg-rose-50 text-rose-600 border-rose-100",
    href: "/explore?category=Presentation+Templates",
  },
];

export default function HomePage() {
  const [featured, setFeatured] = useState<Product[]>([]);
  const [trending, setTrending] = useState<Product[]>([]);
  const [recent, setRecent] = useState<Product[]>([]);
  const [creators, setCreators] = useState<CreatorSummary[]>([]);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const [fRes, tRes, rRes, cRes, revRes] = await Promise.all([
          apiFetch<{ data: Product[] }>("/api/products/featured"),
          apiFetch<{ data: Product[] }>("/api/products/trending"),
          apiFetch<{ data: Product[] }>("/api/products/recent"),
          apiFetch<{ data: CreatorSummary[] }>("/api/users/creators/featured"),
          apiFetch<{ data: Review[] }>("/api/reviews/featured"),
        ]);
        if (!mounted) return;
        setFeatured(fRes.data || []);
        setTrending(tRes.data || []);
        setRecent(rRes.data || []);
        setCreators(cRes.data || []);
        setReviews(revRes.data || []);
      } catch {
        // Keep graceful empty states if API is offline
      } finally {
        if (mounted) setLoading(false);
      }
    })();
    return () => {
      mounted = false;
    };
  }, []);

  return (
    <div className="overflow-x-hidden">
      {/* 1. HERO / BANNER SECTION */}
      <section className="relative border-b border-zinc-200/80 bg-white bg-dot-grid">
        <div className="mx-auto max-w-7xl px-4 pb-20 pt-14 sm:px-6 lg:px-8 lg:pb-24 lg:pt-20">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-7"
            >
              <div className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50 px-3.5 py-1.5 text-xs font-semibold text-indigo-700">
                <Sparkles className="h-3.5 w-3.5" />
                <span>Curated Multi-Vendor Digital Marketplace</span>
              </div>

              <h1 className="mt-5 font-heading text-4xl font-extrabold leading-[1.1] tracking-tight text-zinc-950 sm:text-5xl lg:text-6xl">
                Ship faster with{" "}
                <span className="bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">
                  creator-built
                </span>{" "}
                digital assets.
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-relaxed text-zinc-600 sm:text-lg">
                Discover vetted website templates, Figma design systems, production source code, 3D
                icons, and pitch decks from independent creators — with verified Stripe checkout and
                instant private downloads.
              </p>

              {/* Reusable Search Component */}
              <div className="mt-8 max-w-2xl">
                <SearchBar variant="hero" />
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Link
                  href="/explore"
                  className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-md shadow-indigo-600/20 transition hover:bg-indigo-700"
                >
                  <span>Explore All Products</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/become-a-seller"
                  className="inline-flex items-center gap-2 rounded-xl border border-zinc-200 bg-white px-6 py-3 text-sm font-semibold text-zinc-800 transition hover:border-zinc-300 hover:bg-zinc-50"
                >
                  <span>Start Selling (Keep 90%)</span>
                </Link>
              </div>
            </motion.div>

            {/* Visual Preview of Digital Asset Types */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.55, delay: 0.1 }}
              className="lg:col-span-5"
            >
              <div className="rounded-3xl border border-zinc-200 bg-white/95 p-5 shadow-2xl shadow-indigo-950/10">
                <div className="mb-4 flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-zinc-400">
                    Digital Asset Categories
                  </span>
                  <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700">
                    Instant Delivery
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-3.5">
                  {ASSET_TYPE_CARDS.map((card) => {
                    const Icon = card.icon;
                    return (
                      <Link
                        key={card.title}
                        href={card.href}
                        className="group rounded-2xl border border-zinc-200/80 bg-zinc-50/70 p-4 transition hover:-translate-y-0.5 hover:border-indigo-300 hover:bg-white hover:shadow-md"
                      >
                        <div
                          className={`flex h-10 w-10 items-center justify-center rounded-xl border ${card.color}`}
                        >
                          <Icon className="h-5 w-5" />
                        </div>
                        <h3 className="mt-3 text-sm font-bold text-zinc-950 group-hover:text-indigo-600">
                          {card.title}
                        </h3>
                        <p className="mt-0.5 text-xs text-zinc-500">{card.subtitle}</p>
                      </Link>
                    );
                  })}
                </div>
                <div className="mt-4 flex items-center justify-between rounded-2xl bg-zinc-950 px-4 py-3 text-xs text-zinc-300">
                  <span className="flex items-center gap-2">
                    <ShieldCheck className="h-4 w-4 text-emerald-400" />
                    Admin-reviewed files & verified buyers
                  </span>
                  <span className="font-semibold text-white">100% Secure</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. FEATURED PRODUCTS SECTION (6 approved products) */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <FadeInSection>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-indigo-600">
                Handpicked Quality
              </span>
              <h2 className="mt-1.5 font-heading text-3xl font-bold tracking-tight text-zinc-950">
                Featured Digital Products
              </h2>
            </div>
            <Link
              href="/explore"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-600 hover:text-indigo-700"
            >
              Browse full catalog <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {loading ? (
            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: 6 }).map((_, idx) => (
                <div key={idx} className="h-88 animate-pulse rounded-2xl bg-zinc-200/70" />
              ))}
            </div>
          ) : featured.length === 0 ? (
            <div className="mt-8 rounded-2xl border border-dashed border-zinc-300 bg-white p-12 text-center text-sm text-zinc-500">
              No featured products available yet. Run the backend seed script or approve products from the Admin Dashboard.
            </div>
          ) : (
            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {featured.map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
          )}
        </FadeInSection>
      </section>

      {/* 3. MANDATORY AI PRODUCT RECOMMENDATION SECTION */}
      <section className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <FadeInSection>
          <AIRecommender />
        </FadeInSection>
      </section>

      {/* 4. TRENDING PRODUCTS SECTION (sorted by totalSales) */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <FadeInSection>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-indigo-600">
                <TrendingUp className="h-3.5 w-3.5" /> Most Popular
              </span>
              <h2 className="mt-1.5 font-heading text-3xl font-bold tracking-tight text-zinc-950">
                Trending Best-Sellers
              </h2>
            </div>
            <Link
              href="/explore?sort=best_selling"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-600 hover:text-indigo-700"
            >
              See all best-sellers <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {trending.slice(0, 3).map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        </FadeInSection>
      </section>

      {/* 5. FEATURED CREATORS SECTION */}
      <section className="border-y border-zinc-200/80 bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeInSection>
            <div className="text-center">
              <span className="text-xs font-bold uppercase tracking-widest text-indigo-600">
                Top Independent Studios
              </span>
              <h2 className="mt-1.5 font-heading text-3xl font-bold tracking-tight text-zinc-950">
                Featured Creators
              </h2>
              <p className="mx-auto mt-2 max-w-xl text-sm text-zinc-500">
                Meet the designers, engineers, and illustrators behind PixelMart’s highest-rated
                digital downloads.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {creators.map((creator) => (
                <Link
                  key={creator._id}
                  href={`/sellers/${creator._id}`}
                  className="group flex items-center gap-4 rounded-2xl border border-zinc-200 bg-zinc-50/50 p-5 transition hover:-translate-y-1 hover:border-indigo-300 hover:bg-white hover:shadow-lg"
                >
                  <img
                    src={
                      creator.image ||
                      `https://ui-avatars.com/api/?name=${encodeURIComponent(creator.name)}&background=4f46e5&color=fff`
                    }
                    alt={creator.name}
                    className="h-16 w-16 shrink-0 rounded-2xl object-cover ring-2 ring-indigo-100"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5">
                      <h3 className="truncate font-heading text-base font-bold text-zinc-950 group-hover:text-indigo-600">
                        {creator.storeName || creator.name}
                      </h3>
                      {creator.isVerified && (
                        <BadgeCheck className="h-4 w-4 shrink-0 text-indigo-600" />
                      )}
                    </div>
                    <p className="truncate text-xs text-zinc-500">{creator.name}</p>
                    <div className="mt-2 flex items-center gap-3 text-xs font-semibold text-zinc-700">
                      <span>{creator.productCount} Published Assets</span>
                      <span className="text-zinc-300">•</span>
                      <span className="inline-flex items-center gap-1">
                        <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                        {creator.averageRating || "5.0"}
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </FadeInSection>
        </div>
      </section>

      {/* 6. WHY CHOOSE PIXELMART SECTION */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <FadeInSection>
          <div className="text-center">
            <span className="text-xs font-bold uppercase tracking-widest text-indigo-600">
              Built for Trust
            </span>
            <h2 className="mt-1.5 font-heading text-3xl font-bold tracking-tight text-zinc-950">
              Why Choose PixelMart
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: Lock,
                title: "Verified Stripe Security",
                desc: "Every transaction is initiated and verified server-side with full order audit trails.",
              },
              {
                icon: Download,
                title: "Instant Private Downloads",
                desc: "Digital files stay protected in private storage and unlock immediately after payment.",
              },
              {
                icon: Zap,
                title: "90% Creator Payouts",
                desc: "Transparent 10% platform commission with real-time sales analytics and earnings reports.",
              },
              {
                icon: ShieldCheck,
                title: "Human-Curated Quality",
                desc: "Every submitted asset is reviewed by our Admin team before appearing in the catalog.",
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 font-heading text-base font-bold text-zinc-950">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-500">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </FadeInSection>
      </section>

      {/* 7. EXTRA SECTION 1: RECENTLY ADDED PRODUCTS */}
      <section className="border-t border-zinc-200/80 bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeInSection>
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-indigo-600">
                  Fresh Releases
                </span>
                <h2 className="mt-1.5 font-heading text-3xl font-bold tracking-tight text-zinc-950">
                  Recently Added Assets
                </h2>
              </div>
              <Link
                href="/explore?sort=newest"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-600 hover:text-indigo-700"
              >
                View newest <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {recent.slice(0, 3).map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
          </FadeInSection>
        </div>
      </section>

      {/* 8. CUSTOMER REVIEWS SECTION (At least 4 genuine reviews dynamically) */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <FadeInSection>
          <div className="text-center">
            <span className="text-xs font-bold uppercase tracking-widest text-indigo-600">
              Verified Buyers
            </span>
            <h2 className="mt-1.5 font-heading text-3xl font-bold tracking-tight text-zinc-950">
              Trusted by Builders Worldwide
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {reviews.slice(0, 4).map((review) => (
              <div
                key={review._id}
                className="flex h-full flex-col justify-between rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-0.5 text-amber-400">
                      {Array.from({ length: review.rating }).map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-current" />
                      ))}
                    </div>
                    <Quote className="h-5 w-5 text-indigo-200" />
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-zinc-600">
                    “{review.comment}”
                  </p>
                </div>
                <div className="mt-5 border-t border-zinc-100 pt-4">
                  <p className="text-sm font-bold text-zinc-950">{review.buyerName}</p>
                  <Link
                    href={`/products/${review.productId}`}
                    className="mt-0.5 block truncate text-xs font-medium text-indigo-600 hover:underline"
                  >
                    {review.productName}
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </FadeInSection>
      </section>

      {/* 9. EXTRA SECTION 2: HOW IT WORKS + BECOME A SELLER CTA */}
      <section className="mx-auto max-w-7xl px-4 pb-20 pt-4 sm:px-6 lg:px-8">
        <FadeInSection>
          <div className="rounded-3xl bg-zinc-950 px-6 py-12 text-white sm:px-12 lg:py-16">
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <span className="text-xs font-bold uppercase tracking-widest text-indigo-400">
                  For Independent Creators
                </span>
                <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight sm:text-4xl">
                  Turn your templates, code, and designs into recurring income.
                </h2>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-zinc-400">
                  Apply to become a PixelMart Seller in under 2 minutes. Upload private digital
                  files, track real-time analytics, and earn 90% on every verified sale.
                </p>
                <div className="mt-7 flex flex-wrap gap-3">
                  <Link
                    href="/become-a-seller"
                    className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-indigo-500"
                  >
                    Apply as a Seller <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    href="/explore"
                    className="rounded-xl border border-zinc-700 px-6 py-3 text-sm font-semibold text-zinc-200 transition hover:border-zinc-500 hover:text-white"
                  >
                    Explore Marketplace
                  </Link>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 lg:col-span-5 lg:grid-cols-1">
                {[
                  { step: "01", title: "Submit Seller Application", desc: "Tell us about your creative studio." },
                  { step: "02", title: "Upload Digital Products", desc: "Private files + previews reviewed by Admin." },
                  { step: "03", title: "Earn 90% Per Sale", desc: "Track verified Stripe sales in your dashboard." },
                ].map((s) => (
                  <div
                    key={s.step}
                    className="flex items-start gap-3.5 rounded-2xl border border-zinc-800 bg-zinc-900/70 p-4"
                  >
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-indigo-600/20 text-xs font-bold text-indigo-400">
                      {s.step}
                    </span>
                    <div>
                      <h4 className="text-sm font-bold text-white">{s.title}</h4>
                      <p className="mt-0.5 text-xs text-zinc-400">{s.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </FadeInSection>
      </section>
    </div>
  );
}
