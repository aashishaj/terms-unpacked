import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { apps } from "@/data/apps";
import { ClauseCard } from "@/components/ClauseCard";
import { ConsentProfile } from "@/components/ConsentProfile";
import { ArrowLeft, ExternalLink } from "lucide-react";

const PlayPage = () => {
  const { appId } = useParams<{ appId: string }>();
  const navigate = useNavigate();
  const app = apps.find((a) => a.id === appId);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [decisions, setDecisions] = useState<Record<string, "accepted" | "explored">>({});
  const [phase, setPhase] = useState<"intro" | "playing" | "result">("intro");

  if (!app) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <p className="text-muted-foreground mb-4">App not found.</p>
          <button onClick={() => navigate("/")} className="text-sm underline text-foreground">
            Go back
          </button>
        </div>
      </div>
    );
  }

  const advance = () => {
    if (currentIndex < app.clauses.length - 1) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      setPhase("result");
    }
  };

  const handleAccept = () => {
    const clause = app.clauses[currentIndex];
    setDecisions((prev) => ({ ...prev, [clause.id]: prev[clause.id] || "accepted" }));
    advance();
  };

  const handleExplore = () => {
    const clause = app.clauses[currentIndex];
    setDecisions((prev) => ({ ...prev, [clause.id]: "explored" }));
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b border-border">
        <div className="max-w-3xl mx-auto px-6 py-4 flex items-center justify-between">
          <button
            onClick={() => navigate("/")}
            className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> Back
          </button>
          <div className="flex items-center gap-2">
            <span className="text-xl">{app.icon}</span>
            <span className="font-display font-semibold text-sm">{app.name}</span>
          </div>
          <a
            href={app.policyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors"
          >
            Source <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </div>

      {/* Progress bar */}
      {phase === "playing" && (
        <div className="h-0.5 bg-secondary">
          <motion.div
            className="h-full bg-explore"
            initial={{ width: "0%" }}
            animate={{ width: `${((currentIndex) / app.clauses.length) * 100}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>
      )}

      <div className="max-w-3xl mx-auto px-6 py-12 md:py-20">
        <AnimatePresence mode="wait">
          {phase === "intro" && (
            <motion.div
              key="intro"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="max-w-lg mx-auto text-center"
            >
              <div className="text-6xl mb-6">{app.icon}</div>
              <h1 className="font-display text-3xl md:text-4xl font-bold tracking-tight mb-4">
                {app.name}
              </h1>
              <p className="text-muted-foreground mb-2 leading-relaxed">
                You've probably already agreed to {app.name}'s terms.
                <br />
                Let's see what that actually means.
              </p>
              <p className="text-xs text-muted-foreground mb-8 font-mono">
                {app.clauses.length} clauses · Based on policy from {app.lastFetched}
              </p>
              <button
                onClick={() => setPhase("playing")}
                className="py-3.5 px-8 rounded-lg bg-primary text-primary-foreground font-medium text-sm transition-all hover:opacity-90 active:scale-[0.98]"
              >
                Begin →
              </button>
            </motion.div>
          )}

          {phase === "playing" && (
            <ClauseCard
              key={app.clauses[currentIndex].id}
              clause={app.clauses[currentIndex]}
              index={currentIndex}
              total={app.clauses.length}
              onAccept={handleAccept}
              onExplore={handleExplore}
              appColor={app.color}
            />
          )}

          {phase === "result" && (
            <ConsentProfile
              key="result"
              app={app}
              decisions={decisions}
            />
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default PlayPage;
