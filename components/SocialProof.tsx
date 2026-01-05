"use client";
import React from "react";
import { motion } from "framer-motion";
import { Star, Quote, Award, CheckCircle } from "lucide-react";

const testimonials = [
  {
    name: "Alexandra Sterling",
    role: "Event Director, Global Gala",
    content:
      "Managing a sit-down dinner for 1,200 CEOs is a nightmare, but this team made it look effortless. The temperature of the 1,200th steak was as perfect as the first.",
    rating: 5,
  },
  {
    name: "Jonathan Vane",
    role: "Private Wedding Client",
    content:
      "They didn't just cater our wedding; they designed a culinary journey. Our guests are still talking about the truffle risotto stations six months later.",
    rating: 5,
  },
];

const SocialProof = () => {
  return (
    <section className="py-24 bg-[#050505] border-t border-white/5 relative overflow-hidden">
      {}
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-96 h-96 bg-amber-500/5 blur-[120px] rounded-full" />

      <div className="max-w-7xl mx-auto px-6">
        {}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-24">
          {[
            { label: "Guests Served", value: "250k+", icon: CheckCircle },
            { label: "Luxury Weddings", value: "1,200+", icon: Award },
            { label: "Elite Venues", value: "45+", icon: Star },
            { label: "Five-Star Reviews", value: "500+", icon: Quote },
          ].map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-8 rounded-[2rem] bg-white/[0.02] border border-white/5 text-center group hover:bg-white/[0.04] transition-all"
            >
              <stat.icon
                size={20}
                className="text-amber-500 mx-auto mb-4 group-hover:scale-110 transition-transform"
              />
              <h3 className="text-3xl md:text-4xl font-serif text-white mb-1">
                {stat.value}
              </h3>
              <p className="text-[10px] uppercase tracking-[0.2em] text-white/30 font-bold">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>

        {}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {testimonials.map((test, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: i === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative p-10 md:p-14 rounded-[3rem] bg-gradient-to-br from-[#0a0a0a] to-[#050505] border border-white/10"
            >
              <Quote
                className="text-amber-500/20 absolute top-10 right-10"
                size={80}
              />

              <div className="flex gap-1 mb-6">
                {[...Array(test.rating)].map((_, i) => (
                  <Star
                    key={i}
                    size={14}
                    className="text-amber-500"
                    fill="currentColor"
                  />
                ))}
              </div>

              <p className="text-xl md:text-2xl font-light italic leading-relaxed text-white/90 mb-8 relative z-10">
                &ldquo;{test.content}&rdquo;
              </p>

              <div className="flex items-center gap-4">
                <div className="h-12 w-12 rounded-full bg-amber-500/20 flex items-center justify-center text-amber-500 font-serif text-xl">
                  {test.name.charAt(0)}
                </div>
                <div>
                  <h4 className="text-white font-bold tracking-wide">
                    {test.name}
                  </h4>
                  <p className="text-amber-500/60 text-xs uppercase tracking-widest">
                    {test.role}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {}
        <div className="mt-24 pt-16 border-t border-white/5">
          <p className="text-center text-[10px] uppercase tracking-[0.4em] text-white/20 mb-12 font-bold">
            Preferred Caterers at
          </p>
          <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-30 grayscale hover:grayscale-0 transition-all duration-700">
            {}
            {[
              "The Grand Plaza",
              "Royal Heritage",
              "Skyline Gardens",
              "The Marquee",
              "Oceanic Hall",
            ].map((venue) => (
              <span
                key={venue}
                className="text-xl md:text-2xl font-serif font-light text-white hover:text-amber-500 transition-colors cursor-default"
              >
                {venue}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SocialProof;
