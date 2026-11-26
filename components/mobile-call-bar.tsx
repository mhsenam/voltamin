"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CalendarCheck } from "lucide-react";
import { CallCta } from "@/components/call-cta";

/** Sticky call / book bar on small screens — appears once the hero is scrolled past. */
export const MobileCallBar = () => {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 520);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ y: 80 }}
          animate={{ y: 0 }}
          exit={{ y: 80 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
          className="fixed inset-x-0 bottom-0 z-50 grid grid-cols-[1.3fr_1fr] gap-px border-t border-white/10 bg-navy-950 lg:hidden"
        >
          <CallCta size="bar" className="justify-center" />
          <a
            href="/#contact"
            className="flex items-center justify-center gap-2 py-3.5 text-[13.5px] font-bold text-white"
          >
            <CalendarCheck className="h-4 w-4 text-gold" />
            Free estimate
          </a>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
