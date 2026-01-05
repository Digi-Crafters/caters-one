"use client";
import React from "react";
import { motion } from "framer-motion";
import { Send, Phone, Mail, MapPin, Calendar, Users } from "lucide-react";

const BookingConsultation = () => {
  return (
    <section
      className="py-24 bg-[#050505] text-white relative overflow-hidden"
      id="contact"
    >
      {}
      <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-amber-500/5 blur-[120px] rounded-full" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          {}
          <div className="lg:col-span-5 flex flex-col justify-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-amber-500 font-bold tracking-[0.4em] uppercase text-xs">
                Inquiry Concierge
              </span>
              <h2 className="text-5xl md:text-7xl font-serif mt-6 mb-8 leading-tight">
                Let’s Plan Your <br />
                <span className="italic text-white/40">Masterpiece.</span>
              </h2>
              <p className="text-white/50 text-lg font-light leading-relaxed mb-12">
                Whether it is a 2,000-guest gala or an exclusive private soirée,
                our logistical experts are ready to bring your vision to life.
              </p>

              {}
              <div className="space-y-6">
                {[
                  { icon: Phone, text: "+91 9999999999", label: "Direct Line" },
                  {
                    icon: Mail,
                    text: "concierge@luxurycatering.com",
                    label: "Email",
                  },
                  { icon: MapPin, text: "India", label: "Global Hubs" },
                ].map((item, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-6 group cursor-pointer"
                  >
                    <div className="h-12 w-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-amber-500 group-hover:bg-amber-500 group-hover:text-black transition-all">
                      <item.icon size={20} />
                    </div>
                    <div>
                      <p className="text-[10px] uppercase tracking-widest text-white/30 font-bold">
                        {item.label}
                      </p>
                      <p className="text-lg font-serif text-white/80">
                        {item.text}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {}
          <motion.div
            className="lg:col-span-7"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="bg-gradient-to-br from-[#0a0a0a] to-[#050505] border border-white/10 p-8 md:p-14 rounded-[3.5rem] shadow-2xl relative">
              <form className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {}
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest text-amber-500 font-bold ml-2">
                      Full Name
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Julian Sterling"
                      className="w-full bg-white/[0.03] border border-white/10 rounded-2xl p-4 text-white focus:outline-none focus:border-amber-500/50 transition-all placeholder:text-white/10"
                    />
                  </div>
                  {}
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest text-white/30 font-bold ml-2">
                      Email Address
                    </label>
                    <input
                      type="email"
                      placeholder="julian@example.com"
                      className="w-full bg-white/[0.03] border border-white/10 rounded-2xl p-4 text-white focus:outline-none focus:border-amber-500/50 transition-all placeholder:text-white/10"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {}
                  <div className="space-y-2 relative">
                    <label className="text-[10px] uppercase tracking-widest text-white/30 font-bold ml-2">
                      Event Date
                    </label>
                    <div className="relative">
                      <input
                        type="date"
                        className="w-full bg-white/[0.03] border border-white/10 rounded-2xl p-4 text-white focus:outline-none focus:border-amber-500/50 transition-all [color-scheme:dark]"
                      />
                      <Calendar
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-white/20 pointer-events-none"
                        size={18}
                      />
                    </div>
                  </div>
                  {}
                  <div className="space-y-2 relative">
                    <label className="text-[10px] uppercase tracking-widest text-white/30 font-bold ml-2">
                      Expected Guests
                    </label>
                    <div className="relative">
                      <input
                        type="number"
                        placeholder="e.g. 500"
                        className="w-full bg-white/[0.03] border border-white/10 rounded-2xl p-4 text-white focus:outline-none focus:border-amber-500/50 transition-all placeholder:text-white/10"
                      />
                      <Users
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-white/20 pointer-events-none"
                        size={18}
                      />
                    </div>
                  </div>
                </div>

                {}
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-white/30 font-bold ml-2">
                    Service Required
                  </label>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {["Wedding", "Corporate", "Gala", "Private", "Other"].map(
                      (type) => (
                        <button
                          key={type}
                          type="button"
                          className="py-3 px-4 rounded-xl border border-white/5 bg-white/[0.02] text-xs font-bold uppercase tracking-widest text-white/40 hover:border-amber-500/50 hover:text-white transition-all"
                        >
                          {type}
                        </button>
                      )
                    )}
                  </div>
                </div>

                {}
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-white/30 font-bold ml-2">
                    Additional Details
                  </label>
                  <textarea
                    rows={4}
                    placeholder="Tell us about your culinary vision..."
                    className="w-full bg-white/[0.03] border border-white/10 rounded-3xl p-6 text-white focus:outline-none focus:border-amber-500/50 transition-all placeholder:text-white/10 resize-none"
                  ></textarea>
                </div>

                {}
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full py-6 bg-amber-500 hover:bg-amber-400 text-black font-black rounded-full transition-all shadow-xl shadow-amber-500/10 flex items-center justify-center gap-4 group uppercase tracking-[0.2em] text-xs"
                >
                  Send Inquiry
                  <Send
                    size={16}
                    className="group-hover:translate-x-2 group-hover:-translate-y-1 transition-transform"
                  />
                </motion.button>

                <p className="text-center text-[9px] text-white/20 uppercase tracking-[0.3em] font-bold">
                  Our team typically responds within 2 business hours.
                </p>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default BookingConsultation;
