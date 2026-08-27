export type AppealCase = {
  phoneNumber: string;
  incidentType: string;
  occurredWhen: string;
  details: string;
  isAccountOwner: boolean;
  informationAccurate: boolean;
  understandsLimits: boolean;
};

const restrictedDataPattern = /\b(password|passcode|verification\s*code|security\s*code|one[-\s]?time\s*(password|code)|\botp\b|2fa\s*code|recovery\s*code)\b/i;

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
  const phoneNumber = normalizePhoneNumber(input.phoneNumber);

  if (!isPhoneNumberPlausible(phoneNumber)) {
    errors.phoneNumber = "Enter the affected number in international format, beginning with +.";
  }
  if (!input.incidentType) {
    errors.incidentType = "Choose the closest account status.";
  }
  if (!input.occurredWhen) {
    errors.occurredWhen = "Add an approximate date or timeframe.";
  }
  if (input.details.trim().length < 24) {
    errors.details = "Share a concise factual summary of at least 24 characters.";
  } else if (containsRestrictedData(input.details)) {
    errors.details = "For your protection, remove passwords, verification codes, and other account secrets.";
  }
  if (!input.isAccountOwner || !input.informationAccurate || !input.understandsLimits) {
    errors.understandsLimits = "Confirm all three authorization and safety statements before continuing.";
  }

  return errors;
}

export function createAppealDraft(input: AppealCase) {
  const errors = validateAppealCase(input);
  if (Object.keys(errors).length > 0) {
    throw new Error("Appeal case is incomplete or contains restricted data.");
  }

  const phoneNumber = normalizePhoneNumber(input.phoneNumber);
  const status = input.incidentType === "other" ? "account access restriction" : input.incidentType;
  const cleanDetails = input.details.trim().replace(/\s+/g, " ");

  return `Subject: Request for review of WhatsApp account ${phoneNumber}\n\nHello WhatsApp Support,\n\nI am the authorized owner of the WhatsApp account registered to ${phoneNumber}. I am requesting a review of a ${status} affecting this account.\n\nThe issue began around: ${input.occurredWhen.trim()}.\n\nBrief factual context: ${cleanDetails}\n\nI understand that WhatsApp must enforce its Terms of Service and policies. I have reviewed the applicable guidance and will take steps to prevent future policy violations. Please let me know if any additional legitimate information is needed to review this request.\n\nThank you for your time.\n\nSincerely,\nThe authorized account holder`;
}
