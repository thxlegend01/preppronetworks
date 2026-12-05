import { ArrowRight, BellRing, Send } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

interface Props {
  url: string;
  label?: string;
  compact?: boolean;
}

const TelegramChannelBanner = ({ url, label = "Study Updates", compact = false }: Props) => {
  if (compact) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 6 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mx-auto -mt-1 mb-1 flex w-[94%] items-center justify-between gap-2 rounded-b-lg rounded-t-md border border-primary/30 border-t-0 bg-primary/5 px-3 py-2 backdrop-blur-sm"
      >
        <div className="flex min-w-0 items-center gap-2">
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary/15 text-primary">
            <Send className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <p className="text-[9px] font-black uppercase text-primary">Free Telegram updates</p>
            <p className="truncate text-[11px] font-bold text-foreground">{label} · PrepJee alerts</p>
          </div>
        </div>
        <Button asChild size="sm" className="h-8 shrink-0 gap-1 px-2.5 text-[11px]">
          <a href={url} target="_blank" rel="noopener noreferrer" aria-label={`Join the Telegram channel for ${label}`}>
            Join <ArrowRight aria-hidden="true" />
          </a>
        </Button>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      whileTap={{ scale: 0.99 }}
      className="relative mb-6 flex flex-col gap-4 overflow-hidden rounded-xl border border-primary/25 bg-gradient-to-r from-primary/10 via-card to-accent/10 p-4 shadow-lg shadow-primary/5 sm:flex-row sm:items-center sm:p-5"
    >
      <div className="flex min-w-0 flex-1 items-center gap-3">
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-md">
          <BellRing className="h-5 w-5" aria-hidden="true" />
        </span>
        <div className="min-w-0">
          <p className="mb-1 text-[10px] font-black uppercase text-primary">Free updates · no cost to join</p>
          <h3 className="text-sm font-extrabold leading-snug text-foreground sm:text-base">{label} on Telegram</h3>
          <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">Test alerts, free study drops and PrepJee updates—straight to Telegram.</p>
        </div>
      </div>
      <Button asChild className="w-full shrink-0 gap-2 sm:w-auto">
        <a href={url} target="_blank" rel="noopener noreferrer">
          <Send aria-hidden="true" />
          Join the channel
          <ArrowRight aria-hidden="true" />
        </a>
      </Button>
    </motion.div>
  );
};

export default TelegramChannelBanner;