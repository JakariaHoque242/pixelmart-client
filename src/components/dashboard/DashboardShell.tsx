"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  ArrowUpRight,
  LogOut,
  LucideIcon,
  Menu,
  Sparkles,
  X,
} from "lucide-react";
import { toast } from "sonner";
import { useAuth } from "@/context/AuthContext";
import { cn } from "@/lib/utils";

export interface DashboardNavItem {
  href: string;
  label: string;
  icon: LucideIcon;
}

interface DashboardShellProps {
  roleLabel: string;
  navItems: DashboardNavItem[];
  children: React.ReactNode;
}

export function DashboardShell({ roleLabel, navItems, children }: DashboardShellProps) {
  const pathname = usePathname();
  const router = useRouter();
  const { user, logout } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const currentItem =
    navItems.find((item) => item.href === pathname) ||
    navItems.find((item) => pathname?.startsWith(item.href) && item.href !== navItems[0]?.href) ||
    navItems[0];

  const handleLogout = async () => {
    await logout();
    toast.success("Logged out");
    router.push("/");
  };

  const SidebarContent = (
    <div className="flex h-full flex-col bg-zinc-950 text-zinc-200">
      <div className="flex h-16 items-center justify-between border-b border-zinc-800 px-5">
        <Link href="/" className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 text-white">
            <Sparkles className="h-4 w-4" />
          </span>
          <span className="font-heading text-lg font-bold text-white">
            Pixel<span className="text-indigo-400">Mart</span>
          </span>
        </Link>
        <button
          onClick={() => setSidebarOpen(false)}
          className="rounded-lg p-1 text-zinc-400 hover:bg-zinc-800 hover:text-white lg:hidden"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <div className="px-4 py-4">
        <span className="inline-block rounded-lg bg-indigo-500/15 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-indigo-300">
          {roleLabel} Workspace
        </span>
      </div>

      <nav className="flex-1 space-y-1 overflow-y-auto px-3 pb-4">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setSidebarOpen(false)}
              className={cn(
                "flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition",
                active
                  ? "bg-indigo-600 text-white shadow-sm shadow-indigo-600/30"
                  : "text-zinc-400 hover:bg-zinc-900 hover:text-white"
              )}
            >
              <Icon className="h-4 w-4 shrink-0" />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      {/* Bottom Profile & Actions */}
      <div className="border-t border-zinc-800 p-4">
        {user && (
          <div className="mb-3 flex items-center gap-3 rounded-xl bg-zinc-900 p-2.5">
            <img
              src={
                user.image ||
                `https://ui-avatars.com/api/?name=${encodeURIComponent(user.name)}&background=4f46e5&color=fff`
              }
              alt={user.name}
              className="h-9 w-9 shrink-0 rounded-lg object-cover"
            />
            <div className="min-w-0 flex-1">
              <p className="truncate text-xs font-bold text-white">{user.name}</p>
              <p className="truncate text-[11px] text-zinc-400">{user.email}</p>
            </div>
          </div>
        )}
        <div className="grid grid-cols-2 gap-2">
          <Link
            href="/"
            className="flex items-center justify-center gap-1 rounded-xl border border-zinc-800 py-2 text-xs font-semibold text-zinc-300 transition hover:bg-zinc-900 hover:text-white"
          >
            Storefront <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
          <button
            onClick={handleLogout}
            className="flex items-center justify-center gap-1 rounded-xl border border-zinc-800 py-2 text-xs font-semibold text-rose-400 transition hover:bg-rose-500/10"
          >
            <LogOut className="h-3.5 w-3.5" /> Logout
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen w-full bg-zinc-50 text-zinc-950">
      {/* Desktop Sidebar */}
      <aside className="hidden w-64 shrink-0 lg:block">{SidebarContent}</aside>

      {/* Mobile Sidebar Drawer */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div className="w-64 shrink-0 shadow-2xl">{SidebarContent}</div>
          <div
            className="flex-1 bg-zinc-950/60 backdrop-blur-sm"
            onClick={() => setSidebarOpen(false)}
          />
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-zinc-200 bg-white/90 px-4 backdrop-blur-md sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200 text-zinc-700 lg:hidden"
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div>
              <h1 className="font-heading text-lg font-bold text-zinc-950 sm:text-xl">
                {currentItem?.label || `${roleLabel} Dashboard`}
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/explore"
              className="hidden rounded-xl border border-zinc-200 px-3.5 py-1.5 text-xs font-semibold text-zinc-700 hover:bg-zinc-50 sm:inline-flex"
            >
              Browse Marketplace
            </Link>
            {user && (
              <div className="flex items-center gap-2 rounded-full border border-zinc-200 bg-zinc-50 py-1 pl-1.5 pr-3">
                <img
                  src={
                    user.image ||
                    `https://ui-avatars.com/api/?name=${encodeURIComponent(user.name)}&background=4f46e5&color=fff`
                  }
                  alt={user.name}
                  className="h-6 w-6 rounded-full object-cover"
                />
                <span className="text-xs font-semibold text-zinc-800">{user.name}</span>
              </div>
            )}
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}
