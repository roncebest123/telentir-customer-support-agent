"use client";

import { useMemo, useState } from "react";
import { createEscalationDraft, ISSUE_TYPES, validateIssue, type IssueType } from "@/lib/support";

export default function Home() {
  const [issue, setIssue] = useState("");
  const [category, setCategory] = useState<IssueType>("Account access");
  const [ticketReference, setTicketReference] = useState("");
  const [customerContext, setCustomerContext] = useState("");
  const [callNotes, setCallNotes] = useState("");
  const [draft, setDraft] = useState("");
  const [copied, setCopied] = useState(false);
  const validationError = issue.trim() ? validateIssue(issue) : null;
  const ready = useMemo(() => issue.trim().length >= 10 && issue.length <= 2000, [issue]);

  function createDraft() {
    const error = validateIssue(issue);
    if (error) return;
    setDraft(createEscalationDraft({ issue, category, ticketReference, customerContext, callNotes }));
    setCopied(false);
  }

  async function copyDraft() {
    if (!draft) return;
    try {
      await navigator.clipboard.writeText(draft);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  return (
    <main className="shell">
      <header className="topbar">
        <a className="brand" href="#top" aria-label="Support Desk home"><span className="brand-mark">S</span><span>support desk<span className="brand-dot">.</span></span></a>
        <div className="powered">BUILT WITH <a href="https://telentir.com" target="_blank" rel="noreferrer">TELENTIR ↗</a></div>
      </header>

      <section className="intro" id="top">
        <div className="eyebrow"><span className="eyebrow-line" /> SUPPORT WORKSPACE <span className="eyebrow-pill">REFERENCE APP</span></div>
        <h1>Every conversation<br /><em>starts with context.</em></h1>
        <p className="intro-copy">A human-led support workflow for capturing the issue, keeping context together, and preparing a careful handoff. No calls or messages are sent from this demo.</p>
      </section>

      <section className="status-strip" aria-label="Integration status">
        <span className="status-icon">i</span>
        <div><strong>Telentir connection unavailable</strong><span>The supplied public reference does not document an API operation for this workflow. This workspace is local-only; adding a key will not enable a connection.</span></div>
        <a href="https://telentir.com/docs" target="_blank" rel="noreferrer">Read docs ↗</a>
      </section>

      <div className="workspace">
        <section className="panel intake-panel">
          <div className="panel-heading"><div><span className="step">01 / INTAKE</span><h2>Capture the issue</h2></div><span className="heading-icon">✳</span></div>
          <p className="section-copy">Enter only the details needed for this local draft. Nothing is saved or sent.</p>
          <label className="field-label" htmlFor="issue">What does the customer need help with? <span className="required">Required</span></label>
          <textarea id="issue" maxLength={2001} rows={5} value={issue} onChange={e => setIssue(e.target.value)} placeholder="Describe the issue in the customer's words…" aria-describedby="issue-hint issue-error" />
          <div className="field-foot"><span id="issue-hint">Avoid secrets and unnecessary personal data.</span><span>{issue.length}/2,000</span></div>
          {validationError && <p className="inline-error" id="issue-error" role="alert">{validationError}</p>}
          <label className="field-label" htmlFor="category">Issue classification</label>
          <select id="category" value={category} onChange={e => setCategory(e.target.value as IssueType)}>{ISSUE_TYPES.map(type => <option key={type}>{type}</option>)}</select>
          <div className="two-col">
            <div><label className="field-label" htmlFor="ticket">Ticket reference <span className="optional">Optional</span></label><input id="ticket" value={ticketReference} onChange={e => setTicketReference(e.target.value)} placeholder="Your existing reference" maxLength={120} /></div>
            <div><label className="field-label" htmlFor="customer">Customer context <span className="optional">Optional</span></label><input id="customer" value={customerContext} onChange={e => setCustomerContext(e.target.value)} placeholder="Relevant, verified context" maxLength={300} /></div>
          </div>
          <label className="field-label" htmlFor="notes">Call notes <span className="optional">Optional · enter manually</span></label>
          <textarea id="notes" rows={3} maxLength={500} value={callNotes} onChange={e => setCallNotes(e.target.value)} placeholder="Add notes only when you have a lawful basis to do so…" />
          <button className="primary-button" onClick={createDraft} disabled={!ready}>Prepare escalation draft <span>→</span></button>
          <p className="button-note">Creates a local text draft only. It does not create a ticket or transfer a call.</p>
        </section>

        <aside className="side-column">
          <section className="panel knowledge-panel">
            <div className="panel-heading"><div><span className="step">02 / KNOWLEDGE</span><h2>Approved answers</h2></div><span className="knowledge-symbol">⌕</span></div>
            <div className="empty-state"><span className="empty-icon">▤</span><strong>No knowledge source connected</strong><p>No approved articles were provided. Don’t infer policy or present generated guidance as verified.</p><a href="https://telentir.com/docs" target="_blank" rel="noreferrer">Telentir documentation ↗</a></div>
          </section>
          <section className="panel escalation-panel">
            <div className="panel-heading"><div><span className="step">03 / HANDOFF</span><h2>Escalation draft</h2></div><span className="draft-state">{draft ? "READY TO REVIEW" : "NOT STARTED"}</span></div>
            {draft ? <><p className="section-copy">Review the content for accuracy and remove private details before using it.</p><pre className="draft-output">{draft}</pre><button className="secondary-button" onClick={copyDraft}>{copied ? "Copied to clipboard ✓" : "Copy draft text"}</button>{!copied && <p className="button-note">If clipboard access is unavailable, select and copy the text above.</p>}</> : <div className="waiting-state"><span className="waiting-mark">↗</span><p>Your handoff will appear here after you prepare a draft.</p><small>No call transfer or ticket action is available.</small></div>}
          </section>
        </aside>
      </div>

      <footer><span>Local-only support workflow · No customer data is transmitted</span><div><a href="https://telentir.com" target="_blank" rel="noreferrer">Telentir</a><span>·</span><a href="https://telentir.com/docs" target="_blank" rel="noreferrer">Docs</a></div></footer>
    </main>
  );
}
