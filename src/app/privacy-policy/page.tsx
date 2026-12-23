import React from "react";

export default function PrivacyPolicyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="rounded-3xl border border-zinc-200 bg-white p-8 shadow-sm sm:p-10">
        <h1 className="font-heading text-3xl font-bold text-zinc-950">Privacy Policy</h1>
        <p className="mt-2 text-xs text-zinc-400">Last updated: December 2026</p>

        <div className="mt-6 space-y-5 text-sm leading-relaxed text-zinc-600">
          <section>
            <h2 className="font-heading text-base font-bold text-zinc-900">1. Information We Collect</h2>
            <p className="mt-1">
              PixelMart collects account details (name, email, optional profile photo, phone, and
              bio), transaction metadata required to unlock digital downloads, and seller storefront
              application details.
            </p>
          </section>
          <section>
            <h2 className="font-heading text-base font-bold text-zinc-900">2. Payment Security</h2>
            <p className="mt-1">
              All payments are processed through Stripe. PixelMart never stores raw credit card
              numbers or sensitive CVV details on its servers.
            </p>
          </section>
          <section>
            <h2 className="font-heading text-base font-bold text-zinc-900">3. Private Digital File Access</h2>
            <p className="mt-1">
              Uploaded digital assets are stored privately and served only to authenticated users
              with verified paid orders, the asset’s creator, or authorized administrators.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
