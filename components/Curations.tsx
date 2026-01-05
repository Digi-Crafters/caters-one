"use client";
import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

const categoriesData = [
  {
    id: 1,
    title: "Big Fat Indian Weddings",
    description:
      "Royal feasts with live counters, traditional thalis, and curated bar experiences for grand celebrations.",
    image:
      "https://images.unsplash.com/photo-1519225421980-715cb0215aed?q=80&w=2070&auto=format&fit=crop",
    size: "md:col-span-1",
  },
  {
    id: 2,
    title: "Corporate Events",
    description:
      "Professional catering solutions for conferences, product launches, and business gatherings.",
    image:
      "https://images.unsplash.com/photo-1511578314322-379afb476865?q=80&w=2069&auto=format&fit=crop",
    size: "md:col-span-1",
  },
  {
    id: 3,
    title: "Intimate Celebrations",
    description:
      "Personalized menus for birthdays, anniversaries, and small family gatherings.",
    image:
      "https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?q=80&w=2073&auto=format&fit=crop",
    size: "md:col-span-1",
  },
  {
    id: 4,
    title: "Festival Catering",
    description:
      "Authentic regional cuisines for Diwali, Holi, Eid, Christmas and other festive occasions.",
    image:
      "https://images.unsplash.com/photo-1606122017369-d782bbb78f32?q=80&w=2070&auto=format&fit=crop",
    size: "md:col-span-1",
  },
  {
    id: 5,
    title: "Destination Events",
    description:
      "Full-service catering for beach weddings, hill station retreats, and palace celebrations.",
    image:
      "https://images.unsplash.com/photo-1505236858219-8359eb29e329?q=80&w=2062&auto=format&fit=crop",
    size: "md:col-span-1",
  },
  {
    id: 6,
    title: "Theme Parties",
    description:
      "Creative cuisine concepts for themed events, costume parties, and unique celebrations.",
    image:
      "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?q=80&w=2070&auto=format&fit=crop",
    size: "md:col-span-1",
  },
];

const Curations: React.FC = () => {
  const displayedCategories = categoriesData.slice(0, 5);
  const hasMoreCategories = categoriesData.length > 5;

  return (
    <section className="py-16 md:py-24 bg-[#0a0a0a] px-4 md:px-6">
      <div className="max-w-7xl mx-auto">
        {}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 md:mb-16 gap-6">
          <div className="max-w-2xl">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-amber-500 font-medium tracking-[0.2em] uppercase text-xs md:text-sm mb-3 md:mb-4"
            >
              Our Expertise
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-3xl md:text-5xl lg:text-6xl font-serif text-white leading-tight"
            >
              Tailored for Every{" "}
              <span className="italic text-amber-400">Occasion.</span>
            </motion.h2>
          </div>
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="hidden md:block"
          >
            <Link href="/categories">
              <button className="text-white border-b border-amber-500 pb-2 hover:text-amber-500 transition-colors flex items-center gap-2 text-sm font-medium">
                Explore All Services <ArrowUpRight size={18} />
              </button>
            </Link>
          </motion.div>
        </div>

        {}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
          {displayedCategories.map((cat, index) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`relative group h-[380px] md:h-[420px] overflow-hidden rounded-2xl md:rounded-3xl cursor-pointer ${
                index >= 3 ? "hidden md:block" : ""
              }`}
            >
              {}
              <Image
                src={cat.image}
                alt={cat.title}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110 opacity-70 group-hover:opacity-90"
              />

              {}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />

              {}
              <div className="absolute bottom-0 left-0 p-6 md:p-8 w-full">
                <p className="text-amber-400 text-[10px] md:text-xs font-bold tracking-widest uppercase mb-2">
                  0{index + 1}
                </p>
                <h3 className="text-2xl md:text-3xl font-serif text-white mb-2 md:mb-3 tracking-wide">
                  {cat.title}
                </h3>
                <p className="text-white/60 text-sm max-w-xs opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-500 line-clamp-2">
                  {cat.description}
                </p>
              </div>

              {}
              <div className="absolute top-6 md:top-8 right-6 md:right-8 bg-white/10 backdrop-blur-md p-2.5 md:p-3 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <ArrowUpRight className="text-white" size={18} />
              </div>
            </motion.div>
          ))}
        </div>

        {}
        {hasMoreCategories && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="mt-8 md:hidden flex justify-center"
          >
            <Link
              href="/categories"
              className="group inline-flex items-center gap-2 bg-amber-500 hover:bg-amber-400 text-black font-bold text-sm px-8 py-4 rounded-full uppercase tracking-widest transition-all hover:scale-105 shadow-lg shadow-amber-500/20"
            >
              <span>View All Categories</span>
              <ArrowUpRight
                size={18}
                className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </Link>
          </motion.div>
        )}

        {}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="hidden md:flex justify-center mt-12 lg:mt-16"
        >
          <Link href="/categories">
            <button className="group inline-flex items-center gap-3 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-black font-bold text-base px-10 py-5 rounded-full uppercase tracking-widest transition-all hover:scale-105 shadow-xl shadow-amber-500/30">
              <span>Explore All Services</span>
              <ArrowUpRight
                size={20}
                className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default Curations;
