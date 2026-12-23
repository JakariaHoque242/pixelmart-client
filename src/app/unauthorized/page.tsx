"use client";

import React, { Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Home, ShieldAlert } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { getDashboardPath } from "@/lib/utils";

function UnauthorizedContent() {
  const params = useSearchParams();
  const reason = params.get("reason");
  const { user } = useAuth();

  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-4 text-center">
      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-amber-100 text-amber-600">
        <ShieldAlert className="h-8 w-8" />
      </div>
      <h1 className="mt-5 font-heading text-3xl font-bold text-zinc-950">
        {reason === "blocked" ? "Account Suspended" : "Access Denied"}
      </h1>
      <p className="mt-2 max-w-md text-sm leading-relaxed text-zinc-500">
        {reason === "blocked"
          ? "Your account has been temporarily blocked by an administrator. You cannot perform authenticated actions until your account is unblocked."
          : "You do not have the required role permissions to access this section of PixelMart."}
      </p>
      <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700"
        >
          <Home className="h-4 w-4" />
          Return Home
        </Link>
        {user && reason !== "blocked" && (
          <Link
            href={getDashboardPath(user.role)}
            className="rounded-xl border border-zinc-200 bg-white px-5 py-2.5 text-sm font-semibold text-zinc-700 transition hover:bg-zinc-50"
          >
            Go to My Dashboard
          </Link>
        )}
      </div>
    </div>
  );
}

export default function UnauthorizedPage() {
  return (
    <Suspense fallback={<div className="min-h-[60vh]" />}>
      <UnauthorizedContent />
    </Suspense>
  );
}
