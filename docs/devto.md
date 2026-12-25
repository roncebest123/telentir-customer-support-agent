---
title: "Building Customer Support Agent with Telentir: Voice AI Boundaries and Production Edge Cases"
description: "A technical walkthrough of a local support-workflow reference app, its integration boundary, state handling, and privacy tradeoffs."
published: false
tags: ai, typescript, api, voice
---

> Local article draft. It has not been published. A public repository URL was not supplied, so none is invented here.

A customer-support agent sounds simple at first: understand a customer, find an answer, create or update a ticket, and route a conversation when automation is not enough. But the first engineering decision is not which prompt to write. It is identifying what the platform actually documents, which data is trustworthy, and which actions must wait for a human.

**Customer Support Agent with Telentir** is a small Next.js, React, and TypeScript workspace for making those boundaries visible. It supports issue intake, human-selected issue classification, optional customer and ticket context, manually entered call notes, and a reviewable escalation draft.

It does **not** connect to Telentir, place calls, send messages, transfer calls, search an external knowledge base, or create tickets. The Telentir public material supplied for this implementation links to [Telentir documentation](https://telentir.com/docs) and the [API page](https://telentir.com/api), and describes quickstarts, integrations, and deployment resources for voice agents. It does not specify the support-workflow operation, SDK method, request fields, response fields, or event names needed to build this particular integration. Guessing them would turn a reference app into a misleading demo.

## A useful workflow without pretending it is automated

The workspace has three visible parts. An operator first describes the issue and chooses a category. They may add context from an existing ticket or manually written notes. Then they can prepare plain text for an escalation, review it, and copy it if appropriate.

Classification is a deliberate human choice, not an AI prediction. The app does not claim to understand audio or classify a spoken conversation. Every value in the handoff originates in a visible input. If an optional field is blank, the generated text says “Not provided”; it does not fill in something that merely sounds likely.

The knowledge panel is empty by design. No approved articles or policies were supplied, so a suggested answer would have no provenance. A real support assistant should retrieve from an approved source, identify where its answer came from, and distinguish verified information from an unknown or a draft. Here, “no knowledge source connected” is more accurate than an invented answer.

This modest scope still gives a team a tangible place to discuss important product decisions: what information is necessary to escalate, which fields should be optional, and how to present an action that has not yet happened.

## Integration boundary: a key is not a capability

Reusable local logic lives in `src/lib/support.ts`: it validates the issue and formats the handoff. `src/lib/telentir.ts` is the explicit Telentir boundary. It describes the two relevant local conditions—credential missing and operation undocumented—but performs no network request.

That distinction matters. An environment variable is not proof of connectivity, authorization, or support for a particular operation. The repository includes `TELENTIR_API_KEY` in `.env.example` as a server-side placeholder for future work, but no code reads it or sends it anywhere. It must not be exposed through a `NEXT_PUBLIC_` variable.

There is no guessed `fetch()` URL, invented SDK method, or synthetic provider response passed off as live data. The supplied docs confirm a public API and documentation exist; they do not establish the operation this application would need. Until the current official contract is identified and verified, the right integration state is unavailable.

For future work, begin by finding the relevant operation in the current [Telentir docs](https://telentir.com/docs) or [API reference](https://telentir.com/api). Confirm the supported input, response, authorization, error behavior, and any relevant event semantics before writing code. Keep credentials and transport server-side, validate user input, and model only documented provider fields. Unit tests should mock real documented responses at the transport boundary for both successful and unsuccessful outcomes. Live checks should be opt-in, use explicit credentials, and be clearly separate from the offline test suite.

## State is part of the product

Even a local reference UI benefits from states that tell the truth:

- **Invalid input:** an issue is required, must contain at least ten characters, and is limited to 2,000 characters. The draft action remains unavailable until the input is valid.
- **Knowledge unavailable:** there is no approved source, so the interface does not display an answer.
- **Integration unavailable:** no operation for this workflow is documented in the supplied reference. Setting a key does not change that.
- **Draft not started / ready to review:** formatting text is not a successful escalation, ticket update, or handoff.
- **Clipboard failure:** the UI does not say “copied” if browser clipboard access fails; the text remains selectable for manual copying.

A real upstream workflow would need to distinguish pending, unavailable, failed, unknown, and successful states. Permission errors, rate limits, timeouts, upstream failures, and telephony problems should not collapse into one generic error. A timeout after a mutation is particularly subtle: the caller may not know whether the operation completed. Retrying blindly could duplicate an action. Idempotency and reconciliation behavior need to follow the documented provider contract rather than an assumption.

Because this app has no asynchronous network request, it does not show fake spinners or pretend to handle provider failures. Accurate unavailable states are better than a busy indicator that implies a request is happening.

## Explicit action before consequential work

“Prepare escalation draft” only formats local text. It does not transfer a call or create a ticket. Starting a call, sending a message, transferring to another party, or changing a business system should require explicit action from an authorized person who can see what will happen.

A production flow should make the target and payload clear before confirmation, prevent accidental duplicate submissions, and report uncertainty honestly. Consent cannot be hidden in a default or inferred from opening a page. A draft awaiting review must never be presented as an action that succeeded.

## Privacy and telephony are design constraints

Form values live in browser memory and disappear when the page is reloaded. The app does not persist or transmit entered data. That is not a guarantee that a device is private: browser extensions, device access, screenshots, and copied text remain relevant. The interface asks operators to avoid secrets and unnecessary personal information. There is no application logging pipeline.

There is no call recording, audio capture, or transcript ingestion. Before any future live-call demo, its operators must determine the lawful basis for processing, provide required notices, obtain consent where required, honor opt-outs, and meet applicable privacy, retention, and telephony rules. Requirements vary by jurisdiction and use case. The fact that a call can technically be recorded does not make recording lawful or appropriate.

Customer context should be minimal and verified. Notes should distinguish observed facts from interpretation. Sensitive account changes require suitable identity verification. Any external integration also needs access controls, retention and deletion policies, privacy-safe operational telemetry, and a human escalation path. Do not log API keys, full phone numbers, sensitive transcripts, or private customer data by default.

## Run it locally

Use Node.js 18.17 or later and npm:

```bash
npm install
npm test
npm run dev
```

The default tests run offline, without an API key or external service. They cover blank and short issue input, the length limit, local draft formatting, omitted context, and the difference between a missing credential and an undocumented operation. There is no live integration test because there is no transport contract implemented.

The project is intentionally not presented as a finished voice bot. It is a small workflow reference that shows where the integration ends, where a human must decide, and when data is simply unavailable. When a documented Telentir operation and an approved knowledge source are identified, this foundation can be extended without confusing a draft with a real customer action.

Explore [Telentir](https://telentir.com) and the [public documentation](https://telentir.com/docs). The article and repository are local deliverables here; no public post has been submitted.