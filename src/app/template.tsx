"use client";

import { motion } from "motion/react";

/** Page entrance: a short veil lift. Content remains interactive immediately. */
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <>
      <motion.div
        aria-hidden
        className="pointer-events-none fixed inset-0 z-[70] bg-[#fbf8f4]"
        initial={{ clipPath: "inset(0 0 0% 0)" }}
        animate={{ clipPath: "inset(0 0 100% 0)" }}
        transition={{ duration: 0.8, ease: [0.77, 0, 0.175, 1], delay: 0.05 }}
      />
      {children}
    </>
  );
}
