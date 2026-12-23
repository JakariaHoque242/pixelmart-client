import React from "react";
import { Loader2, Sparkles } from "lucide-react";

export default function Loading() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center gap-4 px-4">
      <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-600 text-white shadow-lg shadow-indigo-600/25">
        <Sparkles className="h-6 w-6" />
        <Loader2 className="absolute -bottom-2 -right-2 h-6 w-6 animate-spin rounded-full bg-white p-0.5 text-indigo-600 shadow" />
      </div>
      <div className="text-center">
        <p className="font-heading text-base font-bold text-zinc-900">Loading PixelMart</p>
        <p className="mt-1 text-xs text-zinc-500">Preparing your digital marketplace experience...</p>
      </div>
    </div>
  );
}
