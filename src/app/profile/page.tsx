"use client";

import React from "react";
import { ProtectedRoute } from "@/components/auth/ProtectedRoute";
import { ProfileEditor } from "@/components/profile/ProfileEditor";

export default function ProfilePage() {
  return (
    <ProtectedRoute>
      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
        <h1 className="font-heading text-3xl font-bold tracking-tight text-zinc-950">My Profile</h1>
        <p className="mt-1 text-sm text-zinc-500">
          Manage your public profile photo, bio, and contact information.
        </p>
        <div className="mt-6">
          <ProfileEditor />
        </div>
      </div>
    </ProtectedRoute>
  );
}
