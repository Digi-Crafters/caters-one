"use client";
import React, { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Leaf,
  Star,
  Coffee,
  Utensils,
  IceCream,
  Flame,
  ArrowRight,
} from "lucide-react";

const itemsData = [
  {
    id: "item_ind_011",
    categoryId: "big-fat-indian-weddings",
    title: "Paneer Lababdar",
    description:
      "Chargrilled paneer cooked in a rich tomato-cashew gravy with butter.",
    image:
      "https://images.unsplash.com/photo-1645177628172-a94c1f96d2bb?q=80&w=2070&auto=format&fit=crop",
    isVeg: true,
    dietary: ["Vegetarian", "Gluten-Free"],
    type: "Main Course",
    popular: true,
  },
  {
    id: "item_ind_012",
    categoryId: "big-fat-indian-weddings",
    title: "Hyderabadi Dum Biryani",
    description:
      "Slow-cooked basmati rice layered with aromatic spices and tender meat.",
    image:
      "https://images.unsplash.com/photo-1626776876729-bab4368b93c5?q=80&w=2070&auto=format&fit=crop",
    isVeg: false,
    dietary: ["Halal"],
    type: "Main Course",
    popular: true,
  },
  {
    id: "item_ind_013",
    categoryId: "big-fat-indian-weddings",
    title: "Gulab Jamun",
    description: "Golden fried milk dumplings soaked in rose-cardamom syrup.",
    image:
      "https://images.unsplash.com/photo-1589301760014-ad9208e8c0be?q=80&w=2070&auto=format&fit=crop",
    isVeg: true,
    dietary: ["Vegetarian"],
    type: "Sweets",
    popular: true,
  },
  {
    id: "item_ind_014",
    categoryId: "big-fat-indian-weddings",
    title: "Masala Chai",
    description: "Traditional spiced tea brewed with aromatic Indian spices.",
    image:
      "https://images.unsplash.com/photo-1571934811356-5cc061b6821f?q=80&w=2070&auto=format&fit=crop",
    isVeg: true,
    dietary: ["Vegetarian"],
    type: "Beverages",
    popular: false,
  },
  {
    id: "item_ind_015",
    categoryId: "big-fat-indian-weddings",
    title: "Tandoori Chicken",
    description: "Marinated chicken grilled to perfection in a clay oven.",
    image:
      "https://images.unsplash.com/photo-1610057099443-fde8c4d50f91?q=80&w=2070&auto=format&fit=crop",
    isVeg: false,
    dietary: ["Halal"],
    type: "Appetizers",
    popular: true,
  },
  {
    id: "item_ind_016",
    categoryId: "big-fat-indian-weddings",
    title: "Dal Makhani",
    description: "Creamy black lentils slow-cooked with butter and cream.",
    image:
      "https://images.unsplash.com/photo-1546833999-b9f581a1996d?q=80&w=2070&auto=format&fit=crop",
    isVeg: true,
    dietary: ["Vegetarian", "Gluten-Free"],
    type: "Main Course",
    popular: true,
  },
  {
    id: "item_ind_017",
    categoryId: "big-fat-indian-weddings",
    title: "Samosa Chaat",
    description:
      "Crispy samosas topped with chickpeas, yogurt, and tangy chutneys.",
    image:
      "https://images.unsplash.com/photo-1601050690597-df0568f70950?q=80&w=2070&auto=format&fit=crop",
    isVeg: true,
    dietary: ["Vegetarian"],
    type: "Appetizers",
    popular: true,
  },
  {
    id: "item_ind_018",
    categoryId: "big-fat-indian-weddings",
    title: "Ras Malai",
    description: "Soft cottage cheese patties in sweetened saffron milk.",
    image:
      "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?q=80&w=2070&auto=format&fit=crop",
    isVeg: true,
    dietary: ["Vegetarian"],
    type: "Sweets",
    popular: false,
  },
  {
    id: "item_ind_019",
    categoryId: "big-fat-indian-weddings",
    title: "Butter Chicken",
    description: "Tender chicken in a velvety tomato-butter sauce.",
    image:
      "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?q=80&w=2070&auto=format&fit=crop",
    isVeg: false,
    dietary: ["Halal"],
    type: "Main Course",
    popular: true,
  },
  {
    id: "item_ind_020",
    categoryId: "big-fat-indian-weddings",
    title: "Mango Lassi",
    description: "Chilled yogurt drink blended with ripe mangoes.",
    image:
      "https://images.unsplash.com/photo-1623065422902-30a2d299bbe4?q=80&w=2070&auto=format&fit=crop",
    isVeg: true,
    dietary: ["Vegetarian", "Gluten-Free"],
    type: "Beverages",
    popular: true,
  },
];

