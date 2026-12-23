import React from "react";

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="rounded-3xl border border-zinc-200 bg-white p-8 shadow-sm sm:p-10">
        <h1 className="font-heading text-3xl font-bold text-zinc-950">Terms & Conditions</h1>
        <p className="mt-2 text-xs text-zinc-400">Last updated: December 2026</p>

        <div className="mt-6 space-y-5 text-sm leading-relaxed text-zinc-600">
          <section>
            <h2 className="font-heading text-base font-bold text-zinc-900">1. Digital Asset Licensing</h2>
            <p className="mt-1">
              Purchasing an asset on PixelMart grants a non-exclusive license to use the digital
              product in personal or commercial client projects. Redistribution or resale of the
              raw asset file as a competing template is prohibited.
            </p>
          </section>
          <section>
            <h2 className="font-heading text-base font-bold text-zinc-900">2. Seller Commission & Moderation</h2>
            <p className="mt-1">
              Approved Sellers receive 90% net earnings on each verified paid sale, with a 10%
              platform commission retained by PixelMart. All product submissions require Admin
              approval before public listing.
            </p>
          </section>
          <section>
            <h2 className="font-heading text-base font-bold text-zinc-900">3. Account Conduct</h2>
            <p className="mt-1">
              Administrators reserve the right to block accounts that violate marketplace policies,
              submit plagiarized assets, or abuse platform review systems.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
