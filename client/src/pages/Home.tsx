import { useMemo, useState } from "react";
import {
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronLeft,
  Clipboard,
  ExternalLink,
  FileText,
  LockKeyhole,
  Mail,
  RefreshCcw,
  Send,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Terminal,
  TriangleAlert,
  X,
  Zap,
} from "lucide-react";
import { toast } from "sonner";
import { BAN_PROFILES, STATUS_CHECK_OPTIONS, type AppealCase, type BanType, type StatusCheckId, createAppealDraft, createNextStepSummary, createReviewEmailLink, getBanProfile, getStatusCheckResult, normalizePhoneNumber, validateAppealCase } from "@/lib/appeal";
import WelcomeScreen from "@/components/WelcomeScreen";

const initialCase: AppealCase = {
  phoneNumber: "",
  incidentType: "",
  occurredWhen: "",
  details: "",
  isAccountOwner: false,
  informationAccurate: false,
  understandsLimits: false,
};

const steps = ["Account", "Context", "Authorization", "Draft"];

function HudCorners() {
  return <span aria-hidden="true" className="hud-corners" />;
}

export default function Home() {
  const [welcomeVisible, setWelcomeVisible] = useState(true);
  const [activeStep, setActiveStep] = useState(1);
  const [statusCheck, setStatusCheck] = useState<StatusCheckId | "">("");
  const [caseData, setCaseData] = useState<AppealCase>(initialCase);
  const [draft, setDraft] = useState("");
  const [errors, setErrors] = useState<Partial<Record<keyof AppealCase, string>>>({});
  const [handoffOpen, setHandoffOpen] = useState(false);

  const progress = `${(activeStep / steps.length) * 100}%`;
  const authorizationComplete = caseData.isAccountOwner && caseData.informationAccurate && caseData.understandsLimits;
  const characterCount = useMemo(() => caseData.details.trim().length, [caseData.details]);
  const banProfile = getBanProfile(caseData.incidentType);
  const requiresCaseDetails = banProfile?.requiresCaseDetails ?? false;
  const statusResult = getStatusCheckResult(statusCheck);

  const updateField = <K extends keyof AppealCase>(field: K, value: AppealCase[K]) => {
    setCaseData((previous) => ({ ...previous, [field]: value }));
    setErrors((previous) => ({ ...previous, [field]: undefined, understandsLimits: field === "isAccountOwner" || field === "informationAccurate" || field === "understandsLimits" ? undefined : previous.understandsLimits }));
  };

  const validateStep = (step: number) => {
    const allErrors = validateAppealCase(caseData);
    const required = step === 1 ? (requiresCaseDetails ? ["phoneNumber", "incidentType"] : ["incidentType"]) : step === 2 && requiresCaseDetails ? ["occurredWhen", "details"] : step === 3 ? ["understandsLimits"] : [];
    const stepErrors = Object.fromEntries(Object.entries(allErrors).filter(([key]) => required.includes(key))) as Partial<Record<keyof AppealCase, string>>;
    setErrors(stepErrors);
    return Object.keys(stepErrors).length === 0;
  };

  const goNext = () => {
    if (!validateStep(activeStep)) return;
    setActiveStep((current) => current === 1 && !requiresCaseDetails ? 3 : Math.min(current + 1, 4));
  };

  const createDraft = () => {
    const allErrors = validateAppealCase(caseData);
    setErrors(allErrors);
    if (Object.keys(allErrors).length > 0) {
      toast.error("Complete the required fields before generating a draft.");
      return;
    }
    const output = banProfile?.canPrepareReview ? createAppealDraft(caseData) : createNextStepSummary(caseData);
    setDraft(output);
    setActiveStep(4);
    toast.success(banProfile?.canPrepareReview ? "Your local support-request draft is ready." : "Your category-specific official next steps are ready.");
  };

  const copyDraft = async () => {
    try {
      await navigator.clipboard.writeText(draft);
      toast.success("Draft copied to your clipboard.");
    } catch {
      toast.error("Copy was blocked. Select the draft and copy it manually.");
    }
  };

  const resetCase = () => {
    setCaseData(initialCase);
    setErrors({});
    setDraft("");
    setActiveStep(1);
    toast.message("Local case details cleared.");
  };

  const openReviewEmail = () => {
    if (!draft || !banProfile?.canPrepareReview) return;
    window.location.href = createReviewEmailLink(draft, banProfile.shortLabel);
    toast.message("A local email draft has been opened. Add a recipient only from an official WhatsApp source.");
  };

  const openOfficialGuidance = () => {
    const url = banProfile?.helpUrl ?? "https://faq.whatsapp.com/";
    const opened = window.open(url, "_blank", "noopener,noreferrer");
    if (!opened) {
      toast.error("Your browser blocked the new tab. Please use the official guidance link directly.");
    }
    setHandoffOpen(false);
  };

  const useMatchedStatus = () => {
    if (!statusResult?.profile) return;
    updateField("incidentType", statusResult.profile.id);
    setActiveStep(1);
    document.getElementById("builder")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <>
      <main className="min-h-screen overflow-hidden bg-[#030308] text-[#f7f7ff] selection:bg-[#ff2fb3] selection:text-black">
      <div className="cyber-grid" aria-hidden="true" />
      <div className="scanline-overlay" aria-hidden="true" />

      <header className="relative z-10 border-b border-[#e5e5ff]/10 bg-[#030308]/75 backdrop-blur-xl">
        <nav className="container flex min-h-20 items-center justify-between gap-4" aria-label="Main navigation">
          <a href="#top" className="group flex items-center gap-3 rounded-sm focus:outline-none focus:ring-2 focus:ring-[#20e3ff] focus:ring-offset-4 focus:ring-offset-[#030308]">
            <span className="brand-mark"><Zap size={18} strokeWidth={2.8} /></span>
            <span>
              <span className="font-display block text-sm font-extrabold tracking-[0.18em] text-white">BLAZE TECH</span>
              <span className="block text-[9px] font-bold tracking-[0.2em] text-[#20e3ff]">APPEAL ASSISTANT</span>
            </span>
          </a>
          <div className="hidden items-center gap-7 text-xs font-semibold tracking-[0.14em] text-[#c0c4db] md:flex">
            <a className="nav-link" href="#checker">CHECK STATUS</a>
            <a className="nav-link" href="#builder">BUILD REQUEST</a>
            <a className="nav-link" href="#recovery">RECOVERY GUIDE</a>
            <a className="nav-link" href="#safety">SAFETY</a>
          </div>
          <a href="#checker" className="neon-button neon-button-small"><Sparkles size={14} /> CHECK STATUS</a>
        </nav>
      </header>

      <section id="top" className="relative z-10">
        <div className="container grid gap-12 pb-14 pt-14 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:pb-20 lg:pt-24">
          <div className="relative">
            <div className="eyebrow"><span className="status-pip" /> SECURE, LOCAL-FIRST WORKFLOW</div>
            <h1 className="font-display mt-6 max-w-4xl text-5xl font-black leading-[0.92] tracking-[-0.055em] sm:text-6xl lg:text-7xl">
              CLARIFY THE CASE.<br />
              <span className="neon-text">REQUEST A REVIEW.</span>
            </h1>
            <p className="mt-7 max-w-xl text-base leading-7 text-[#b7b9ce] sm:text-lg">
              Blaze Tech helps account holders prepare a concise, policy-aligned support request and follow legitimate recovery steps. It never bypasses enforcement, automates appeals, or promises a reversal.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <a href="#checker" className="neon-button"><FileText size={17} /> CHECK MY STATUS <ArrowRight size={17} /></a>
              <a href="#safety" className="quiet-button"><LockKeyhole size={16} /> PRIVACY FIRST</a>
            </div>
            <div className="mt-10 grid max-w-2xl grid-cols-1 gap-3 sm:grid-cols-3">
              {[{ icon: ShieldCheck, label: "No credentials", value: "requested" }, { icon: Terminal, label: "Drafts", value: "stay local" }, { icon: Zap, label: "Process", value: "guided" }].map(({ icon: Icon, label, value }) => (
                <div className="metric-card" key={label}><Icon size={18} /><span><strong>{value}</strong>{label}</span></div>
              ))}
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-lg">
            <div className="signal-orb signal-orb-cyan" aria-hidden="true" />
            <div className="signal-orb signal-orb-pink" aria-hidden="true" />
            {welcomeVisible && <WelcomeScreen onComplete={() => setWelcomeVisible(false)} />}
            <div className="system-card hero-system-card">
              <HudCorners />
              <div className="flex items-start justify-between gap-4">
                <div><p className="micro-label">SYSTEM STATUS</p><p className="font-display mt-1 text-xl font-bold tracking-tight text-white">APPEAL PROTOCOL</p></div>
                <span className="status-chip">READY</span>
              </div>
              <div className="mt-8 space-y-4">
                {["Authorization check", "Factual context", "Support-ready draft"].map((item, index) => (
                  <div className="signal-row" key={item}>
                    <span className="signal-index">0{index + 1}</span><span>{item}</span><span className="signal-line" /><Check size={16} className="text-[#20e3ff]" />
                  </div>
                ))}
              </div>
              <div className="mt-7 border-t border-white/10 pt-5 text-xs leading-5 text-[#a9adc5]">
                No login data. No verification codes. No auto-submissions.
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="checker" className="relative z-10 border-y border-white/10 bg-[#05050f]/85 py-14 sm:py-20">
        <div className="container grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <div><div className="eyebrow">LOCAL STATUS CHECKER</div><h2 className="font-display mt-4 text-4xl font-black tracking-[-0.05em] text-white">MATCH WHAT YOU SEE.</h2><p className="mt-5 max-w-md text-base leading-7 text-[#afb1c9]">Select the exact in-app message or your own observed account state. This checker does not connect to WhatsApp, query any phone number, or access your account.</p><div className="checker-boundary mt-7"><ShieldCheck size={18} /><p><strong>Private by design:</strong> this is a local message-to-guidance matcher, not an account lookup tool.</p></div></div>
          <div className="system-card status-checker-card"><HudCorners /><fieldset className="status-checker-fieldset"><legend>What does WhatsApp show on the affected account?</legend><p>Choose only an observation you can see yourself in the official app. Do not enter a number, password, or verification code.</p><div className="status-check-options">{STATUS_CHECK_OPTIONS.map((option) => <label className={`status-check-option ${statusCheck === option.id ? "is-selected" : ""}`} key={option.id}><input type="radio" name="status-check" checked={statusCheck === option.id} onChange={() => setStatusCheck(option.id)} /><span className="status-check-radio" /><span><strong>{option.label}</strong><small>{option.detail}</small></span></label>)}</div></fieldset>{statusResult && <aside className={`status-check-result ${statusResult.isActiveObservation ? "is-active" : ""}`} aria-live="polite"><div><span className="intel-kicker">{statusResult.isActiveObservation ? "LOCAL STATUS RESULT" : "MATCHED OFFICIAL PATH"}</span><h3>{statusResult.title}</h3><p>{statusResult.summary}</p></div>{statusResult.profile ? <div className="status-result-actions"><a className="quiet-button" href={statusResult.profile.helpUrl} target="_blank" rel="noreferrer">OFFICIAL GUIDANCE <ExternalLink size={15} /></a><button type="button" onClick={useMatchedStatus} className="neon-button">USE IN BUILDER <ArrowRight size={15} /></button></div> : <a className="quiet-button mt-5" href="https://faq.whatsapp.com/" target="_blank" rel="noreferrer">OPEN HELP CENTER <ExternalLink size={15} /></a>}</aside>}</div>
        </div>
      </section>

      <section id="builder" className="relative z-10 border-y border-white/10 bg-[#060612]/75 py-14 sm:py-20">
        <div className="container">
          <div className="mx-auto max-w-3xl text-center">
            <div className="eyebrow justify-center">GUIDED CASE BUILDER</div>
            <h2 className="font-display mt-4 text-3xl font-black tracking-[-0.04em] text-white sm:text-4xl">BUILD A LEGITIMATE REVIEW REQUEST</h2>
            <p className="mt-4 text-sm leading-6 text-[#aaadc4] sm:text-base">Only the details a support team needs. Your inputs remain in this browser tab and are cleared when you reset or leave the page.</p>
          </div>

          <div className="mx-auto mt-10 max-w-4xl">
            <div className="progress-rail" aria-label={`Step ${activeStep} of 4`}>
              <div className="progress-fill" style={{ width: progress }} />
              {steps.map((step, index) => {
                const stepNumber = index + 1;
                const isCurrent = stepNumber === activeStep;
                const isComplete = stepNumber < activeStep;
                return <div key={step} className={`progress-step ${isCurrent ? "is-current" : ""} ${isComplete ? "is-complete" : ""}`}><span>{isComplete ? <Check size={14} /> : `0${stepNumber}`}</span><p>{step}</p></div>;
              })}
            </div>

            <div className="system-card mt-9">
              <HudCorners />
              {activeStep === 1 && <section aria-labelledby="account-step-title">
                <div className="form-title"><span className="form-number">01</span><div><p className="micro-label">ESSENTIAL ACCOUNT DATA</p><h3 id="account-step-title">Identify the affected account</h3></div></div>
                <div className="mt-8 grid gap-6 md:grid-cols-2">
                  <label className="field-group"><span>WhatsApp number {requiresCaseDetails ? <em>required</em> : <em>optional</em>}</span><input inputMode="tel" autoComplete="tel" placeholder="+1 555 010 2020" value={caseData.phoneNumber} onChange={(event) => updateField("phoneNumber", normalizePhoneNumber(event.target.value))} aria-invalid={Boolean(errors.phoneNumber)} aria-describedby={errors.phoneNumber ? "phone-error" : undefined} />{errors.phoneNumber && <small id="phone-error" className="field-error">{errors.phoneNumber}</small>}<small>{requiresCaseDetails ? "International format only. Do not enter a verification code." : "This category does not require a number for local guidance."}</small></label>
                  <div className="field-group"><span>Workflow fit</span><div className="workflow-readout"><span className={banProfile?.canPrepareReview ? "readout-status is-review" : "readout-status"}>{banProfile?.canPrepareReview ? "REVIEW MAY BE AVAILABLE" : "GUIDANCE ONLY"}</span><small>{banProfile ? banProfile.actionLabel : "Choose the exact in-app message below."}</small></div></div>
                </div>
                <fieldset className="ban-type-fieldset mt-7" aria-describedby={errors.incidentType ? "ban-type-error" : "ban-type-note"}>
                  <legend>Which in-app message or account status best matches? <em>required</em></legend>
                  <p id="ban-type-note">Select the closest status you actually see. Blaze Tech uses this only to show the matching official next step; it cannot diagnose or remove a ban.</p>
                  <div className="ban-type-grid">{BAN_PROFILES.map((profile) => <label className={`ban-type-card ${caseData.incidentType === profile.id ? "is-selected" : ""}`} key={profile.id}><input type="radio" name="ban-type" value={profile.id} checked={caseData.incidentType === profile.id} onChange={() => updateField("incidentType", profile.id as BanType)} /><span className="ban-type-radio" /><span><strong>{profile.shortLabel}</strong><small>{profile.description}</small></span>{profile.canPrepareReview && <i>REVIEW</i>}</label>)}</div>
                  {errors.incidentType && <small id="ban-type-error" className="field-error">{errors.incidentType}</small>}
                </fieldset>
                {banProfile && <aside className="ban-profile-intel mt-7"><span className="intel-kicker">MATCHED OFFICIAL PATH</span><div><div><h4>{banProfile.actionLabel}</h4><p>{banProfile.actionSummary}</p></div><a className="quiet-button" href={banProfile.helpUrl} target="_blank" rel="noreferrer">OPEN GUIDANCE <ExternalLink size={15} /></a></div></aside>}
                <div className="form-actions"><span>Step 1 of 3</span><button type="button" onClick={goNext} className="neon-button">CONTINUE <ArrowRight size={16} /></button></div>
              </section>}

              {activeStep === 2 && <section aria-labelledby="context-step-title">
                <div className="form-title"><span className="form-number">02</span><div><p className="micro-label">FACTUAL CONTEXT</p><h3 id="context-step-title">Describe the issue without secrets</h3></div></div>
                {requiresCaseDetails ? <><div className="mt-8 grid gap-6">
                  <label className="field-group"><span>When did this begin? <em>required</em></span><input placeholder="e.g., 12 August 2026 or last week" value={caseData.occurredWhen} onChange={(event) => updateField("occurredWhen", event.target.value)} aria-invalid={Boolean(errors.occurredWhen)} />{errors.occurredWhen && <small className="field-error">{errors.occurredWhen}</small>}</label>
                  <label className="field-group"><span>Brief factual summary <em>required</em></span><textarea maxLength={800} rows={6} placeholder="Explain what happened, when, and any relevant account context. Do not include passwords, codes, or private account secrets." value={caseData.details} onChange={(event) => updateField("details", event.target.value)} aria-invalid={Boolean(errors.details)} aria-describedby="details-note" />{errors.details && <small className="field-error">{errors.details}</small>}<small id="details-note" className="flex justify-between gap-4"><span>No credentials, OTPs, screenshots, or verification codes.</span><span>{characterCount}/800</span></small></label>
                </div><div className="form-actions"><button type="button" onClick={() => setActiveStep(1)} className="back-button"><ChevronLeft size={16} /> BACK</button><button type="button" onClick={goNext} className="neon-button">CONTINUE <ArrowRight size={16} /></button></div></> : <><div className="category-guidance-panel mt-8"><ShieldCheck size={22} /><div><p className="micro-label">NO CASE NARRATIVE REQUIRED</p><h4>{banProfile?.actionLabel}</h4><p>{banProfile?.actionSummary}</p><ol>{banProfile?.checklist.map((item, index) => <li key={item}><span>0{index + 1}</span>{item}</li>)}</ol></div></div><div className="form-actions"><button type="button" onClick={() => setActiveStep(1)} className="back-button"><ChevronLeft size={16} /> CHANGE STATUS</button><button type="button" onClick={goNext} className="neon-button">CONTINUE <ArrowRight size={16} /></button></div></>}
              </section>}

              {activeStep === 3 && <section aria-labelledby="authorization-step-title">
                <div className="form-title"><span className="form-number">03</span><div><p className="micro-label">AUTHORIZATION GATE</p><h3 id="authorization-step-title">Confirm responsible use</h3></div></div>
                <div className="mt-8 space-y-3">
                  {[
                    ["isAccountOwner", "I am the account holder or I have explicit authority to request support for this number."],
                    ["informationAccurate", "The information I provided is accurate to the best of my knowledge and does not misrepresent the situation."],
                    ["understandsLimits", "I understand this tool cannot bypass bans, file a request automatically, or guarantee any account decision."],
                  ].map(([field, label]) => <label className="consent-row" key={field}><input type="checkbox" checked={caseData[field as keyof AppealCase] as boolean} onChange={(event) => updateField(field as keyof AppealCase, event.target.checked as never)} /><span className="custom-check"><Check size={14} /></span><span>{label}</span></label>)}
                </div>
                {errors.understandsLimits && <p className="field-error mt-4">{errors.understandsLimits}</p>}
                <div className="privacy-notice mt-8"><LockKeyhole size={18} /><p><strong>Privacy safeguard:</strong> the appeal draft is generated locally in your browser. Blaze Tech does not ask for account passwords, verification codes, backup files, or access to your account.</p></div>
                <div className="form-actions"><button type="button" onClick={() => setActiveStep(requiresCaseDetails ? 2 : 1)} className="back-button"><ChevronLeft size={16} /> BACK</button><button type="button" onClick={createDraft} disabled={!authorizationComplete} className="neon-button disabled:cursor-not-allowed disabled:opacity-40">{banProfile?.canPrepareReview ? "GENERATE DRAFT" : "SHOW NEXT STEPS"} <Sparkles size={16} /></button></div>
              </section>}

              {activeStep === 4 && <section aria-labelledby="draft-step-title">
                <div className="form-title"><span className="form-number">04</span><div><p className="micro-label">LOCAL DRAFT OUTPUT</p><h3 id="draft-step-title">Review before you contact support</h3></div></div>
                {draft ? <><p className="mt-5 text-sm leading-6 text-[#afb1c9]">{banProfile?.canPrepareReview ? "Review the draft for accuracy, then personally submit it only through the in-app review route or official support path available for your account. Blaze Tech cannot send it or affect the outcome." : "This matched official workflow is based on the category you selected. Follow the listed steps and official documentation rather than pursuing third-party removal services."}</p><pre className="draft-output mt-7 whitespace-pre-wrap">{draft}</pre>{banProfile?.canPrepareReview && <div className="handoff-note"><ShieldCheck size={17} /><p><strong>Submission stays in your control.</strong> WhatsApp’s published guidance says outside contact does not expedite its review. Blaze Tech opens official guidance or an unaddressed email draft only after you choose an action.</p></div>}<div className="form-actions flex-wrap"><button type="button" onClick={() => setActiveStep(3)} className="back-button"><ChevronLeft size={16} /> EDIT STATUS</button><div className="flex flex-wrap gap-3"><button type="button" onClick={copyDraft} className="quiet-button"><Clipboard size={16} /> COPY {banProfile?.canPrepareReview ? "DRAFT" : "STEPS"}</button>{banProfile?.canPrepareReview && <button type="button" onClick={openReviewEmail} className="quiet-button"><Mail size={16} /> OPEN EMAIL DRAFT</button>}<button type="button" onClick={() => setHandoffOpen(true)} className="neon-button">OFFICIAL GUIDANCE <ExternalLink size={15} /></button></div></div></> : <div className="empty-draft"><TriangleAlert size={24} /><p>No guidance is available yet. Complete the authorization step to continue.</p><button type="button" onClick={() => setActiveStep(3)} className="quiet-button">RETURN TO AUTHORIZATION</button></div>}
              </section>}
            </div>
            <button className="reset-link" type="button" onClick={resetCase}><RefreshCcw size={14} /> Clear all local case data</button>
          </div>
        </div>
      </section>

      <section id="recovery" className="relative z-10 py-16 sm:py-24">
        <div className="container grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
          <div><div className="eyebrow">OFFICIAL NEXT-STEP GUIDE</div><h2 className="font-display mt-4 text-4xl font-black tracking-[-0.05em] text-white">{banProfile ? banProfile.shortLabel.toUpperCase() : "CHOOSE THE EXACT STATUS."}</h2><p className="mt-5 max-w-md text-base leading-7 text-[#afb1c9]">{banProfile ? banProfile.actionSummary : "Choose the closest in-app message in the case builder. Each category shows an official, practical recovery route without promises or shortcuts."}</p><a href={banProfile?.helpUrl ?? "https://faq.whatsapp.com/"} target="_blank" rel="noreferrer" className="quiet-button mt-7">OPEN OFFICIAL GUIDANCE <ExternalLink size={16} /></a></div>
          <ol className="recovery-list">{(banProfile?.checklist ?? ["Open WhatsApp and identify the exact in-app account-status message.", "Choose the closest category in the guided case builder above.", "Use the official guidance linked for that category.", "Avoid any service that claims it can remove bans or needs account secrets."]).map((step, index) => <li key={step}><span>0{index + 1}</span><p>{step}</p><CheckCircle2 size={19} /></li>)}</ol>
        </div>
      </section>

      <section id="safety" className="relative z-10 border-t border-white/10 bg-[#070711] py-16 sm:py-20">
        <div className="container">
          <div className="grid gap-5 md:grid-cols-3">
            <article className="safety-card"><ShieldAlert size={24} /><h3>NO BYPASSING</h3><p>This assistant does not evade bans, manipulate WhatsApp systems, or automate requests.</p></article>
            <article className="safety-card"><LockKeyhole size={24} /><h3>NO SECRETS</h3><p>Never share passwords, backup codes, verification codes, or device access with any recovery service.</p></article>
            <article className="safety-card"><ShieldCheck size={24} /><h3>NO GUARANTEES</h3><p>Only WhatsApp can assess an account decision. This tool only helps organize a legitimate request.</p></article>
          </div>
          <div className="footer-line"><span>BLAZE TECH / 2026</span><span>LOCAL DRAFTING · HUMAN REVIEW · RESPONSIBLE USE</span></div>
        </div>
      </section>
      </main>
      {handoffOpen && <div className="handoff-dialog-backdrop" role="presentation"><section className="handoff-dialog" role="dialog" aria-modal="true" aria-labelledby="handoff-title" aria-describedby="handoff-description"><button type="button" className="dialog-close" onClick={() => setHandoffOpen(false)} aria-label="Close official support handoff"><X size={18} /></button><span className="intel-kicker">USER-CONFIRMED HANDOFF</span><h2 id="handoff-title">OPEN OFFICIAL WHATSAPP GUIDANCE</h2><p id="handoff-description">This opens the official guidance for your selected account status in a new tab. It will not send your draft, submit an appeal, or guarantee that WhatsApp reviews the account.</p><div className="handoff-dialog-actions"><button type="button" className="quiet-button" onClick={() => setHandoffOpen(false)}>CANCEL</button><button type="button" className="neon-button" onClick={openOfficialGuidance}>I UNDERSTAND — CONTINUE <Send size={15} /></button></div></section></div>}
    </>
  );
}
