import { Link } from "react-router-dom";
import ReactPannellum from "react-pannellum";
import { motion } from "framer-motion";
import { ArrowRight, Clock, MapPin, Instagram } from "lucide-react";
import { Button } from "@/components/ui/button";
import MenuItemCard from "@/components/MenuItemCard";
import { menuItems } from "@/data/menuData";
import cafeHero from "@/assets/cafe-hero.jpg";
import cafeInterior1 from "@/assets/cafe-interior-1.png";
import cafeInterior2 from "@/assets/cafe-interior-2.png";
import cafeStorefront from "@/assets/cafe-storefront.png";
import cafePhoto1 from "@/assets/cafe-photo-1.png";
import cafePhoto3 from "@/assets/cafe-photo-3.png";

const bestsellers = menuItems.filter((i) => i.bestseller);

const Index = () => {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative flex min-h-[100dvh] items-center justify-center overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <ReactPannellum
            id="hero-panorama"
            sceneId="firstScene"
            imageSource="/images/cafe-interior-360.png"
            config={{
              autoLoad: true,
              autoRotate: -8,
              showControls: false,
            }}
            style={{
              width: "100%",
              height: "100%",
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/50 to-background" />
        </div>

        <div className="relative z-10 px-4 text-center">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mb-4 inline-block rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-primary"
          >
            Performance Fuel • Mapusa, Goa
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="font-display text-5xl leading-[0.95] text-foreground text-glow sm:text-7xl md:text-8xl"
          >
            TURNING CHEAT DAYS
            <br />
            <span className="text-primary">INTO TREAT DAYS</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="mx-auto mt-6 max-w-md text-sm text-muted-foreground sm:text-base"
          >
            High-protein meals, guilt-free shakes & macro-friendly treats — designed for your fitness goals.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 }}
            className="mt-8 flex flex-wrap justify-center gap-4"
          >
            <Button asChild size="lg" className="gap-2 text-base font-bold">
              <Link to="/menu">
                ORDER NOW <ArrowRight className="h-5 w-5" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="text-base">
              <a href="#bestsellers">See Bestsellers</a>
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Bestsellers */}
      <section id="bestsellers" className="mx-auto max-w-7xl px-4 py-20">
        <div className="mb-10 text-center">
          <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-primary">Fan Favorites</p>
          <h2 className="font-display text-4xl text-foreground sm:text-5xl">BESTSELLERS</h2>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {bestsellers.map((item, i) => (
            <MenuItemCard key={item.id} item={item} index={i} />
          ))}
        </div>
        <div className="mt-10 text-center">
          <Button asChild variant="outline" size="lg" className="gap-2">
            <Link to="/menu">
              VIEW FULL MENU <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </section>

      {/* Gallery / About */}
      <section className="border-y border-border bg-card py-20">
        <div className="mx-auto max-w-7xl px-4">
          <div className="mb-10 text-center">
            <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-primary">Our Space</p>
            <h2 className="font-display text-4xl text-foreground sm:text-5xl">THE GYM KITCHEN</h2>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {[cafeStorefront, cafeInterior1, cafeInterior2, cafePhoto1].map((src, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="aspect-square overflow-hidden rounded-xl"
              >
                <img src={src} alt={`Cafe photo ${i + 1}`} className="h-full w-full object-cover" loading="lazy" />
              </motion.div>
            ))}
          </div>
          <div className="mt-10 grid gap-8 sm:grid-cols-2">
            <div className="overflow-hidden rounded-xl">
              <img src={cafePhoto3} alt="Cafe vibe" className="h-full w-full object-cover" loading="lazy" />
            </div>
            <div className="flex flex-col justify-center">
              <h3 className="font-display text-3xl text-foreground">FUEL YOUR AMBITION</h3>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                Located in the heart of Mapusa, near St. Xavier's College, Thick to Ripped is where fitness meets flavor. 
                Every meal is crafted with your macros in mind — high protein, clean carbs, and healthy fats that actually taste amazing.
              </p>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                Whether you're post-workout or just craving something guilt-free, we've got your back. No compromises, no cheat meals — just smart fuel.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-16">
        <div className="mx-auto max-w-7xl px-4">
          <div className="grid gap-8 sm:grid-cols-3">
            <div>
              <h4 className="font-display text-xl text-primary">THICK TO RIPPED</h4>
              <p className="mt-2 text-sm text-muted-foreground">Performance fuel for your fitness journey.</p>
            </div>
            <div>
              <h4 className="mb-3 font-display text-lg text-foreground">VISIT US</h4>
              <div className="space-y-2 text-sm text-muted-foreground">
                <p className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-primary" /> 10:00 AM — 10:00 PM
                </p>
                <p className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-primary" /> Mapusa, near St. Xavier's College, Goa
                </p>
              </div>
            </div>
            <div>
              <h4 className="mb-3 font-display text-lg text-foreground">CONNECT</h4>
              <div className="flex items-center gap-3">
                <a href="https://www.instagram.com/cafe.thick.to.ripped?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-primary">
                  <Instagram className="h-4 w-4" /> @cafe.thick.to.ripped
                </a>
              </div>
              <Link to="/dashboard" className="mt-4 inline-block text-xs text-muted-foreground/50 transition-colors hover:text-muted-foreground">
                Admin
              </Link>
            </div>
          </div>
          <div className="mt-10 border-t border-border pt-6 text-center text-xs text-muted-foreground">
            © {new Date().getFullYear()} Cafe Thick to Ripped. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
