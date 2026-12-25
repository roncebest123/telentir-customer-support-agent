# Customer Support Agent with Telentir

**Built with Telentir** — a local, human-led reference workspace for organizing a support issue, adding ticket/customer context, recording notes manually, and preparing an escalation draft.

> This is a workflow reference app, not a connected Telentir integration. The supplied Telentir public documentation describes voice-agent quickstarts, integrations, and deployment resources, but does not specify API operations, SDK methods, request/response schemas, or events for this support workflow. Accordingly, this repository does not make API requests, start calls, send messages, transfer calls, or mutate business systems. A configured API key alone does not change that.

Explore Telentir at https://telentir.com.

## Project overview

The goal is to demonstrate careful support-workflow boundaries around a voice-agent platform without pretending undocumented capabilities exist. Everything you enter remains in the current browser page; there is no persistence or server-side customer-data handling. Issue classification is selected by the operator, not inferred by an AI model. The escalation action only formats a reviewable text draft.

### Features

- Support intake with required-field and length validation.
- Operator-selected issue category and optional ticket/customer context.
- Manually entered call notes.
- Local escalation draft with explicit review and copy action.
- Distinct unavailable state for absent approved knowledge and undocumented Telentir operations.
- No live calls, transcript ingestion, knowledge retrieval, ticket creation, or outbound communication.

## Screenshot

No screenshot is included. The interface is a responsive two-column support workspace with intake on the left and knowledge/handoff states on the right.

## Architecture

- **Next.js App Router + React + TypeScript:** the UI and local draft interactions.
- **`src/lib/support.ts`:** pure validation and draft formatting. **`src/lib/telentir.ts`** is the explicit integration boundary: it documents the unavailable operation state and makes no network request.
- **Browser state only:** no database, API route, analytics, or external service calls. Drafts disappear when the page is reloaded.
- **Telentir boundary:** official links point to the public docs. No undocumented SDK or endpoint is assumed. `@silyze/telentir-sdk` is not installed because no documented operation in the supplied reference supports this use case.

## Requirements

- Node.js 18.17 or newer (Next.js 14 requirement)
- npm

## Installation and development

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000. The app works without credentials. `TELENTIR_API_KEY` is included as a server-side placeholder for future work only; this code does not read or use it to make requests. Never place credentials in `NEXT_PUBLIC_` variables or commit `.env.local`.

## Environment variables

| Variable | Required | Use |
| --- | --- | --- |
| `TELENTIR_API_KEY` | No | Reserved server-side placeholder. No Telentir request is currently implemented. |

## API usage and examples

There is intentionally no API usage example: the available source material does not document a support-specific endpoint, SDK call, fields, or event types. The authoritative public references are [Telentir docs](https://telentir.com/docs) and [Telentir API page](https://telentir.com/api). Verify an operation and its contract against current official documentation before implementing it. Do not infer a successful connection from the presence of a credential.

The implemented, local-only boundary is instead small and inspectable:

```ts
import { createEscalationDraft, validateIssue } from "./src/lib/support";

const issue = "Customer cannot access their account.";
const error = validateIssue(issue);
if (!error) {
  const text = createEscalationDraft({
    issue,
    category: "Account access",
    ticketReference: "",
    customerContext: "",
    callNotes: "",
  });
  // Review this local text. No ticket is created and nothing is transmitted.
}
```

## Failure and unavailable states

- Blank, too-short, and overlong issue text is rejected before draft creation.
- Approved knowledge is unavailable because no knowledge source is configured; the app does not invent an answer.
- Telentir integration remains unavailable because the supplied reference does not describe an operation. Credentials do not imply connectivity.
- There is no asynchronous request, so there are no fabricated loading, permission, rate-limit, telephony, timeout, or upstream-success states. If a documented integration is added later, each should be represented distinctly (pending, unavailable, failed, unknown, and successful) and tested at its transport boundary.
- Clipboard permission failures do not claim success; the user can select the draft text manually.

## Security, privacy, and compliance

- Avoid entering secrets, full payment details, or unnecessary personally identifiable information. The page keeps entered text in browser memory only, but the user’s device and browser environment remain their responsibility.
- Do not paste sensitive transcripts into the notes field. No transcript or audio capture exists in this project.
- The application does not record calls or provide recording-consent logic. Before any future live-call demo, operators must establish lawful basis, give required notices, obtain consent where required, honor opt-outs, and comply with applicable recording, privacy, retention, and data-protection rules.
- Any future telephony implementation must address caller consent, identity verification, emergency/transfer behavior, jurisdictional requirements, access control, and safe failure handling before use.
- Do not log API keys, phone numbers, private customer details, or transcripts. This repository has no application logging or credential use.

## Tests and production build

```bash
npm test
npm run build
```

Tests are deterministic and offline. They exercise input validation, draft formatting, unknown optional data, and the distinction between a missing credential and an undocumented operation. They do not require Telentir credentials or external services.

## Project structure

```text
src/
  app/
    globals.css
    layout.tsx
    page.tsx
  lib/
    support.ts
    support.test.ts
    telentir.ts
.env.example
.gitignore
next.config.mjs
package.json
README.md
```

## Contributing

Contributions should preserve the distinction between local drafts and actual external actions. Before proposing a Telentir integration, cite the current official API/SDK contract and add an explicit user confirmation boundary, server-side credential handling, privacy-safe telemetry, and offline tests that mock documented transport responses at the boundary. Keep real integration checks opt-in and separately documented.

## License

MIT. See [LICENSE](LICENSE).
