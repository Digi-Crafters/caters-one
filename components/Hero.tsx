"use client";
import React from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

const Hero: React.FC = () => {
  const { scrollY } = useScroll();

  const y1 = useTransform(scrollY, [0, 500], [0, 100]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  return (
    <section className="relative h-screen w-full bg-black overflow-hidden">
      {}
      <div className="absolute inset-0">
        <div
          className="absolute inset-0 opacity-50"
          style={{
            backgroundImage:
              "url(https://images.unsplash.com/photo-1519225421980-715cb0215aed?q=80&w=2070&auto=format&fit=crop)",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-transparent to-black" />
      </div>

      <div className="container mx-auto h-full flex items-center relative z-10 px-6">
        <div className="max-w-6xl">
          {}
          <motion.div
            style={{ y: y1, opacity }}
            className="space-y-8 md:space-y-12"
          >
            {}
            <div className="space-y-6">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
              >
                <h1 className="text-6xl md:text-8xl lg:text-9xl font-serif leading-[0.9]">
                  <span className="block text-white/30 font-light">Every</span>
                  <span className="block text-amber-400 italic">
                    Celebration
                  </span>
                  <span className="block text-white">Perfected</span>
                </h1>
              </motion.div>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.8 }}
                className="text-xl md:text-2xl text-white/70 max-w-2xl font-light"
              >
                Grand-scale wedding catering for celebrations of 1,000+ guests
              </motion.p>
            </div>

            {}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="flex flex-col md:flex-row items-start md:items-center gap-8"
            >
              {}
              <div className="flex gap-4">
                <Link href="#contact">
                  <button className="group bg-amber-500 hover:bg-amber-400 text-black px-8 py-4 rounded-full font-semibold transition-all flex items-center gap-2">
                    Book Consultation
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </button>
                </Link>
                <Link href="/categories">
                  <button className="group bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white border border-white/20 px-8 py-4 rounded-full font-medium transition-all flex items-center gap-2">
                    See Categories
                  </button>
                </Link>
              </div>

              {}
              <div className="hidden lg:flex items-center gap-12 ml-8 pl-8 border-l border-white/20">
                <div>
                  <div className="text-3xl font-bold text-amber-400">500+</div>
                  <div className="text-sm text-white/50">Events</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-amber-400">
                    10000+
                  </div>
                  <div className="text-sm text-white/50">Guests</div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
