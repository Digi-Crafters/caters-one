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
  ChevronRight,
  Home,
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
  {
    id: "item_ind_021",
    categoryId: "big-fat-indian-weddings",
    title: "Chicken Tikka Masala",
    description: "Grilled chicken chunks in a creamy spiced tomato sauce.",
    image:
      "https://images.unsplash.com/photo-1565557623262-b51c2513a641?q=80&w=2070&auto=format&fit=crop",
    isVeg: false,
    dietary: ["Halal"],
    type: "Main Course",
    popular: true,
  },
  {
    id: "item_ind_022",
    categoryId: "big-fat-indian-weddings",
    title: "Jalebi",
    description: "Crispy spiral sweets soaked in saffron sugar syrup.",
    image:
      "https://images.unsplash.com/photo-1601056641339-b4c6b4f6bde4?q=80&w=2070&auto=format&fit=crop",
    isVeg: true,
    dietary: ["Vegetarian"],
    type: "Sweets",
    popular: true,
  },
  {
    id: "item_ind_023",
    categoryId: "big-fat-indian-weddings",
    title: "Pani Puri",
    description:
      "Crispy hollow shells filled with spicy tangy water and potatoes.",
    image:
      "https://images.unsplash.com/photo-1606491956689-2ea866880c84?q=80&w=2070&auto=format&fit=crop",
    isVeg: true,
    dietary: ["Vegetarian", "Vegan"],
    type: "Appetizers",
    popular: true,
  },
  {
    id: "item_ind_024",
    categoryId: "big-fat-indian-weddings",
    title: "Masala Dosa",
    description: "Crispy rice crepe filled with spiced potato masala.",
    image:
      "https://images.unsplash.com/photo-1630383249896-424e482df921?q=80&w=2070&auto=format&fit=crop",
    isVeg: true,
    dietary: ["Vegetarian", "Gluten-Free", "Vegan"],
    type: "Appetizers",
    popular: false,
  },
  {
    id: "item_ind_025",
    categoryId: "big-fat-indian-weddings",
    title: "Kulfi",
    description: "Traditional Indian ice cream with pistachios and cardamom.",
    image:
      "https://images.unsplash.com/photo-1563805042-7684c019e1cb?q=80&w=2070&auto=format&fit=crop",
    isVeg: true,
    dietary: ["Vegetarian"],
    type: "Sweets",
    popular: true,
  },
];

type MenuType = "All" | "Main Course" | "Appetizers" | "Sweets" | "Beverages";

