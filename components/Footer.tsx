"use client";
import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Instagram, Linkedin, Facebook, ArrowUp } from "lucide-react";

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-[#050505] text-white pt-24 pb-12 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-16 mb-20">
          {}
          <div className="md:col-span-5">
            <h2 className="text-3xl font-serif mb-6 leading-tight">
              ELEVATED <br />
              <span className="italic text-amber-500">Abundance.</span>
            </h2>
            <p className="text-white/40 font-light leading-relaxed max-w-sm mb-8">
              A premier culinary logistics firm specializing in large-scale
              luxury catering for weddings, corporate galas, and prestigious
              private events.
            </p>
            <div className="flex gap-5">
              {[Instagram, Linkedin, Facebook].map((Icon, i) => (
                <Link
                  key={i}
                  href="#"
                  className="h-10 w-10 rounded-full border border-white/10 flex items-center justify-center text-white/40 hover:text-amber-500 hover:border-amber-500 transition-all"
                >
                  <Icon size={18} />
                </Link>
              ))}
            </div>
          </div>

          {}
          <div className="md:col-span-3">
            <h4 className="text-[10px] uppercase tracking-[0.3em] text-amber-500 font-bold mb-8">
              Navigation
            </h4>
            <ul className="space-y-4">
              {["Collections", "Signature Menu", "Chef Spotlight"].map(
                (link) => (
                  <li key={link}>
                    <Link
                      href="#"
                      className="text-white/50 hover:text-white transition-colors text-sm font-light"
                    >
                      {link}
                    </Link>
                  </li>
                )
              )}
            </ul>
          </div>

          {}
          <div className="md:col-span-4">
            <h4 className="text-[10px] uppercase tracking-[0.3em] text-amber-500 font-bold mb-8">
              Branches
            </h4>
            <div className="space-y-6">
              <div>
                <p className="text-sm font-medium mb-1 tracking-wide uppercase">
                  Delhi HQ
                </p>
                <p className="text-white/40 text-sm font-light italic">
                  New Delhi
                </p>
              </div>
              <div>
                <p className="text-sm font-medium mb-1 tracking-wide uppercase">
                  Hyderabad Branch
                </p>
                <p className="text-white/40 text-sm font-light italic">
                  Downtown Burj Plaza, Level 14
                </p>
              </div>
            </div>
          </div>
        </div>

        {}
        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-[10px] uppercase tracking-[0.2em] text-white/20 font-bold order-2 md:order-1">
            © 2026 LUXURY CATERING LOGISTICS. ALL RIGHTS RESERVED.
          </div>

          <motion.button
            whileHover={{ y: -5 }}
            onClick={scrollToTop}
            className="flex items-center gap-3 text-[10px] uppercase tracking-[0.3em] text-amber-500 font-black order-1 md:order-2"
          >
            Back to Top
            <div className="h-10 w-10 rounded-full border border-amber-500/20 flex items-center justify-center">
              <ArrowUp size={16} />
            </div>
          </motion.button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
