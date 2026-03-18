import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, X, Send } from "lucide-react";
import { menuItems } from "@/data/menuData";
import MacroBadge from "./MacroBadge";
import { useCart } from "@/context/CartContext";
import { toast } from "sonner";

interface Message {
  role: "bot" | "user";
  text: string;
  recommendation?: typeof menuItems[0];
}

const getRecommendation = (input: string) => {
  const lower = input.toLowerCase();
  if (lower.includes("protein") || lower.includes("muscle") || lower.includes("gains"))
    return menuItems.find((i) => i.id === "1")!;
  if (lower.includes("low carb") || lower.includes("keto") || lower.includes("avocado"))
    return menuItems.find((i) => i.id === "2")!;
  if (lower.includes("sweet") || lower.includes("dessert") || lower.includes("treat"))
    return menuItems.find((i) => i.id === "3")!;
  if (lower.includes("energy") || lower.includes("coffee") || lower.includes("caffeine"))
    return menuItems.find((i) => i.id === "12")!;
  if (lower.includes("veg") || lower.includes("vegetarian"))
    return menuItems.find((i) => i.id === "4")!;
  return null;
};

const MacroMatcher = () => {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: "bot", text: "Hey! 💪 Need to hit your protein goal? Tell me what you're craving or what macros you need." },
  ]);
  const [input, setInput] = useState("");
  const { addItem } = useCart();

  const handleSend = () => {
    if (!input.trim()) return;
    const userMsg: Message = { role: "user", text: input };
    const rec = getRecommendation(input);
    const botMsg: Message = rec
      ? { role: "bot", text: `Perfect match! Check this out:`, recommendation: rec }
      : { role: "bot", text: "Hmm, try asking about protein, low carb, sweet treats, energy, or vegetarian options! 🍽️" };

    setMessages((prev) => [...prev, userMsg, botMsg]);
    setInput("");
  };

  return (
    <>
      {/* Floating button */}
      <AnimatePresence>
        {!open && (
          <motion.button
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0 }}
            onClick={() => setOpen(true)}
            className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-primary brand-glow shadow-2xl transition-transform hover:scale-110"
          >
            <MessageCircle className="h-6 w-6 text-primary-foreground" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Chat panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
            className="fixed bottom-6 right-6 z-50 flex h-[480px] w-[360px] max-w-[calc(100vw-3rem)] flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-border bg-secondary px-4 py-3">
              <div>
                <p className="font-display text-lg text-foreground">MACRO MATCHER</p>
                <p className="text-xs text-primary">AI-powered • Always online</p>
              </div>
              <button onClick={() => setOpen(false)} className="rounded-lg p-1 text-muted-foreground hover:text-foreground">
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 space-y-3 overflow-y-auto p-4">
              {messages.map((msg, i) => (
                <div key={i} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                  <div
                    className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm ${
                      msg.role === "user"
                        ? "bg-primary text-primary-foreground"
                        : "bg-secondary text-foreground"
                    }`}
                  >
                    <p>{msg.text}</p>
                    {msg.recommendation && (
                      <div className="mt-2 rounded-xl border border-border bg-card p-3">
                        <p className="font-display text-base text-foreground">{msg.recommendation.name}</p>
                        <p className="font-display text-lg text-primary">₹{msg.recommendation.price}</p>
                        <div className="mt-2 flex gap-1">
                          <MacroBadge label="P" value={msg.recommendation.protein} highlight />
                          <MacroBadge label="C" value={msg.recommendation.carbs} />
                          <MacroBadge label="F" value={msg.recommendation.fat} />
                        </div>
                        <button
                          onClick={() => {
                            addItem(msg.recommendation!);
                            toast.success(`${msg.recommendation!.name} added!`);
                          }}
                          className="mt-2 w-full rounded-lg bg-primary py-1.5 text-xs font-bold text-primary-foreground transition-colors hover:bg-primary/90"
                        >
                          + ADD TO FUEL TANK
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Input */}
            <div className="border-t border-border p-3">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSend();
                }}
                className="flex gap-2"
              >
                <input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="e.g. high protein, low carb..."
                  className="flex-1 rounded-lg bg-secondary px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                />
                <button
                  type="submit"
                  className="rounded-lg bg-primary p-2 text-primary-foreground transition-colors hover:bg-primary/90"
                >
                  <Send className="h-4 w-4" />
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default MacroMatcher;
