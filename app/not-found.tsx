"use client";
import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Utensils, Home, Map } from "lucide-react";

export default function NotFound() {
  return (
    <main className="min-h-screen bg-[#050505] flex items-center justify-center px-6 overflow-hidden relative">
      {}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 10, 0],
            opacity: [0.05, 0.1, 0.05],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute -top-20 -right-20 w-[60vw] h-[60vw] border border-amber-500/20 rounded-full"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#050505]/80 to-[#050505]" />
      </div>

      <div className="relative z-10 text-center max-w-2xl">
        {}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 flex justify-center"
        >
          <div className="relative">
            <Utensils
              className="text-amber-500/20 w-32 h-32 md:w-48 md:h-48"
              strokeWidth={0.5}
            />
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.5, type: "spring" }}
              className="absolute inset-0 flex items-center justify-center"
            >
              <span className="text-6xl md:text-8xl font-serif text-white drop-shadow-2xl">
                404
              </span>
            </motion.div>
          </div>
        </motion.div>

        {}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          <h1 className="text-3xl md:text-5xl font-serif text-white mb-6">
            A Misplaced <span className="italic text-amber-500">Palate.</span>
          </h1>
          <p className="text-white/40 text-lg font-light leading-relaxed mb-12 max-w-md mx-auto">
            The page you are looking for has been moved or is currently being
            prepared by our chefs. Let us guide you back to the main event.
          </p>
        </motion.div>

        {}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-6"
        >
          <Link href="/">
            <button className="group flex items-center gap-3 bg-amber-500 hover:bg-amber-400 text-black px-8 py-4 rounded-full font-bold transition-all text-xs tracking-[0.2em]">
              <Home size={16} />
              RETURN HOME
            </button>
          </Link>

          <Link href="/categories">
            <button className="group flex items-center gap-3 bg-white/5 hover:bg-white/10 text-white border border-white/10 px-8 py-4 rounded-full font-medium transition-all text-xs tracking-[0.2em] backdrop-blur-sm">
              <Map size={16} className="text-amber-500" />
              EXPLORE COLLECTIONS
            </button>
          </Link>
        </motion.div>

        {}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="mt-16 text-[10px] uppercase tracking-[0.4em] text-white/20 font-bold"
        >
          Luxury Catering Logistics • Global Service
        </motion.p>
      </div>
    </main>
  );
}
