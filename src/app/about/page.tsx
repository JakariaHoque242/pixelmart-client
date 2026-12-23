import React from "react";
import Link from "next/link";
import { ArrowRight, Globe, ShieldCheck, Sparkles, Users } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="text-center">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-3.5 py-1 text-xs font-bold text-indigo-700">
          <Sparkles className="h-3.5 w-3.5" /> About PixelMart
        </span>
        <h1 className="mt-4 font-heading text-4xl font-extrabold tracking-tight text-zinc-950 sm:text-5xl">
          Empowering independent digital creators worldwide.
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-zinc-600">
          PixelMart connects designers, developers, and creative studios with builders who need
          production-ready templates, UI kits, codebases, and digital assets — backed by strict
          quality moderation and instant private file delivery.
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-3">
        {[
          {
            icon: ShieldCheck,
            title: "Curated Marketplace",
            desc: "Every digital asset goes through human Admin review before going live.",
          },
          {
            icon: Users,
            title: "Creator-First Economics",
            desc: "Sellers retain 90% of every verified sale with real-time earnings analytics.",
          },
          {
            icon: Globe,
            title: "Global Instant Access",
            desc: "Stripe-verified payments unlock secure private downloads immediately.",
          },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.title} className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                <Icon className="h-5 w-5" />
              </div>
              <h2 className="mt-4 font-heading text-lg font-bold text-zinc-950">{item.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-zinc-500">{item.desc}</p>
            </div>
          );
        })}
      </div>

      <div className="mt-12 rounded-3xl bg-zinc-950 p-8 text-center text-white sm:p-12">
        <h2 className="font-heading text-2xl font-bold">Ready to explore or publish?</h2>
        <p className="mx-auto mt-2 max-w-lg text-sm text-zinc-400">
          Browse our growing library of approved creative assets or submit your seller application
          today.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link
            href="/explore"
            className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white hover:bg-indigo-500"
          >
            Explore Products <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/become-a-seller"
            className="rounded-xl border border-zinc-700 px-6 py-3 text-sm font-semibold text-zinc-200 hover:border-zinc-500"
          >
            Become a Seller
          </Link>
        </div>
      </div>
    </div>
  );
}
