"use client";

import { motion, AnimatePresence } from "framer-motion";
import { personalInfo } from "@/lib/data";

export function LoadingScreen({ ready }: { ready: boolean }) {
  return (
    <AnimatePresence>
      {!ready && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45 }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#0a0f1d] text-white p-6 text-center"
        >
          <div
            className="h-14 w-14 rounded-2xl flex items-center justify-center text-lg font-extrabold mb-5 animate-pulse"
            style={{ background: "var(--gradient-hero)", color: "#0a0f1d" }}
          >
            SP
          </div>
          <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight mb-2">
            Sudhanva — The Developer City
          </h2>
          <p className="text-xs sm:text-sm text-teal-300 font-medium mb-6">
            {personalInfo.title} · Loading 3D Environment...
          </p>
          <div className="w-48 h-1.5 rounded-full bg-slate-800 overflow-hidden">
            <div className="h-full w-2/3 bg-gradient-to-r from-indigo-500 via-teal-400 to-violet-500 animate-pulse rounded-full" />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
