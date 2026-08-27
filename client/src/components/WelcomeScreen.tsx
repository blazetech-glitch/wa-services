import { useEffect, useState } from "react";
import { Check, ChevronRight, EyeOff, ScanSearch, ShieldCheck, SkipForward, Sparkles, Zap } from "lucide-react";

type WelcomeScreenProps = {
  onComplete: () => void;
};

const initializationSteps = [
  { icon: ShieldCheck, label: "Privacy guard", description: "LOCAL-ONLY CASE DATA" },
  { icon: ScanSearch, label: "Policy alignment", description: "RESPONSIBLE WORKFLOW" },
  { icon: EyeOff, label: "Secret filter", description: "NO CREDENTIALS REQUESTED" },
  { icon: Sparkles, label: "Draft workspace", description: "REVIEW CHANNEL READY" },
];

export default function WelcomeScreen({ onComplete }: WelcomeScreenProps) {
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setReducedMotion(query.matches);
    updatePreference();
    query.addEventListener("change", updatePreference);
    return () => query.removeEventListener("change", updatePreference);
  }, []);

  useEffect(() => {
    if (reducedMotion) return;
    const timer = window.setTimeout(onComplete, 4400);
    return () => window.clearTimeout(timer);
  }, [onComplete, reducedMotion]);

  return (
    <section className={`welcome-screen ${reducedMotion ? "welcome-static" : ""}`} aria-labelledby="welcome-title">
      <div className="welcome-grid" aria-hidden="true" />
      <div className="welcome-scan" aria-hidden="true" />

      <button className="welcome-skip" type="button" onClick={onComplete}>
        <SkipForward size={15} /> {reducedMotion ? "ENTER WORKSPACE" : "SKIP INTRO"}
      </button>

      <div className="welcome-shell">
        <div className="welcome-brand">
          <span className="welcome-mark"><Zap size={31} strokeWidth={2.7} /></span>
          <p className="welcome-eyebrow">BLAZE TECH // SECURE CASE LAB</p>
        </div>

        <div className="welcome-heading">
          <p className="welcome-kicker">WELCOME TO THE</p>
          <h1 id="welcome-title">APPEAL <span>PROTOCOL</span></h1>
          <p className="welcome-intro">A guided, legitimate route for preparing a support-review request — with your privacy in focus.</p>
        </div>

        <div className="initialization-console" role="status" aria-live="polite" aria-label={reducedMotion ? "Workspace ready" : "Initializing secure appeal workspace"}>
          <div className="console-header"><span>INITIALIZING SECURE WORKSPACE</span><span>{reducedMotion ? "READY" : "00:04"}</span></div>
          <div className="console-progress"><span /></div>
          <div className="console-steps">
            {initializationSteps.map(({ icon: Icon, label, description }, index) => (
              <div className="boot-step" key={label} style={{ animationDelay: reducedMotion ? "0ms" : `${520 + index * 620}ms` }}>
                <span className="boot-icon"><Icon size={17} /></span>
                <span className="boot-copy"><strong>{label}</strong><small>{description}</small></span>
                <span className="boot-complete"><Check size={15} /></span>
              </div>
            ))}
          </div>
          <div className="console-footer"><span><i /> SYSTEM INTEGRITY: VERIFIED</span><span>v1.0.0</span></div>
        </div>

        <div className="welcome-boundary"><span>BUILT FOR RESPONSIBLE RECOVERY</span><span>NO BYPASSING · NO AUTOMATION · NO GUARANTEES</span></div>

        <button className="welcome-enter" type="button" onClick={onComplete}>
          ENTER SECURE WORKSPACE <ChevronRight size={18} />
        </button>
      </div>
    </section>
  );
}
