# PixelMart — Digital Product Marketplace (Client)

**PixelMart** is a modern multi-vendor digital product marketplace built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, **Recharts**, and **Better Auth (MongoDB Adapter + JWT)**.

## Live Site URL
- Production: `https://pixelmart-client.vercel.app` (update after Vercel deployment)
- Backend API: `https://pixelmart-server.vercel.app`

## Purpose
PixelMart enables independent digital creators to publish, price, and sell website templates, Figma UI kits, source code packages, 3D icons, illustrations, e-books, and pitch decks, while buyers can discover assets via server-side search/filters or Gemini AI recommendations, purchase securely with Stripe, and unlock private downloads immediately.

## Key Features
- **Authentication & RBAC (Better Auth + JWT)**: Email/Password & optional Google social login, reload-safe session hydration, three strict roles (`Buyer`, `Seller`, `Admin`), and live account blocking enforcement.
- **Public Marketplace & Animations**: Framer Motion viewport reveals & hover interactions, Hero with reusable search + asset-type preview, Featured Products (6 dynamically), Trending Best-Sellers, Featured Creators, Recently Added, Verified Customer Reviews, and How It Works.
- **AI Product Recommendation Engine (Mandatory)**: Gemini-powered natural-language asset finder grounded in live MongoDB catalog data with loading and graceful error states.
- **Server-Side Search, Filtering, Sorting & Pagination**: URL-synced search, category, price range, minimum rating, file type, sorting, and backend pagination working together.
- **Stripe Checkout & Secure Private Downloads**: Server-initiated & verified Stripe Checkout Sessions, coupon validation, 10% platform commission / 90% seller net earnings, and protected asset download streaming.
- **Dedicated Role Dashboards with Live Charts**:
  - **Buyer Dashboard**: Overview, My Purchases & Downloads (with Product Update Notes), My Reviews CRUD, Wishlist, Profile.
  - **Seller Dashboard**: Recharts Monthly Sales & Earnings Analytics, Add Product (with private file upload), My Products, Verified Sales Ledger, 90/10 Earnings Report, Customer Reviews, Seller Profile & Verified Badge Request.
  - **Admin Dashboard**: Recharts Revenue, Category Distribution & User Growth Charts, User Management (Role + Block/Unblock with active-admin protection), Seller Applications & Verification Approvals, Product Approval/Rejection (mandatory reason), Orders, Payments Auditing, Review Moderation, and Coupon Management.
- **Optional Differentiators Implemented**: Wishlist, Side-by-Side Product Comparison (up to 3 items), Coupon & Discount System, Verified Seller Badges, and Product Update Notifications.

## NPM Packages Used
- `next`, `react`, `react-dom`, `typescript`
- `tailwindcss`
- `better-auth` (with `jwtClient`)
- `framer-motion`
- `recharts`
- `lucide-react`
- `sonner`
- `clsx`, `tailwind-merge`

## Environment Variables
Copy `.env.example` to `.env.local`:
```env
NEXT_PUBLIC_API_URL=http://localhost:5000
NEXT_PUBLIC_IMGBB_API_KEY=optional_imgbb_key
```

## Getting Started
```bash
npm install
npm run dev
```
