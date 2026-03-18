import { Link, useLocation } from "react-router-dom";
import { ShoppingCart, Dumbbell } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useState } from "react";
import CartDrawer from "./CartDrawer";

const Navbar = () => {
  const { itemCount } = useCart();
  const [cartOpen, setCartOpen] = useState(false);
  const location = useLocation();

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-border bg-background/80 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4">
          <Link to="/" className="flex items-center gap-2">
            <img src="/logo.png" alt="Cafe Logo" className="h-10 w-10 md:h-12 md:w-12 rounded-full border border-border/50 object-cover shadow-sm" />
            <span className="font-display text-2xl tracking-wider text-foreground">
              THICK <span className="text-primary">TO</span> RIPPED
            </span>
          </Link>

          <div className="flex items-center gap-6">
            <Link
              to="/"
              className={`hidden text-sm font-medium transition-colors sm:block ${
                location.pathname === "/" ? "text-primary" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Home
            </Link>
            <Link
              to="/menu"
              className={`hidden text-sm font-medium transition-colors sm:block ${
                location.pathname === "/menu" ? "text-primary" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Menu
            </Link>

            <button
              onClick={() => setCartOpen(true)}
              className="relative rounded-lg bg-secondary p-2.5 transition-colors hover:bg-primary hover:text-primary-foreground"
            >
              <ShoppingCart className="h-5 w-5" />
              {itemCount > 0 && (
                <span className="absolute -right-1.5 -top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                  {itemCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </nav>

      <CartDrawer open={cartOpen} onOpenChange={setCartOpen} />
    </>
  );
};

export default Navbar;
