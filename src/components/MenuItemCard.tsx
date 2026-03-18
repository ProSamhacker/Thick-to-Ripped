import { motion } from "framer-motion";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import MacroBadge from "./MacroBadge";
import { useCart } from "@/context/CartContext";
import type { MenuItem } from "@/data/menuData";
import { toast } from "sonner";

interface MenuItemCardProps {
  item: MenuItem;
  index?: number;
}

const MenuItemCard = ({ item, index = 0 }: MenuItemCardProps) => {
  const { addItem } = useCart();

  const handleAdd = () => {
    addItem(item);
    toast.success(`${item.name} added to your fuel tank!`);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
      className="group card-glow overflow-hidden rounded-xl bg-card"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-secondary">
        <img
          src={item.image}
          alt={item.name}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
          loading="lazy"
        />
        {item.bestseller && (
          <span className="absolute left-2 top-2 rounded-full bg-primary px-2.5 py-0.5 text-xs font-bold text-primary-foreground">
            BESTSELLER
          </span>
        )}
        {item.soldOut && (
          <div className="absolute inset-0 flex items-center justify-center bg-background/80">
            <span className="font-display text-2xl text-destructive">SOLD OUT</span>
          </div>
        )}
      </div>

      <div className="p-4">
        <div className="mb-2 flex items-start justify-between">
          <h3 className="font-display text-xl text-foreground">{item.name}</h3>
          <span className="font-display text-xl text-primary">₹{item.price}</span>
        </div>

        <p className="mb-3 text-xs text-muted-foreground line-clamp-2">{item.description}</p>

        <div className="mb-3 flex gap-1.5">
          <MacroBadge label="Protein" value={item.protein} highlight />
          <MacroBadge label="Carbs" value={item.carbs} />
          <MacroBadge label="Fat" value={item.fat} />
        </div>

        <Button
          onClick={handleAdd}
          disabled={item.soldOut}
          className="w-full gap-2 font-semibold"
          size="sm"
        >
          <Plus className="h-4 w-4" />
          ADD TO FUEL TANK
        </Button>
      </div>
    </motion.div>
  );
};

export default MenuItemCard;
