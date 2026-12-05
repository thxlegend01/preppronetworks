import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Check, Send, Sparkles, X } from "lucide-react";
import { Button } from "@/components/ui/button";

const TELEGRAM_LINK = "https://t.me/+Vaaty3NWsRIzOThl";

const SECTION_LABELS: Record<string, string> = {
  "/apps": "Study Apps",
  "/test-series": "Test Series",
  "/study-material": "Study Material",
  "/study-tracker": "Study Tracker",
  "/prepchat": "PrepChat",
  "/study-tools": "Study Tools",
  "/entertainment": "Entertainment",
  "/community": "Community",
};

const TelegramJoinPopup = () => {
  const location = useLocation();
  const [open, setOpen] = useState(false);
  const [section, setSection] = useState<string | null>(null);

  useEffect(() => {
    const path = location.pathname;
    const isHome = path === "/" || path === "/index";
    const sectionLabel = SECTION_LABELS[path];

    if (!isHome && !sectionLabel) return;

    const key = isHome ? "tg-popup-site" : `tg-popup-${path}`;
    try {
      if (sessionStorage.getItem(key)) return;
      sessionStorage.setItem(key, "1");
    } catch {
      /* storage unavailable */
    }

    setSection(isHome ? null : sectionLabel ?? null);
    const timer = setTimeout(() => setOpen(true), isHome ? 1800 : 1200);
    return () => clearTimeout(timer);
  }, [location.pathname]);

  const close = () => setOpen(false);

  const join = () => {
    window.open(TELEGRAM_LINK, "_blank", "noopener,noreferrer");
    setOpen(false);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[90] flex items-center justify-center bg-background/80 p-4 backdrop-blur-sm"
          onClick={close}
        >
          <motion.div
            initial={{ scale: 0.96, y: 18, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.98, y: 12, opacity: 0 }}
            transition={{ type: "spring", stiffness: 260, damping: 24 }}
            onClick={(event) => event.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="telegram-join-title"
            className="relative w-full max-w-sm overflow-hidden rounded-xl border border-primary/25 bg-card text-card-foreground shadow-2xl"
          >
            <div className="h-1 w-full bg-gradient-to-r from-primary via-accent to-primary" />
            <div className="p-5 sm:p-6">
              <Button
                type="button"
                variant="ghost"
                size="icon"
                onClick={close}
                aria-label="Close Telegram invitation"
                className="absolute right-3 top-4 h-8 w-8"
              >
                <X className="h-4 w-4" />
              </Button>

              <div className="mb-4 flex items-center gap-3 pr-9">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-md">
                  <Send className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <span className="inline-flex items-center gap-1 text-[10px] font-black uppercase text-primary">
                    <Sparkles className="h-3 w-3" aria-hidden="true" /> Free prep updates
                  </span>
                  <p className="text-xs font-semibold text-muted-foreground">PrepPro Network · Telegram</p>
                </div>
              </div>

              <h3 id="telegram-join-title" className="text-xl font-black leading-tight sm:text-2xl">
                {section ? `Get ${section} updates first.` : "Get the next prep drop first."}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {section
                  ? `Fresh ${section.toLowerCase()} updates, free study drops and PrepJee news—straight to Telegram.`
                  : "Free test alerts, fresh study material and PrepJee news—all in one channel."}
              </p>

              <ul className="my-5 grid gap-2 text-xs font-semibold text-foreground/90">
                {["New tests and free resources", "PrepJee and launch updates", "No cost to join"].map((benefit) => (
                  <li key={benefit} className="flex items-center gap-2">
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-primary/15 text-primary">
                      <Check className="h-3 w-3" aria-hidden="true" />
                    </span>
                    {benefit}
                  </li>
                ))}
              </ul>

              <div className="grid gap-2.5">
                <Button type="button" size="lg" onClick={join} className="w-full gap-2">
                  <Send aria-hidden="true" />
                  Join the free channel
                  <ArrowUpRight aria-hidden="true" />
                </Button>
                <Button type="button" variant="outline" onClick={close} className="w-full">
                  Maybe later
                </Button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default TelegramJoinPopup;