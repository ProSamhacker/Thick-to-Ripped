import { useState, useRef, useEffect } from "react";
import { MessageSquare, X, Send, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import Groq from "groq-sdk";
import ReactMarkdown from "react-markdown";
import { useCart } from "@/context/CartContext";
import { menuItems } from "@/data/menuData";
import { toast } from "sonner";
import { Plus } from "lucide-react";

const SYSTEM_PROMPT = `You are the AI assistant for "Café THICK TO RIPPED", a health and fitness-focused cafe in Mapusa, Goa. Keep your responses highly engaging, energetic, fitness-oriented, and helpful. 

CRITICAL INSTRUCTION: You MUST ONLY recommend items that are actually on our menu. Do NOT invent new items. 
Our EXACT menu is:
- Baguettes: Chicken Baguette, Paneer Baguette
- Healthy Shakes: Avocado Juice, Protein Shake, Peanut Butter Smoothie, Green Detox Smoothie
- Guilt-Free Treats: Chia Pudding, Protein Pancakes
- Post-Workout Meals: Egg White Omelette, Grilled Chicken Bowl, Chicken Burger
- Sandwiches: Veg Sandwich, Chicken Sandwich
- Coffee: Black Coffee, Cold Brew

When you recommend one or more specific items, you MUST append a special trigger tag at the very end of your response for each item, exactly like this: [OFFER: Item Name]. 
For example, if you recommend the Chicken Baguette and Cold Brew, you must end with:
[OFFER: Chicken Baguette]
[OFFER: Cold Brew]

Use enthusiastic language and highlight protein/health benefits. Use markdown for formatting like bullet points and bold text to make your responses readable! Always be concise.`;

const AIChatbot = () => {
  const { addItem } = useCart();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{ role: "user" | "assistant"; content: string }[]>([
    { role: "assistant", content: "Hey there! Ready to crush your goals today? How can I fuel you up?" }
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;
    
    const userMessage = input.trim();
    setInput("");
    setMessages(prev => [...prev, { role: "user", content: userMessage }]);
    setIsLoading(true);

    try {
      if (!import.meta.env.VITE_GROQ_API_KEY) {
        throw new Error("Missing VITE_GROQ_API_KEY");
      }

      const groq = new Groq({
        apiKey: import.meta.env.VITE_GROQ_API_KEY,
        dangerouslyAllowBrowser: true
      });

      const response = await groq.chat.completions.create({
        messages: [
          { role: "system", content: SYSTEM_PROMPT },
          ...messages.map(m => ({ role: m.role as "user" | "assistant", content: m.content })),
          { role: "user", content: userMessage }
        ],
        model: "llama-3.1-8b-instant",
      });

      const aiResponse = response.choices[0]?.message?.content || "Sorry, I'm out of breath! Try asking again later.";
      setMessages(prev => [...prev, { role: "assistant", content: aiResponse }]);

    } catch (error) {
      console.error("Chat error:", error);
      setMessages(prev => [...prev, { role: "assistant", content: "Oops! Let's get our reps in and try setting the VITE_GROQ_API_KEY correctly built-in your .env.local file first!" }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {/* Floating Button */}
      <button
        onClick={() => setIsOpen(true)}
        className={`${isOpen ? 'hidden' : 'flex'} fixed bottom-6 right-6 z-50 h-14 w-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg transition-transform hover:scale-105`}
      >
        <MessageSquare className="h-6 w-6" />
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-6 right-6 z-50 flex h-[600px] w-[350px] flex-col overflow-hidden rounded-2xl border border-border bg-background shadow-xl sm:w-[500px]">
          {/* Header */}
          <div className="flex items-center justify-between bg-secondary px-4 py-3">
            <h3 className="font-display text-xl tracking-wider text-foreground">
              CAFE <span className="text-primary">AI</span>
            </h3>
            <button onClick={() => setIsOpen(false)} className="text-muted-foreground transition-colors hover:text-foreground">
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((msg, i) => {
              let displayContent = msg.content;
              let offeredItems: string[] = [];
            
              if (msg.role === 'assistant') {
                const offerRegex = /\[OFFER:\s*(.*?)\]/gi;
                let match;
                while ((match = offerRegex.exec(msg.content)) !== null) {
                  if (match[1]) offeredItems.push(match[1].trim());
                }
                displayContent = msg.content.replace(/\[OFFER:\s*.*?\]/gi, '').trim();
              }
            
              return (
                <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[90%] rounded-lg px-4 py-2 text-sm ${msg.role === 'user' ? 'bg-primary text-primary-foreground' : 'bg-muted text-foreground'}`}>
                    {msg.role === 'assistant' ? (
                      <>
                        <div className="prose prose-sm prose-invert max-w-none leading-relaxed [&>p]:mb-2 [&>ul]:mb-2 [&>ul]:list-disc [&>ul]:pl-4">
                          <ReactMarkdown>{displayContent}</ReactMarkdown>
                        </div>
                        {offeredItems.length > 0 && (
                          <div className="mt-3 flex flex-col gap-2 border-t border-border/20 pt-3">
                            {offeredItems.map((itemName, idx) => {
                              const menuItem = menuItems.find(item => item.name.toLowerCase() === itemName.toLowerCase());
                              if (!menuItem) return null;
                              return (
                                <Button 
                                  key={idx} 
                                  size="sm" 
                                  onClick={() => {
                                    addItem(menuItem);
                                    toast.success(`Added ${menuItem.name} to Fuel Tank!`);
                                  }}
                                  className="w-full gap-2 font-bold"
                                >
                                  <Plus className="h-4 w-4" /> Add {menuItem.name} to Fuel Tank
                                </Button>
                              );
                            })}
                          </div>
                        )}
                      </>
                    ) : (
                      displayContent
                    )}
                  </div>
                </div>
              );
            })}
            {isLoading && (
              <div className="flex justify-start">
                <div className="rounded-lg bg-muted px-4 py-2 text-foreground">
                  <Loader2 className="h-5 w-5 animate-spin" />
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <div className="border-t border-border p-3 flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Ask for high-protein meals..."
              className="flex-1 rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
            />
            <Button onClick={handleSend} size="icon" disabled={isLoading || !input.trim()}>
              <Send className="h-4 w-4" />
            </Button>
          </div>
        </div>
      )}
    </>
  );
};

export default AIChatbot;
