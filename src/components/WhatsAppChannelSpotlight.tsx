import { ArrowUpRight, MessageCircleMore, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { WHATSAPP_CHANNEL_URL } from "@/lib/channelLinks";

const WhatsAppChannelSpotlight = () => (
  <section className="container mx-auto max-w-6xl px-3 pt-3 sm:px-4" aria-label="PrepPro WhatsApp Channel">
    <div className="whatsapp-doom-surface rounded-lg">
      <div className="whatsapp-doom-frame rounded-md" aria-hidden="true" />
      <div className="relative z-10 flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:gap-5 sm:px-6 sm:py-5">
        <div className="whatsapp-doom-icon flex h-12 w-12 shrink-0 items-center justify-center rounded-full">
          <MessageCircleMore className="h-6 w-6" strokeWidth={2.5} aria-hidden="true" />
        </div>
        <div className="min-w-0 flex-1">
          <p className="whatsapp-doom-kicker mb-1 flex items-center gap-1.5 text-[10px] font-black uppercase">
            <Zap className="h-3 w-3" aria-hidden="true" /> Official WhatsApp Channel · Free to join
          </p>
          <h2 className="text-lg font-black leading-tight sm:text-xl">PrepPro drops, straight to WhatsApp.</h2>
          <p className="whatsapp-doom-copy mt-1 text-xs leading-relaxed sm:text-sm">
            Get PrepJee news, test alerts, free study resources and portal updates.
          </p>
        </div>
        <Button asChild size="lg" className="whatsapp-doom-cta h-11 w-full shrink-0 gap-2 rounded-full px-5 font-extrabold sm:w-auto">
          <a href={WHATSAPP_CHANNEL_URL} target="_blank" rel="noopener noreferrer">
            <MessageCircleMore className="h-4 w-4" aria-hidden="true" />
            Join free
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </Button>
      </div>
    </div>
  </section>
);

export default WhatsAppChannelSpotlight;