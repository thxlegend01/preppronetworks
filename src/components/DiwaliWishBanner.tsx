import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import diwaliPoster from "@/assets/diwali-preppro-poster.jpg";
import { useEffect, useState } from "react";
import { isDiwaliGreetingActive } from "@/lib/prepJeeLaunch";

const DiwaliWishBanner = () => {
  const [active, setActive] = useState(() => isDiwaliGreetingActive(Date.now()));

  useEffect(() => {
    const timer = window.setInterval(() => setActive(isDiwaliGreetingActive(Date.now())), 30_000);
    return () => window.clearInterval(timer);
  }, []);

  if (!active) return null;

  return (
    <section className="container mx-auto px-4 py-3">
      <motion.div
        initial={{ opacity: 0, y: 18, scale: 0.985 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="relative isolate overflow-hidden rounded-2xl border border-primary/30 bg-card shadow-xl"
      >
        <img
          src={diwaliPoster}
          alt="Diwali diyas and fireworks"
          className="absolute inset-0 -z-20 h-full w-full object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-background/75 backdrop-blur-[2px]" />
        <div className="relative flex min-h-56 flex-col items-center justify-center px-5 py-8 text-center sm:min-h-64">
          <motion.div
            aria-hidden="true"
            animate={{ y: [0, -5, 0], rotate: [0, 8, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            className="mb-2 text-primary"
          >
            <Sparkles className="h-7 w-7" />
          </motion.div>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">A festival of light, hope & new beginnings</p>
          <h2 className="mt-2 text-2xl font-black leading-tight text-foreground sm:text-4xl">
            Happy Diwali, PrepPro Network Family
          </h2>
          <motion.p
            animate={{ opacity: [0.82, 1, 0.82] }}
            transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
            className="mt-3 text-base font-semibold text-foreground sm:text-lg"
          >
            Wishing you joy, success and bright new beginnings ❤️‍🩹
          </motion.p>
          <p className="mt-3 text-xs font-medium text-muted-foreground">— With love, PrepPro Network</p>
        </div>
      </motion.div>
    </section>
  );
};

export default DiwaliWishBanner;