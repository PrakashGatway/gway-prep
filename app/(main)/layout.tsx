import React, { Suspense } from "react";
import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import Script from "next/script";
import "../globals.css";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { getPages, getNavbarCountryLinks } from "../services/publicContentCache";
import { GlobalProvider } from "@/hooks/AppStateContext";
import { Toaster } from "react-hot-toast";
import SiteBanner from "@/components/site-banner";
import FloatingWhatsApp, { type ContactPage } from "@/components/floating-whatsapp";
import WebsiteTracker from "@/components/analytics/WebsiteTracker";
import CursorDot from "@/components/cursor-dot";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title:
    "Ooshas Prep | IELTS, GRE, GMAT, SAT, TOEFL & PTE Online Test Preparation",
  description:
    "Prepare for IELTS, GRE, GMAT, SAT, TOEFL, and PTE with Ooshas Prep. Access expert study materials, mock tests, practice questions, performance analytics, and a powerful exam portal to achieve your target scores and study abroad success.",
};

// export const revalidate = 600;

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-plus-jakarta",
});
const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});



export default async function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const [NavData, navCountries] = await Promise.all([
    getPages("300"),
    getNavbarCountryLinks().catch(() => []),
  ]);
  const contactPages: ContactPage[] = (Array.isArray(NavData) ? NavData : [])
    .map((item: any) => {
      const rawPath = String(item?.seoMeta?.canonicalUrl || item?.slug || "");
      const path = `/${rawPath.replace(/^https?:\/\/[^/]+/i, "").replace(/^\/+|\/+$/g, "")}`;
      return {
        path,
        title: String(item?.seoMeta?.navTitle || item?.name || ""),
        template: String(item?.seoMeta?.template || item?.template || ""),
      };
    })
    .filter((item: ContactPage) => item.path !== "/");

  

  return (
    <html lang="en" className={`${plusJakarta.variable} ${inter.variable} website-scrollbar-hidden`} suppressHydrationWarning>
      <head>
        <Script
          async
          src="https://www.googletagmanager.com/gtag/js?id=G-99BQY1744X"
          strategy="afterInteractive"
        />
        <Script id="gtag-config" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-99BQY1744X');
          `}
        </Script>
        
        <Script id="gtm-config" strategy="afterInteractive">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
            new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
            j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
            'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
          })(window,document,'script','dataLayer','GTM-PQR897CK');`}
        </Script>

        <Script id="clarity" strategy="afterInteractive">
          {`(function(c,l,a,r,i,t,y){
              c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
              t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
              y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
            })(window, document, "clarity", "script", "ybgcoa85y5");`}
        </Script>

        <link
          rel="icon"
          href="/image/ooshasprep.png"
          className="w-20 "
        />
        <meta
          name="google-site-verification"
          content="2C7LwN4EhdIjyPz-O86evTun7OVY91YICLZQBpfjQnM"
        />
      </head>
      <body
        className={`${inter.className} font-normal bg-white text-gray-900 max-w-[1920px] mx-auto`}
        suppressHydrationWarning
      >

        {/* Google Tag Manager (noscript) */}
        <noscript
          dangerouslySetInnerHTML={{
            __html: `<iframe src="https://www.googletagmanager.com/ns.html?id=GTM-PQR897CK" height="0" width="0" style="display:none;visibility:hidden"></iframe>`,
          }}
        />
        
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-WPTCBD4T"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          ></iframe>
        </noscript>
        <GlobalProvider>
          <CursorDot />
          <WebsiteTracker />
          <Navbar Data={NavData} countryLinks={navCountries} />
          {children}
          <Footer Data={NavData} />
          <SiteBanner
            floatingInputPaths={contactPages
              .filter(({ template }) => ["preparation", "examdetails"].includes(template.toLowerCase()))
              .map(({ path }) => path)}
          />
          <Suspense fallback={null}>
            <FloatingWhatsApp pages={contactPages} />
          </Suspense>
          <Toaster position="top-right"/>
        </GlobalProvider>
          <Script id="microsoft-clarity" strategy="afterInteractive">
          {`
            (function(c,l,a,r,i,t,y){
                c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
                t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
                y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
            })(window, document, "clarity", "script", "86ec71cd93d340a4b8f44371395504b5");
          `}
        </Script>
      </body>
    </html>
  );
}




