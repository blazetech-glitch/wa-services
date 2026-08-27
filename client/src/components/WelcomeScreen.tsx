import { useEffect, useState } from "react";
import { SkipForward, Zap } from "lucide-react";

type WelcomeScreenProps = {
  onComplete: () => void;
};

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
    const timer = window.setTimeout(onComplete, reducedMotion ? 180 : 1450);
    return () => window.clearTimeout(timer);
  }, [onComplete, reducedMotion]);

  return (
    <section className={`welcome-loader ${reducedMotion ? "welcome-loader-static" : ""}`} aria-label="Opening Blaze Tech workspace" aria-live="polite">
      <div className="classic-loader-card">
        <div className="classic-loader-ring" aria-hidden="true"><span /><div><Zap size={25} strokeWidth={2.7} /></div></div>
        <p className="classic-loader-brand">BLAZE TECH</p>
        <p className="classic-loader-copy">INITIALIZING WORKSPACE</p>
        <div className="classic-loader-dots" aria-hidden="true"><i /><i /><i /></div>
        <button className="classic-loader-skip" type="button" onClick={onComplete}><SkipForward size={14} /> {reducedMotion ? "CONTINUE" : "SKIP"}</button>
      </div>
    </section>
  );
}
