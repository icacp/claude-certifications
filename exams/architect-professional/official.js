// Claude Certified Architect – Professional · official sample questions from the exam guide
// Source: https://cc.sj-cdn.net/instructor/6nizmqk8tpzpfjvt6qmmav7rh/public/1794946420/Claude_Certified_Architect_-_Professional_Exam_Guide_Updated_Dec_7.pdf
window.EXAM_DATA = {
  "id": "architect-professional/official",
  "name": "Official sample questions",
  "kind": "samples",
  "title": "Claude Certified Architect – Professional",
  "subtitle": "Official sample questions · 3 questions",
  "timeLimitSec": 300,
  "passScaled": 720,
  "note": "The 3 sample questions Anthropic publishes in the CCAR-P exam guide (v1.1, effective 7 December 2026), with Anthropic's own answers and rationale. They show the style and difficulty of the real exam but are not drawn from it. The time limit keeps the real exam's pace.",
  "domains": {
    "1": "Solution Design and Architecture",
    "2": "Claude Models, Prompting, and Context Engineering",
    "3": "Integration",
    "4": "Evaluation, Testing, and Optimization",
    "5": "Governance, Safety, and Risk Management",
    "6": "Stakeholder Communication and Lifecycle Management",
    "7": "Developer Productivity and Operational Enablement"
  },
  "domainWeights": {
    "1": 18,
    "2": 13,
    "3": 21,
    "4": 17,
    "5": 16,
    "6": 7,
    "7": 8
  },
  "source": {
    "name": "Anthropic exam guide",
    "url": "https://cc.sj-cdn.net/instructor/6nizmqk8tpzpfjvt6qmmav7rh/public/1794946420/Claude_Certified_Architect_-_Professional_Exam_Guide_Updated_Dec_7.pdf"
  },
  "questions": [
    {
      "id": "architect-professional-official-1",
      "scenario": "",
      "domain": 1,
      "stem": "A financial services firm is designing a Claude-based contract-analysis assistant. Its legal team requires that customer documents and all model inputs remain inside the firm's existing cloud provider boundary, where the firm already holds its data-residency attestations. The product team wants the assistant to adopt newly released Claude features as soon as they are available, and the platform team would prefer that Anthropic host and scale the agent loop so they do not have to own session state. Which option correctly identifies the constraint that decides the architecture and the trade-off the firm must accept?",
      "options": [
        "Deploy through the firm's cloud marketplace surface; the residency constraint is binding, and the firm accepts feature lag and ownership of the agent runtime and its session state.",
        "Deploy on the Anthropic API with a hosted agent runtime; the hosting preference is binding, and residency is addressed by a zero-data-retention arrangement.",
        "Deploy on the Anthropic API for feature availability and mirror customer documents into the firm's cloud provider; the feature-availability requirement is binding.",
        "Deploy through the firm's cloud marketplace surface with a hosted agent runtime; all three requirements are satisfied and no trade-off is required."
      ],
      "answer": 0,
      "explanation": "A residency obligation backed by existing attestations is a hard constraint that eliminates any design in which model inputs leave the firm's cloud boundary. The marketplace surface satisfies it, and the firm must accept the trade-offs that surface imposes: feature availability lags the first-party API, and the agent loop and its session state become the firm's responsibility. Zero-data-retention (B) governs how long data is held, not where it is processed, so it does not satisfy a residency obligation. Mirroring documents (C) still sends model inputs outside the boundary. Option D assumes a hosted runtime is available on every surface and that the requirements do not conflict; surface choice constrains both runtime options and feature availability, so an answer claiming no trade-off should be rejected.",
      "sources": []
    },
    {
      "id": "architect-professional-official-2",
      "scenario": "",
      "domain": 3,
      "stem": "A Claude agent files expense reimbursements by calling a payments tool. During a traffic surge the integration layer receives a burst of rate-limit errors, and the team's client wrapper retries every failed request with exponential backoff. The next morning, finance reports that several employees were reimbursed twice. Traces show that each duplicated payment corresponds to a request that timed out on the client side after the payments tool had already executed. Which change most directly resolves the failure without reintroducing it elsewhere?",
      "options": [
        "Lengthen the client timeout and reduce the maximum retry count so that fewer requests are retried during a surge.",
        "Attach an idempotency key to each payment call so that the payments tool returns the original result when a retried request repeats an action it has already completed.",
        "Route payment requests through batch processing during surges, since batch workloads are not subject to the same rate limits as real-time requests.",
        "Add a system prompt instruction directing the model to check for an existing payment before calling the payments tool again."
      ],
      "answer": 1,
      "explanation": "The side-effecting tool executed before the client observed a result, so every retry replays a completed action. An idempotency key makes retry safe by letting the tool recognize and deduplicate the repeated request, which is the guard the objective calls for when retries meet side effects. Adjusting timeouts and retry counts (A) reduces how often the race occurs but leaves the mechanism in place. Batch processing (C) changes throughput characteristics but is not a fit for synchronous side-effecting actions and does nothing about duplicate semantics. A prompt instruction (D) relies on model behavior rather than an enforceable guard, and the retry happens in the client wrapper, where the model never sees the earlier result.",
      "sources": []
    },
    {
      "id": "architect-professional-official-3",
      "scenario": "",
      "domain": 5,
      "stem": "An operations agent processes customer account-change requests through six steps: read the request, look up the account, draft an update plan, update contact details, change the billing plan (which triggers an immediate pro-rated charge), and send a confirmation email. To be safe, the team placed a human approval gate before every tool call. Approvals now accumulate, and requests wait several hours on average. Which revision keeps risk at an acceptable level while removing unnecessary delay?",
      "options": [
        "Remove all gates and rely on post-execution review of the audit log, since every action the agent takes is logged.",
        "Keep a pre-execution gate on the billing plan change only; let the remaining steps run without approval, constrain the confirmation email to the address already on file for the account, and rely on the audit log to reverse an incorrect contact-detail update.",
        "Keep the gate on the update plan only, since a human who reviews the plan can catch problems before any action is taken.",
        "Replace the gates with a confidence threshold so that the agent requests approval only when it reports low confidence in its plan."
      ],
      "answer": 1,
      "explanation": "Reversibility and stakes decide where a gate must sit. The billing change produces an immediate financial effect that cannot be undone by the agent, so it warrants pre-execution approval. Reading the request and looking up the account have no side effects, the contact-detail update is reversible and auditable, and the outbound email is constrained deterministically rather than by review. Post-execution review (A) cannot prevent an irreversible charge. Gating the plan (C) still delays every request, and execution may diverge from the reviewed plan. A self-reported confidence threshold (D) is not a reliable control for irreversible actions; a gate for an irreversible step must be deterministic rather than left to the model's judgment.",
      "sources": []
    }
  ]
};
