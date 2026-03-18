import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Lock, ChefHat, UtensilsCrossed, CheckCircle, ArrowRight } from "lucide-react";
import { menuItems as allMenuItems } from "@/data/menuData";

interface Order {
  id: string;
  items: string[];
  total: number;
  time: string;
  status: "new" | "preparing" | "ready";
}

const mockOrders: Order[] = [
  { id: "ORD-001", items: ["Chicken Baguette", "Protein Shake"], total: 298, time: "2 min ago", status: "new" },
  { id: "ORD-002", items: ["Grilled Chicken Bowl"], total: 199, time: "5 min ago", status: "new" },
  { id: "ORD-003", items: ["Chia Pudding", "Cold Brew"], total: 228, time: "8 min ago", status: "preparing" },
  { id: "ORD-004", items: ["Veg Sandwich", "Avocado Juice"], total: 218, time: "12 min ago", status: "preparing" },
  { id: "ORD-005", items: ["Protein Pancakes"], total: 159, time: "18 min ago", status: "ready" },
];

const Dashboard = () => {
  const [authenticated, setAuthenticated] = useState(false);
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [orders, setOrders] = useState(mockOrders);
  const [soldOutIds, setSoldOutIds] = useState<Set<string>>(new Set());

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === "admin123") {
      setAuthenticated(true);
      setError("");
    } else {
      setError("Wrong password. Try again.");
    }
  };

  const moveOrder = (orderId: string) => {
    setOrders((prev) =>
      prev.map((o) => {
        if (o.id !== orderId) return o;
        if (o.status === "new") return { ...o, status: "preparing" };
        if (o.status === "preparing") return { ...o, status: "ready" };
        return o;
      })
    );
  };

  const toggleSoldOut = (itemId: string) => {
    setSoldOutIds((prev) => {
      const next = new Set(prev);
      if (next.has(itemId)) next.delete(itemId);
      else next.add(itemId);
      return next;
    });
  };

  const columns: { key: Order["status"]; label: string; icon: React.ReactNode }[] = [
    { key: "new", label: "New Orders", icon: <UtensilsCrossed className="h-4 w-4" /> },
    { key: "preparing", label: "Preparing", icon: <ChefHat className="h-4 w-4" /> },
    { key: "ready", label: "Ready", icon: <CheckCircle className="h-4 w-4" /> },
  ];

  if (!authenticated) {
    return (
      <div className="flex min-h-screen items-center justify-center px-4 pt-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-sm rounded-2xl border border-border bg-card p-8 card-glow"
        >
          <div className="mb-6 text-center">
            <Lock className="mx-auto mb-3 h-10 w-10 text-primary" />
            <h1 className="font-display text-3xl text-foreground">ADMIN ACCESS</h1>
            <p className="mt-1 text-sm text-muted-foreground">Enter password to continue</p>
          </div>
          <form onSubmit={handleLogin} className="space-y-4">
            <Input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="bg-secondary"
            />
            {error && <p className="text-sm text-destructive">{error}</p>}
            <Button type="submit" className="w-full font-bold">
              UNLOCK
            </Button>
          </form>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-20">
      <div className="mx-auto max-w-7xl px-4 py-8">
        <div className="mb-8">
          <p className="mb-1 text-xs font-semibold uppercase tracking-widest text-primary">Control Panel</p>
          <h1 className="font-display text-4xl text-foreground">KITCHEN DASHBOARD</h1>
        </div>

        {/* Kanban */}
        <div className="mb-12 grid gap-4 lg:grid-cols-3">
          {columns.map((col) => (
            <div key={col.key} className="rounded-xl border border-border bg-card p-4">
              <div className="mb-4 flex items-center gap-2 text-sm font-semibold text-foreground">
                {col.icon}
                {col.label}
                <span className="ml-auto rounded-full bg-secondary px-2 py-0.5 text-xs text-muted-foreground">
                  {orders.filter((o) => o.status === col.key).length}
                </span>
              </div>
              <div className="space-y-3">
                {orders
                  .filter((o) => o.status === col.key)
                  .map((order) => (
                    <motion.div
                      key={order.id}
                      layout
                      className="rounded-lg border border-border bg-secondary p-3"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-primary">{order.id}</span>
                        <span className="text-xs text-muted-foreground">{order.time}</span>
                      </div>
                      <p className="mt-1 text-sm text-foreground">{order.items.join(", ")}</p>
                      <div className="mt-2 flex items-center justify-between">
                        <span className="font-display text-lg text-foreground">₹{order.total}</span>
                        {col.key !== "ready" && (
                          <Button size="sm" variant="outline" className="gap-1 text-xs" onClick={() => moveOrder(order.id)}>
                            Move <ArrowRight className="h-3 w-3" />
                          </Button>
                        )}
                      </div>
                    </motion.div>
                  ))}
              </div>
            </div>
          ))}
        </div>

        {/* Menu Toggle */}
        <div>
          <h2 className="mb-4 font-display text-2xl text-foreground">MENU MANAGER</h2>
          <div className="rounded-xl border border-border bg-card">
            {allMenuItems.map((item, i) => (
              <div
                key={item.id}
                className={`flex items-center justify-between px-4 py-3 ${
                  i < allMenuItems.length - 1 ? "border-b border-border" : ""
                }`}
              >
                <div>
                  <p className={`text-sm font-medium ${soldOutIds.has(item.id) ? "text-muted-foreground line-through" : "text-foreground"}`}>
                    {item.name}
                  </p>
                  <p className="text-xs text-muted-foreground">₹{item.price} • {item.category}</p>
                </div>
                <div className="flex items-center gap-2">
                  <span className={`text-xs ${soldOutIds.has(item.id) ? "text-destructive" : "text-primary"}`}>
                    {soldOutIds.has(item.id) ? "Sold Out" : "Available"}
                  </span>
                  <Switch
                    checked={!soldOutIds.has(item.id)}
                    onCheckedChange={() => toggleSoldOut(item.id)}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
