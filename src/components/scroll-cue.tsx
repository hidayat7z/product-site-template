"use client";
import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

export function ScrollCue() {
  const [atEnd, setAtEnd] = useState(false); const [crowded, setCrowded] = useState(false);
  useEffect(() => { const update = () => { setAtEnd(window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 80 || Boolean(document.querySelector("body > footer") && document.querySelector("body > footer")!.getBoundingClientRect().top < window.innerHeight)); setCrowded(window.scrollY < 40 && window.innerHeight < 820); }; update(); window.addEventListener("scroll", update, { passive: true }); window.addEventListener("resize", update); return () => { window.removeEventListener("scroll", update); window.removeEventListener("resize", update); }; }, []);
  function advance() { if (atEnd) { window.scrollTo({ top: 0, behavior: "smooth" }); return; } const sections = [...document.querySelectorAll<HTMLElement>("main > section, main ~ footer")]; const next = sections.find(section => section.getBoundingClientRect().top > 8); next?.scrollIntoView({ behavior: "smooth" }); }
  return <button aria-label={atEnd ? "Back to top" : "Scroll to next section"} onClick={advance} className={`fixed bottom-6 left-1/2 z-40 hidden size-[52px] -translate-x-1/2 place-items-center rounded-full bg-cream-50/75 ring-1 ring-cream-300/80 shadow-lg backdrop-blur-md transition-opacity sm:grid ${crowded ? "pointer-events-none opacity-0" : "opacity-100"}`}>{atEnd ? <ArrowUp className="animate-[fadein_.25s_ease-out]" size={20} /> : <span key="mouse" className="relative grid h-9 w-5 place-items-start justify-center rounded-full border border-ink/70 pt-1"><span className="size-0.5 animate-bounce rounded-full bg-ink" /></span>}</button>;
}
