"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Plus } from "lucide-react";
import { FadeIn } from "@/components/fade-in";
import { site } from "@/content/site";

export function FAQ() {
  const [open, setOpen] = useState(0);
  const copy = site.faq;
  return <section id="faq" className="py-24 md:py-32"><div className="section-shell grid gap-12 md:grid-cols-[.8fr_1.2fr] md:gap-20"><FadeIn><p className="kicker">{copy.kicker}</p><h2 className="mt-4 font-serif text-[clamp(2.7rem,5vw,4.5rem)] font-semibold leading-tight">{copy.questionsLine}<br/><em className="text-clay-500">{copy.answersLine}</em></h2><p className="mt-5 max-w-sm leading-relaxed text-ink-soft">{copy.contactPrompt} <a className="text-clay-600 underline underline-offset-4" href={`mailto:${site.brand.contactEmail}`}>{site.brand.contactEmail}</a>.</p></FadeIn><div className="divide-y divide-cream-300 border-y border-cream-300">{copy.items.map((item, i) => <div key={item.question}><button aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)} className="flex min-h-[76px] w-full items-center justify-between gap-4 py-4 text-left font-serif text-xl font-medium focus-visible:outline-2 focus-visible:outline-clay-600"><span>{item.question}</span><span className={`grid size-9 shrink-0 place-items-center rounded-full transition-colors ${open === i ? "bg-clay-500 text-cream-50" : "bg-cream-50 ring-1 ring-cream-300"}`}><Plus size={17} className={`transition-transform ${open === i ? "rotate-45" : ""}`}/></span></button><AnimatePresence initial={false}>{open === i && <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: .35 }} className="overflow-hidden"><p className="max-w-xl pb-6 pr-12 leading-relaxed text-ink-soft">{item.answer}</p></motion.div>}</AnimatePresence></div>)}</div></div></section>;
}
