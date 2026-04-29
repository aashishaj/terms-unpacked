import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Clause, categoryLabels, categoryIcons } from "@/data/apps";
import { ChevronDown, ExternalLink } from "lucide-react";

interface ClauseCardProps {
  clause: Clause;
  index: number;
  total: number;
  onAccept: () => void;
  onExplore: () => void;
  appColor: string;
}

export const ClauseCard = ({ clause, index, total, onAccept, onExplore, appColor }: ClauseCardProps) => {
  const [showExplore, setShowExplore] = useState(false);
  const [showOriginal, setShowOriginal] = useState(false);
  const [explored, setExplored] = useState(false);

  const handleExplore = () => {
    setShowExplore(true);
    setExplored(true);
    onExplore();
  };

  const handleContinue = () => {
    if (explored) {
      onExplore();
    }
    onAccept();
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -30 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="w-full max-w-2xl mx-auto"
    >
      {/* Progress */}
      <div className="flex items-center justify-between mb-8">
        <span className="font-mono text-sm text-muted-foreground">
          {index + 1} / {total}
        </span>
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-secondary text-secondary-foreground text-xs font-medium">
          {categoryIcons[clause.category]} {categoryLabels[clause.category]}
        </span>
      </div>

      {/* Main card */}
      <div className="bg-card rounded-xl border border-border p-8 md:p-10 shadow-sm">
        <h2 className="font-display text-xl md:text-2xl font-semibold tracking-tight mb-4">
          {clause.title}
        </h2>
        <p className="text-foreground/80 text-lg leading-relaxed mb-8">
          {clause.summary}
        </p>

        <AnimatePresence mode="wait">
          {!showExplore ? (
            <motion.div
              key="buttons"
              initial={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex gap-3"
            >
              <button
                onClick={onAccept}
                className="flex-1 py-3.5 px-6 rounded-lg bg-primary text-primary-foreground font-medium text-sm transition-all hover:opacity-90 active:scale-[0.98]"
              >
                Accept
              </button>
              <button
                onClick={handleExplore}
                className="flex-1 py-3.5 px-6 rounded-lg bg-explore-light text-explore-foreground border border-explore/20 font-medium text-sm transition-all hover:bg-explore/15 active:scale-[0.98]"
              >
                Explore →
              </button>
            </motion.div>
          ) : (
            <motion.div
              key="explore"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
            >
              <div className="border-t border-border pt-6 space-y-5">
                <ExploreSection title="What this means in practice" content={clause.explore.whatItMeans} />
                <ExploreSection title="When it applies" content={clause.explore.whenItApplies} />
                <ExploreSection title="Why it exists" content={clause.explore.whyItExists} />
                <ExploreSection title="The tradeoff" content={clause.explore.tradeoff} accent />

                {/* Original clause */}
                <div className="pt-2">
                  <button
                    onClick={() => setShowOriginal(!showOriginal)}
                    className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    <ChevronDown className={`w-4 h-4 transition-transform ${showOriginal ? "rotate-180" : ""}`} />
                    Original clause
                  </button>
                  <AnimatePresence>
                    {showOriginal && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden"
                      >
                        <blockquote className="mt-3 pl-4 border-l-2 border-border text-sm text-muted-foreground italic leading-relaxed">
                          "{clause.originalText}"
                          <cite className="block mt-2 not-italic text-xs font-mono">
                            — {clause.sourceSection}
                          </cite>
                        </blockquote>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>

              <button
                onClick={handleContinue}
                className="w-full mt-6 py-3.5 px-6 rounded-lg bg-primary text-primary-foreground font-medium text-sm transition-all hover:opacity-90 active:scale-[0.98]"
              >
                Continue
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <p className="text-center text-xs text-muted-foreground mt-4">
        No exaggeration. Just translation.
      </p>
    </motion.div>
  );
};

function ExploreSection({ title, content, accent }: { title: string; content: string; accent?: boolean }) {
  return (
    <div className={accent ? "bg-explore-light rounded-lg p-4" : ""}>
      <h4 className="text-xs font-mono uppercase tracking-wider text-muted-foreground mb-1.5">{title}</h4>
      <p className="text-sm leading-relaxed text-foreground/85">{content}</p>
    </div>
  );
}
