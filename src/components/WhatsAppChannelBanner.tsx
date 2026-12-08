import { MessageCircleMore, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

interface Props {
  url: string;
  label?: string;
  compact?: boolean;
}

/**
 * Prominent WhatsApp Channel join CTA used on Apps & Test Series pages.
 */
const WhatsAppChannelBanner = ({ url, label = "Study Updates Channel", compact = false }: Props) => {
  if (compact) {
    return (
      <motion.a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        initial={{ opacity: 0, y: 6 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        whileHover={{ opacity: 1 }}
        whileTap={{ scale: 0.98 }}
        className="whatsapp-doom-surface group relative mx-auto -mt-2 mb-1 flex w-[94%] items-center justify-between gap-2 rounded-b-lg rounded-t-md px-3 py-2 transition-all"
      >
        <span className="whatsapp-doom-frame rounded-md" aria-hidden="true" />
        <div className="relative z-10 flex min-w-0 items-center gap-2">
          <div className="whatsapp-doom-icon flex h-6 w-6 shrink-0 items-center justify-center rounded-full">
            <MessageCircleMore className="h-3.5 w-3.5" strokeWidth={2.6} />
          </div>
          <span className="whatsapp-doom-copy truncate text-[12px] font-bold">
            Join WhatsApp · {label}
          </span>
        </div>
        <span className="whatsapp-doom-cta relative z-10 inline-flex shrink-0 items-center gap-0.5 rounded-full px-2 py-0.5 text-[11px] font-black">
          Join <ArrowRight className="w-3 h-3" />
        </span>
      </motion.a>
    );
  }

  return (
    <motion.a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      whileTap={{ scale: 0.98 }}
      className="whatsapp-doom-surface group relative mb-6 block overflow-hidden rounded-xl p-4 transition-all sm:p-5"
    >
      <span className="whatsapp-doom-frame rounded-lg" aria-hidden="true" />
      <div className="relative z-10 flex items-center gap-4">
        <div className="whatsapp-doom-icon flex h-12 w-12 shrink-0 items-center justify-center rounded-xl sm:h-14 sm:w-14">
          <MessageCircleMore className="h-6 w-6 sm:h-7 sm:w-7" strokeWidth={2.4} />
        </div>
        <div className="flex-1 min-w-0">
          <div className="mb-0.5 flex items-center gap-2">
            <span className="whatsapp-doom-kicker text-[10px] font-bold uppercase">
              Free to join
            </span>
          </div>
          <h3 className="text-base font-extrabold leading-tight sm:text-lg">
            PrepPro WhatsApp · {label}
          </h3>
          <p className="whatsapp-doom-copy mt-0.5 text-xs leading-relaxed">
            PrepJee news, test alerts, free resources and portal updates.
          </p>
        </div>
        <div className="whatsapp-doom-cta flex shrink-0 items-center gap-1 rounded-full px-3 py-2 text-xs font-bold transition-transform group-hover:translate-x-1">
          Join
          <ArrowRight className="w-3.5 h-3.5" />
        </div>
      </div>
    </motion.a>
  );
};

export default WhatsAppChannelBanner;