import { describe, expect, it } from "vitest";
import { createAppealDraft, createNextStepSummary, createReviewEmailLink, getBanProfile, getStatusCheckResult, validateAppealCase } from "./appeal";

const validCase = {
  phoneNumber: "+1 555 010 2020",
  incidentType: "review-available" as const,
  occurredWhen: "12 August 2026",
  details: "My account was restricted unexpectedly after normal personal messaging activity.",
  isAccountOwner: true,
  informationAccurate: true,
  understandsLimits: true,
};

describe("appeal drafting safeguards and ban categories", () => {
  it("creates a factual review request only for an in-app review-eligible case", () => {
    const draft = createAppealDraft(validCase);

    expect(draft).toContain("Request for review");
    expect(draft).toContain("+1 555 010 2020");
    expect(draft).toContain("Request review appears");
  });

  it("does not accept secrets or verification codes in an appeal narrative", () => {
    const errors = validateAppealCase({ ...validCase, details: "My verification code is 123456 and I need help immediately." });

    expect(errors.details).toContain("remove passwords");
    expect(() => createAppealDraft({ ...validCase, details: "My password is a private secret value." })).toThrow("restricted data");
  });

  it("provides official next steps instead of a review draft for restricted accounts", () => {
    const restrictedCase = { ...validCase, incidentType: "restricted-account" as const, phoneNumber: "", occurredWhen: "", details: "" };
    const summary = createNextStepSummary(restrictedCase);

    expect(getBanProfile("restricted-account")?.canPrepareReview).toBe(false);
    expect(summary).toContain("Wait for the restriction to expire");
    expect(() => createAppealDraft(restrictedCase)).toThrow("does not support");
  });

  it("requires account-holder authorization even when only guidance is appropriate", () => {
    const errors = validateAppealCase({ ...validCase, incidentType: "temporary-ban", phoneNumber: "", occurredWhen: "", details: "", isAccountOwner: false });
    expect(errors.understandsLimits).toContain("Confirm all three");
  });

  it("classifies the user-selected in-app status locally without claiming to probe an account", () => {
    const activeResult = getStatusCheckResult("active");
    const temporaryBanResult = getStatusCheckResult("temporary-ban");

    expect(activeResult?.isActiveObservation).toBe(true);
    expect(activeResult?.summary).toContain("does not contact WhatsApp");
    expect(temporaryBanResult?.profile?.canPrepareReview).toBe(false);
    expect(temporaryBanResult?.summary).toContain("official app");
  });

  it("builds a review-ready email composer link without preselecting an unverified recipient", () => {
    const link = createReviewEmailLink("Hello WhatsApp Support", "Request review available");

    expect(link).toMatch(/^mailto:\?subject=/);
    expect(link).toContain("Hello%20WhatsApp%20Support");
    expect(link).not.toContain("@");
  });
});
