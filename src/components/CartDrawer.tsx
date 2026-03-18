import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { useCart } from "@/context/CartContext";
import { Minus, Plus, Trash2, Flame, CheckCircle } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface CartDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const CartDrawer = ({ open, onOpenChange }: CartDrawerProps) => {
  const { items, updateQuantity, removeItem, clearCart, totalPrice, totalProtein, totalCarbs, totalFat } = useCart();
  const [orderSent, setOrderSent] = useState(false);

  const handleCheckout = () => {
    // Generate WhatsApp Message
    let message = "🔥 *New Order - Café Thick to Ripped* 🔥\n\n";
    items.forEach((item) => {
      message += `▪ ${item.quantity}x ${item.name} (₹${item.price * item.quantity})\n`;
    });
    message += `\n*Total Macros:* ${totalProtein}g Protein | ${totalCarbs}g Carbs | ${totalFat}g Fat\n`;
    message += `*Total Amount:* ₹${totalPrice}\n\n`;
    message += `Sending this from the web app! 💪`;

    const encodedMessage = encodeURIComponent(message);
    const phoneNumber = "917756021209"; 
    window.open(`https://wa.me/${phoneNumber}?text=${encodedMessage}`, "_blank");

    setOrderSent(true);
    setTimeout(() => {
      clearCart();
      setOrderSent(false);
      onOpenChange(false);
    }, 3000);
  };

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="right" className="flex w-full flex-col bg-card sm:max-w-md">
        <SheetHeader>
          <SheetTitle className="font-display text-2xl text-foreground">YOUR FUEL TANK</SheetTitle>
          <SheetDescription className="text-muted-foreground">Review your order before sending to kitchen</SheetDescription>
        </SheetHeader>

        <AnimatePresence mode="wait">
          {orderSent ? (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-1 flex-col items-center justify-center gap-4"
            >
              <CheckCircle className="h-20 w-20 text-primary" />
              <h3 className="font-display text-3xl text-foreground">ORDER SENT!</h3>
              <p className="text-muted-foreground">Your fuel is being prepared 🔥</p>
            </motion.div>
          ) : items.length === 0 ? (
            <div key="empty" className="flex flex-1 flex-col items-center justify-center gap-3 text-muted-foreground">
              <Flame className="h-12 w-12" />
              <p className="font-medium">Your tank is empty</p>
              <p className="text-sm">Add some fuel from the menu!</p>
            </div>
          ) : (
            <div key="items" className="flex flex-1 flex-col gap-4 overflow-y-auto py-4">
              {items.map((item) => (
                <div key={item.id} className="flex items-center gap-3 rounded-lg bg-secondary p-3">
                  <div className="flex-1">
                    <p className="font-semibold text-foreground">{item.name}</p>
                    <p className="text-sm text-primary">₹{item.price}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="rounded bg-muted p-1 text-foreground hover:bg-primary hover:text-primary-foreground"
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <span className="w-6 text-center text-sm font-bold text-foreground">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="rounded bg-muted p-1 text-foreground hover:bg-primary hover:text-primary-foreground"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                    <button onClick={() => removeItem(item.id)} className="ml-1 text-destructive hover:text-destructive/80">
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}

              {/* Macro summary */}
              <div className="rounded-lg border border-border bg-muted p-4">
                <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Total Macros</p>
                <div className="grid grid-cols-3 gap-2 text-center">
                  <div>
                    <p className="text-lg font-bold text-primary">{totalProtein}g</p>
                    <p className="text-xs text-muted-foreground">Protein</p>
                  </div>
                  <div>
                    <p className="text-lg font-bold text-foreground">{totalCarbs}g</p>
                    <p className="text-xs text-muted-foreground">Carbs</p>
                  </div>
                  <div>
                    <p className="text-lg font-bold text-foreground">{totalFat}g</p>
                    <p className="text-xs text-muted-foreground">Fat</p>
                  </div>
                </div>
              </div>

              <div className="mt-auto space-y-3 border-t border-border pt-4">
                <div className="flex items-center justify-between">
                  <span className="text-lg font-semibold text-foreground">Total</span>
                  <span className="font-display text-2xl text-primary">₹{totalPrice}</span>
                </div>
                <Button onClick={handleCheckout} className="w-full text-base font-bold" size="lg">
                  🔥 SEND TO KITCHEN
                </Button>
              </div>
            </div>
          )}
        </AnimatePresence>
      </SheetContent>
    </Sheet>
  );
};

export default CartDrawer;
