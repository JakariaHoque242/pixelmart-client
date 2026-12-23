"use client";

import React, { useState } from "react";
import { Mail, MapPin, Phone, Send } from "lucide-react";
import { toast } from "sonner";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Message received! Our support team will reply within 24 hours.");
    setName("");
    setEmail("");
    setMessage("");
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <span className="text-xs font-bold uppercase tracking-widest text-indigo-600">
            Get in Touch
          </span>
          <h1 className="mt-2 font-heading text-3xl font-extrabold text-zinc-950 sm:text-4xl">
            Contact PixelMart Support
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-zinc-600">
            Questions about licensing, seller applications, or payment verification? Reach out and
            our team will help right away.
          </p>

          <div className="mt-8 space-y-4 text-sm text-zinc-600">
            <div className="flex items-center gap-3 rounded-2xl border border-zinc-200 bg-white p-4">
              <Mail className="h-5 w-5 text-indigo-600" />
              <span>support@pixelmart.dev</span>
            </div>
            <div className="flex items-center gap-3 rounded-2xl border border-zinc-200 bg-white p-4">
              <Phone className="h-5 w-5 text-indigo-600" />
              <span>+1 (415) 890-4420</span>
            </div>
            <div className="flex items-center gap-3 rounded-2xl border border-zinc-200 bg-white p-4">
              <MapPin className="h-5 w-5 text-indigo-600" />
              <span>548 Market Street, Suite 42, San Francisco, CA</span>
            </div>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-4 rounded-3xl border border-zinc-200 bg-white p-7 shadow-sm lg:col-span-7"
        >
          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-zinc-500">
              Your Name
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Jane Doe"
              className="w-full rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-2.5 text-sm focus:border-indigo-500 focus:bg-white focus:outline-none"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-zinc-500">
              Email Address
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="jane@example.com"
              className="w-full rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-2.5 text-sm focus:border-indigo-500 focus:bg-white focus:outline-none"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-zinc-500">
              Message
            </label>
            <textarea
              rows={5}
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="How can we help you today?"
              className="w-full rounded-xl border border-zinc-200 bg-zinc-50 p-3.5 text-sm focus:border-indigo-500 focus:bg-white focus:outline-none"
            />
          </div>
          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700"
          >
            <Send className="h-4 w-4" /> Send Message
          </button>
        </form>
      </div>
    </div>
  );
}
