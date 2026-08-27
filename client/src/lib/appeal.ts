export type BanType =
  | "review-available"
  | "temporary-ban"
  | "restricted-account"
  | "unofficial-app"
  | "previous-owner"
  | "business-app-ban"
  | "business-platform"
  | "final-ban"
  | "other";

export type BanProfile = {
  id: BanType;
  label: string;
  shortLabel: string;
  description: string;
  actionLabel: string;
  actionSummary: string;
  helpUrl: string;
  canPrepareReview: boolean;
  requiresCaseDetails: boolean;
  checklist: string[];
};

export type StatusCheckId = "active" | BanType;

export type StatusCheckResult = {
  id: StatusCheckId;
  title: string;
  summary: string;
  profile?: BanProfile;
  isActiveObservation: boolean;
};

export type AppealCase = {
  phoneNumber: string;
  incidentType: BanType | "";
  occurredWhen: string;
  details: string;
  isAccountOwner: boolean;
  informationAccurate: boolean;
  understandsLimits: boolean;
};

export const BAN_PROFILES: BanProfile[] = [
  {
    id: "review-available",
    label: "Account banned — Request review appears",
    shortLabel: "Request review available",
    description: "Choose this only if WhatsApp shows an in-app Request review option for this number.",
    actionLabel: "Prepare one in-app review request",
    actionSummary: "Use the request review option in WhatsApp. The draft below is for you to review and paste only where WhatsApp asks for it.",
    helpUrl: "https://faq.whatsapp.com/465883178708358",
    canPrepareReview: true,
    requiresCaseDetails: true,
    checklist: ["Open WhatsApp on the affected number and choose Request review, if the option is shown.", "Submit one concise, factual explanation through the in-app review flow.", "Check the status in WhatsApp and wait for the platform decision; repeated contact does not expedite it.", "Review the Terms of Service before resuming activity."],
  },
  {
    id: "temporary-ban",
    label: "Temporarily banned",
    shortLabel: "Temporary ban",
    description: "Use this for the in-app “Temporarily banned” message or a countdown-style temporary restriction.",
    actionLabel: "Correct the issue and wait for the timer",
    actionSummary: "No review draft is recommended for this status. Use only the official app, stop any scraping or automation activity, and wait for the allocated time to pass.",
    helpUrl: "https://faq.whatsapp.com/1848531392146538",
    canPrepareReview: false,
    requiresCaseDetails: false,
    checklist: ["Stop using any unofficial WhatsApp app, unsupported device setup, or information-harvesting workflow.", "Install or update the official WhatsApp or WhatsApp Business app from an official app store.", "Wait for the in-app timer or notification rather than sending repeated requests.", "Avoid automated, bulk, or spam-like activity after access is restored."],
  },
  {
    id: "restricted-account",
    label: "Account restricted right now",
    shortLabel: "Account restriction",
    description: "Use this for “Your account is restricted right now” or “may be restricted soon.”",
    actionLabel: "Wait for the restriction to expire",
    actionSummary: "WhatsApp states that an account restriction ends automatically after the allocated time. No support-request draft is recommended for this status.",
    helpUrl: "https://faq.whatsapp.com/717472490411581",
    canPrepareReview: false,
    requiresCaseDetails: false,
    checklist: ["Use the app’s New Chat flow with a contact you have not messaged before to view remaining restriction time, if available.", "Continue only permitted conversations with existing contacts while you wait.", "Do not start chats with new contacts, create groups, add group members, or use linked devices until access is restored.", "Stop any bulk, automated, or spam-like messaging behavior."],
  },
  {
    id: "unofficial-app",
    label: "Ban or warning related to an unofficial app",
    shortLabel: "Unofficial app",
    description: "Use this when the notice refers to an unauthorized, modified, or unsupported WhatsApp app or device.",
    actionLabel: "Move to the official app",
    actionSummary: "Uninstall the unofficial app and use the official WhatsApp or WhatsApp Business app. This tool will not create a workaround or a bypass request.",
    helpUrl: "https://faq.whatsapp.com/1064395290901991",
    canPrepareReview: false,
    requiresCaseDetails: false,
    checklist: ["Uninstall the unofficial or modified WhatsApp app.", "Download the official WhatsApp or WhatsApp Business app from the official website or app store.", "Use a supported device and app version before attempting to sign in again.", "Review WhatsApp’s acceptable-use requirements and do not attempt to circumvent the restriction."],
  },
  {
    id: "previous-owner",
    label: "Newly acquired number appears banned",
    shortLabel: "Previously owned number",
    description: "Use this if you recently received the phone number and believe a previous owner’s activity caused the ban.",
    actionLabel: "Request an in-app review as the new owner",
    actionSummary: "Use the in-app Request review option if it appears. The draft will identify you as the current authorized holder without including any verification code.",
    helpUrl: "https://faq.whatsapp.com/857670441897710",
    canPrepareReview: true,
    requiresCaseDetails: true,
    checklist: ["Open WhatsApp and use Request review if that option is shown.", "State only that you are the current authorized holder of a newly acquired number and give concise factual context.", "Use a supported device and the official WhatsApp app.", "Wait for WhatsApp’s notification after the review is submitted."],
  },
  {
    id: "business-app-ban",
    label: "WhatsApp Business app account banned",
    shortLabel: "Business app ban",
    description: "Use this for a ban message in the WhatsApp Business app that includes a Request review option.",
    actionLabel: "Request review in WhatsApp Business",
    actionSummary: "Use Request review in the WhatsApp Business app if it appears. Keep the explanation factual and review applicable business messaging and commerce rules.",
    helpUrl: "https://faq.whatsapp.com/723378546580115",
    canPrepareReview: true,
    requiresCaseDetails: true,
    checklist: ["Open the WhatsApp Business app and select Request review if the option is shown.", "Submit one accurate business-context explanation through the in-app review process.", "Review WhatsApp Business Messaging and Meta Commerce policies before any future campaign or product activity.", "Wait for the decision notification in the WhatsApp Business app."],
  },
  {
    id: "business-platform",
    label: "WhatsApp Business Platform policy enforcement",
    shortLabel: "Business Platform enforcement",
    description: "Use this for a Meta/WhatsApp Business Platform account or phone-number policy-enforcement notice.",
    actionLabel: "Use the official Business Platform appeal route",
    actionSummary: "Prepare a factual case summary, then follow the official Meta Business Platform enforcement guidance for the applicable review or appeal route.",
    helpUrl: "https://developers.facebook.com/documentation/business-messaging/whatsapp/policy-enforcement",
    canPrepareReview: true,
    requiresCaseDetails: true,
    checklist: ["Open the official WhatsApp Business Platform policy-enforcement guidance.", "Use the appeal route shown in the relevant business or developer interface, if available.", "Provide only accurate business, policy, and phone-number context; do not upload credentials or secrets.", "Review and correct policy issues before sending additional business messaging."],
  },
  {
    id: "final-ban",
    label: "No Request review option / final ban notice",
    shortLabel: "Final ban notice",
    description: "Use this when the app shows no option to request a review for the banned number.",
    actionLabel: "Do not submit repeat or third-party appeals",
    actionSummary: "WhatsApp states that no Request review option means the ban is final and cannot be appealed. A support draft will not help, and third parties cannot remove the ban.",
    helpUrl: "https://faq.whatsapp.com/465883178708358",
    canPrepareReview: false,
    requiresCaseDetails: false,
    checklist: ["Do not pay or share information with services claiming they can remove the ban.", "Do not attempt to use another person’s account to contact support about this number.", "Do not send repeated contacts in an effort to expedite a decision.", "Review official policy guidance before creating or using any future eligible account."],
  },
  {
    id: "other",
    label: "Another account-access issue",
    shortLabel: "Other account issue",
    description: "Use this if the message does not match the categories above. Do not guess that a review is available.",
    actionLabel: "Identify the exact in-app message first",
    actionSummary: "Open the official Help Center and match the in-app message to the relevant article. A review draft is appropriate only when WhatsApp itself shows a Request review option.",
    helpUrl: "https://faq.whatsapp.com/",
    canPrepareReview: false,
    requiresCaseDetails: false,
    checklist: ["Copy the exact in-app status message for your own reference, but do not share verification codes or passwords.", "Search the official WhatsApp Help Center for that exact message.", "Use Request review only if it is displayed by WhatsApp for the affected number.", "Avoid installing third-party recovery, modified-app, or automation tools."],
  },
];

