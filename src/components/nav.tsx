"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { AppMark } from "@/components/ornaments";
import { wordmark } from "@/app/brand-font";
import { site } from "@/content/site";
export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => { const update = () => setScrolled(window.scrollY > 24); update(); window.addEventListener("scroll", update, { passive: true }); return () => window.removeEventListener("scroll", update); }, []);
  return <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4"><nav aria-label="Main navigation" className={`mx-auto flex max-w-6xl items-center justify-between rounded-full px-4 py-2.5 ring-1 backdrop-blur-md transition-all ${scrolled ? "bg-cream-50/85 ring-cream-300/70 shadow-[0_10px_30px_-18px_rgba(60,30,10,0.45)] backdrop-blur-xl" : "bg-cream-50/60 ring-1 ring-cream-300/50"}`}><Link href="#top" aria-label={`${site.brand.name} home`} className="flex min-h-10 items-center gap-2.5"><AppMark className="size-9 shadow-none" /><span className={`${wordmark.className} translate-y-[0.12em] text-[1.2rem] leading-none tracking-[0.18em] text-[#4a2e1c]`}>{site.brand.wordmark}</span></Link><div className="hidden items-center gap-7 text-sm text-ink-soft md:flex">{site.navigation.links.map(({ label, id }) => <Link key={id} href={`#${id}`} className="transition-colors hover:text-clay-600">{label}</Link>)}</div><Link href="#waitlist" className="primary-button min-h-10 shrink-0 whitespace-nowrap px-3 py-2 text-xs sm:px-4 sm:text-sm">{site.navigation.cta}</Link></nav></header>;
}
