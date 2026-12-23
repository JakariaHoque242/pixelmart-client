"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Search, X } from "lucide-react";
import { cn } from "@/lib/utils";

interface SearchBarProps {
  initialValue?: string;
  placeholder?: string;
  onSearch?: (keyword: string) => void;
  className?: string;
  variant?: "hero" | "inline";
}

export function SearchBar({
  initialValue = "",
  placeholder = "Search templates, Figma UI kits, Next.js code, 3D icons...",
  onSearch,
  className = "",
  variant = "hero",
}: SearchBarProps) {
  const router = useRouter();
  const [query, setQuery] = useState(initialValue);

  useEffect(() => {
    setQuery(initialValue);
  }, [initialValue]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    if (onSearch) {
      onSearch(trimmed);
      return;
    }
    if (trimmed) {
      router.push(`/explore?search=${encodeURIComponent(trimmed)}`);
    } else {
      router.push("/explore");
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className={cn(
        "relative flex w-full items-center overflow-hidden rounded-2xl border bg-white transition focus-within:border-indigo-500 focus-within:ring-4 focus-within:ring-indigo-500/10",
        variant === "hero"
          ? "border-zinc-200/90 p-1.5 shadow-xl shadow-indigo-950/5"
          : "border-zinc-200 p-1 shadow-sm",
        className
      )}
    >
      <Search className="ml-3.5 h-5 w-5 shrink-0 text-zinc-400" />
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder={placeholder}
        className="w-full bg-transparent px-3 py-2.5 text-sm text-zinc-900 placeholder:text-zinc-400 focus:outline-none"
      />
      {query && (
        <button
          type="button"
          onClick={() => {
            setQuery("");
            if (onSearch) onSearch("");
          }}
          className="mr-1 flex h-8 w-8 items-center justify-center rounded-lg text-zinc-400 transition hover:bg-zinc-100 hover:text-zinc-700"
          aria-label="Clear search"
        >
          <X className="h-4 w-4" />
        </button>
      )}
      <button
        type="submit"
        className="shrink-0 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700"
      >
        Search
      </button>
    </form>
  );
}
