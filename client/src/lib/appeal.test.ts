import { describe, expect, it } from "vitest";
import { containsRestrictedData, createAppealDraft, validateAppealCase } from "./appeal";

const validCase = {
  phoneNumber: "+1 555 010 2020",
  incidentType: "suspended account",
  occurredWhen: "12 August 2026",
  details: "My account was restricted unexpectedly after normal personal messaging activity.",
  isAccountOwner: true,
  informationAccurate: true,
  understandsLimits: true,
};

describe("appeal draft safeguards", () => {
  it("creates a factual review request for an authorized, complete case", () => {
    const draft = createAppealDraft(validCase);

    expect(draft).toContain("Request for review");
    expect(draft).toContain("+1 555 010 2020");
    expect(draft).toContain("must enforce its Terms of Service");
  });

  it("does not accept secrets or verification codes in the case narrative", () => {
    expect(containsRestrictedData("My OTP is 123456")).toBe(true);
    expect(validateAppealCase({ ...validCase, details: "My verification code is 123456 and I need help immediately." }).details).toContain("remove passwords");
    expect(() => createAppealDraft({ ...validCase, details: "My password is a private secret value." })).toThrow("restricted data");
  });

  it("requires account-holder authorization", () => {
    const errors = validateAppealCase({ ...validCase, isAccountOwner: false });
    expect(errors.understandsLimits).toContain("Confirm all three");
  });
});