const restrictedDataPattern = /\b(password|passcode|verification\s*code|security\s*code|one[-\s]?time\s*(password|code)|\botp\b|2fa\s*code|recovery\s*code)\b/i;

export function getBanProfile(incidentType: AppealCase["incidentType"]) {
  return BAN_PROFILES.find((profile) => profile.id === incidentType);
}

export const STATUS_CHECK_OPTIONS: Array<{ id: StatusCheckId; label: string; detail: string }> = [
  { id: "active", label: "My account opens normally and I can message new contacts", detail: "Use this only if there is no account-status warning in WhatsApp." },
  ...BAN_PROFILES.map((profile) => ({ id: profile.id, label: profile.label, detail: profile.description })),
];

export function getStatusCheckResult(statusId: StatusCheckId | ""): StatusCheckResult | undefined {
  if (!statusId) return undefined;
  if (statusId === "active") {
    return {
      id: "active",
      title: "No restriction indicated by your selection",
      summary: "This local checker does not contact WhatsApp or validate a phone number. Based on your own selection, no ban or restriction is indicated. Keep using the official app and follow WhatsApp’s policies.",
      isActiveObservation: true,
    };
  }

  const profile = getBanProfile(statusId);
  if (!profile) return undefined;
  return {
    id: statusId,
    title: profile.shortLabel,
    summary: profile.actionSummary,
    profile,
    isActiveObservation: false,
  };
}

