"use client";

import { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Mail, Phone } from "lucide-react";

const socialLinks = [
  { label: "Instagram", icon: "/icon/insta.webp", href: "https://www.instagram.com/ooshasprep" },
  { label: "Facebook", icon: "/icon/facebook.webp", href: "https://www.facebook.com/share/18aH5VifRr/?mibextid=wwXIfr" },
  { label: "X", icon: "/icon/twitter.webp", href: "https://x.com/ooshasprep" },
  { label: "WhatsApp", icon: "/icon/whatsapp.webp", href: "https://wa.me/919166146538" },
  { label: "YouTube", icon: "/icon/youtube.webp", href: "https://youtube.com/@ooshasprep" },
];

export default function ThankYouPage() {
  const router = useRouter();

  useEffect(() => {
    const redirectTimer = window.setTimeout(() => router.replace("/"), 60_000);
    return () => window.clearTimeout(redirectTimer);
  }, [router]);

  return (
    <main className="flex min-h-screen flex-col bg-white text-[#22262f]">
      <header className="mx-auto flex w-full max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-2">
        <Link href="/" aria-label="Ooshas Prep home">
          <Image src="/image/logo.png" alt="Ooshas Prep" width={170} height={70} className="h-auto w-32 object-contain sm:w-36" priority />
        </Link>
        <nav aria-label="Quick links" className="flex flex-wrap items-center gap-x-5 gap-y-2 font-semibold text-[#404959]">
          <Link href="/" className="hover:text-[#f36d45]">Home</Link>
          <Link href="/blog" className="hover:text-[#f36d45]">Blogs</Link>
          <Link href="/auth" className="hover:text-[#f36d45] border border-[#f36d45] rounded-full px-4 py-2">Login</Link>
        </nav>
      </header>

      <section className="mx-auto grid w-full max-w-7xl flex-1 items-center gap-8 px-4 lg:grid-cols-2">
        <div className="relative mx-auto aspect-square w-full max-w-[540px]">
          <Image src="/thank-you-illustration.png" alt="Ooshas Prep support team ready to help" fill sizes="(max-width: 1024px) 90vw, 540px" className="object-contain" priority />
        </div>

        <div className="max-w-xl text-center lg:text-left">
          <span className="text-sm font-bold uppercase tracking-[0.18em] text-[#e2623d]">Message received</span>
          <h1 className="mt-4 text-5xl font-extrabold tracking-tight text-[#15191f] sm:text-6xl lg:text-7xl">Thank You!</h1>
          <p className="mt-6 text-lg font-medium leading-relaxed text-[#505968] sm:text-xl">
            Thank you for reaching out to Ooshas Prep. Our team will contact you shortly. We look forward to talking with you!
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-3 lg:justify-start">
            <Link href="/" className="inline-flex items-center justify-center rounded-lg bg-[#f36d45] px-6 py-3 text-sm font-bold text-white hover:bg-[#d95c39]">Go Back Home</Link>
            <Link href="/blog" className="inline-flex items-center justify-center rounded-lg border border-[#f3b49f] px-6 py-3 text-sm font-bold text-[#b94c2d] hover:bg-[#fff3ed]">Explore Blogs</Link>
          </div>

          <div className="mt-8 flex flex-col items-center gap-3 text-sm font-semibold text-[#404959] sm:flex-row sm:justify-center sm:gap-6 lg:justify-start">
            <a href="tel:+919166146538" className="inline-flex items-center gap-2 hover:text-[#e2623d]"><Phone size={16} /> +91 9166146538</a>
            <a href="mailto:info@ooshasprep.com" className="inline-flex items-center gap-2 hover:text-[#e2623d]"><Mail size={16} /> info@ooshasprep.com</a>
          </div>
          <p className="mt-5 text-xs font-medium text-[#768091]">You will return to the home page automatically after one minute.</p>
        </div>
      </section>

      <footer className="border-t border-[#f2e4dc] px-5 py-4 sm:px-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 sm:flex-row">
          <p className="text-sm font-medium text-[#596171]">Prepare Smart. Achieve More.</p>
          <div className="flex items-center gap-2" aria-label="Ooshas Prep social media">
            {socialLinks.map((social) => (
              <a key={social.label} href={social.href} target="_blank" rel="noopener noreferrer" aria-label={`Ooshas Prep on ${social.label}`} className="grid h-9 w-9 place-items-center rounded-full border border-[#f3d8cc] bg-[#fff9f6]">
                <Image src={social.icon} alt="" width={22} height={22} />
              </a>
            ))}
          </div>
        </div>
      </footer>
    </main>
  );
}