type MenuType = "All" | "Main Course" | "Appetizers" | "Sweets" | "Beverages";

const SignatureMenuExplorer = () => {
  const [activeType, setActiveType] = useState<MenuType>("All");
  const [vegOnly, setVegOnly] = useState(false);

  const filteredItems = useMemo(() => {
    return itemsData.filter((item) => {
      const matchType = activeType === "All" || item.type === activeType;
      const matchVeg = vegOnly ? item.isVeg === true : true;
      return matchType && matchVeg;
    });
  }, [activeType, vegOnly]);

  const displayedItems = useMemo(() => {
    return filteredItems.slice(0, 9);
  }, [filteredItems]);

  const hasMoreItems = filteredItems.length > 9;

  const categories: MenuType[] = [
    "All",
    "Appetizers",
    "Main Course",
    "Sweets",
    "Beverages",
  ];

  return (
    <section className="py-16 md:py-24 bg-[#050505] min-h-screen text-white px-4 md:px-6">
      <div className="max-w-7xl mx-auto">
        {}
        <div className="flex flex-col gap-8 md:gap-12 mb-12 md:mb-16">
          <div className="max-w-2xl">
            <motion.span
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="text-amber-500 font-bold tracking-[0.2em] md:tracking-[0.3em] uppercase text-[10px] md:text-xs"
            >
              Shahi Daawat & Modern Flavors
            </motion.span>
            <h2 className="text-4xl md:text-5xl lg:text-7xl font-serif mt-3 md:mt-4 leading-tight">
              The Grand{" "}
              <span className="italic text-amber-400">Indian Feast.</span>
            </h2>
            <p className="text-white/40 mt-4 md:mt-6 font-light leading-relaxed text-sm md:text-base">
              From royal Awadhi slow-cooking to contemporary fusion live
              stations, curate a menu that defines your celebration.
            </p>
          </div>

          <div className="flex flex-col gap-6 md:gap-8 border-y border-white/5 py-6 md:py-8">
            {}
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveType(cat)}
                  className={`px-4 md:px-6 py-2 rounded-full text-[10px] md:text-xs font-bold tracking-widest uppercase transition-all border ${
                    activeType === cat
                      ? "bg-amber-500 border-amber-500 text-black"
                      : "border-white/10 text-white/40 hover:border-white/30"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {}
            <div className="flex items-center justify-between md:justify-start gap-3 md:gap-4 bg-white/5 p-2 rounded-full px-4 md:px-6 border border-white/10">
              <span
                className={`text-[9px] md:text-[10px] font-bold tracking-widest uppercase whitespace-nowrap ${
                  !vegOnly ? "text-amber-500" : "text-white/20"
                }`}
              >
                Shared Kitchen
              </span>
              <button
                onClick={() => setVegOnly(!vegOnly)}
                className="relative w-12 h-6 bg-white/10 rounded-full p-1 transition-colors flex-shrink-0"
                aria-label="Toggle vegetarian filter"
              >
                <motion.div
                  animate={{ x: vegOnly ? 24 : 0 }}
                  transition={{ type: "spring", stiffness: 500, damping: 30 }}
                  className={`w-4 h-4 rounded-full ${
                    vegOnly ? "bg-green-500" : "bg-white/40"
                  }`}
                />
              </button>
              <span
                className={`text-[9px] md:text-[10px] font-bold tracking-widest uppercase whitespace-nowrap ${
                  vegOnly ? "text-green-500" : "text-white/20"
                }`}
              >
                Pure Veg
              </span>
            </div>
          </div>
        </div>

        {}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
        >
          <AnimatePresence mode="popLayout">
            {displayedItems.map((item, index) => (
              <motion.div
                layout
                key={item.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className={`group bg-[#0a0a0a] rounded-3xl md:rounded-[2.5rem] overflow-hidden border border-white/5 hover:border-amber-500/30 transition-colors ${
                  index >= 5 ? "hidden md:block" : ""
                }`}
              >
                {}
                <div className="relative h-56 md:h-72 w-full overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110 opacity-80 group-hover:opacity-100"
                  />

                  {}
                  <div className="absolute top-4 md:top-6 left-4 md:left-6 flex flex-col gap-2">
                    {item.popular && (
                      <span className="bg-amber-500 text-black text-[9px] font-black px-2.5 md:px-3 py-1 rounded-full flex items-center gap-1 uppercase tracking-tighter shadow-xl">
                        <Star size={10} fill="black" /> Guest Favorite
                      </span>
                    )}
                    {item.isVeg && (
                      <span className="bg-green-500/20 backdrop-blur-md text-green-400 border border-green-500/30 text-[9px] font-bold px-2.5 md:px-3 py-1 rounded-full flex items-center gap-1 uppercase tracking-widest">
                        <Leaf size={10} /> Pure Veg
                      </span>
                    )}
                  </div>
                </div>

                {}
                <div className="p-6 md:p-8">
                  <div className="flex items-center justify-between mb-3 md:mb-4">
                    <span className="text-[10px] text-amber-500 font-bold tracking-[0.2em] uppercase flex items-center gap-2">
                      {item.type === "Beverages" && <Coffee size={12} />}
                      {item.type === "Sweets" && <IceCream size={12} />}
                      {item.type === "Main Course" && <Flame size={12} />}
                      {item.type === "Appetizers" && <Utensils size={12} />}
                      {item.type}
                    </span>
                  </div>

                  <h3 className="text-xl md:text-2xl font-serif mb-2 md:mb-3 group-hover:text-amber-200 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-white/40 text-sm font-light leading-relaxed mb-4 md:mb-6 line-clamp-2">
                    {item.description}
                  </p>

                  {}
                  <div className="flex flex-wrap gap-2 pt-4 md:pt-6 border-t border-white/5">
                    {item.dietary.map((tag) => (
                      <span
                        key={tag}
                        className="text-[9px] text-white/20 border border-white/10 px-2 py-1 rounded-md uppercase tracking-widest group-hover:text-white/40 transition-colors"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {}
        {hasMoreItems && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mt-12 md:mt-16 flex justify-center"
          >
            <Link
              href="/items"
              className="group relative inline-flex items-center gap-3 bg-amber-500 hover:bg-amber-400 text-black font-bold text-sm md:text-base px-8 md:px-12 py-4 md:py-5 rounded-full uppercase tracking-widest transition-all duration-300 shadow-lg shadow-amber-500/20 hover:shadow-amber-500/40 hover:scale-105"
            >
              <span>Explore Full Menu</span>
              <ArrowRight
                size={20}
                className="transition-transform group-hover:translate-x-1"
              />

              {}
              <span className="absolute inset-0 rounded-full border-2 border-amber-400 opacity-0 group-hover:opacity-100 group-hover:scale-110 transition-all duration-500"></span>
            </Link>
          </motion.div>
        )}

        {}
        {filteredItems.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="py-16 md:py-20 text-center"
          >
            <p className="text-white/20 font-serif text-xl md:text-2xl italic mb-4">
              No signature dishes match your selection.
            </p>
            <button
              onClick={() => {
                setActiveType("All");
                setVegOnly(false);
              }}
              className="mt-2 md:mt-4 text-amber-500 text-xs font-bold uppercase tracking-widest underline underline-offset-8 hover:text-amber-400 transition-colors"
            >
              View Full Wedding Menu
            </button>
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default SignatureMenuExplorer;