export function containsRestrictedData(value: string) {
  return restrictedDataPattern.test(value);
}

export function normalizePhoneNumber(value: string) {
  return value.replace(/[^\d+\s()-]/g, "").trim();
}

export function isPhoneNumberPlausible(value: string) {
  const digits = value.replace(/\D/g, "");
  return value.startsWith("+") && digits.length >= 7 && digits.length <= 15;
}

export function validateAppealCase(input: AppealCase) {
  const errors: Partial<Record<keyof AppealCase, string>> = {};
  const profile = getBanProfile(input.incidentType);
  const phoneNumber = normalizePhoneNumber(input.phoneNumber);

  if (!profile) {
    errors.incidentType = "Select the in-app account status that best matches your case.";
  }
  if (profile?.requiresCaseDetails) {
    if (!isPhoneNumberPlausible(phoneNumber)) {
      errors.phoneNumber = "Enter the affected number in international format, beginning with +.";
    }
    if (!input.occurredWhen.trim()) {
      errors.occurredWhen = "Add an approximate date or timeframe.";
    }
    if (input.details.trim().length < 24) {
      errors.details = "Share a concise factual summary of at least 24 characters.";
    } else if (containsRestrictedData(input.details)) {
      errors.details = "For your protection, remove passwords, verification codes, and other account secrets.";
    }
  } else if (phoneNumber && !isPhoneNumberPlausible(phoneNumber)) {
    errors.phoneNumber = "If you enter a number, use international format beginning with +.";
  }
  if (!input.isAccountOwner || !input.informationAccurate || !input.understandsLimits) {
    errors.understandsLimits = "Confirm all three authorization and safety statements before continuing.";
  }

  return errors;
}

export function createAppealDraft(input: AppealCase) {
  const errors = validateAppealCase(input);
  const profile = getBanProfile(input.incidentType);
  if (Object.keys(errors).length > 0) {
    throw new Error("Appeal case is incomplete or contains restricted data.");
  }
  if (!profile?.canPrepareReview) {
    throw new Error("This status does not support a prepared review draft.");
  }

  const phoneNumber = normalizePhoneNumber(input.phoneNumber);
  const cleanDetails = input.details.trim().replace(/\s+/g, " ");
  const contextLine = profile.id === "previous-owner"
    ? "I am the current authorized holder of this newly acquired number and believe the account status may relate to activity before I received it."
    : profile.id === "business-app-ban" || profile.id === "business-platform"
      ? "I am the authorized representative for this business account and am requesting a policy-compliant review."
      : "I am the authorized owner of this WhatsApp account and am requesting a review.";

  return `Subject: Request for review of WhatsApp account ${phoneNumber}\n\nHello WhatsApp Support,\n\n${contextLine}\n\nAccount status shown: ${profile.label}.\n\nThe issue began around: ${input.occurredWhen.trim()}.\n\nBrief factual context: ${cleanDetails}\n\nI understand that WhatsApp must enforce its Terms of Service and applicable policies. I have reviewed the relevant guidance and will take steps to prevent future policy violations. Please let me know if any additional legitimate information is needed to review this request.\n\nThank you for your time.\n\nSincerely,\nThe authorized account holder`;
}

export function createNextStepSummary(input: AppealCase) {
  const errors = validateAppealCase(input);
  const profile = getBanProfile(input.incidentType);
  if (Object.keys(errors).length > 0) {
    throw new Error("Confirm authorization and select an account status before continuing.");
  }
  if (!profile) {
    throw new Error("Select a supported account status before continuing.");
  }

  return `Recommended official next step\n\n${profile.actionLabel}\n\n${profile.actionSummary}\n\nChecklist\n${profile.checklist.map((item, index) => `${index + 1}. ${item}`).join("\n")}\n\nOfficial guidance: ${profile.helpUrl}\n\nBlaze Tech cannot bypass or remove a ban, submit a request for you, or guarantee any outcome.`;
}

export function createReviewEmailLink(draft: string, categoryLabel: string) {
  const subject = `Request for review — ${categoryLabel}`;
  const body = `${draft}\n\nNote: I will submit this only through an official WhatsApp support route that is available for my account. I understand that an email draft does not expedite or guarantee a review.`;
  return `mailto:?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
