# Infinite Image Gallery

A high-performance infinite scroll image gallery built with **Next.js 14**, **Tailwind CSS**, and **TanStack Query**.

## 🚀 Features

* **Infinite Scroll**: Seamless loading using `IntersectionObserver`.
* **Smart Pagination**: Auto-fetches first 5 pages, then pauses for user interaction ("Load More").
* **Performance**: Optimized images using `next/image` with responsive `sizes` and skeleton loading states.
* **Monetization Ready**: Integrated Google AdSense (with safe "Mock Mode" for localhost development).
* **SEO Optimized**: Full metadata, Open Graph tags, and JSON-LD ready.
* **CORS Handling**: Built-in API proxy to bypass browser restrictions.

## 🛠️ Tech Stack

* **Framework**: Next.js (App Router)
* **Styling**: Tailwind CSS
* **State Management**: React Query (TanStack Query)
* **Language**: TypeScript

## 📦 Getting Started

### 1. Clone & Install
```bash
1. 
git clone
cd gallleryWeb
npm install
2. Environment Setup
Create a .env.local file in the root:

Bash

# Optional: Google AdSense ID (Mock mode used if missing/dev)
NEXT_PUBLIC_ADSENSE_CLIENT_ID=ca-pub-xxxxxxxxxxxxxxxx

# Base URL for SEO/OpenGraph
NEXT_PUBLIC_BASE_URL=localhost:3000
3. Run Development Server
Bash

npm run dev
Open http://localhost:3000.

📂 Key Structure
Plaintext

features/
└─ images/
   ├─ api.ts              # Fetcher with Proxy logic
   ├─ hooks/              # Custom hooks (useImages, useImagePagination)
   └─ components/         # UI (ImageList, ImageCard, Skeletons)
hooks/
└─ useIntersectionObserver.ts  # Reusable observer hook
components/
└─ AdUnit.tsx             # AdSense component (Mock vs Real logic)
⚠️ Notes on CORS
This project uses Next.js Rewrites to proxy API requests. If you see 400/Cors errors, ensure next.config.ts contains the rewrite rule pointing to /api/proxy.