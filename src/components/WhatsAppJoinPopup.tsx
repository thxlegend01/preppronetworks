import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Check, MessageCircleMore, Sparkles, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { WHATSAPP_CHANNEL_URL } from "@/lib/channelLinks";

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

const WhatsAppJoinPopup = () => {
  const location = useLocation();
  const [open, setOpen] = useState(false);
  const [section, setSection] = useState<string | null>(null);

  useEffect(() => {
    const path = location.pathname;
    const isHome = path === "/" || path === "/index";
    const sectionLabel = SECTION_LABELS[path];
    if (!isHome && !sectionLabel) return;

    const key = isHome ? "whatsapp-popup-site" : `whatsapp-popup-${path}`;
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
            aria-labelledby="whatsapp-join-title"
            className="whatsapp-doom-surface relative w-full max-w-sm rounded-xl"
          >
            <div className="whatsapp-doom-frame rounded-lg" aria-hidden="true" />
            <div className="relative z-10 p-5 sm:p-6">
              <Button
                type="button"
                variant="ghost"
                size="icon"
                onClick={close}
                aria-label="Close WhatsApp invitation"
                className="absolute right-3 top-4 h-8 w-8"
              >
                <X className="h-4 w-4" />
              </Button>

              <div className="mb-4 flex items-center gap-3 pr-9">
                <span className="whatsapp-doom-icon flex h-12 w-12 shrink-0 items-center justify-center rounded-lg">
                  <MessageCircleMore className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <span className="whatsapp-doom-kicker inline-flex items-center gap-1 text-[10px] font-black uppercase">
                    <Sparkles className="h-3 w-3" aria-hidden="true" /> Free prep updates
                  </span>
                  <p className="whatsapp-doom-copy text-xs font-semibold">PrepPro Network · WhatsApp</p>
                </div>
              </div>

              <h3 id="whatsapp-join-title" className="text-xl font-black leading-tight sm:text-2xl">
                {section ? `Get ${section} updates on WhatsApp.` : "Stay in the PrepPro loop."}
              </h3>
              <p className="whatsapp-doom-copy mt-2 text-sm leading-relaxed">
                PrepJee news, test alerts, free study resources and new portal updates—straight from PrepPro Network.
              </p>

              <ul className="my-5 grid gap-2 text-xs font-semibold">
                {["New tests and free resources", "PrepJee and portal updates", "Free to join"].map((benefit) => (
                  <li key={benefit} className="flex items-center gap-2">
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[hsl(var(--whatsapp-neon)/0.15)] text-[hsl(var(--whatsapp-neon))]">
                      <Check className="h-3 w-3" aria-hidden="true" />
                    </span>
                    {benefit}
                  </li>
                ))}
              </ul>

              <div className="grid gap-2.5">
                <Button asChild size="lg" className="whatsapp-doom-cta w-full gap-2 rounded-lg font-extrabold">
                  <a href={WHATSAPP_CHANNEL_URL} target="_blank" rel="noopener noreferrer" onClick={close}>
                    <MessageCircleMore aria-hidden="true" />
                    Join the WhatsApp channel
                    <ArrowUpRight aria-hidden="true" />
                  </a>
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

export default WhatsAppJoinPopup;