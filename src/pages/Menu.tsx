import { useState } from "react";
import { motion } from "framer-motion";
import { menuItems, categories } from "@/data/menuData";
import MenuItemCard from "@/components/MenuItemCard";

const Menu = () => {
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const filtered = activeCategory === "All" ? menuItems : menuItems.filter((i) => i.category === activeCategory);

  return (
    <div className="min-h-screen pt-20">
      <div className="mx-auto max-w-7xl px-4 py-8">
        {/* Header */}
        <div className="mb-8 text-center">
          <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-primary">What's Cooking</p>
          <h1 className="font-display text-4xl text-foreground sm:text-6xl">OUR MENU</h1>
        </div>

        {/* Category tabs */}
        <div className="mb-8 flex gap-2 overflow-x-auto pb-2 scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                activeCategory === cat
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary text-muted-foreground hover:text-foreground"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Menu grid */}
        <motion.div
          key={activeCategory}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {filtered.map((item, i) => (
            <MenuItemCard key={item.id} item={item} index={i} />
          ))}
        </motion.div>

        {filtered.length === 0 && (
          <p className="py-20 text-center text-muted-foreground">No items in this category yet.</p>
        )}
      </div>
    </div>
  );
};

export default Menu;
