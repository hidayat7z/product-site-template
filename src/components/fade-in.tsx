"use client";
import { motion, type MotionProps } from "motion/react";

export function FadeIn({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  const props: MotionProps = { initial: { opacity: 0, y: 24 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: "-80px" }, transition: { duration: .8, delay, ease: [.22, 1, .36, 1] } };
  return <motion.div {...props} className={className}>{children}</motion.div>;
}