const ItemsPage = () => {
  const [activeType, setActiveType] = useState<MenuType>("All");
  const [vegOnly, setVegOnly] = useState(false);

  const filteredItems = useMemo(() => {
    return itemsData.filter((item) => {
      const matchType = activeType === "All" || item.type === activeType;
      const matchVeg = vegOnly ? item.isVeg === true : true;
      return matchType && matchVeg;
    });
  }, [activeType, vegOnly]);

  const categories: MenuType[] = [
    "All",
    "Appetizers",
    "Main Course",
    "Sweets",
    "Beverages",
  ];

  const stats = useMemo(() => {
    return {
      total: filteredItems.length,
      veg: filteredItems.filter((item) => item.isVeg).length,
      popular: filteredItems.filter((item) => item.popular).length,
    };
  }, [filteredItems]);

  return (
    <div className="min-h-screen bg-[#050505] text-white">
      {}
      <div className="border-b border-white/5 bg-[#0a0a0a]">
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-4 md:py-5">
          <nav className="flex items-center gap-2 text-sm">
            <Link
              href="/"
              className="flex items-center gap-2 text-white/40 hover:text-amber-500 transition-colors group"
            >
              <Home
                size={16}
                className="group-hover:scale-110 transition-transform"
              />
              <span className="hidden sm:inline">Home</span>
            </Link>
            <ChevronRight size={16} className="text-white/20" />
            <span className="text-amber-500 font-medium">Complete Menu</span>
          </nav>
        </div>
      </div>

      {}
      <section className="py-12 md:py-20 px-4 md:px-6">
        <div className="max-w-7xl mx-auto">
          {}
          <div className="mb-12 md:mb-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center max-w-3xl mx-auto"
            >
              <span className="text-amber-500 font-bold tracking-[0.2em] md:tracking-[0.3em] uppercase text-[10px] md:text-xs">
                Complete Wedding Menu Collection
              </span>
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif mt-4 mb-6 leading-tight">
                Every Dish,{" "}
                <span className="italic text-amber-400">Every Flavor</span>
              </h1>
              <p className="text-white/40 font-light leading-relaxed text-sm md:text-base max-w-2xl mx-auto">
                Browse our complete collection of signature dishes, from
                traditional family recipes to contemporary fusion creations.
                Each dish tells a story of culinary excellence.
              </p>
            </motion.div>

            {}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="mt-10 flex flex-wrap justify-center gap-6 md:gap-12"
            >
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-serif text-amber-500">
                  {stats.total}
                </div>
                <div className="text-[10px] md:text-xs text-white/40 uppercase tracking-widest mt-1">
                  Total Dishes
                </div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-serif text-green-500">
                  {stats.veg}
                </div>
                <div className="text-[10px] md:text-xs text-white/40 uppercase tracking-widest mt-1">
                  Vegetarian
                </div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-serif text-amber-400">
                  {stats.popular}
                </div>
                <div className="text-[10px] md:text-xs text-white/40 uppercase tracking-widest mt-1">
                  Guest Favorites
                </div>
              </div>
            </motion.div>
          </div>

          {}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-12 pb-8 border-b border-white/5"
          >
            {}
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveType(cat)}
                  className={`px-4 md:px-6 py-2.5 rounded-full text-[10px] md:text-xs font-bold tracking-widest uppercase transition-all border ${
                    activeType === cat
                      ? "bg-amber-500 border-amber-500 text-black scale-105"
                      : "border-white/10 text-white/40 hover:border-white/30 hover:text-white/60"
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
                All Items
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
                Pure Veg Only
              </span>
            </div>
          </motion.div>

          {}
          <motion.div
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8"
          >
            <AnimatePresence mode="popLayout">
              {filteredItems.map((item, index) => (
                <motion.div
                  layout
                  key={item.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4, delay: index * 0.02 }}
                  className="group bg-[#0a0a0a] rounded-3xl overflow-hidden border border-white/5 hover:border-amber-500/30 transition-all hover:shadow-xl hover:shadow-amber-500/5"
                >
                  {}
                  <div className="relative h-56 md:h-64 w-full overflow-hidden">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-110 opacity-80 group-hover:opacity-100"
                    />

                    {}
                    <div className="absolute top-4 left-4 flex flex-col gap-2">
                      {item.popular && (
                        <span className="bg-amber-500 text-black text-[9px] font-black px-2.5 py-1 rounded-full flex items-center gap-1 uppercase tracking-tighter shadow-xl">
                          <Star size={10} fill="black" /> Popular
                        </span>
                      )}
                      {item.isVeg && (
                        <span className="bg-green-500/20 backdrop-blur-md text-green-400 border border-green-500/30 text-[9px] font-bold px-2.5 py-1 rounded-full flex items-center gap-1 uppercase tracking-widest">
                          <Leaf size={10} /> Veg
                        </span>
                      )}
                    </div>
                  </div>

                  {}
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-[10px] text-amber-500 font-bold tracking-[0.2em] uppercase flex items-center gap-1.5">
                        {item.type === "Beverages" && <Coffee size={11} />}
                        {item.type === "Sweets" && <IceCream size={11} />}
                        {item.type === "Main Course" && <Flame size={11} />}
                        {item.type === "Appetizers" && <Utensils size={11} />}
                        {item.type}
                      </span>
                    </div>

                    <h3 className="text-xl font-serif mb-2 group-hover:text-amber-200 transition-colors line-clamp-1">
                      {item.title}
                    </h3>
                    <p className="text-white/40 text-sm font-light leading-relaxed mb-5 line-clamp-2">
                      {item.description}
                    </p>

                    {}
                    <div className="flex flex-wrap gap-1.5 pt-4 border-t border-white/5">
                      {item.dietary.map((tag) => (
                        <span
                          key={tag}
                          className="text-[9px] text-white/20 border border-white/10 px-2 py-0.5 rounded-md uppercase tracking-widest group-hover:text-white/40 transition-colors"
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
          {filteredItems.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="py-20 text-center"
            >
              <div className="text-white/10 mb-6">
                <Utensils size={64} className="mx-auto" />
              </div>
              <p className="text-white/20 font-serif text-2xl italic mb-4">
                No dishes match your selection.
              </p>
              <button
                onClick={() => {
                  setActiveType("All");
                  setVegOnly(false);
                }}
                className="text-amber-500 text-xs font-bold uppercase tracking-widest underline underline-offset-8 hover:text-amber-400 transition-colors"
              >
                Reset Filters
              </button>
            </motion.div>
          )}

          {}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mt-16 md:mt-20 text-center"
          >
            <div className="inline-block p-8 md:p-12 rounded-3xl bg-gradient-to-br from-amber-500/10 to-orange-500/5 border border-amber-500/20">
              <h3 className="text-2xl md:text-3xl font-serif mb-4">
                Ready to Plan Your{" "}
                <span className="text-amber-400 italic">Perfect Menu?</span>
              </h3>
              <p className="text-white/40 text-sm mb-6 max-w-md mx-auto">
                Let&apos;s discuss your preferences and create a customized
                dining experience for your special day.
              </p>
              <Link
                href="/"
                className="inline-flex items-center gap-2 bg-amber-500 hover:bg-amber-400 text-black font-bold text-sm px-8 py-4 rounded-full uppercase tracking-widest transition-all hover:scale-105 shadow-lg shadow-amber-500/20"
              >
                <Home size={18} />
                Back to Home
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default ItemsPage;
