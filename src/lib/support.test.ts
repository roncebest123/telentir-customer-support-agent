import assert from "node:assert/strict";
import test from "node:test";
import { createEscalationDraft, validateIssue, type SupportDraft } from "./support";
import { getIntegrationStatus } from "./telentir";

const base: SupportDraft = {
  issue: "Customer cannot reset their account password.",
  category: "Account access",
  ticketReference: "CASE-42",
  customerContext: "Existing customer; verify identity before account changes.",
  callNotes: "Asked customer to try the reset link.",
};

test("issue validation rejects blank and too-short input", () => {
  assert.match(validateIssue("  ") ?? "", /Describe/);
  assert.match(validateIssue("stuck") ?? "", /10 characters/);
  assert.equal(validateIssue(base.issue), null);
});

test("issue validation enforces the documented local draft size limit", () => {
  assert.match(validateIssue("x".repeat(2001)) ?? "", /2,000 characters/);
});

test("escalation is a reviewable text draft and does not send anything", () => {
  const result = createEscalationDraft(base);
  assert.match(result, /SUPPORT ESCALATION DRAFT/);
  assert.match(result, /Issue type: Account access/);
  assert.match(result, /Ticket reference: CASE-42/);
  assert.match(result, /verify identity/);
});

test("empty optional context is represented as unknown, not fabricated data", () => {
  const result = createEscalationDraft({ ...base, ticketReference: "", customerContext: "", callNotes: "" });
  assert.equal((result.match(/Not provided/g) ?? []).length, 3);
});

test("credentials do not imply a documented or connected API operation", () => {
  assert.equal(getIntegrationStatus(undefined), "credential-missing");
  assert.equal(getIntegrationStatus("configured-but-not-used"), "operation-undocumented");
});
