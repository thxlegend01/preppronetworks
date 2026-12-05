import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Flame } from "lucide-react";
import { Button } from "@/components/ui/button";
import qftTestScreenshot from "@/assets/prepjee-cbt-test-qft1.jpg.asset.json";
import physicsQuestionScreenshot from "@/assets/prepjee-cbt-physics-question.jpg.asset.json";
import instructionsScreenshot from "@/assets/prepjee-cbt-instructions.jpg.asset.json";
import { PREPJEE_URL } from "@/lib/prepJeeLaunch";

const SCREENSHOTS = [
  {
    src: qftTestScreenshot.url,
    alt: "PrepJee QFT 1 full-syllabus JEE Main CBT showing question 75 of 75",
    title: "Full-syllabus CBT",
    detail: "PrepJee QFT 1",
  },
  {
    src: physicsQuestionScreenshot.url,
    alt: "A Physics question displayed in the PrepJee computer-based test",
    title: "Real test interface",
    detail: "Physics question view",
  },
  {
    src: instructionsScreenshot.url,
    alt: "PrepJee JEE Main CBT instructions with a 75-question, 300-mark test format",
    title: "Built for exam day",
    detail: "75 questions · 300 marks",
  },
];

const PrepJeeLiveShowcase = () => {
  const reduceMotion = useReducedMotion();

  return (
    <motion.section
      initial={reduceMotion ? false : { opacity: 0, y: 18 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      aria-labelledby="prepjee-comeback-title"
      className="relative isolate overflow-hidden border-y border-primary/25 bg-gradient-to-br from-primary/10 via-background to-accent/10 py-8 sm:py-10"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/70 to-transparent" />
      <div className="container relative mx-auto max-w-6xl px-5 sm:px-6">
        <div className="grid items-center gap-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
          <div>
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/35 bg-primary/10 px-3 py-1.5 text-xs font-black uppercase text-primary">
              <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-60 motion-reduce:animate-none" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-primary" />
              </span>
              PrepJee is live
            </div>
            <h2 id="prepjee-comeback-title" className="text-4xl font-black leading-[0.98] sm:text-5xl">
              <span className="block text-primary">PrepJee</span>
              <span className="block">is back.</span>
            </h2>
            <p className="mt-3 max-w-xl text-sm font-medium text-muted-foreground sm:text-base">
              The JEE Main Jan 2027 practice experience is live again. Get back to full-syllabus CBT practice and take on your next mock.
            </p>
          </div>

          <div className="lg:justify-self-end">
            <div className="mb-3 grid grid-cols-3 gap-2.5 sm:gap-3">
              {[
                { value: "75", label: "Questions" },
                { value: "300", label: "Marks" },
                { value: "CBT", label: "Full syllabus" },
              ].map((item) => (
                <div key={item.label} className="flex min-w-0 flex-col items-center justify-center rounded-lg border border-primary/25 bg-card/85 px-2 py-3.5 shadow-lg shadow-primary/5 sm:min-w-[104px] sm:px-4 sm:py-4">
                  <span className="font-mono text-2xl font-black tabular-nums text-foreground sm:text-3xl">{item.value}</span>
                  <span className="mt-1 text-[9px] font-black uppercase text-muted-foreground sm:text-[10px]">{item.label}</span>
                </div>
              ))}
            </div>
            <Button asChild size="lg" className="w-full gap-2 sm:w-auto">
              <a href={PREPJEE_URL} target="_blank" rel="noopener noreferrer">
                Open PrepJee now
                <ArrowUpRight aria-hidden="true" />
              </a>
            </Button>
            <p className="mt-2 text-xs font-semibold text-muted-foreground lg:text-right">Live now · free access</p>
          </div>
        </div>

        <div className="mt-7 border-t border-border/60 pt-5 sm:mt-8 sm:pt-6">
          <div className="mb-3 flex items-end justify-between gap-3">
            <div>
              <p className="text-[10px] font-black uppercase text-primary">Inside PrepJee</p>
              <h3 className="mt-1 text-lg font-black sm:text-xl">The CBT experience</h3>
            </div>
            <p className="hidden items-center gap-1 text-xs font-semibold text-muted-foreground sm:flex">
              <Flame className="h-3.5 w-3.5 text-primary" aria-hidden="true" /> Full-syllabus · timed · exam-style
            </p>
          </div>
          <div className="-mx-5 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-2 sm:mx-0 sm:grid sm:grid-cols-3 sm:gap-4 sm:overflow-visible sm:px-0">
            {SCREENSHOTS.map((screenshot) => (
              <figure key={screenshot.title} className="w-[min(66vw,224px)] min-w-[220px] shrink-0 snap-center sm:mx-auto sm:w-full sm:min-w-0 sm:max-w-[224px]">
                <div className="aspect-[0.53] overflow-hidden rounded-lg border border-border/80 bg-card shadow-lg shadow-background/30">
                  <img
                    src={screenshot.src}
                    alt={screenshot.alt}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover object-[50%_68%]"
                  />
                </div>
                <figcaption className="mt-2 text-center">
                  <span className="block text-xs font-black">{screenshot.title}</span>
                  <span className="mt-0.5 block text-[10px] font-semibold text-muted-foreground">{screenshot.detail}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </motion.section>
  );
};

export default PrepJeeLiveShowcase;