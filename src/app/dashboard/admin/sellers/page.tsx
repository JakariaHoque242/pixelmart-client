"use client";

import React, { useEffect, useState } from "react";
import { BadgeCheck, CheckCircle2, ExternalLink, Loader2, XCircle } from "lucide-react";
import { toast } from "sonner";
import { apiFetch } from "@/lib/api";
import { UserProfile } from "@/lib/types";
import { formatDate } from "@/lib/utils";

export default function AdminSellerApplicationsPage() {
  const [applicants, setApplicants] = useState<UserProfile[]>([]);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    try {
      const res = await apiFetch<{ data: UserProfile[] }>("/api/users/admin/seller-applications", {
        auth: true,
      });
      setApplicants(res.data || []);
    } catch {
      // Ignore
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const handleApplication = async (userId: string, action: "approve" | "reject") => {
    let rejectionReason = "";
    if (action === "reject") {
      rejectionReason = prompt("Enter a reason for rejecting this seller application:") || "";
      if (rejectionReason.trim().length < 3) {
        toast.error("Rejection reason is required.");
        return;
      }
    }
    try {
      const res = await apiFetch<{ message: string }>(
        `/api/users/admin/seller-applications/${userId}`,
        {
          method: "PATCH",
          auth: true,
          body: JSON.stringify({ action, rejectionReason }),
        }
      );
      toast.success(res.message);
      await load();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Action failed");
    }
  };

  const handleVerification = async (userId: string, action: "approve" | "reject") => {
    try {
      const res = await apiFetch<{ message: string }>(
        `/api/users/admin/seller-verification/${userId}`,
        {
          method: "PATCH",
          auth: true,
          body: JSON.stringify({ action }),
        }
      );
      toast.success(res.message);
      await load();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Action failed");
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
    <div className="space-y-4">
      {applicants.length === 0 ? (
        <div className="rounded-2xl border border-zinc-200 bg-white p-12 text-center text-sm text-zinc-400">
          No seller applications submitted yet.
        </div>
      ) : (
        applicants.map((u) => {
          const app = u.sellerApplication;
          const ver = u.sellerVerification;
          return (
            <div
              key={u._id}
              className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm"
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-heading text-lg font-bold text-zinc-950">
                      {app?.storeName || u.name}
                    </h3>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold uppercase ${
                        app?.status === "approved"
                          ? "bg-emerald-100 text-emerald-700"
                          : app?.status === "pending"
                          ? "bg-amber-100 text-amber-700"
                          : "bg-rose-100 text-rose-700"
                      }`}
                    >
                      {app?.status}
                    </span>
                    {ver?.status === "approved" && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-indigo-50 px-2.5 py-0.5 text-[11px] font-bold text-indigo-700">
                        <BadgeCheck className="h-3.5 w-3.5" /> Verified
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-xs text-zinc-500">
                    Applicant: <strong>{u.name}</strong> ({u.email}) • Applied{" "}
                    {formatDate(app?.appliedAt)}
                  </p>
                  <p className="mt-3 max-w-2xl text-sm text-zinc-600">{app?.storeDescription}</p>
                  {app?.portfolioUrl && (
                    <a
                      href={app.portfolioUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 hover:underline"
                    >
                      View Portfolio <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {app?.status === "pending" && (
                    <>
                      <button
                        onClick={() => handleApplication(u._id, "approve")}
                        className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-700"
                      >
                        <CheckCircle2 className="h-4 w-4" /> Approve Seller
                      </button>
                      <button
                        onClick={() => handleApplication(u._id, "reject")}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50 px-4 py-2 text-xs font-semibold text-rose-700 hover:bg-rose-100"
                      >
                        <XCircle className="h-4 w-4" /> Reject
                      </button>
                    </>
                  )}

                  {ver?.status === "pending" && (
                    <button
                      onClick={() => handleVerification(u._id, "approve")}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-700"
                    >
                      <BadgeCheck className="h-4 w-4" /> Grant Verified Badge
                    </button>
                  )}
                </div>
              </div>
            </div>
          );
        })
      )}
    </div>
  );
}
