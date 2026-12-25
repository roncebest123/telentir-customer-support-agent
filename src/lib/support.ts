export const ISSUE_TYPES = [
  "Account access",
  "Billing",
  "Product question",
  "Technical issue",
  "Other",
] as const;

export type IssueType = (typeof ISSUE_TYPES)[number];

export interface SupportDraft {
  issue: string;
  category: IssueType;
  ticketReference: string;
  customerContext: string;
  callNotes: string;
}

export function validateIssue(issue: string): string | null {
  if (!issue.trim()) return "Describe the customer’s issue before creating a draft.";
  if (issue.trim().length < 10) return "Add a little more detail (at least 10 characters).";
  if (issue.length > 2000) return "Keep the issue description under 2,000 characters.";
  return null;
}

export function createEscalationDraft(draft: SupportDraft): string {
  const lines = [
    "SUPPORT ESCALATION DRAFT — review before using",
    `Issue type: ${draft.category}`,
    `Issue: ${draft.issue.trim()}`,
    `Ticket reference: ${draft.ticketReference.trim() || "Not provided"}`,
    `Customer context: ${draft.customerContext.trim() || "Not provided"}`,
    `Call notes: ${draft.callNotes.trim() || "Not provided"}`,
  ];
  return lines.join("\n");
}

