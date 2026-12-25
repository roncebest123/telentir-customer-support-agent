/**
 * Telentir integration boundary for this reference app.
 * The supplied Telentir reference documents no operation for support intake,
 * knowledge lookup, calls, notes, or escalation. This helper never makes a
 * request and intentionally cannot claim that a key means an API is connected.
 */
export type IntegrationStatus = "credential-missing" | "operation-undocumented";

export function getIntegrationStatus(apiKey: string | undefined): IntegrationStatus {
  return apiKey ? "operation-undocumented" : "credential-missing";
}
