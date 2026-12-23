import React from "react";
import Link from "next/link";
import { Github, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import { BrandLogo } from "./Navbar";

function XLogo({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-zinc-800 bg-zinc-950 text-zinc-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-4">
            <BrandLogo dark />
            <p className="text-sm leading-relaxed text-zinc-400">
              PixelMart is the curated multi-vendor marketplace where independent creators sell
              production-ready website templates, Figma UI kits, source code, 3D graphics, and
              digital assets with instant secure delivery.
            </p>
            <div className="flex items-center gap-2.5 pt-1">
              <a
                href="https://x.com"
                target="_blank"
                rel="noreferrer"
                aria-label="PixelMart on X"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-900 text-zinc-400 transition hover:border-indigo-500 hover:text-white"
              >
                <XLogo className="h-4 w-4" />
              </a>
              <a
                href="https://github.com"
                target="_blank"
                rel="noreferrer"
                aria-label="PixelMart on GitHub"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-900 text-zinc-400 transition hover:border-indigo-500 hover:text-white"
              >
                <Github className="h-4 w-4" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                aria-label="PixelMart on LinkedIn"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-900 text-zinc-400 transition hover:border-indigo-500 hover:text-white"
              >
                <Linkedin className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              Marketplace
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/explore" className="text-zinc-400 transition hover:text-white">
                  Explore All Assets
                </Link>
              </li>
              <li>
                <Link
                  href="/explore?category=Website+Templates"
                  className="text-zinc-400 transition hover:text-white"
                >
                  Website Templates
                </Link>
              </li>
              <li>
                <Link
                  href="/explore?category=UI+Kits"
                  className="text-zinc-400 transition hover:text-white"
                >
                  Figma UI Kits
                </Link>
              </li>
              <li>
                <Link
                  href="/explore?category=Source+Code"
                  className="text-zinc-400 transition hover:text-white"
                >
                  Source Code Packages
                </Link>
              </li>
              <li>
                <Link href="/become-a-seller" className="text-zinc-400 transition hover:text-white">
                  Become a Seller
                </Link>
              </li>
            </ul>
          </div>

          {/* Company & Legal */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              Company & Legal
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/about" className="text-zinc-400 transition hover:text-white">
                  About PixelMart
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-zinc-400 transition hover:text-white">
                  Contact Support
                </Link>
              </li>
              <li>
                <Link href="/privacy-policy" className="text-zinc-400 transition hover:text-white">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="text-zinc-400 transition hover:text-white">
                  Terms & Conditions
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">Contact</h3>
            <ul className="mt-4 space-y-3 text-sm text-zinc-400">
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-indigo-400" />
                <span>support@pixelmart.dev</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-indigo-400" />
                <span>+1 (415) 890-4420</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-indigo-400" />
                <span>548 Market Street, Suite 42, San Francisco, CA</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-zinc-800/80 pt-8 text-xs text-zinc-500 sm:flex-row">
          <p>© {new Date().getFullYear()} PixelMart Inc. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link href="/privacy-policy" className="transition hover:text-zinc-300">
              Privacy
            </Link>
            <Link href="/terms" className="transition hover:text-zinc-300">
              Terms
            </Link>
            <Link href="/contact" className="transition hover:text-zinc-300">
              Help Center
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
