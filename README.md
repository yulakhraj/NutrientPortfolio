# Health Portfolio & Nutrition Expert Website

A professional, modern, and SEO-optimized personal business website for **Sanjeev Kumar Suman**, a certified Nutrition Expert and Herbalife Wellness Consultant. Built completely from scratch to showcase services, share health tips, and build a community around sustainable wellness.

## Features

- **Modern Tech Stack:** Built with [Next.js](https://nextjs.org/) (App Router), React, and TypeScript.
- **Tailwind CSS Styling:** Fully responsive, custom design system utilizing a health-focused color palette (Greens & Gold).
- **Smooth Animations:** Powered by `framer-motion` for scroll-triggered reveal animations and dynamic image carousels.
- **SEO Optimized:** Dynamic `sitemap.xml`, `robots.txt`, and structured `JSON-LD` Schema.org data integrated into the Root Layout.
- **Dynamic Routing:** Supports individual blog posts (`/blog/[slug]`) and detailed service pages.
- **Contact & Booking:** Integrated forms using `react-hook-form` to capture leads and consultation requests.
- **Dark Mode Support:** Configured via `next-themes` (currently defaults to system preference).
- **Health Club Integration:** A dedicated `/health-club` page to promote local community seminars and events.

## Project Structure

```
src/
├── app/                  # Next.js App Router (Pages & Layouts)
│   ├── about/            # About Me Page
│   ├── blog/             # Blog Listing & Dynamic Article Pages
│   ├── contact/          # Contact & Booking Form
│   ├── health-club/      # Community Seminars Page
│   ├── products/         # Herbalife Products Showcase
│   ├── services/         # Coaching & Diet Plan Services
│   ├── testimonials/     # Success Stories
│   └── page.tsx          # Main Homepage Assembly
├── components/           # Reusable UI Components
│   ├── home/             # Homepage Specific Sections (Hero, Features, etc.)
│   ├── layout/           # Global Components (Navbar, Footer, Floating Elements)
│   └── ui/               # Generic UI Elements (Image Carousel, etc.)
└── globals.css           # Global Styles & Design System Tokens
```

## Getting Started

First, install the dependencies:

```bash
npm install
```

Then, run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Customization Guide

To personalize this template further, search for any remaining placeholders in the codebase (though most have been updated to Sanjeev Kumar Suman):
- **Pricing:** Update the placeholder `[Price]` tags in `src/app/services/page.tsx`.
- **Social Media:** Update the `href` attributes in `src/components/layout/footer.tsx` with actual Instagram, Facebook, and YouTube links.
- **Certifications:** Add genuine certification names in `src/app/about/page.tsx`.
- **Form Handling:** Connect the contact form in `src/app/contact/page.tsx` to a backend service like EmailJS, Resend, or a custom API route to receive email submissions.

## Deployment

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new) from the creators of Next.js.

1. Push this repository to GitHub.
2. Import the project into Vercel.
3. Vercel will automatically detect Next.js and configure the build settings. No extra configuration is needed.

## License
Private Property - All Rights Reserved.
