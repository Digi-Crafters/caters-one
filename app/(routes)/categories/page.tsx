"use client";
import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  UtensilsCrossed,
  Sparkles,
  ArrowBigLeft,
} from "lucide-react";

import data from "../../data/categories.json";

const CategoriesPage = () => {
  return (
    <div className="min-h-screen bg-[#050505] pt-32 pb-20 px-6 text-white">
      <div className="max-w-7xl mx-auto">
        {}
        <header className="mb-24 relative">
          <div className="absolute -top-20 -left-20 w-64 h-64 bg-amber-500/10 blur-[120px] rounded-full" />

          <Link href="/">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center gap-3 mb-6 group cursor-pointer w-fit"
            >
              <ArrowBigLeft className="text-amber-500 group-hover:-translate-x-1 transition-transform" />
              <span className="bg-amber-500/10 text-amber-500 border border-amber-500/20 py-1 px-4 rounded-full text-[10px] font-bold tracking-[0.4em] uppercase">
                Return Home
              </span>
            </motion.div>
          </Link>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-6xl md:text-8xl font-serif leading-none mb-8"
          >
            Curated <br />
            <span className="italic font-light text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-400 to-amber-600">
              Experiences.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-white/50 max-w-2xl text-lg md:text-xl font-light leading-relaxed"
          >
            From the intimate to the infinite. Explore our specialized catering
            divisions designed for the world&apos;s most prestigious gatherings.
          </motion.p>
        </header>

        {}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
          {data.map((category: any, index: number) => (
            <motion.div
              key={category.id || index} 

              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              {}
              <Link
                href={`/categories/${category.slug}`}
                className="group block"
              >
                <div className="relative h-[500px] md:h-[600px] w-full overflow-hidden rounded-[3rem] border border-white/5 bg-[#0a0a0a]">
                  <Image
                    src={category.image}
                    alt={category.title}
                    fill
                    className="object-cover opacity-60 transition-transform duration-[1.5s] ease-out group-hover:scale-110 group-hover:opacity-40"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent opacity-90" />

                  <div className="absolute inset-0 p-10 md:p-14 flex flex-col justify-end">
                    <div className="flex items-center gap-4 mb-6 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                      <div className="h-[1px] w-8 bg-amber-500" />
                      <span className="text-amber-400 text-xs font-bold tracking-[0.2em] uppercase">
                        0{index + 1}
                      </span>
                    </div>

                    <h2 className="text-4xl md:text-6xl font-serif mb-6 group-hover:text-amber-200 transition-colors">
                      {category.title}
                    </h2>

                    <p className="text-white/40 max-w-md text-base md:text-lg font-light leading-relaxed mb-8 opacity-0 group-hover:opacity-100 transition-all duration-500 delay-100">
                      {category.description}
                    </p>

                    <div className="flex items-center justify-between pt-6 border-t border-white/10 mt-auto">
                      <div className="flex items-center gap-3">
                        <div className="p-3 rounded-full bg-white/5 group-hover:bg-amber-500 group-hover:text-black transition-all duration-300">
                          <UtensilsCrossed size={20} />
                        </div>
                        <span className="text-xs font-bold tracking-widest uppercase">
                          View Menu Architecture
                        </span>
                      </div>
                      <ArrowRight
                        className="text-white/20 group-hover:text-amber-500 group-hover:translate-x-2 transition-all"
                        size={24}
                      />
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          className="mt-32 relative overflow-hidden p-12 md:p-24 rounded-[4rem] border border-amber-500/20 bg-gradient-to-br from-[#0a0a0a] to-[#050505] text-center"
        >
          <div className="absolute top-10 right-10 text-amber-500/20">
            <Sparkles size={120} />
          </div>

          <h3 className="text-4xl md:text-6xl font-serif mb-8 italic">
            Custom Culinary Logistics
          </h3>
          <p className="text-white/50 mb-12 max-w-2xl mx-auto font-light text-lg">
            Have a unique vision? Our logistical experts specialize in
            transforming non-traditional spaces into world-class dining rooms.
          </p>
          <button className="relative z-10 bg-white text-black hover:bg-amber-500 px-12 py-5 rounded-full font-bold transition-all uppercase text-xs tracking-[0.2em]">
            Inquire About Your Date
          </button>
        </motion.div>
      </div>
    </div>
  );
};

export default CategoriesPage;