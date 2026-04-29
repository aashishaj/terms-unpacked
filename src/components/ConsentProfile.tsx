import { motion } from "framer-motion";
import { AppData, ClauseCategory, categoryLabels, categoryIcons } from "@/data/apps";
import { Share2, RotateCcw } from "lucide-react";
import { useNavigate } from "react-router-dom";

interface ConsentProfileProps {
  app: AppData;
  decisions: Record<string, "accepted" | "explored">;
}

export const ConsentProfile = ({ app, decisions }: ConsentProfileProps) => {
  const navigate = useNavigate();

  const explored = app.clauses.filter((c) => decisions[c.id] === "explored");
  const accepted = app.clauses.filter((c) => decisions[c.id] === "accepted");

  const exploredCategories = [...new Set(explored.map((c) => c.category))];
  const acceptedCategories = [...new Set(accepted.map((c) => c.category))];

  const exploreRatio = explored.length / app.clauses.length;
  const profileLabel =
    exploreRatio === 0
      ? "Speed Clicker"
      : exploreRatio < 0.3
        ? "Mostly Trusting"
        : exploreRatio < 0.6
          ? "Curious but Conflicted"
          : exploreRatio < 0.9
            ? "Careful Reader"
            : "Full Investigator";

  const profileDescription =
    exploreRatio === 0
      ? "You accepted everything without pausing. Just like most of us do."
      : exploreRatio < 0.3
        ? "You explored a few clauses but accepted most without hesitation."
        : exploreRatio < 0.6
          ? "You paused on several clauses. Something gave you pause."
          : exploreRatio < 0.9
            ? "You examined most of what was presented. Knowledge is power."
            : "You explored every single clause. Almost nobody does this.";

  const handleShare = async () => {
    const text = `My ${app.name} Consent Profile: "${profileLabel}" — I explored ${explored.length}/${app.clauses.length} clauses. Try it yourself:`;
    if (navigator.share) {
      try {
        await navigator.share({ title: "Terms & Conditions: The Game", text, url: window.location.origin });
      } catch {}
    } else {
      await navigator.clipboard.writeText(`${text} ${window.location.origin}`);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="w-full max-w-lg mx-auto"
    >
      {/* Profile Card */}
      <div className="bg-card rounded-2xl border border-border overflow-hidden shadow-sm">
        {/* Header */}
        <div className="p-8 pb-6 text-center border-b border-border">
          <div className="text-4xl mb-3">{app.icon}</div>
          <p className="font-mono text-xs text-muted-foreground uppercase tracking-widest mb-1">
            Consent Profile
          </p>
          <h2 className="font-display text-2xl font-bold tracking-tight">{app.name}</h2>
        </div>

        {/* Profile label */}
        <div className="p-8 text-center border-b border-border">
          <p className="font-display text-xl font-semibold text-foreground mb-2">
            "{profileLabel}"
          </p>
          <p className="text-sm text-muted-foreground leading-relaxed max-w-sm mx-auto">
            {profileDescription}
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 border-b border-border">
          <div className="p-6 text-center border-r border-border">
            <p className="font-display text-3xl font-bold">{accepted.length}</p>
            <p className="text-xs text-muted-foreground mt-1">Accepted</p>
          </div>
          <div className="p-6 text-center">
            <p className="font-display text-3xl font-bold text-explore">{explored.length}</p>
            <p className="text-xs text-muted-foreground mt-1">Explored</p>
          </div>
        </div>

        {/* Categories */}
        <div className="p-6 space-y-3">
          {(Object.keys(categoryLabels) as ClauseCategory[]).map((cat) => {
            const clause = app.clauses.find((c) => c.category === cat);
            if (!clause) return null;
            const wasExplored = decisions[clause.id] === "explored";
            return (
              <div key={cat} className="flex items-center justify-between text-sm">
                <span className="flex items-center gap-2">
                  <span>{categoryIcons[cat]}</span>
                  <span className="text-foreground/80">{categoryLabels[cat]}</span>
                </span>
                <span
                  className={`font-mono text-xs px-2 py-0.5 rounded ${
                    wasExplored
                      ? "bg-explore-light text-explore-foreground"
                      : "bg-secondary text-muted-foreground"
                  }`}
                >
                  {wasExplored ? "explored" : "accepted"}
                </span>
              </div>
            );
          })}
        </div>

        {/* Footer */}
        <div className="p-6 pt-0 flex gap-3">
          <button
            onClick={handleShare}
            className="flex-1 py-3 px-4 rounded-lg bg-primary text-primary-foreground font-medium text-sm transition-all hover:opacity-90 active:scale-[0.98] flex items-center justify-center gap-2"
          >
            <Share2 className="w-4 h-4" /> Share
          </button>
          <button
            onClick={() => navigate("/")}
            className="py-3 px-4 rounded-lg bg-secondary text-secondary-foreground font-medium text-sm transition-all hover:bg-secondary/80 active:scale-[0.98] flex items-center justify-center gap-2"
          >
            <RotateCcw className="w-4 h-4" /> Try Another
          </button>
        </div>
      </div>

      <p className="text-center text-xs text-muted-foreground mt-6 max-w-sm mx-auto leading-relaxed">
        This summary is educational, not legal advice. Clause interpretations are based on publicly available policy documents as of {app.lastFetched}.
      </p>
    </motion.div>
  );
};
