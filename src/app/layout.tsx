import type { Metadata } from "next";
import Script from "next/script";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { FloatingElements } from "@/components/layout/floating-elements";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Health & Nutrition Expert | Personalized Diet Plans",
  description: "Certified Herbalife Wellness Consultant offering personalized diet plans, fitness coaching, and premium nutrition products to help you transform your health.",
  openGraph: {
    title: "Health & Nutrition Expert | Herbalife Consultant",
    description: "Transform your health with personalized diet plans and expert fitness coaching.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Health & Nutrition Expert",
    description: "Personalized diet plans and expert fitness coaching.",
  }
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "name": "Sanjeev Kumar Suman",
      "jobTitle": "Nutrition Expert & Fitness Coach",
      "url": "https://yourwebsite.com",
      "sameAs": [
        "https://instagram.com/yourprofile",
        "https://facebook.com/yourprofile"
      ]
    },
    {
      "@type": "LocalBusiness",
      "name": "Sanjeev Kumar Suman Nutrition Consulting",
      "image": "https://images.unsplash.com/photo-1594824436998-efa54f67b58c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      "telephone": "+91-9470019840",
      "address": {
        "@type": "PostalAddress",
        "addressLocality": "Hilsa",
        "addressRegion": "Bihar",
        "addressCountry": "IN"
      }
    }
  ]
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${poppins.variable} font-sans min-h-screen flex flex-col`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <Navbar />
          <main className="flex-grow pt-20">
            {children}
          </main>
          <Footer />
          <FloatingElements />
        </ThemeProvider>
        <Script
          id="json-ld"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
