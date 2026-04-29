import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { apps } from "@/data/apps";
import { ArrowRight } from "lucide-react";

const Index = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <div className="max-w-3xl mx-auto px-6 pt-20 pb-16 md:pt-32 md:pb-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-muted-foreground mb-6">
            An interactive experience
          </p>
          <h1 className="font-display text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.05] mb-6">
            Terms & Conditions:<br />
            <span className="text-explore">The Game</span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-xl mx-auto leading-relaxed">
            You clicked "I agree." Want to know what that meant?
            <br />
            The fine print, translated into human language.
          </p>
        </motion.div>
      </div>

      {/* App Picker */}
      <div className="max-w-3xl mx-auto px-6 pb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground mb-5 text-center">
            Pick an app to begin
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {apps.map((app, i) => (
              <motion.button
                key={app.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.3 + i * 0.05 }}
                onClick={() => navigate(`/play/${app.id}`)}
                className="group bg-card border border-border rounded-xl p-6 text-center transition-all hover:border-foreground/20 hover:shadow-sm active:scale-[0.98]"
              >
                <div className="text-3xl mb-3">{app.icon}</div>
                <p className="font-display font-semibold text-sm">{app.name}</p>
                <ArrowRight className="w-4 h-4 mx-auto mt-2 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
              </motion.button>
            ))}
          </div>
        </motion.div>
      </div>

      {/* How it works */}
      <div className="max-w-3xl mx-auto px-6 pb-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="border-t border-border pt-16"
        >
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center mx-auto mb-4">
                <span className="font-mono text-sm font-semibold">1</span>
              </div>
              <h3 className="font-display font-semibold mb-2">Choose an app</h3>
              <p className="text-sm text-muted-foreground">Pick a platform you've already agreed to.</p>
            </div>
            <div>
              <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center mx-auto mb-4">
                <span className="font-mono text-sm font-semibold">2</span>
              </div>
              <h3 className="font-display font-semibold mb-2">Accept or Explore</h3>
              <p className="text-sm text-muted-foreground">Each clause in plain language. Dive deeper if you want.</p>
            </div>
            <div>
              <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center mx-auto mb-4">
                <span className="font-mono text-sm font-semibold">3</span>
              </div>
              <h3 className="font-display font-semibold mb-2">Get your profile</h3>
              <p className="text-sm text-muted-foreground">A shareable summary of your consent style.</p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Trust footer */}
      <div className="border-t border-border">
        <div className="max-w-3xl mx-auto px-6 py-12 text-center">
          <p className="text-xs text-muted-foreground max-w-md mx-auto leading-relaxed">
            All clause summaries are based on current, publicly available policy documents.
            Direct citations included. No exaggeration. No fear tactics.
            This is educational, not legal advice.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Index;
