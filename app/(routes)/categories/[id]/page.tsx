"use client";
import React, { use } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { 
  ChevronLeft, 
  Clock, 
  Users, 
  MapPin, 
  CheckCircle2, 
  ArrowRight, 
  ShieldCheck 
} from 'lucide-react';
import data from "../../../data/categories.json";

const CategoryDetail = ({ params }: { params: Promise<{ id: string }> }) => {
  const { id } = use(params);

  const category = data.find((item: any) => item.slug === id);

  if (!category) {
    return (
      <div className="h-screen bg-[#050505] flex flex-col items-center justify-center text-white p-6">
        <h1 className="text-4xl font-serif mb-4">Collection Not Found</h1>
        <Link href="/categories" className="text-amber-500 flex items-center gap-2">
          <ChevronLeft size={20} /> Return to Collections
        </Link>
      </div>
    );
  }

  const statsDisplay = [
    { label: 'Capacity', value: category.stats.capacity, icon: Users },
    { label: 'Style', value: category.stats.style, icon: MapPin },
    { label: 'Staff Ratio', value: category.stats.staffRatio, icon: ShieldCheck },
    { label: 'Lead Time', value: "48 Hours", icon: Clock },
  ];

  return (
    <main className="min-h-screen bg-[#050505] text-white">
      {}
      <section className="relative h-[70vh] md:h-[80vh] w-full overflow-hidden">
        <motion.div 
          initial={{ scale: 1.1, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.2 }}
          className="absolute inset-0"
        >
          <Image 
            src={category.image}
            alt={category.title}
            fill
            className="object-cover opacity-50"
            priority
          />
          {}
          <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-black/20 to-black/60" />
        </motion.div>

        <div className="absolute inset-0 flex flex-col justify-end container mx-auto px-6 pb-20">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
          >
            <Link href="/categories" className="flex items-center gap-2 text-amber-500 text-xs font-bold tracking-[0.3em] uppercase mb-8 group w-fit">
              <ChevronLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
              Back to Collections
            </Link>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="text-5xl md:text-8xl font-serif mb-4"
          >
            {category.title}
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="text-white/60 max-w-2xl text-lg md:text-xl font-light leading-relaxed"
          >
            {category.description}
          </motion.p>
        </div>
      </section>

      {}
      <section className="border-y border-white/5 bg-[#080808]">
        <div className="container mx-auto grid grid-cols-2 md:grid-cols-4">
          {statsDisplay.map((stat, i) => (
            <div key={i} className="p-8 border-r border-white/5 last:border-r-0 flex flex-col items-center text-center gap-3 group hover:bg-white/[0.02] transition-colors">
              <stat.icon className="text-amber-500 group-hover:scale-110 transition-transform" size={22} />
              <div>
                <p className="text-[10px] uppercase tracking-[0.2em] text-white/30 mb-1">{stat.label}</p>
                <p className="text-sm md:text-base font-medium text-white/90">{stat.value}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {}
      <section className="py-24 container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">

          {}
          <div className="lg:col-span-8">
            <div className="mb-16">
                <span className="text-amber-500 font-bold tracking-widest text-xs uppercase">The Experience</span>
                <h2 className="text-4xl font-serif mt-2">Signature Menu <span className="italic text-white/50">Architecture</span></h2>
            </div>

            <div className="space-y-16">
              {[1, 2, 3].map((item) => (
                <motion.div 
                  key={item}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="group flex flex-col md:flex-row gap-10 items-start"
                >
                  <div className="relative w-full md:w-64 h-44 overflow-hidden rounded-3xl flex-shrink-0 border border-white/5">
                    <Image 
                      src={`https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=400&auto=format&fit=crop&sig=${item}`}
                      alt="Gourmet Dish"
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-700 opacity-80"
                    />
                  </div>
                  <div className="flex-1 border-b border-white/5 pb-10 h-full">
                    <div className="flex justify-between items-start mb-4">
                      <h3 className="text-2xl font-serif text-amber-50 group-hover:text-amber-400 transition-colors">Executive Course 0{item}</h3>
                      <span className="text-amber-500 font-mono text-sm tracking-tighter">EST. $125.00 pp</span>
                    </div>
                    <p className="text-white/40 font-light leading-relaxed text-base md:text-lg">
                      Sourced from artisan producers. This course balances visual drama with 
                      complex flavor profiles, designed specifically to maintain integrity 
                      during large-scale service for up to {category.stats.capacity} guests.
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {}
          <div className="lg:col-span-4">
            <div className="sticky top-32">
              <div className="p-8 md:p-10 rounded-[3rem] bg-gradient-to-b from-[#111] to-[#080808] border border-white/10 shadow-3xl relative overflow-hidden">
                {}
                <div className="absolute -top-10 -right-10 w-32 h-32 bg-amber-500/5 blur-3xl rounded-full" />

                <h3 className="text-2xl font-serif mb-8 text-center tracking-tight">Reserve Your Date</h3>

                <div className="space-y-6">
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-[0.2em] text-amber-500 font-bold">Division</label>
                    <div className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-white font-medium">
                      {category.title}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-[0.2em] text-white/30 font-bold">Guest Estimate</label>
                    <input type="number" placeholder="e.g. 500" className="w-full bg-white/[0.03] border border-white/10 rounded-2xl p-4 text-white focus:outline-none focus:border-amber-500/50 transition-all" />
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-[0.2em] text-white/30 font-bold">Preferred Date</label>
                    <input type="date" className="w-full bg-white/[0.03] border border-white/10 rounded-2xl p-4 text-white focus:outline-none focus:border-amber-500/50 transition-all [color-scheme:dark]" />
                  </div>

                  <button className="w-full py-5 bg-amber-500 hover:bg-amber-400 text-black font-bold rounded-full transition-all shadow-lg shadow-amber-500/10 flex items-center justify-center gap-3 group mt-4">
                    CONSULT WITH EXPERT
                    <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                  </button>

                  <div className="flex items-center justify-center gap-2 text-[10px] text-white/20 uppercase tracking-widest mt-6">
                    <CheckCircle2 size={12} className="text-amber-500/50" />
                    Bespoke Planning Included
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>
    </main>
  );
};

export default CategoryDetail;