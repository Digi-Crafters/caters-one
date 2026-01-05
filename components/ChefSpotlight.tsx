"use client";
import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Quote, Flame, Sparkles } from "lucide-react";

const masters = [
  {
    name: "Ustad Harish Rao",
    role: "Master of Shahi Awadh",
    image:
      "https://images.unsplash.com/photo-1577219491135-ce391730fb2c?q=80&w=1954&auto=format&fit=crop",
    desc: "A 4th generation custodian of Dum Pukht techniques and secret spice blends.",
  },
  {
    name: "Chef Ananya Sharma",
    role: "Director of Modern Vedic",
    image:
      "https://images.unsplash.com/photo-1583394293214-28ded15ee548?q=80&w=1974&auto=format&fit=crop",
    desc: "Reimagining traditional Indian superfoods for the contemporary VVIP palate.",
  },
  {
    name: "Chef Vikram Singh",
    role: "Patron of Rajputana Flavors",
    image:
      "https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?q=80&w=2070&auto=format&fit=crop",
    desc: "Specializing in the fire-cooked delicacies of the Royal Mewar kitchens.",
  },
];

const ChefSpotlight = () => {
  return (
    <section className="py-24 bg-[#050505] text-white relative overflow-hidden">
      {}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 text-[15vw] font-serif opacity-[0.02] whitespace-nowrap pointer-events-none select-none tracking-tighter">
        VIRĀSAT VIRĀSAT VIRĀSAT
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="flex items-center justify-center gap-3 text-amber-500 mb-6 uppercase tracking-[0.4em] text-xs font-bold"
          >
            <div className="h-[1px] w-8 bg-amber-500" />
            The Custodians of Taste
            <div className="h-[1px] w-8 bg-amber-500" />
          </motion.div>
          <h2 className="text-5xl md:text-7xl font-serif">
            Our <span className="italic text-amber-500">Culinary Masters.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {masters.map((master, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
              className="group relative"
            >
              {}
              <div className="relative aspect-[4/5] rounded-[3rem] overflow-hidden border border-white/5 bg-[#0a0a0a]">
                <Image
                  src={master.image}
                  alt={master.name}
                  fill
                  className="object-cover opacity-60 grayscale group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-1000 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent opacity-80" />

                {}
                <div className="absolute bottom-6 left-6 right-6">
                  <p className="text-amber-500 text-[10px] font-bold tracking-widest uppercase mb-1">
                    {master.role}
                  </p>
                  <h3 className="text-2xl font-serif text-white">
                    {master.name}
                  </h3>
                </div>
              </div>

              {}
              <div className="mt-6 px-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <p className="text-white/40 font-light text-sm leading-relaxed italic">
                  &ldquo;{master.desc}&rdquo;
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="mt-24 pt-16 border-t border-white/5 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center"
        >
          <div className="relative">
            <Quote
              className="text-amber-500/10 absolute -top-12 -left-8"
              size={120}
            />
            <p className="text-2xl md:text-3xl font-serif italic leading-relaxed text-white/90">
              &ldquo;Indian hospitality is not just about serving food; it is
              about the soul of the kitchen meeting the heart of the guest. We
              cook for 5,000 as if we are cooking for family.&rdquo;
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8">
            <div className="space-y-4">
              <div className="flex items-center gap-3 text-amber-500">
                <Flame size={20} />
                <span className="text-xs font-bold tracking-widest uppercase">
                  Shahi Dum Pukht
                </span>
              </div>
              <p className="text-[10px] text-white/30 uppercase leading-relaxed tracking-wider">
                Masters of slow-cooking in sealed heavy-bottomed handis.
              </p>
            </div>
            <div className="space-y-4">
              <div className="flex items-center gap-3 text-amber-500">
                <Sparkles size={20} />
                <span className="text-xs font-bold tracking-widest uppercase">
                  VVIP Khidmat
                </span>
              </div>
              <p className="text-[10px] text-white/30 uppercase leading-relaxed tracking-wider">
                Specialized protocols for high-profile weddings and state galas.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ChefSpotlight;
