"use client";
import React from "react";
import { motion } from "framer-motion";
import {
  ShieldCheck,
  Zap,
  Users2,
  Flame,
} from "lucide-react";
import Image from "next/image";

const stats = [
  { label: "Elite Service Staff", value: "300+", icon: Users2 },
  { label: "Authentic Spice Sourcing", value: "100%", icon: Flame },
  { label: "VVIP Protocol Managed", value: "500+", icon: ShieldCheck },
  { label: "Live Station Precision", value: "24/7", icon: Zap },
];

const LogisticsOfLuxury = () => {
  return (
    <section className="py-24 bg-[#050505] border-t border-white/5 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          {}
          <div>
            <motion.span
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="text-amber-500 font-bold tracking-[0.3em] uppercase text-xs flex items-center gap-2"
            >
              The Art of the Big Fat Indian Wedding
            </motion.span>
            <h2 className="text-4xl md:text-6xl font-serif text-white mt-6 mb-8 leading-tight">
              Royal Hospitality. <br />
              <span className="italic text-white/40">
                Executed with Precision.
              </span>
            </h2>
            <p className="text-white/50 text-lg font-light leading-relaxed mb-12">
              From grand Sangeet buffets to intricate 7-course sit-down wedding
              dinners, we manage the complex logistics of Indian celebrations.
              We ensure that whether you have 500 or 5,000 guests, the warmth of
              hospitality remains uncompromised.
            </p>

            <div className="grid grid-cols-2 gap-8">
              {stats.map((stat, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="p-6 rounded-2xl bg-white/[0.02] border border-white/5 group hover:border-amber-500/30 transition-all"
                >
                  <stat.icon
                    className="text-amber-500 mb-4 group-hover:scale-110 transition-transform"
                    size={24}
                  />
                  <p className="text-3xl font-serif text-white mb-1">
                    {stat.value}
                  </p>
                  <p className="text-[10px] uppercase tracking-widest text-white/30 font-bold">
                    {stat.label}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

          {}
          <div className="relative">
            <div className="aspect-square relative rounded-[4rem] overflow-hidden border border-white/10">
              <Image
                src="https://images.unsplash.com/photo-1519225421980-715cb0215aed?q=80&w=2070&auto=format&fit=crop"
                alt="Luxury Indian Wedding Setup"
                fill
                className="object-cover w-full h-full opacity-40 grayscale group-hover:grayscale-0 transition-all duration-700"
              />

              {}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="relative flex items-center justify-center">
                  <motion.div
                    animate={{ scale: [1, 1.5, 1], opacity: [0.3, 0.1, 0.3] }}
                    transition={{ duration: 3, repeat: Infinity }}
                    className="absolute w-40 h-40 bg-amber-500 rounded-full"
                  />
                  <div className="z-10 bg-black/80 backdrop-blur-xl p-8 rounded-3xl border border-amber-500/20 text-center">
                    <p className="text-amber-500 text-4xl font-serif italic">
                      5,000+
                    </p>
                    <p className="text-[10px] uppercase tracking-widest text-white/50">
                      Max Event Capacity
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {}
            <div className="absolute -bottom-10 -right-10 w-full h-full border-r border-b border-amber-500/10 -z-10 rounded-[4rem]" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default LogisticsOfLuxury;
