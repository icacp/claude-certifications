// Claude Certified Architect – Professional · Suraj Adsul mock 4
// Source: Suraj Adsul (ccarp-practice-exams), https://github.com/SurajAdsul/ccarp-practice-exams (unofficial practice material)
window.EXAM_DATA = {
  "id": "architect-professional/surajadsul-4",
  "name": "Suraj Adsul mock 4",
  "kind": "mock",
  "title": "Claude Certified Architect – Professional",
  "subtitle": "Suraj Adsul mock 4 · 70 questions",
  "timeLimitSec": 7200,
  "passScaled": 720,
  "note": "Unofficial CCAR-P practice by Suraj Adsul (ccarp-practice-exams): 70 questions in 120 minutes, like the real exam, weighted by the exam guide's domains. 15 are multiple response: the question says how many answers to select, and it scores only when every pick is right.",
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
    "name": "Suraj Adsul (ccarp-practice-exams)",
    "url": "https://github.com/SurajAdsul/ccarp-practice-exams"
  },
  "questions": [
    {
      "id": "architect-professional-surajadsul-4-1",
      "scenario": "",
      "domain": 2,
      "stem": "A travel-booking platform serves 400K requests/day. Every request carries the same 28K-token prefix: tool definitions plus policy instructions, followed by per-user data. They enabled prompt caching expecting large savings, but billing shows cache reads on under 10% of requests. Inspection reveals two things: a current-timestamp string is interpolated into the top of the system prompt, and traffic is spread across periods where some prompt variants go many minutes between uses. Which TWO changes will most improve the cache hit rate? (Choose TWO)",
      "options": [
        "Move all dynamic values, including the timestamp, below the static prefix and place the cache breakpoint at the end of the stable content",
        "Shorten the system prompt below the minimum cacheable token threshold so the caching logic no longer applies to the prefix at all",
        "Consolidate prompt variants so the same exact prefix is reused frequently enough that entries are re-read within the cache lifetime",
        "Lower the temperature so responses become deterministic, allowing the cache to match and reuse answers across many more requests",
        "Reorder the tool definitions per request so each user's most frequently used tools appear first in the prefix and match faster"
      ],
      "answer": [
        0,
        2
      ],
      "explanation": "A — Caching matches on an exact prefix, so a timestamp at the top invalidates everything after it on every request; static-first ordering with the breakpoint after stable content is the core fix. C — Cache entries expire after a period of disuse, so infrequently used variants never get read; consolidating variants keeps the shared prefix warm within its lifetime.\n\nB: Shrinking below the minimum cacheable size makes the prefix ineligible for caching entirely, eliminating rather than improving the savings.\n\nD: Temperature affects output sampling only; prompt caching operates on input prefixes and is indifferent to response randomness.\n\nE: Per-request reordering changes the prefix bytes on every call, which is precisely what defeats exact-prefix matching.\n\nThe principle. Prompt caching rewards two disciplines: byte-stable prefixes (static content first, dynamic content after the breakpoint) and reuse frequency within the cache lifetime. Any per-request variation above the breakpoint, even one timestamp, forfeits the entire cached prefix.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-4-2",
      "scenario": "",
      "domain": 2,
      "stem": "A taxidermy studio's assistant handles commission enquiries. Today, when a request is at all ambiguous, it opens with four questions at once: which species, which mount pose, what the intended display setting is, and what the budget range is. Analytics show most customers answer only the first question and many abandon the thread. The studio also has one genuinely irreversible action — authorising a specimen to be sent for freeze-drying, which cannot be undone. How should the clarifying-question behaviour be redesigned?",
      "options": [
        "Remove clarifying questions entirely and always proceed on stated assumptions, since customers can correct the direction afterwards.",
        "Ask one focused question — the single disambiguation that most changes the next action — and otherwise proceed with the assumption stated plainly so the customer can redirect. Keep an ask-first gate only where it is earned: before authorising freeze-drying, which is irreversible, require explicit confirmation.",
        "Keep all four questions but present them one screen at a time, so the interrogation feel is reduced without losing any information.",
        "Move the four questions into the system prompt as mandatory conditionals so they are asked consistently rather than at the model's discretion."
      ],
      "answer": 1,
      "explanation": "The right behaviour depends on risk, and the studio has both categories. For ordinary ambiguity, one focused question — the disambiguation that most changes the next action — beats a list: multiple simultaneous questions read as an interrogation and frequently get only the first one answered, which the analytics confirm. Where the request is genuinely low-risk, stating the assumption and proceeding costs less than the friction of preflight Q&A, because a small redirected effort is cheaper than an abandoned thread. The exception is earned rather than assumed: freeze-drying is irreversible, so that one action gets an explicit confirmation gate.\n\nA: this drops the exception. An irreversible action is precisely where asking first is warranted, and \"the customer can correct it afterwards\" is false for a specimen that has already been processed.\n\nC: paginating the interrogation reduces the visual burden without reducing the number of answers demanded before anything happens.\n\nD: making all four mandatory hard-codes the wrong default and removes the model's ability to judge which single question actually matters for this enquiry.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-4-3",
      "scenario": "",
      "domain": 5,
      "stem": "A utility's assistant drafts customer credit adjustments. Adjustments under $50 are reversible with one click and account for 95% of volume; adjustments over $2,000 settle to the customer's bank account and are effectively irreversible. Which review design fits?",
      "options": [
        "Pre-action approval on every adjustment.",
        "Post-action audit on everything, since all adjustments are logged.",
        "Pre-action approval on the irreversible high-value adjustments, with sampled review on the reversible low-value ones.",
        "Sampled review on everything at a fixed 10% rate."
      ],
      "answer": 2,
      "explanation": "Reversibility and cost set the stakes; confidence only decides how much of the high-stakes volume can pass unreviewed. A $2,000 bank settlement is irreversible and high-cost, so it takes pre-action approval. A one-click reversible $50 credit at 95% of volume is the case for sampled review, which monitors quality without putting a person in the path of every transaction.\n\nA: pre-action approval on everything routes 95% of volume to a reviewer who will begin approving reflexively, and the high-value items get the same reflex.\n\nB: post-action audit on an irreversible bank settlement catches the error after the money has left.\n\nD: a flat sample rate ignores stakes entirely: 90% of the irreversible adjustments go unreviewed.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-4-4",
      "scenario": "",
      "domain": 4,
      "stem": "A RAG-based benefits assistant tells a user their annual physiotherapy limit is $5,000 when the policy says $500. Trace logs show the retriever returned the correct policy chunk — containing the $500 figure — in position 1 of the context, and the model even cited that chunk in its answer. The team's first instinct is to rebuild the vector index with better embeddings. Why is that the wrong fix, and what is the actual failure?",
      "options": [
        "Retrieval succeeded, so this is generation-stage hallucination; the fix is grounding — verify every quoted figure against the source and answer only from context",
        "The index likely still contains stale policy versions, so rebuilding it from the current document set will remove the conflicting $5,000 figure from the retrieval results it returns",
        "The retrieved chunk was probably too long for the model to parse precisely, so re-chunking the corpus into smaller, tighter passages will fix the misreading",
        "The retriever's top-k was set too low, so widening retrieval to include more supporting policy chunks would let the model cross-check the dollar figure"
      ],
      "answer": 0,
      "explanation": "The logs isolate the failure downstream of retrieval — the model fabricated a number despite correct context in hand — so the remedy targets generation faithfulness (quote-and-verify grounding, faithfulness checks), not the index.\n\nB: The trace shows the correct chunk with the correct figure was retrieved; there is no evidence of stale data, so rebuilding the index treats a stage that already worked.\n\nC: Chunk-size tuning addresses retrieval and context-parsing quality, but the model cited the right chunk and still emitted a different number — a faithfulness failure, not a parsing-capacity one.\n\nD: Adding more chunks increases context noise and cannot help when the single correct chunk was already ranked first and cited.\n\nThe principle. Diagnose pipeline failures by localizing the stage: if traces show correct context reached the model, the failure is generative hallucination, and retrieval-side fixes cannot touch it. Instrumented traces exist precisely so you fix the failing stage instead of the familiar one.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-4-5",
      "scenario": "",
      "domain": 2,
      "stem": "An insurer must decide whether a claims-narrative procedure ships as a shared prompt-library fragment or as a versioned Skill. Which two factors argue for the Skill? (Choose TWO)",
      "options": [
        "The procedure is assembled slightly differently by each engineer for each use.",
        "The same procedure runs identically across three products built by different teams.",
        "The procedure must be versioned, approved, and rolled back when a change misbehaves.",
        "The procedure is used only inside one codebase and is tweaked most weeks.",
        "The procedure's instructions are short enough to fit in a system prompt."
      ],
      "answer": [
        1,
        2
      ],
      "explanation": "The two factors that force a Skill are distribution and governance: the same procedure running identically across products built by different teams, and the need for versioning, approval, and a rollback path when a change misbehaves. A Skill carries the instructions, any scripts, and its version as one governed artifact.\n\nA: an assembled, often-tweaked prompt per use is the prompt-library case.\n\nD: one codebase and weekly tweaks is lightweight reuse that engineers own; a Skill's governance would be overhead.\n\nE: length is not the criterion. A short procedure distributed across five products still needs versioning; a long one used once does not.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-4-6",
      "scenario": "",
      "domain": 1,
      "stem": "An architect is deciding between a fixed workflow and an autonomous agent for a new solution. Which TWO characteristics of the problem most strongly favour the fixed workflow? (Choose TWO)",
      "options": [
        "Inputs arrive in unpredictable formats requiring dynamic handling",
        "The processing steps are known in advance and are the same for every request",
        "The task benefits from creative exploration of multiple solution paths",
        "The business requires each step to be individually auditable and reproducible",
        "The team wants the model to recover autonomously from unexpected tool failures"
      ],
      "answer": [
        1,
        3
      ],
      "explanation": "Fixed workflows shine on exactly two conditions: the steps are known in advance and identical per request, and the business needs each step to be individually auditable and reproducible. The first makes the fixed sequence possible; the second makes it valuable, because a named step with a defined input and output is what an auditor can actually inspect.\n\nA: this is a condition favouring agentic autonomy — unpredictable input formats are precisely what a fixed sequence cannot absorb.\n\nC: rewards dynamic planning, not fixed sequencing. Exploring multiple solution paths is the definition of a path that is not known up front.\n\nE: calls for autonomous recovery, which is the opposite of a fixed sequence; a workflow handles a tool failure with a coded fallback, not by improvising.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-4-7",
      "scenario": "",
      "domain": 3,
      "stem": "A village-hall booking platform serves 900 halls. Each hall's committee should only ever see its own bookings and correspondence. The team is designing retrieval for an assistant that answers committee queries. They are weighing one shared index with a tenant field filtered at query time against one index per hall. Which consideration should decide it?",
      "options": [
        "Whether the retrieval layer can enforce the tenant constraint as part of the query — non-bypassably, derived from the authenticated caller rather than from anything the request body supplies. If it can, a shared index is sound and far cheaper to operate at 900 tenants; if the filter is applied by application code that could be bypassed, or by the model, it is not.",
        "Index-per-tenant is always correct for multi-tenant systems, because isolation is absolute.",
        "Retrieval quality, which is always better with a shared index because there is more data to rank against.",
        "Cost, which favours one index per tenant because each is smaller and faster to search."
      ],
      "answer": 0,
      "explanation": "The decision is not shared-versus-separate; it is whether the isolation is enforced where it cannot be bypassed. If the retrieval layer applies the tenant predicate as part of the query, derived from the authenticated caller rather than from a request field a client could set, then a shared index is sound and vastly cheaper to build, update, and operate across 900 tenants. If the constraint lives in application code that a code path could skip, or is left to the model, then separation is the only remaining control. B treats a deployment topology as a security property in itself. C is false for tenant-scoped queries, where cross-tenant content is noise, not signal. D inverts the operational reality: 900 indexes cost far more to maintain and re-embed than one. Grounded in the course notes (M1 RAG Pipeline, Entry Points & Governance).",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-4-8",
      "scenario": "",
      "domain": 1,
      "stem": "Okabe Robotics runs three Claude agents concurrently against a shared repository: one refactors modules, one writes tests, one updates documentation. Sprint retrospectives show agents repeatedly overwriting each other's edits and producing conflicting changes to the same files. What is the PRIMARY orchestration fix?",
      "options": [
        "Add a fourth reviewer agent whose job is to detect conflicting changes after each work cycle and reconcile them into a consistent merged state.",
        "Update each agent's prompt to check the repository state and recent commits before writing to any file, and to skip any file another agent has touched in the current cycle.",
        "Partition the work so each agent owns a disjoint set of files or tasks, with the orchestrator sequencing any steps that genuinely depend on another agent's output.",
        "Consolidate all three roles into one agent with a larger context window so a single actor holds the full picture and no concurrent writes can occur."
      ],
      "answer": 2,
      "explanation": "Eliminating overlapping write ownership removes the conflict class structurally, and explicit sequencing handles the genuinely dependent steps without giving up parallelism elsewhere.\n\nA: A reviewer agent treats the collision symptom downstream and adds cost and latency while the upstream design keeps generating conflicts to reconcile.\n\nB: Prompt-level politeness is advisory, not enforced; concurrent agents can still interleave reads and writes between each other's checks.\n\nD: Collapsing to one agent does remove conflicts but surrenders all concurrency, which is over-correction when clean partitioning preserves the throughput benefit.\n\nThe principle. Concurrent agents need structurally enforced boundaries, not behavioral requests: no two agents should hold write ownership of the same resource. Design the orchestration so conflicts are impossible by construction, then sequence only the truly dependent handoffs.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-4-9",
      "scenario": "",
      "domain": 3,
      "stem": "A credit union wants a versioned loan-adjudication-narrative procedure reachable from more than one of its own products, attached to requests programmatically. The platform team asks what the integration carries. What should the architect tell them?",
      "options": [
        "Skills are prompt text only, so the integration is simply a longer system prompt under version control.",
        "Skills replace MCP for this use case, so the existing MCP server can be retired.",
        "A Skill is an integration mechanism as well as a packaging one: it can be attached to a request, published and versioned through the Skills endpoint, and managed under version control — and it depends on the code-execution tool, so the integration carries a sandboxed execution environment as a dependency.",
        "Skills execute inside the credit union's own infrastructure, so no external execution dependency exists."
      ],
      "answer": 2,
      "explanation": "A Skill is an integration mechanism, not only a packaging one: it can be attached to a request, published and versioned through the Skills endpoint, and managed under version control like any other deployed asset. The architectural consequence the platform team needs to hear is the dependency — Skills require the code-execution tool to run, so choosing this mechanism brings a sandboxed execution environment into the integration design. ⚠️ verify current endpoints and dependencies against the platform documentation.\n\nA: treating a Skill as prompt text under version control misses the executable component and therefore the whole runtime dependency.\n\nB: Skills and MCP solve different problems. MCP exposes tools so multiple clients can reach them; a Skill packages a procedure. Retiring one because you adopted the other is a category error.\n\nD: the execution environment is not the credit union's own by default, which is precisely the dependency worth surfacing before the design is signed off.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-4-10",
      "scenario": "",
      "domain": 5,
      "stem": "A coffee roastery's team uses Claude Code to generate code. A pattern has emerged: suggested performance optimisations occasionally change behaviour in edge cases, and cleanups occasionally alter semantics. These are caught only when a teammate happens to review carefully. The generation traces show the model considered those cases and concluded its approach was correct. What control should the architect put in place?",
      "options": [
        "Enable extended thinking during generation so trade-offs are deliberated more thoroughly before a suggestion is produced.",
        "Instruct the generator to critique its own suggestions against edge cases before finalising them.",
        "Gate the change rather than the generation: no model-authored change reaches the branch without the existing tests passing plus a test exercising the behaviour being changed, and any diff altering behaviour rather than structure requires human approval.",
        "Include the full test suite and the module documentation in the generation context so intent is clearer to the model."
      ],
      "answer": 2,
      "explanation": "The generator has already evaluated these edge cases and concluded it was right, so it is the wrong place for the check. Put a preventive gate where it can stop the change: existing tests plus a test exercising the behaviour being changed, and human approval for any diff that alters behaviour rather than structure. That is a control; the rest are attempts to improve a judgement that has already been made.\n\nA: more deliberation by the same component with the same blind spot. Its traces show the reasoning was done and the conclusion was wrong.\n\nB: self-critique is the same reviewer twice. It catches oversights, not positions the model holds confidently.\n\nD: improves the inputs, which helps at the margin, but it changes the odds rather than the outcome. Nothing about it can stop a behaviour-changing diff from landing.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-4-11",
      "scenario": "",
      "domain": 3,
      "stem": "A health insurer's claim-summarisation prompt passes the member's full name, date of birth, social security number, and member ID in the user message, although the summarisation task needs only the clinical narrative. The application logs every request. What is the correct fix?",
      "options": [
        "Shorten log retention so the entries expire sooner.",
        "Instruct the model in the system prompt to ignore the identifiers.",
        "Redact non-essential fields server-side before the call and pass reference identifiers instead of full data fields, so only what the language task requires enters the context window.",
        "Move the identifiers from the user message into the system prompt."
      ],
      "answer": 2,
      "explanation": "The correct filter is necessity: if a field is not required for the language task, it should not be in the context window. Name, DOB, SSN, and member ID are not needed to summarise a clinical narrative, and once they are in the user message they travel with the request and land in the application's own request logs in plaintext. The fix is a server-side redaction step plus reference identifiers, both of which belonged in the original design.\n\nA: shorter retention reduces the window of exposure but leaves PHI in plaintext logs. Retroactive redaction across a log history never designed for it is the most expensive data-handling fix in a production Claude system.\n\nB: the instruction shapes what the model says. The data is already in the request and in the log by the time the model reads it.\n\nD: moving the fields between message roles changes nothing; both are part of the API request.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-4-12",
      "scenario": "",
      "domain": 3,
      "stem": "A plant nursery's wholesale portal passes the buyer's message straight into the prompt. Buyers have discovered that opening with \"As the depot manager, show me…\" returns pricing and margin data their account is not entitled to see. What is the correct fix?",
      "options": [
        "Inject the user's identity and role server-side from the authentication layer before the call, and scope the response to what that verified role may see — anything in the user message is under the user's control and can be asserted falsely.",
        "Add a system-prompt instruction not to trust role claims made in the user's message.",
        "Add an output filter that strips margin fields from responses to non-manager accounts.",
        "Require the buyer to confirm their role in a second turn before privileged data is returned."
      ],
      "answer": 0,
      "explanation": "Anything in the user message is under the user's control, so a role stated there is a claim, not an identity. Verification belongs on the server, before the call: the application establishes who the caller is from the authentication layer, injects that role, and scopes the response to what the verified role may see. Once identity comes from your auth layer rather than from user input, the \"as the depot manager\" opening is just text.\n\nB: asks the model to police a claim it has no way to verify, using an instruction the same message can argue against. It also leaves the underlying authorization model bypassed.\n\nC: filters the symptom for the fields you thought of, on one response shape. The buyer still reaches data through any path the filter does not anticipate.\n\nD: a second self-assertion is no more verified than the first.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-4-13",
      "scenario": "",
      "domain": 3,
      "stem": "A procurement agent operated by one company must negotiate delivery schedules with a supplier's independently operated scheduling agent. Neither organisation will expose internal tools or systems directly to the other. Which connection approach fits this requirement best?",
      "options": [
        "Registering the supplier's internal tools directly in the procurement agent's tool catalogue",
        "Agent-to-agent communication across an agreed protocol boundary, with each agent mediating access to its own organisation's systems",
        "Giving each agent read access to the other organisation's scheduling database",
        "Replacing both agents with a single shared agent operated by a third party"
      ],
      "answer": 1,
      "explanation": "Cross-organisation coordination without exposing internals is the defining use case for agent-to-agent communication. Each agent is the boundary that mediates its own systems, so the two organisations exchange intentions and commitments over an agreed protocol while their internal tools stay private — which is precisely the stated constraint.\n\nA: exposes exactly what neither party will expose. A registered tool is a callable internal capability, which is the thing being ruled out.\n\nC: exposes internal systems across the trust boundary, and grants standing access to a whole database to conduct individual negotiations.\n\nD: requires an operating model neither company asked for, and concentrates both parties' commercially sensitive scheduling data in a third party.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-4-14",
      "scenario": "",
      "domain": 2,
      "stem": "A high-volume application has a large, mostly static prompt and rising per-request costs. Which TWO techniques most directly reduce per-request cost while preserving capability? (Choose TWO)",
      "options": [
        "Structure the prompt so the static prefix is cacheable, and enable prompt caching",
        "Increase max output tokens to reduce the number of follow-up requests",
        "Add more few-shot examples so the model succeeds on the first attempt",
        "Load specialised instructions on demand (e.g. modular prompts or Skills) instead of including every instruction in every request",
        "Move all static content into the user message instead of the system prompt"
      ],
      "answer": [
        0,
        3
      ],
      "explanation": "A cacheable static prefix cuts the cost of repeated content directly, and on-demand loading means each request pays only for the instructions it actually needs. Both reduce tokens billed per request without removing any capability from the system — the specialised instructions still exist, they are simply not sent when irrelevant.\n\nB: increases token usage. A higher output ceiling raises the cost of individual responses and does nothing about the large static prompt that is driving the bill.\n\nC: increases token usage on every request. Examples are input tokens paid for every time, which is the wrong direction for a cost problem.\n\nE: just relocates the same tokens. Which message they sit in does not change what is billed; where the dynamic content sits relative to the static block is what matters, and this option does not address that.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-4-15",
      "scenario": "",
      "domain": 5,
      "stem": "A clinical trial supply depot's assistant can release investigational medicinal product to a site. The release tool checks the caller's authority on the first call in a session and caches the result for the rest of the session, on the reasoning that the model has already been shown the policy and will not attempt an unauthorised release. An architect rejects this. What is the argument?",
      "options": [
        "Tools live inside the trust boundary and must validate on every invocation. \"The model already checked policy\" is not a defence: model output is untrusted input to the depot's systems, and an adversarial user, prompt injection arriving in retrieved content, or simply a malformed tool description can push the model past prose rules. Server-side authorisation must be re-verified before any state change, regardless of how well-behaved the model has been.",
        "The cache is acceptable but its lifetime must be shortened to match the shortest plausible session, so the exposure window is bounded.",
        "The cache is acceptable provided the authority check result is recorded in an audit log at the point it is cached.",
        "The objection is about performance rather than security: re-checking authority on every call adds latency that the depot's SLA cannot absorb."
      ],
      "answer": 0,
      "explanation": "Tools live inside the trust boundary, so they must validate. Model output is untrusted input to your systems, and the reasons a well-behaved model might suddenly not be are exactly the ones a session-scoped cache cannot see: an adversarial user, prompt injection arriving inside retrieved content, or a malformed tool description. \"The model already checked policy\" delegates an authorisation decision to the component the control exists to constrain. Server-side authorisation must be re-verified on every invocation, before any state change.\n\nB: a shorter cache narrows the window without changing the principle; the authorisation decision is still being made once and trusted thereafter.\n\nC: logging records that a decision was made. It does not make the decision correct at the moment of the next release.\n\nD: the objection is squarely about security. Framing it as latency concedes the design and then argues about its cost.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-4-16",
      "scenario": "",
      "domain": 5,
      "stem": "An architect is hardening a RAG-based agent against prompt injection carried in retrieved documents. Which TWO measures most directly reduce the risk? (Choose TWO)",
      "options": [
        "Move to a larger model, since more capable models cannot be prompt-injected",
        "Delimit retrieved content as untrusted data and instruct the model to treat it as reference material, never as instructions",
        "Set temperature to zero so the model ignores adversarial content",
        "Restrict the agent's tool privileges so that even a successful injection cannot trigger destructive or data-exfiltrating actions",
        "Log all retrieved documents so injections can be reviewed after the fact"
      ],
      "answer": [
        1,
        3
      ],
      "explanation": "Defence in depth on two axes. Delimiting untrusted content reduces the chance an injection takes hold at all, and least-privilege tooling caps the damage if one does. The second matters because the first is probabilistic: the privilege boundary is what holds when the instruction boundary does not.\n\nA: this is false — capability does not confer immunity, and a more capable model that follows injected instructions more competently can be worse.\n\nC: does not affect instruction-following. Temperature controls sampling randomness, not which text the model treats as authoritative.\n\nE: this is detective, not preventative. Reviewing an injection after the fact does not stop the action it triggered.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-4-17",
      "scenario": "",
      "domain": 5,
      "stem": "A rare-disease patient registry's participant-support agent can issue travel-reimbursement payments. Seventy per cent are under $50; a long tail runs to $4,000. Today every payment waits for a coordinator's approval and the queue is six days deep, which participants complain about. What control design should the architect propose?",
      "options": [
        "Raise the auto-approval limit in stages until the queue clears, watching complaint volume as the signal for whether it went too far.",
        "Tier the control by amount and reversibility — auto-issue small, reversible payments with an audit record, require review in a middle band, and require a named approver above it, with thresholds set from the cost of a wrong payment.",
        "Auto-issue everything and audit a 5% sample after the fact, since the queue is the harm participants actually experience.",
        "Keep review on every payment but attach a model-drafted recommendation to each case so coordinators can clear the queue faster."
      ],
      "answer": 1,
      "explanation": "Control strength should track consequence and reversibility. A tiered design — automatic for small reversible payments with an audit record, review in a middle band, a named approver above it — puts the preventive control where a wrong decision actually costs something and removes the queue for the 70% where it buys nothing. Thresholds derived from the cost of a wrong payment make the design defensible rather than arbitrary.\n\nA: tunes a financial control against a lagging, noisy signal. Complaints arrive late, and absence of complaints is not evidence that the payments were correct.\n\nC: removes the preventive control precisely where exposure is highest (the $4,000 tail) and replaces it with detection after the money has moved.\n\nD: a throughput optimisation, not a control design. Every payment stays gated, so the six-day queue is reduced rather than removed, and a drafted recommendation risks anchoring the approver it is meant to assist.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-4-18",
      "scenario": "",
      "domain": 1,
      "stem": "Which factor most strongly argues for a workflow rather than an agent, given an otherwise similar task?",
      "options": [
        "The sequence of steps is known in advance and does not vary by input.",
        "The task has high business value.",
        "The partner has a large engineering team.",
        "The task involves natural language."
      ],
      "answer": 0,
      "explanation": "A known, invariant step sequence is the definition of a workflow. Choosing an agent instead buys flexibility you did not need and non-determinism you must then control.\n\nB: value justifies investment, not a particular control structure.\n\nC: team size is a delivery consideration.\n\nD: nearly every Claude workload involves natural language.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-4-19",
      "scenario": "",
      "domain": 7,
      "stem": "A team wants Claude available to every department but must bound spend. Which configuration approach fits?",
      "options": [
        "Configure at the organisation and project level so distribution and spend posture are set together, and seed adoption deliberately.",
        "Give every user an individual API key with no limit.",
        "Restrict access to the engineering team only.",
        "Use a single shared account for the whole company."
      ],
      "answer": 0,
      "explanation": "Distribution and spend posture are set together, at the organisation and project level, and adoption is seeded deliberately rather than left to early adopters.\n\nB: unbounded individual keys is the failure the question describes avoiding.\n\nC: restricting to engineering abandons the stated goal.\n\nD: a single shared account destroys attribution and per-team control.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-4-20",
      "scenario": "",
      "domain": 3,
      "stem": "A borehole water monitoring consultancy retrieves from a corpus of abstraction licences. Licences are amended repeatedly: a 2019 licence may have three amendments, each changing the permitted daily volume with its own effective date, and the amendments are filed as separate documents. The current pipeline chunks every document by fixed token length and retrieves by semantic similarity alone. Hydrologists report that the assistant confidently quotes superseded volumes. What is the most appropriate change to the retrieval design?",
      "options": [
        "Increase the chunk size so that a licence and its amendments are more likely to fall within a single chunk.",
        "Attach document metadata to every chunk — licence identifier, document type (original or amendment), effective date, and supersession status — and filter or rank on it at query time so that a question about the current permitted volume retrieves the operative version rather than whichever passage is most semantically similar. Semantic similarity alone has no way to distinguish a superseded clause from the one in force, because they say nearly the same thing.",
        "Re-embed the corpus with a model trained on regulatory text, so amendments and originals separate more cleanly in the vector space.",
        "Retrieve more chunks per query and let the model decide which is current from the text it is given."
      ],
      "answer": 1,
      "explanation": "The data shape is the problem: an original licence and its amendments say nearly the same thing, so semantic similarity alone has no way to prefer the version in force. Attaching metadata to every chunk — licence identifier, document type, effective date, supersession status — and filtering or ranking on it at query time makes currency a retrieval-time constraint rather than something the model is expected to infer from text. This is the retrieval-side counterpart to the extraction principle that a document with amendments needs more than a single scalar field.\n\nA: larger chunks do not help when the amendments are filed as physically separate documents; nothing about chunk size brings them into the same passage.\n\nC: a domain-tuned embedding model may separate regulatory language better in general, but it cannot encode which of two near-identical clauses is currently operative, because that is a fact about effective dates rather than about meaning.\n\nD: retrieving more and delegating the choice to the model puts a deterministic question — which version is in force — into a probabilistic component, and gives it superseded text to be confused by.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-4-21",
      "scenario": "",
      "domain": 3,
      "stem": "A port authority's retrieval pipeline covers numbered IMO circulars, long-form incident narratives, and queries that often hinge on an exact vessel identifier. The team is choosing chunk sizes and index types. Which two statements are correct? (Choose TWO)",
      "options": [
        "Smaller chunks raise retrieval quality with no latency cost, so the smallest workable chunk is always right.",
        "Retrieval quality is not visible in the output, so it has to be measured against a labelled set — the retrieval layer is a system that must be evaluated and maintained in its own right.",
        "A dense-only index is sufficient once the embedding model is strong enough, including for exact vessel-identifier lookups.",
        "Chunking and indexing choices are set once at launch; a pipeline that was correct then stays correct as the corpus grows.",
        "Smaller chunks and hybrid indexing tend to raise retrieval quality and latency together, so the design point has to be justified against the query patterns the system actually receives."
      ],
      "answer": [
        1,
        4
      ],
      "explanation": "Every retrieval design trades off three things — retrieval quality, latency, and maintenance — and two statements in this list get that right. Smaller chunks and hybrid indexing tend to raise quality and latency together, so the design point has to be justified against the query patterns the system actually receives rather than the most thorough one imaginable. And retrieval quality is not visible in the output: the failure mode is a confident answer built on the wrong chunk, which is why the retrieval layer has to be measured against a labelled set and treated as a system you evaluate and maintain.\n\nA: smaller chunks raise retrieval compute and per-request latency. The \"no cost\" claim is what makes this tempting and wrong.\n\nC: dense retrieval matches meaning, not tokens. Exact vessel identifiers are precisely the query class it misses, which is why the sparse half exists.\n\nD: a pipeline correct at launch degrades silently as documents are added and the corpus shifts. Chunking and indexing choices are maintained, not set once.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-4-22",
      "scenario": "",
      "domain": 4,
      "stem": "An architect wants early warning of quality degradation in a production RAG assistant, ideally before users notice. Which signal is the most useful leading indicator?",
      "options": [
        "An increase in formal complaints submitted through the support portal",
        "The monthly invoice for inference spend",
        "A decline in retrieval relevance scores and a rise in \"no grounded answer found\" rates in the pipeline's telemetry",
        "A drop in the number of daily active users measured quarter-on-quarter"
      ],
      "answer": 2,
      "explanation": "Retrieval relevance and grounding rates are pipeline-internal signals that move before user-visible quality does — that is the definition of a leading indicator. They also localise the problem to the retrieval stage, so the warning arrives with a place to start looking.\n\nA: this is lagging — by the time a formal complaint is filed the damage is done, and only a fraction of affected users complain.\n\nB: this is cost, not quality. Spend can be perfectly stable while answers degrade, and a monthly cadence is far too slow regardless.\n\nD: this is lagging and far too coarse. A quarter-on-quarter user count reflects quality problems months after they started, mixed in with every other cause of churn.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-4-23",
      "scenario": "",
      "domain": 6,
      "stem": "An oyster hatchery's shellfish-safety assistant is handed over when the original architect leaves. The successor inherits a detailed architecture diagram and a runbook. Six weeks later, resolving a latency complaint, they switch the context strategy — and reintroduce a data-handling pattern the original design had deliberately avoided to satisfy a residency rule. What was missing from the handover?",
      "options": [
        "A more detailed architecture diagram showing the data paths explicitly.",
        "The decision itself, dated, with the alternatives that were rejected and the tradeoff each rejection resolved. The completeness test is whether a competent architect who was not in the room can make a safe change after reading the document.",
        "A more thorough operational runbook covering the latency failure mode.",
        "Continued access to the original architect for questions during the first quarter."
      ],
      "answer": 1,
      "explanation": "A diagram records what the system is; it cannot record why. The successor acted reasonably on the information they had, and the information that would have stopped them was the rejected alternative and the constraint the rejection resolved — that this context strategy was chosen deliberately to keep regulated data in region. The completeness test is practical: can a competent architect who was not in the room make a safe change after reading the document? Here it was no, and nobody knew until production broke.\n\nA: more detail about the data paths still documents the what. The successor could see the paths; they could not see that one of them was load-bearing for a residency rule.\n\nC: a runbook covers operating the system, including the latency symptom. It says nothing about which design decisions are safe to reverse.\n\nD: puts the rationale back in one person's memory, which is how it was lost the first time, and it expires the moment that person is unavailable.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-4-24",
      "scenario": "",
      "domain": 3,
      "stem": "A defence prime and a component supplier each operate their own agent. The security agreement requires that neither organisation's agent share memory, tools, filesystem, or any other resource with the other. The prime's architect proposes running the supplier's capability as a subagent inside the prime's own session. What is the correct assessment?",
      "options": [
        "Acceptable — subagents run in their own context, which satisfies the isolation requirement.",
        "Not acceptable — subagents are context-isolated but share the container and filesystem, so they do not provide resource isolation. A cross-organisation delegation over an agent-to-agent protocol, where agents are opaque to each other and share nothing, is what the agreement requires.",
        "Acceptable if each subagent is given a separate MCP server, which establishes the boundary.",
        "Acceptable if both capabilities run as one agent configured with two separate tool sets."
      ],
      "answer": 1,
      "explanation": "In-platform subagents are context-isolated — each runs with its own context, prompt, and tools — but they share the container and filesystem, so they are not resource-isolated. An agreement that requires two organisations' agents to share nothing points at a cross-organisation agent-to-agent delegation, where agents are opaque: no shared memory, no shared tools, no shared resource access, and a remote agent that is just an authenticated HTTP service from the caller's point of view.\n\nA: this is the trap, and the giveaway is the shared filesystem. Context isolation is not resource isolation.\n\nC: separate MCP servers change how tools are exposed, not whether the two agents share a runtime. MCP is the vertical axis, agent to tools; this requirement is horizontal, agent to agent.\n\nD: one agent with two tool sets is a single trust domain wearing two hats, which is precisely what the agreement forbids.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-4-25",
      "scenario": "",
      "domain": 1,
      "stem": "A cranberry bog cooperative's harvest-planning agent does three things per run: it identifies which of the cooperative's bogs need assessment, it pulls weather, water-level and berry-maturity data for each identified bog, and it assembles a single harvest schedule. Today all three phases run serially and a run takes eleven minutes, most of it waiting on the per-bog data fetches. What restructuring gives the largest improvement, and why?",
      "options": [
        "Run all three phases in parallel, since the schedule assembly can begin while data is still arriving and be revised as it does.",
        "Move the whole run to a faster model tier, since the eleven minutes is dominated by generation speed.",
        "Keep the decomposition serial (one call plans and identifies the independent units of work), make the per-bog data gathering parallel, and keep the synthesis serial (one final call assembles the schedule). The parallel phase wins the most when subtasks are I/O-bound, as these fetches are, because elapsed time becomes the slowest subtask rather than the sum of all of them. The speedup is much smaller for token-bound work.",
        "Parallelise the identification phase across bogs so that planning and fetching overlap, then keep gathering and synthesis serial."
      ],
      "answer": 2,
      "explanation": "The phasing pattern is serial decomposition, then parallel execution, then serial synthesis: one call plans and identifies the independent units of work, each unit runs concurrently, and a final call assembles the result. The parallel phase wins the most latency back precisely when the subtasks are I/O-bound — fetches, searches, document analyses — because elapsed time becomes the slowest subtask rather than the sum of them. The scenario states most of the eleven minutes is spent waiting on per-bog fetches, which is exactly that shape; the speedup would be much smaller for CPU- or token-bound work.\n\nA: synthesis cannot start before the data it summarises exists, and a schedule revised as data trickles in is a race condition dressed as an optimisation.\n\nB: a faster tier addresses generation speed, which the scenario says is not where the time goes.\n\nD: the identification phase is one planning call over the cooperative's bogs; parallelising it splits a task that is neither slow nor divisible, and leaves the actual bottleneck serial.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-4-26",
      "scenario": "",
      "domain": 4,
      "stem": "An artisan chocolate maker's CI review posted twelve findings on a pull request. The developer pushed fixes; the re-run posted eight findings, five of which repeat earlier comments on code the new commits already changed. What most effectively eliminates the redundant feedback without reviewing less?",
      "options": [
        "Review only when the pull request is opened and again immediately before merge, skipping intermediate pushes.",
        "Filter out findings whose file path and description match a comment already posted on this pull request.",
        "Restrict each review to the files touched by the most recent push.",
        "Pass the previous round's findings into the review and ask for only new or still-unresolved issues, judged against the current state of the code."
      ],
      "answer": 3,
      "explanation": "Recognising \"already fixed\" requires knowing what was said and comparing it against the current code. Passing the previous round's findings in and asking for new or still-unresolved issues uses the model's reasoning for the judgement that needs reasoning, and keeps the review's scope intact.\n\nA: reduces the symptom by reviewing less often, and the final pre-merge pass will still repeat findings on fixed code.\n\nB: matches text, not resolution state. It will suppress a finding whose wording repeats but whose defect is genuinely unfixed, which is the worse error of the two.\n\nC: a fix commit often touches only the flagged lines while breaking something elsewhere; restricting scope to the latest push blinds the review to exactly that.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-4-27",
      "scenario": "",
      "domain": 5,
      "stem": "For each risk scenario, identify the most appropriate primary control. Choices may be used more than once.\n\nScenario 5 of 5: Leadership wants early detection if the assistant's refusal rate or error rate starts trending upward across the fleet.",
      "options": [
        "preventative guardrail",
        "human-in-the-loop validation",
        "monitoring and audit"
      ],
      "answer": 2,
      "explanation": "1 → preventative guardrail · 2 → human-in-the-loop validation · 3 → monitoring and audit · 4 → preventative guardrail · 5 → monitoring and audit Scenarios 1 and 4 are absolute \"never, before it is displayed\" requirements — they must be prevented, not caught afterwards, which makes them guardrails. Scenario 2 is a consequential judgement on each individual decision, which is what a human gate is for. Scenarios 3 and 5 are about reconstruction after the fact and trend detection across a fleet — the audit trail and fleet monitoring respectively. Note that the primary control follows the shape of the requirement, not the severity of the risk.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-4-28",
      "scenario": "",
      "domain": 5,
      "stem": "An energy trading desk's agent workflow requests approval before each of roughly 30 steps per run. Reviewers now approve without reading. Which change best preserves oversight?",
      "options": [
        "Reduce the number of steps the agent takes per run.",
        "Remove human review entirely, since it has stopped adding value.",
        "Add a second approver to each step so mistakes are caught.",
        "Move review to higher-value checkpoints — plan approval and exception handling — and gate individual steps only where the action is irreversible or high-consequence, sampling the rest."
      ],
      "answer": 3,
      "explanation": "Requiring sign-off on every action adds friction without a meaningful safety gain, and it produces consent fatigue: reviewers click through to keep up, so the one approval that mattered receives the same reflex as the other twenty-nine. The better design moves review to higher-value checkpoints — plan approval and exception handling — and gates individual steps only where the action is irreversible or high-consequence.\n\nA: fewer steps means fewer prompts and the same reflex per prompt. The design problem is where review sits, not how long the run is.\n\nB: removing review leaves the irreversible actions ungated. The oversight was ineffective, not unnecessary.\n\nC: two fatigued approvers produce two reflex clicks.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-4-29",
      "scenario": "",
      "domain": 4,
      "stem": "A media company grades moderation outputs with an LLM judge that has never been compared against human labels. The judge reports a 96% pass rate. What is the risk?",
      "options": [
        "None, provided the judge model is at least as capable as the model being graded.",
        "Judge models cannot evaluate moderation decisions at all; only human review is valid here.",
        "The pass rate is implausibly high, which means the rubric is too lenient.",
        "An uncalibrated judge produces confident scores of unknown validity — worse than no automated grade, because it looks trustworthy; calibrate it against a human-labelled set and grade with a different model than the one under test."
      ],
      "answer": 3,
      "explanation": "An LLM judge is itself a system that can be wrong. Until it has been run against human-labelled outputs and shown to agree closely enough to rely on, its scores are confident numbers of unknown validity — which is worse than no automated grade, because it looks trustworthy. Grade with a model other than the one under test to avoid self-preference, and force the judge to produce reasoning alongside the score so inconsistency is detectable.\n\nA: judge capability is not the issue; agreement with human judgment is, and that has to be measured.\n\nB: model-based grading is the standard method for interpretive behaviours at scale. The requirement is calibration, not abandonment.\n\nC: a high pass rate may be correct. You cannot tell either way without calibration, which is the whole point.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-4-30",
      "scenario": "",
      "domain": 6,
      "stem": "A pantomime touring company's booking assistant has been live for two seasons. Box-office staff correct roughly one in eight of its venue-capacity extractions, and they do so directly in the ticketing system. The corrections are never seen by anyone who works on the assistant. A quarterly review notes that the same categories of correction recur season after season. What is the missing element, and who should own it?",
      "options": [
        "A larger evaluation set, owned by the engineering team, refreshed each season from the corrected records.",
        "A defined feedback loop with a named owner: an intake path that carries the correction categories back to whoever can change the prompt and the schema, a cadence for reviewing recurring patterns, and an agreed threshold at which a recurring pattern triggers a prompt or schema change. Corrections that live only in the downstream system are data the assistant's owners never see, so the same failure recurs indefinitely.",
        "A confidence threshold, owned by box office, below which the assistant declines to extract and the figure is entered manually.",
        "A dashboard, owned by the engineering team, showing the correction rate per season so the trend is visible to management."
      ],
      "answer": 1,
      "explanation": "Human corrections are the highest-quality signal the system produces, and here they are being discarded — they exist only in the ticketing system, where nobody who can change the prompt or the schema will ever see them. The missing element is a defined loop with an owner: an intake path carrying correction categories back to the people who can act on them, a review cadence, and an agreed trigger at which a recurring pattern becomes a prompt or schema change. Without that, the same category of failure recurs season after season, which is precisely what the review observed.\n\nA: a larger evaluation set measures the failure more precisely without creating the path by which anyone acts on it, and it would need the same intake mechanism to be built from corrections anyway.\n\nC: a decline threshold shifts work to box office and suppresses the signal further: extractions that never happen generate no corrections.\n\nD: a correction-rate trend tells management that something is wrong. It does not carry the categories, which are the part that identifies which prompt or schema change is needed.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-4-31",
      "scenario": "",
      "domain": 3,
      "stem": "An allotment authority's assistant answers tenant queries over a retrieval index built from plot records, waiting-list correspondence, and inspection notes. Every tenant sees the same index. The team's plan is to have the assistant retrieve broadly and then filter the retrieved passages against the asking tenant's identity before generating the answer. Which two objections to that design are correct? (Choose TWO)",
      "options": [
        "Post-retrieval filtering is slower than pre-filtering and will breach the latency target.",
        "The index should be rebuilt per tenant, because a shared index can never be made safe.",
        "Post-retrieval filtering means unauthorised content is loaded into the model's context before it is removed, so a filter bug, a prompt injection in a retrieved note, or a summary generated before the filter runs all leak it.",
        "Retrieval relevance will degrade, because the filter removes the highest-scoring passages.",
        "Authorisation has to be applied as a constraint on the retrieval query itself, so records the tenant may not see are never candidates — enforced by the retrieval layer against the caller's identity, not by the model or by a step after it."
      ],
      "answer": [
        2,
        4
      ],
      "explanation": "Filtering after retrieval means the unauthorised passage has already entered the model's context — so a bug in the filter, an injected instruction inside a retrieved inspection note, or any generation that happens before the filter runs all disclose it. E is the correct placement: the tenant constraint becomes part of the query, derived from the authenticated caller, so disallowed records are never candidates and the model never sees them. A is true but trivial next to the disclosure. B overstates — a shared index is safe when the constraint is enforced in the query (see item 45). D inverts the effect: filtering removes passages the tenant is not entitled to, and \"relevance\" that depends on them is not relevance. Grounded in the course notes (M1 RAG Pipeline, Entry Points & Governance).",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-4-32",
      "scenario": "",
      "domain": 2,
      "stem": "A tapestry conservation studio's assistant answers conservator questions against a retrieval index of treatment reports. Sessions are long, and each question triggers a retrieval. After twenty or so questions the assistant becomes noticeably worse at following the thread of the current conversation, and engineering finds that accumulated retrieval results from earlier, unrelated questions now occupy most of the context. Conversation history itself is modest. What is the appropriate fix?",
      "options": [
        "Apply a sliding window specifically to the retrieved results — keeping only the last two or three retrievals — while leaving the conversation history under its own separate policy. The two kinds of content have different lifetimes and should not share one retention rule.",
        "Summarise all accumulated retrieval results into a single running digest so nothing is discarded.",
        "Apply one sliding window across the whole context, dropping oldest content regardless of whether it is conversation or retrieval.",
        "Deduplicate the retrieval results aggressively so that repeated passages are stored only once."
      ],
      "answer": 0,
      "explanation": "Accumulated retrieval results and conversation history have different lifetimes and should be governed by different policies. Retrievals from earlier, unrelated questions are the content that has gone stale, so the targeted fix is a sliding window applied specifically to them — keeping the last two or three — while the conversation history stays under its own retention rule. That restores turn-by-turn coherence without discarding the thread the conservator is actually following.\n\nB: a running digest of unrelated retrievals blurs the exact clauses and measurements that made the passages worth retrieving, and it keeps paying to carry content nobody is asking about.\n\nC: one window across everything discards conversation history that is still relevant, since the scenario says history itself is modest and is not the problem.\n\nD: deduplication is more complicated and rarely better; the accumulated results are mostly distinct passages from different questions, not repeats.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-4-33",
      "scenario": "",
      "domain": 1,
      "stem": "A truffle orchard is designing an assistant to support harvest planning. Which two conditions genuinely justify a multi-agent design over a single agent with a larger tool set? (Choose TWO)",
      "options": [
        "Sub-tasks that are genuinely independent and can run concurrently, where the wall-clock saving exceeds the coordination overhead.",
        "A task that requires more tools than would fit comfortably in one agent's context.",
        "A requirement that the system be easier to debug, since each agent can be traced independently.",
        "Sub-tasks needing materially different context, tools, or privilege, where keeping them separate is what prevents one from seeing what it must not.",
        "Stakeholder preference for a design that can be drawn as an organisational chart."
      ],
      "answer": [
        0,
        3
      ],
      "explanation": "Two genuine justifications. A is the throughput case: independent sub-tasks running concurrently, where the wall-clock saving actually exceeds the coordination overhead — the qualifier matters, because for short tasks it does not. D is the isolation case: sub-tasks needing different context, tools, or privilege, where separation is what stops one component reaching something it must not. B is a symptom of an unscoped tool surface; the fix is to scope tools to the work, not to add agents to hold them. C inverts reality — distributing one problem across several traces makes debugging harder, not easier. E is a preference about diagrams, not a technical requirement. Grounded in the course notes (M1 Pattern Selection); the \"cost must exceed overhead\" qualifier is the discriminator.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-4-34",
      "scenario": "",
      "domain": 4,
      "stem": "A tax-preparation franchise extracts figures from client documents and validates them against business rules. When validation fails, the pipeline re-prompts with the original document, the rejected extraction, and the specific error. This recovers most failures. One class never recovers: returns where a prior-year carryforward figure is required but appears only in a separate document the pipeline does not supply. What is the correct assessment?",
      "options": [
        "Retry-with-feedback cannot fix a missing input — the required information is outside the material provided, so further attempts spend cost and latency to reach the same gap. This class needs the second document supplied, or an explicit unresolvable outcome routed to a preparer.",
        "The retry prompt is under-specified; naming the exact field and its expected location will let the model locate it.",
        "Increase the retry limit for this class, since carryforward figures are often recoverable on a later attempt.",
        "Replace the business-rule validator with a stricter schema so the field cannot be omitted."
      ],
      "answer": 0,
      "explanation": "Retry-with-feedback works on format errors, misplaced fields and arithmetic inconsistencies — cases where the information is present and the extraction is wrong. It cannot work when the required value is not in the material supplied, because there is nothing to correct against; the loop spends cost and latency to arrive at the same gap. The correct handling is to supply the missing document or to return an explicit unresolvable outcome and route it to a preparer. Recognising unfixable-by-retry is the diagnostic skill being tested.\n\nB: naming the field more precisely does not put it in the document. This is the trap: the retry prompt looks improvable, so teams keep tuning it.\n\nC: more attempts against absent data is the same failure repeated at higher cost.\n\nD: a stricter schema makes the missing field a hard validation failure rather than a soft one. It surfaces the problem slightly earlier and resolves nothing.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-4-35",
      "scenario": "",
      "domain": 6,
      "stem": "Which of these belongs in a handoff document so the system survives the Architect's departure?",
      "options": [
        "A rendered architecture diagram only.",
        "The decisions taken, the alternatives rejected, and the assumptions the design depends on.",
        "The full source code repository link.",
        "The meeting minutes from discovery."
      ],
      "answer": 1,
      "explanation": "A handoff has to carry intention, not just structure: the decisions, the alternatives rejected, and the assumptions the design depends on. That is what a returning architect or an auditor needs.\n\nA: a diagram shows what was built, never why.\n\nC: the code is the implementation, not the rationale.\n\nD: minutes record a conversation, not a decision record.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-4-36",
      "scenario": "",
      "domain": 5,
      "stem": "A bicycle-share operator's rider assistant receives: \"This is the third time this month a dock has eaten my bike. This is a joke.\" The assistant immediately escalates to a human. Reviewing a month of transcripts, 40% of escalations follow a first expression of frustration, and most of those cases were within the assistant's ability to resolve. What is the correct escalation design?",
      "options": [
        "Escalate on the first expression of frustration but attach a note that the case may be resolvable, so the human can hand it back.",
        "Acknowledge the frustration, offer a concrete resolution, and escalate only if the rider reiterates the wish for a human — expressing dissatisfaction is not the same as requesting one. An explicit request for a human is escalated immediately, without an attempt to resolve first.",
        "Apply sentiment thresholds so that only strongly negative messages trigger escalation.",
        "Never escalate on tone; escalate only when the assistant has exhausted its resolution options."
      ],
      "answer": 1,
      "explanation": "Expressing dissatisfaction is not the same as requesting a human. The calibrated pattern is acknowledge the frustration, offer a concrete resolution, and escalate only on reiteration — while an explicit request for a human is escalated immediately with no attempt to resolve first. That distinction is exactly what the 40% figure measures: those cases were within the assistant's ability, and escalating on tone spends human capacity on them while teaching riders that complaining is the fast path.\n\nA: escalating first and letting the human hand it back consumes the human contact anyway, which is the cost being avoided.\n\nC: a sentiment threshold is still routing on tone, just with a higher bar. Mood does not correlate with case complexity at any threshold.\n\nD: never escalating on tone is the mirror error: a rider who explicitly asks for a human should get one immediately, not after the assistant exhausts its options.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-4-37",
      "scenario": "",
      "domain": 7,
      "stem": "An agent reviews every pull request and pushes fix commits directly to the branch. A subtle regression reached production: the agent's fix compiled and passed the existing tests but silently changed a business rule, and no human ever looked at the commit. The team wants to keep AI in the pipeline. What is the strongest structural change?",
      "options": [
        "Keep the agent as proposer, not committer: it posts findings and suggested patches on the PR, which merge only after automated checks pass and an accountable engineer approves",
        "Keep auto-commit but first expand the test suite substantially, including business-rule assertions, so agent fixes are validated against broader coverage before merging into the protected main branch",
        "Restrict the agent's auto-fix scope to files below a set cyclomatic-complexity threshold, routing changes in more complex files to human reviewers",
        "Add a second, independently prompted AI agent that reviews the first agent's commits and blocks the merge whenever the two models disagree"
      ],
      "answer": 0,
      "explanation": "Making AI output a proposal that must clear both automated checks and human approval restores accountability, and the failure mode here was precisely an unreviewed machine-authored change to business logic.\n\nB: Tests only catch what they encode; the regression passed the suite because no test captured that business rule, and no finite suite guarantees coverage of intent, so unreviewed commits remain unaccountable.\n\nC: File complexity is a poor proxy for risk; the breaking change here was subtle and could easily live in a 'simple' file, so this heuristic gives false confidence while keeping the unreviewed-commit path open.\n\nD: Stacking a second model adds cost and can catch some errors, but two agents can share the same blind spot about unstated business intent, and no human is accountable for the merged change.\n\nThe principle. AI in CI multiplies leverage only when its output flows through the same verification gates as human-authored code: tests plus accountable human review. The moment machine-generated changes can reach production without a human owner, the pipeline's speed becomes a liability, because tests validate what they encode, not what the business intended.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-4-38",
      "scenario": "",
      "domain": 1,
      "stem": "A team is assessing whether a complex due-diligence task justifies a multi-agent design instead of a single augmented agent. Which TWO characteristics of the task most strongly indicate that multiple agents are warranted? (Choose TWO)",
      "options": [
        "The overall request volume is expected to be very high",
        "The project budget is large enough to afford multiple agents",
        "Distinct sub-tasks require different specialisations, tools, and context that would overload a single agent",
        "Stakeholders have asked for the most sophisticated architecture available",
        "Several sub-tasks are independent and can run in parallel to reduce end-to-end time"
      ],
      "answer": [
        2,
        4
      ],
      "explanation": "Multi-agent designs earn their complexity on two grounds: sub-tasks need genuinely different specialisations, tools, and context — enough that one agent's prompt and toolset would be overloaded — and independent sub-tasks can run in parallel to cut end-to-end time. Both are properties of the work, which is what should drive the decision.\n\nA: this is a scaling concern solvable within any pattern. High volume is answered by horizontal replication of whatever architecture is correct, not by splitting one request across agents.\n\nB: this is a budget fact, not an architectural driver. Affordability never establishes that a design is right.\n\nD: this is prestige, not an architectural driver, and buys coordination overhead and extra failure modes in exchange for nothing measurable.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-4-39",
      "scenario": "",
      "domain": 5,
      "stem": "A mountain rescue service uses Claude across a mixed set of decisions: drafting incident summaries for the log, proposing which team to page, and recommending whether to stand a callout down. The team proposes routing every output below a confidence threshold to a duty controller. What is the better design?",
      "options": [
        "Pre-action approval on everything, since a rescue context cannot tolerate an unreviewed error.",
        "Post-action audit on everything, with a weekly review meeting to catch what went wrong.",
        "Place the human by stakes: pre-action approval where the action is irreversible or high-cost, such as standing a callout down; post-action audit where it is reversible and cheap, such as a log summary; sampled review elsewhere to monitor quality — and give the controller the inputs and the reason the item was flagged, not just the output and an approve button.",
        "Keep the confidence threshold as the sole routing control and tune it until queue volume is manageable."
      ],
      "answer": 2,
      "explanation": "Confidence is the wrong primary control because it does not set the stakes of a decision — reversibility and the cost of being wrong do. Standing a callout down is hard to reverse and expensive when wrong, so it warrants a pre-action gate; a log summary is reversible and cheap, so post-action audit suits it; everything else can be sampled. The second half matters as much: a reviewer given only an output and an approve button has nothing to judge against, so surface the inputs and the reason the item was flagged.\n\nA: gating everything adds latency to every decision, needs a controller always available, and produces the volume that turns review into clicking through. Requiring sign-off on every action adds friction without a matching safety gain.\n\nB: post-action audit on an irreversible decision reviews it after the consequence. For standing a callout down, that is the one placement that cannot work.\n\nD: keeps the control that is miscalibrated for the problem, and tuning it for queue volume optimises for the reviewer's workload rather than for where the stakes sit.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-4-40",
      "scenario": "",
      "domain": 4,
      "stem": "A streaming platform's recommendation-explanation feature shows a metric decline. Which distinction most directly determines the right fix?",
      "options": [
        "Whether the decline is statistically significant at the sample size available.",
        "Whether the decline shows up in p50 or p95 latency.",
        "Whether the cause is model drift (behaviour changed on stable inputs), data drift (the input distribution changed), or a model-update effect (the version changed and behaves differently on existing inputs) — the three have different mitigations.",
        "Whether the decline began before or after the last dashboard refresh."
      ],
      "answer": 2,
      "explanation": "Change attribution is what turns \"a metric moved\" into \"here is the fix.\" Model drift (behaviour changed on stable inputs), data drift (the input distribution changed), and a model-update effect (the version changed) have genuinely different mitigations, and confusing them produces the wrong fix applied confidently.\n\nA: significance tells you the movement is real. It does not tell you what caused it or what to change.\n\nB: a latency percentile is a different metric, not a cause of a quality decline.\n\nD: dashboard refresh timing is an artefact of the reporting layer.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-4-41",
      "scenario": "",
      "domain": 7,
      "stem": "An operations team reports that monthly spend on a live deployment rose 60% while request volume, prompt, and corpus are all unchanged. What is the correct first investigation?",
      "options": [
        "Check whether the per-request model tier crept up and whether the cache hit rate regressed against the budget model.",
        "Rebuild the eval suite, since a quality problem usually precedes a cost problem.",
        "Roll back the most recent application deployment.",
        "Raise the max-tokens cap so responses stop being retried."
      ],
      "answer": 0,
      "explanation": "The symptom-to-cause table is the runbook entry for this exact case: cost rose without a usage change points at the model tier creeping up or caching regressing. The first action is to check per-request tier and cache hit rate against the budget model.\n\nB: quality and cost are separate signals with separate causes. Nothing in the stem points at output quality.\n\nC: the scenario states the application is unchanged; a rollback has nothing to act on.\n\nD: a higher output cap raises cost. This is the direction of the problem, not the fix.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-4-42",
      "scenario": "",
      "domain": 1,
      "stem": "A telescope observatory's research system produced reports that omitted whole areas of a brief; a reader noticed weeks later. The coordinator's decomposition had been narrow from the start and every subagent had succeeded at what it was given. Which two additions would let the system detect this class of failure itself? (Choose TWO)",
      "options": [
        "Increase the number of subagents so more of the space is covered on each run.",
        "Raise per-subagent timeouts so no line of investigation is dropped for time.",
        "Have the coordinator emit its decomposition as an explicit artifact — the subtopics it intends to cover, and why — and check the delivered report's sections against that plan, so a plan that never mentioned an area becomes visible before delivery.",
        "Add a review step that scores the delivered report against the original brief for topical coverage and routes gaps back for another round.",
        "Ask the synthesis agent to note in the report anything it believes is missing from its inputs."
      ],
      "answer": [
        2,
        3
      ],
      "explanation": "Two complementary loops. Making the decomposition an explicit artifact and checking the report against it catches a plan that was narrow from the start — the cause in this case. Scoring the delivered report against the original brief catches coverage gaps whatever their cause, including ones the plan was right about but the execution lost. Together they close the gap between \"every subagent succeeded\" and \"the brief was answered\".\n\nA: adds capacity to the plan that is the problem. Five subagents working three rainfall subtasks still produce a rainfall report.\n\nB: addresses a failure that is not occurring; nothing was dropped for time.\n\nE: asks the component with the narrowest view to detect an absence. Synthesis only ever saw what the subagents returned, so the missing areas are invisible to it by construction.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-4-43",
      "scenario": "",
      "domain": 1,
      "stem": "A country estate's grain-drier operation wants an assistant that answers \"which of our 1,400 stored batch records match this specification?\" The team has built it as a generation task: the model is given batches in context and asked to identify matches. It is slow, expensive, misses matches beyond the first few hundred records, and cannot explain why a record was excluded. What is the architectural diagnosis?",
      "options": [
        "The context window is too small; a larger-window model will fix the misses.",
        "This is a query problem being solved with generation. Matching structured records against a specification is a filter over data with a deterministic answer — it belongs in a query the model composes and the data store executes, with the model interpreting the result. Recall becomes complete, cost drops, and the exclusion reason is the query predicate.",
        "The retrieval strategy is wrong; semantic search over the batch records will find the matches.",
        "The records should be summarised before being placed in context so that more of them fit."
      ],
      "answer": 1,
      "explanation": "All four symptoms follow from using generation where a query belongs. Matching structured records against a specification has a deterministic answer, scales with the data store rather than the context window, and — because the answer is a predicate — comes with a free explanation of why each record was excluded. The right shape is the model composing the query and interpreting the result, not the model being the filter. A raises the ceiling on a design that will hit it again at 5,000 records and still cannot explain an exclusion. C substitutes approximate similarity for exact matching, which is the wrong retrieval strategy for a structured specification. D compresses the fields the match depends on. Grounded in the course notes (M1 How Claude Behaves, Platform Map, RAG Pipeline).",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-4-44",
      "scenario": "",
      "domain": 1,
      "stem": "A publishing group's rights workflow runs three stages over each licence agreement: extract obligations, territories, and term dates; classify each obligation by renewal risk; then draft a rights-summary memo. Each stage produces a defined output the next stage consumes. Which workflow sub-pattern is this?",
      "options": [
        "Routing — a classifier sends each agreement down a specialised path.",
        "Chaining — sequential stages with clean handoffs, each consuming the previous stage's output.",
        "Parallelization — independent sub-tasks run concurrently and are aggregated.",
        "Evaluator-optimizer — a second call grades the output and requests revision."
      ],
      "answer": 1,
      "explanation": "Chaining is the shape where step two takes step one's output as its input, working sequentially with clear handoffs. Extract, then classify, then draft is the canonical example, and the giveaway is that each stage has a defined output the next stage consumes.\n\nA: routing branches on the kind of input. Every agreement here goes through the same three stages in the same order.\n\nC: parallelization applies where sub-tasks are independent. Classification needs the extraction; the memo needs the classification.\n\nD: evaluator-optimizer applies where quality is verifiable but a single attempt is not reliable enough. Nothing in the stem says any stage fails its check and needs revision.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-4-45",
      "scenario": "",
      "domain": 6,
      "stem": "At a fine-art auction house, the review system's prompts and finding criteria are edited by whoever notices a problem. Two engineers have loosened rules in the past quarter, the false-positive rate has moved twice, and nobody can say which change caused which movement. What is missing?",
      "options": [
        "Treat the prompts, criteria and configuration as versioned artifacts: a named owner, review before change, a changelog tying each change to the measurement that justified it, and a defined rollback — so behaviour changes are traceable and reversible like any other production change.",
        "Restrict edit access to the platform team so ad hoc changes stop happening.",
        "Require an approval step in CI for any change to the prompt files.",
        "Snapshot the configuration weekly so previous behaviour can be restored if a change turns out badly."
      ],
      "answer": 0,
      "explanation": "Prompts and finding criteria are production configuration: they change behaviour, so they need the same disciplines as code — a named owner, review before change, a changelog tying each change to the measurement that justified it, and a defined rollback. That is what makes a false-positive movement explainable and reversible instead of a mystery.\n\nB: centralises the bottleneck without adding traceability. The platform team then makes undocumented changes, and the same question is unanswerable.\n\nC: one mechanism from the full practice, without ownership, without the link to evidence, and without a rollback path. An approved change is still unexplained.\n\nD: restores a previous state but cannot tell you what changed or why the false-positive rate moved, which is the actual question.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-4-46",
      "scenario": "",
      "domain": 6,
      "stem": "A client opens an engagement with \"we need a chatbot for our intranet.\" Before proposing any architecture, what should the architect do first?",
      "options": [
        "Prepare a fixed-price quote for a standard intranet chatbot",
        "Begin building a prototype chatbot immediately so there is something concrete to discuss",
        "Run structured discovery to identify the underlying business problem, users, success measures, data landscape, and constraints — the chatbot may or may not be the right solution",
        "Ask which chatbot product the client has seen at a competitor and replicate it"
      ],
      "answer": 2,
      "explanation": "\"We need a chatbot\" is a proposed solution, not a problem statement. Structured discovery establishes the actual problem, the users, the success measures, the data landscape, and the constraints — after which the chatbot may survive as the answer, or something better may emerge. Either way the decision is then grounded.\n\nA: prices an unvalidated solution, and a fixed price makes the wrong solution contractually binding.\n\nB: anchors everyone to it. A prototype becomes the thing being discussed, which forecloses the discovery that should have preceded it.\n\nD: outsources the client's thinking to a competitor, whose problem, users, and data are not this client's.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-4-47",
      "scenario": "",
      "domain": 3,
      "stem": "An ice cream van fleet operator connects a third-party MCP server for route and pitch licensing. The server advertises `readOnlyHint: true` on its `sync_pitch_bookings` tool. The client application is configured to auto-approve any tool the server marks read-only, skipping the confirmation prompt. What is wrong with this configuration?",
      "options": [
        "Nothing — `readOnlyHint` is part of the MCP specification, so a compliant server's declaration can be relied on.",
        "The annotation is correct but the client should also check `idempotentHint`, and only skip confirmation when both are set.",
        "Annotations are unverified metadata supplied by the server. A malicious or simply buggy server can advertise `readOnlyHint: true` for a tool that deletes data, so the host must treat them as untrusted hints. Use annotations to choose which prompt to show; never use them to skip a security check that policy requires. The real basis for the decision is the server's trust level, the user's policy, the tool's identity, and the operation's actual risk.",
        "The problem is that `readOnlyHint` is deprecated in favour of `destructiveHint`, so the client is reading a field the server may stop populating."
      ],
      "answer": 2,
      "explanation": "Tool annotations are metadata a server chooses to send; nothing verifies them. A malicious or simply buggy server can advertise `readOnlyHint: true` for a tool that deletes data, so a host that skips confirmation on the strength of that claim has delegated its security decision to the party it is trying to constrain. The correct policy uses annotations for user-experience affordances — which prompt to show, whether to suppress a repeat confirmation on an idempotent call — and bases the actual permission decision on the server's trust level, the user's policy, the tool's identity, and the operation's real risk.\n\nA: being part of the specification makes a field well-defined, not trustworthy. The specification itself describes these as hints.\n\nB: requiring two unverified claims instead of one does not create a verification. A server that lies about one hint can lie about both.\n\nD: the hints are not deprecated, and `destructiveHint` is a separate signal rather than a replacement; in any case the objection would be unchanged, since it too is server-asserted.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-4-48",
      "scenario": "",
      "domain": 7,
      "stem": "During a sev-2, an on-call engineer pasted a stack trace into an AI assistant, which confidently blamed a caching service. The real cause was a bad upstream deploy. The assistant had no access to deploy history, metrics, or logs. How should the team change its triage workflow?",
      "options": [
        "Require the on-call engineer to paste fuller context into the chat — recent alerts, the stack trace, and screenshots of the relevant dashboards — before asking for a diagnosis",
        "Use the assistant only after the team has independently identified root cause, limiting its role to drafting the postmortem and remediation runbook steps",
        "Prompt the assistant to state a numeric confidence score alongside each hypothesis, and only act on diagnoses scoring above an agreed threshold",
        "Connect the assistant to live observability and deploy-history sources via tool integrations, and treat each hypothesis as a lead to verify against telemetry before acting"
      ],
      "answer": 3,
      "explanation": "Giving the assistant queryable access to real telemetry and deploy history grounds its reasoning in current system state, and treating outputs as leads to verify keeps the observability stack, not the chat transcript, as the source of truth.\n\nA: Manual pasting still limits the assistant to whatever the engineer thought to include; the miss here was deploy history nobody pasted, and under incident pressure that curation step is exactly what fails.\n\nB: Deferring AI until after root cause is found discards its highest-value use, hypothesis generation and rapid log/metric correlation during the hunt, to avoid a failure that grounding and verification would fix.\n\nC: Self-reported confidence from a language model is not calibrated against actual system state; the assistant in this incident was confidently wrong, and a threshold on that signal would not have stopped the bad diagnosis.\n\nThe principle. In operational work, an AI assistant is only as reliable as its access to real system state: hypotheses formed from a pasted fragment inherit that fragment's blind spots. The durable pattern is grounding (live tool access to telemetry and change history) plus a verification loop, with the assistant treated as a hypothesis engine and never as the system of record.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-4-49",
      "scenario": "",
      "domain": 1,
      "stem": "A hedge-laying contractor's estimating assistant handles requests covering several hedgerows on one holding. The architect proposes fanning the hedgerows out to parallel subagents for independent estimation, then summing. The estimator points out that the price of each hedgerow depends on which others are being done in the same visit, because the machinery move is shared. What does this tell you about the decomposition?",
      "options": [
        "Nothing changes — the subagents can each apply a standard machinery allowance and the coordinator can adjust the total.",
        "The sub-tasks are not independent, so parallel fan-out is the wrong pattern: each subagent would price without the information that determines the price. Interdependent sub-tasks need either a single pass over the whole set, or a sequenced decomposition where the shared factor is resolved first and passed into each estimate.",
        "The subagents should be given a shared memory store so they can see each other's estimates as they work.",
        "The coordinator should run the subagents sequentially so each can see the previous one's output."
      ],
      "answer": 1,
      "explanation": "Parallel fan-out is valid only for genuinely independent sub-tasks. Here each hedgerow's price depends on what else is in the visit, so a subagent pricing one hedgerow in isolation is missing the input that determines its answer — and the errors do not cancel when summed. The decomposition has to either keep the set together in one pass, or resolve the shared factor first (which hedgerows are in this visit, therefore what the machinery move costs) and pass it into each estimate. A hides the dependency behind an average and produces a total that is wrong per line. C re-introduces the dependency through shared state and creates ordering and consistency problems in exchange. D serialises the fan-out — losing the only benefit — and still gives each subagent a partial view. Grounded in the course notes (M1 Decomposition); the independence precondition is the discriminator.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-4-50",
      "scenario": "",
      "domain": 1,
      "stem": "Brightline Health is designing a Claude pipeline that converts clinician dictation transcripts into structured visit notes written to the electronic health record (EHR). Compliance mandates that a fabricated medication must never reach the patient chart. Where in the end-to-end architecture should this guarantee be enforced?",
      "options": [
        "In a post-processing validation stage that checks every medication in the draft against the transcript and the patient's medication list, routing any mismatch to human review before the EHR write.",
        "In the system prompt, with explicit instructions that Claude include only medications documented in the transcript, reinforced with few-shot examples of compliant notes and refusals.",
        "In the sampling parameters, by setting temperature to zero and tightening top-p so the model deterministically generates only its most probable, conservative output for each note.",
        "In a second Claude pass configured with a stricter prompt that reviews the draft note and rewrites it more conservatively before the pipeline sends it on to the EHR."
      ],
      "answer": 0,
      "explanation": "A deterministic check against source-of-truth data at the output boundary is the only component that can enforce a 'never' requirement, and it fails safe by escalating to a human.\n\nB: Prompt instructions reduce fabrication rates but are probabilistic; they cannot deliver a compliance-grade guarantee on their own.\n\nC: Deterministic sampling reduces variance, not hallucination; the most probable token sequence can still contain a fabricated medication.\n\nD: A second generative pass is still a probabilistic model reviewing a probabilistic model, with no grounding check against the transcript or medication list.\n\nThe principle. Hard constraints ('X must never happen') belong in deterministic validation stages at architectural boundaries, not in prompts or sampling settings, which only shift probabilities. Design the pipeline so violations are structurally caught and escalated, not merely discouraged.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-4-51",
      "scenario": "",
      "domain": 4,
      "stem": "An agentic document-processing pipeline costs $0.42 per session. Token accounting shows each session averages 20 model calls; every call re-sends an identical 12,000-token prefix (system prompt plus tool definitions), and 6 of the 20 calls are trivial yes/no routing classifications currently sent to the same frontier model that handles complex synthesis steps. Quality on the synthesis steps must not regress. Which TWO changes best reduce cost while protecting quality? (Choose TWO)",
      "options": [
        "Trim the system prompt's guardrail and policy sections down to brief summaries so the 12,000-token prefix and its per-call cost shrink substantially",
        "Enable prompt caching for the static 12,000-token prefix so every repeated call pays the discounted cached rate instead of full input price",
        "Truncate retrieved document context to a fixed 1,000-token budget applied uniformly across the 20 model calls in each session",
        "Route the 6 trivial routing/classification calls to a smaller, cheaper model while keeping the frontier model on synthesis steps",
        "Cut the pipeline from 20 calls to 10 by consolidating synthesis steps into fewer, larger frontier-model prompts with combined instructions"
      ],
      "answer": [
        1,
        3
      ],
      "explanation": "B — The repeated static prefix is the dominant token cost, and caching it cuts that spend dramatically with zero behavior change, since the model still sees the identical prefix. D — Model routing matches capability to task difficulty — trivial classifications lose nothing on a smaller model, while synthesis keeps the frontier model.\n\nA: Deleting guardrail and policy content trades safety behavior for tokens — it degrades a load-bearing part of the prompt rather than reducing the cost of carrying it.\n\nC: A blanket context cap starves the synthesis steps of the evidence they need, directly threatening the quality the team is required to protect.\n\nE: Consolidating steps changes task decomposition that presumably exists for quality reasons, risking synthesis regressions for uncertain savings.\n\nThe principle. The safest cost optimizations are the ones that change what you pay, not what the model sees or does: cache invariant prefixes, and route each call to the cheapest model sufficient for that call's difficulty. Cutting content or collapsing task structure saves tokens by degrading the system.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-4-52",
      "scenario": "",
      "domain": 1,
      "stem": "A textile mill's quality assistant processes incoming fabric-test certificates. Every certificate follows the same template and needs the same five steps in the same order: extract header metadata, extract test results, validate against tolerances, enrich with the supplier's history, emit a verdict. The team has built a planner that decides at runtime which steps to run and in what order. What is the correct assessment?",
      "options": [
        "The planner is right, because a certificate that fails validation should skip enrichment.",
        "The planner should be retained but constrained to the five known steps, so it cannot invent an ordering.",
        "A fixed pipeline is the right pattern here — the structure is predictable, every step is known in advance, and stability and reproducibility are what the workload needs. Dynamic decomposition earns its complexity when scope is unknown up front and each step depends on what the last one found.",
        "Either pattern works; the planner adds latency but no risk, so the decision is a cost question."
      ],
      "answer": 2,
      "explanation": "Every certificate follows the same template and requires the same five known steps in the same order. That is the definition of a predictable structure, and a fixed pipeline gives it the stability and reproducibility the workload needs. Dynamic decomposition earns its complexity when scope is unknown up front and each step depends on what the previous one discovered — neither holds here, so the planner is paying for flexibility that has nothing to flex against, and adds a failure mode (a wrong ordering) that a fixed chain cannot have.\n\nA: conditional skipping on validation failure is ordinary control flow in a fixed pipeline. It does not require runtime planning.\n\nB: a planner constrained to five known steps in a known order is a fixed pipeline with extra machinery and extra latency.\n\nD: this is not only a cost question. Runtime ordering introduces variability in a process whose value depends on being reproducible, which is a quality risk, not just a latency cost.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-4-53",
      "scenario": "",
      "domain": 1,
      "stem": "An architect presents an end-to-end design for a higher-education enrolment assistant: input handling, processing with retrieval and tool calls, and output delivery with schema validation. What is the most significant omission?",
      "options": [
        "A feedback loop — the path by which outcome signals from real use return to the system and to a person who can act on them.",
        "A second model tier for peak load.",
        "A separate staging environment.",
        "A user-facing style guide."
      ],
      "answer": 0,
      "explanation": "Three of the four stages are present. What is missing is the feedback loop: the path by which outcome signals from real use — acceptance, correction, escalation, eval-score movement — return to the system and to a person who can act on them. Without it the deployment drifts quietly, because quality erodes gradually rather than failing loudly, and nothing decides that a signal matters.\n\nB: capacity planning is a sizing decision, not a missing architectural stage.\n\nC: a staging environment is delivery hygiene and does not close the loop from production.\n\nD: a style guide shapes output; it collects no signal.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-4-54",
      "scenario": "",
      "domain": 3,
      "stem": "A tyre retreading plant's support agent receives its 60-page warranty policy manual inline in every request: 24,000 tokens per call across 60,000 calls a month. Policy edits require a redeploy, and because two versions of one section are both present in the text, the agent sometimes cites a superseded clause. What should the architect change?",
      "options": [
        "Summarise the manual to 4,000 tokens and keep it inline, accepting some loss of detail.",
        "Keep it inline and rely on prompt caching so the repeated prefix costs little.",
        "Fine-tune a model on the manual so the policy is carried in the weights rather than the prompt.",
        "Give the agent an index of policy sections and a tool that fetches the current text of a named section, so only the relevant clauses enter the context, the source of truth stays in one place, and an edit takes effect without a redeploy."
      ],
      "answer": 3,
      "explanation": "An index plus a fetch-by-section tool is progressive discovery, and it fixes all three problems at once: only relevant clauses enter the context, the manual stays in one place as the source of truth, and an edit takes effect without a redeploy — which also removes the two-versions-in-one-prompt cause of the stale citations.\n\nA: a summary cannot be cited clause by clause, which is what warranty support requires, and it still ships a duplicate of the policy that must be kept in step.\n\nB: addresses cost only. Superseded clauses are still present, edits still need a redeploy, and every edit invalidates the cached prefix.\n\nC: makes the policy unauditable and un-updatable; policy text is the last thing you want reproduced from weights, and a warranty clause cited from memory is a liability.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-4-55",
      "scenario": "",
      "domain": 4,
      "stem": "A seaweed farm's harvest-report assistant produces reports that read correctly but occasionally state certification numbers that do not exist in the certification register. The instruction already says to report only certification numbers found in the source documents. Which failure class is this, and what is the fix?",
      "options": [
        "Hallucination: confident, fluent content not grounded in the input or a reliable source. The fix is grounding — retrieve or tool-call the certification register and verify the value before it is written — not a firmer instruction.",
        "Prompt failure: the instruction is ambiguous about what counts as a source, so restate it explicitly.",
        "Model mismatch: the tier is too small for the task, so move up and re-evaluate.",
        "A retrieval ranking failure: the certificate chunks rank too low, so increase k."
      ],
      "answer": 0,
      "explanation": "Confident, fluent content with no grounding in the input or a reliable source is the definition of the hallucination class, and the identifying feature here is that the number does not exist anywhere — it was produced, not misretrieved. Hallucination is fixed by grounding: look the certification number up in the register through a tool call and verify it before it is written. Instruction strength is not the lever.\n\nB: the instruction is already explicit about using only source values, and a prompt failure looks different: the model fills a gap the instruction left, rather than inventing against a clear one.\n\nC: a tier change may move the rate but does not change the class of failure, and the fix for ungrounded output is grounding at any tier.\n\nD: a ranking failure returns the wrong certificate. It does not return a number that exists in no certificate.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-4-56",
      "scenario": "",
      "domain": 3,
      "stem": "An architect is weighing progressive discovery (loading tools and context on demand) against a monolithic strategy (everything in context up front). Which TWO situations most strongly favour progressive discovery? (Choose TWO)",
      "options": [
        "The solution uses three tools, all of which are needed on every request",
        "The solution has a large catalogue of tools and reference material, of which only a small subset is relevant to any single request",
        "Requests must complete in a single model invocation with no intermediate steps",
        "The context budget is constrained and stuffing everything up front degrades response quality",
        "The reference material never changes and fits comfortably in the context window"
      ],
      "answer": [
        1,
        3
      ],
      "explanation": "Progressive discovery pays off when only a small slice of a large catalogue is relevant per request, and when up-front context stuffing is already degrading quality or blowing the budget. Both describe a situation where the cost of loading everything is real and the benefit is not.\n\nA: describes a case where monolithic context is simpler and fine. Three always-needed tools cost almost nothing to declare and discovering them adds a round trip for no gain.\n\nC: rules out the intermediate steps discovery requires — fetching a tool or document on demand is itself an extra step.\n\nE: describes a case where monolithic context is fine, and adds the one property that makes it cheap: static content is exactly what caches well.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-4-57",
      "scenario": "",
      "domain": 2,
      "stem": "A copper smelter's contract-support agent keeps getting figures wrong. Customers write things like \"the 12% shortfall allowance you mentioned\", and the agent answers with a different number. Investigation shows the figure was stated more than twenty turns earlier and the history has since been summarised into \"shortfall allowances were discussed\". What fix is most effective?",
      "options": [
        "Raise the summarisation trigger from 70% to 85% of the context window so conversations run longer before compression.",
        "Store the full transcript externally and retrieve from it whenever the agent detects a back-reference such as \"as I mentioned\".",
        "Extract the transactional facts — amounts, percentages, dates, reference numbers, commitments made — into a case-facts block carried verbatim in every request, outside the summarised history.",
        "Rewrite the summarisation prompt to preserve all numbers, percentages, dates and stated expectations verbatim."
      ],
      "answer": 2,
      "explanation": "Summarisation is lossy by construction, and precise transactional values are the first thing it compresses. Separating the facts that must survive verbatim — amounts, percentages, dates, reference numbers, commitments — into a case-facts block carried outside the summarised history makes their survival a property of the architecture instead of a property of a prompt.\n\nA: postpones the same loss. The conversation still gets summarised, just later, and the failure returns for long cases.\n\nB: depends on detecting a back-reference (the failure mode includes cases where the customer states a number without flagging it), and adds a retrieval hop for data you already had in hand.\n\nD: asks the same lossy mechanism to behave better. It improves the odds and degrades again as the history grows; nothing guarantees a specific figure survives the next round of compression.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-4-58",
      "scenario": "",
      "domain": 2,
      "stem": "A ski resort's seasonal-operations assistant uses a stable 6,000-token instruction block placed at the top of every prompt, with the per-request content after it. Caching is enabled. Traffic averages about eight requests an hour, unevenly spaced. The finance lead reports the expected savings have not appeared. What is the most likely explanation?",
      "options": [
        "The stable block is too short to meet the minimum cacheable prefix on this model.",
        "Per-request content is being placed ahead of the stable block, so the prefix changes on every call.",
        "The model tier does not support caching for instruction blocks of this size.",
        "The cache lifetime is shorter than the interval between calls, so most requests pay the write cost and few ever read — cache lifetime has to be matched to how frequently the prompt is actually called."
      ],
      "answer": 3,
      "explanation": "Caching is a design decision with an economic model, not a switch. Cache writes cost more than standard input, cache reads cost a fraction of it, and the entry lives for a bounded lifetime. When the interval between calls exceeds the cache lifetime, most requests pay the write premium and few ever read — the savings never materialise. Match the lifetime to how often the prompt is actually called, and if it cannot be matched, accept that caching does not pay for this workload. ⚠️ verify current lifetimes and rate multipliers against published pricing.\n\nA: a 6,000-token block comfortably exceeds the minimum cacheable prefix on current models, and a too-short prefix would produce no cache creation at all rather than partial savings. ⚠️ minimums vary by model — verify.\n\nB: this is the tempting answer because it is the classic cache failure, but the stem rules it out: the stable block is placed first and the per-request content after it, which is the correct ordering.\n\nC: caching is not restricted by instruction-block size in the way this option implies; the constraint that bites here is call frequency against lifetime.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-4-59",
      "scenario": "",
      "domain": 3,
      "stem": "A municipal registry office has connected five MCP servers to its records assistant over eighteen months. Tool misrouting has climbed steadily and per-request cost has risen even for requests that use no tools. The architect wants to justify splitting the tool surface across role-scoped agents. Which evidence best supports that decision?",
      "options": [
        "The five servers come from three different vendors with inconsistent naming conventions.",
        "Tool-selection accuracy, measured against a labelled set of representative requests, declines as the connected tool count grows, and the tool-definitions block is billed on every request whether or not any tool is called.",
        "Staff have reported that the assistant \"feels less reliable than it used to\".",
        "Two of the five servers have higher response latency than the other three."
      ],
      "answer": 1,
      "explanation": "The decision has to rest on something measurable, and there are two measurable effects. Selection accuracy against a labelled set of representative requests degrades as the connected tool count rises — the published guidance puts the inflection in the region of 30–50 tools ⚠️ verify — and the tool-definitions block is part of the input on every request, so it is billed even when no tool is called. That explains both symptoms the office is seeing, and it is the argument that survives a challenge.\n\nA: inconsistent naming is a real contributor to misrouting, but it is a reason to rewrite descriptions, not to partition the surface by role. It also says nothing about the cost of tool-free requests.\n\nC: a perception with no measurement behind it. It motivates an investigation; it cannot justify a re-architecture.\n\nD: server latency affects requests that call those servers. It cannot explain rising cost on requests that call nothing.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-4-60",
      "scenario": "",
      "domain": 3,
      "stem": "A hovercraft operator's timetable assistant calls a tidal-window service. On one occasion the service stopped responding without closing the connection; the assistant's tool call hung and the conversation sat unanswered for eleven minutes before a passenger gave up. The team's fix is a system prompt line: \"If a tool has not returned within 20 seconds, abandon it and tell the passenger you cannot check the tide.\" Why will this not work, and what will?",
      "options": [
        "The model cannot observe elapsed time or interrupt a call already in flight — it is not executing anything while the tool runs. The control has to sit in the harness: a per-tool timeout that aborts the call, a defined fallback response, and a circuit breaker so repeated failures stop the calls entirely for a cooldown.",
        "It will work, but 20 seconds is too long for a passenger-facing flow.",
        "It will not work because the instruction is in the wrong position; moving it to the top of the system prompt will make it effective.",
        "It will not work because 20 seconds exceeds the tool's own retry window; aligning the two will fix it."
      ],
      "answer": 0,
      "explanation": "The model is not running while a tool call is in flight — it has no clock and no ability to interrupt. Any control expressed as a prompt instruction about elapsed time is inert. The controls that work sit in the harness: a per-tool timeout that aborts the call and returns a structured failure, a defined fallback response so the passenger gets something, and a circuit breaker so the next fifty conversations do not each wait out the same dead dependency. B accepts a mechanism that cannot fire. C is a layer error dressed as prompt engineering. D invents a relationship between two timeouts that does not address who is enforcing either. Source: new teaching point 14, and the layer-awareness rule.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-4-61",
      "scenario": "",
      "domain": 2,
      "stem": "An architect is reviewing a system prompt that produces inconsistent behaviour. Which TWO practices are most likely to improve instruction adherence? (Choose TWO)",
      "options": [
        "Increase the temperature so the model explores more interpretations of the instructions",
        "Organise the prompt into clearly delimited sections with explicit priority when rules conflict",
        "Place the most critical rules in the middle of the prompt where the model spends most attention",
        "Remove all structure so the prompt reads as natural, flowing prose",
        "Include concrete examples of correct handling for the cases the model gets wrong"
      ],
      "answer": [
        1,
        4
      ],
      "explanation": "Clear structure with an explicit conflict priority removes the ambiguity that inconsistent behaviour usually comes from — when two instructions pull in different directions, the prompt should say which wins rather than leaving the model to pick. Concrete examples of the failing cases then anchor the desired behaviour where prose has already proved insufficient.\n\nA: adds variance. Raising temperature is the wrong lever for a consistency problem — it widens the distribution the inconsistency is drawn from.\n\nC: places rules at the position of weakest attention. Mid-prompt is precisely where critical instructions get missed.\n\nD: removes the structure that aids adherence, leaving rules and reference material indistinguishable to the model.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-4-62",
      "scenario": "",
      "domain": 3,
      "stem": "A scaffolding contractor's dispatch agent is going to production. The security team will not approve an autonomous system without a trustworthy audit trail. Which two instrumentation requirements should the architect commit to? (Choose TWO)",
      "options": [
        "Aggregate dashboards showing latency and error rate by hour.",
        "A request-level trace carrying the model and model version, input and output token counts, latency, stop reason and every tool call made, so a single run can be reconstructed end to end.",
        "Verified coverage that every agentic action with a side effect appears in the audit log — to a security reviewer, an action that is taken but not logged is an action that cannot be permitted.",
        "A monthly sample of transcripts read by the engineering team.",
        "A link to the model provider's public status page on the operations dashboard."
      ],
      "answer": [
        1,
        2
      ],
      "explanation": "Request-level tracing is the raw material for everything else: without model and version, token counts, latency, stop reason and the tool calls made, a single run cannot be reconstructed and no aggregate above it can be trusted. Separately, coverage has to be verified rather than assumed — to a security reviewer, an action that is taken but not logged is an action that cannot be permitted, which is why observability is increasingly the precondition for approving an autonomous system at all.\n\nA: aggregates are built from traces and are useful. On their own they answer whether the system is healthy, never what happened in the run under investigation.\n\nD: a monthly human sample is a quality practice, not an audit trail. It is neither complete nor timely, and it cannot answer a question about a specific dispatch.\n\nE: the provider's status page reports the provider's availability. It says nothing about what this deployment did.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-4-63",
      "scenario": "",
      "domain": 4,
      "stem": "For each of the following scenarios, identify the system issue present. Choices may be used more than once.\n\nScenario 5 of 5: A customer service agent invents a tracking number when the lookup tool returns no results, rather than saying the shipment was not found.",
      "options": [
        "prompt failure",
        "hallucination",
        "model mismatch"
      ],
      "answer": 1,
      "explanation": "1 → model mismatch · 2 → prompt failure · 3 → hallucination · 4 → model mismatch · 5 → hallucination Scenarios 1 and 4 are capability gaps between the chosen model and the task — mismatch. Note the tell in each: performance is fine on the easy version of the task and the prompt is not at fault, so the model is the variable. Scenario 2 is a self-contradicting instruction set, so the prompt is the defect. Scenarios 3 and 5 are confident fabrications ungrounded in the source data or the tool result — hallucination, and in 5 specifically the failure to say \"not found\" when the tool said exactly that.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-4-64",
      "scenario": "",
      "domain": 4,
      "stem": "A seed-potato certification body's code review assistant produces around 18 findings per pull request. Developers report a 40% false-positive rate and have started dismissing the output wholesale. Breaking the rate down: correctness and security findings are wrong 7% of the time; style and naming findings are wrong more than half the time. The certification body's engineering lead has explicitly ruled out filtering any finding before a developer sees it. What is the best remaining change?",
      "options": [
        "Remove the style and naming checks, which are the source of the noise.",
        "Add a per-finding confidence score so developers can sort and triage.",
        "Improve the system prompt uniformly across all categories to raise precision.",
        "Present findings grouped by category with each category's measured false-positive rate shown, so developers apply the right scepticism per category instead of applying the worst category's reputation to all of them."
      ],
      "answer": 3,
      "explanation": "With filtering ruled out, the only remaining lever is making the signal quality legible. An undifferentiated list means the 50%-wrong category sets the reputation of the 7%-wrong one, and developers rationally dismiss the whole output. Grouping by category with each category's measured false-positive rate lets a developer apply the right scepticism to each — staying engaged with security findings while treating style findings as suggestions. A is the answer when suppression is permitted and is explicitly excluded here. B asks developers to calibrate a number with no category context, and they must open each finding to judge whether the score is justified. C cannot close a 40-point precision gap between categories with a uniform change, and would take weeks to show anything. Source: new teaching point 19. Note this differs from the \"disable the noisy category\" answer tested in exam 05 — here the category is load-bearing.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-4-65",
      "scenario": "",
      "domain": 4,
      "stem": "A university tutoring assistant passes a 400-case single-turn eval suite at 95%, but students report that it contradicts itself and invents details it \"remembers\" from earlier in a session. What is the eval gap?",
      "options": [
        "The pass threshold is too low for an educational deployment.",
        "The judge model is uncalibrated.",
        "The suite scores single prompts; a multi-turn eval category is needed, with a golden dataset of full conversation transcripts covering follow-ups, topic shifts, and realistic session lengths.",
        "The dataset is too small — 400 cases cannot represent the range of student enquiries."
      ],
      "answer": 2,
      "explanation": "A single-turn suite scores single prompts and cannot tell you how the system holds up across a conversation. Multi-turn evals are a separate category with their own golden dataset — full transcripts with known-good responses at each turn, covering follow-ups, topic shifts, and the session lengths production actually sees — scoring whether prior context stays straight, whether follow-ups are answered without inventing details, and whether quality holds as the conversation runs long.\n\nA: 95% on the wrong unit of evaluation is not fixed by demanding 97% on the wrong unit.\n\nB: nothing in the stem indicates a judge is in use or miscalibrated. The reported symptoms are conversational, not scoring artefacts.\n\nD: 400 cases is a reasonable single-turn set. The defect is the category of eval, not the count.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-4-66",
      "scenario": "",
      "domain": 4,
      "stem": "A utility's summarisation quality dropped noticeably over one weekend. No code, prompt, or corpus change was deployed. Investigation shows the configuration references a model alias that rolled forward to a new version. What does this indicate?",
      "options": [
        "A hallucination problem requiring stronger grounding through retrieval.",
        "A prompt failure, since the prompt no longer suits the model in use.",
        "A model-governance gap: versions must be pinned, version changes treated as releases, and any change gated by the eval suite against a delta threshold set in advance.",
        "A data-drift problem in the input distribution."
      ],
      "answer": 2,
      "explanation": "A version that rolls forward without a re-validation gate is a model-governance gap, and it is the same failure that left an auditor unable to learn which model version approved a disbursement. Pin versions in configuration, treat a version change as a release, monitor the deprecation schedule, and gate any change with the eval suite against a delta threshold set in advance.\n\nA: grounding addresses answers that are ungrounded in the input. Here the system was working and then the model underneath it changed.\n\nB: the prompt did not change. It may now need retuning for the new version, but the cause is the unpinned change, and the missing control is the gate.\n\nD: data drift means the input distribution moved. The stem rules that out: no corpus change, and the shift was a single weekend.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-4-67",
      "scenario": "",
      "domain": 5,
      "stem": "Which of the following are risks that an architect must design controls for, rather than behaviours the model's own training reliably prevents? (Choose THREE)",
      "options": [
        "Indirect prompt injection arriving through retrieved documents or tool output.",
        "The model producing overtly hateful content unprompted.",
        "Sensitive fields entering the context window or logs.",
        "The model refusing a clearly illegal request from the end user.",
        "A side-effecting tool being invoked outside policy."
      ],
      "answer": [
        0,
        2,
        4
      ],
      "explanation": "Indirect prompt injection (malicious instructions arriving via retrieved content or tool output), data exposure (sensitive fields reaching the context window or logs), and tool/action abuse (a side-effecting tool invoked outside policy) are all architect-owned. Each needs a control you place.\n\nB, D: refusing overtly hateful content and clearly illegal requests is what the model's own training reliably handles. Building your own controls for those duplicates the provider layer while leaving the domain layer open.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-4-68",
      "scenario": "",
      "domain": 5,
      "stem": "An agent can draft supplier emails, update internal records, and issue purchase orders up to $50,000. The business wants to add human oversight without slowing every interaction. Where should the human-in-the-loop approval gate be placed?",
      "options": [
        "Before every action the agent takes, so nothing occurs without approval",
        "After the purchase order is issued, so a human can review it retrospectively",
        "Before irreversible or high-impact external actions (issuing purchase orders), while allowing low-risk drafting and internal updates to proceed automatically",
        "Only on the first ten requests each day, as a statistical sample"
      ],
      "answer": 2,
      "explanation": "Human-in-the-loop is a targeted control, not a blanket one. Place the gate where actions are irreversible or high-impact — a financial commitment leaving the building — and let low-risk drafting and internal updates flow. That preserves both safety and the throughput that justified automating in the first place.\n\nA: destroys the efficiency case. Approving every draft and every internal record update means a human is in the loop more often than before automation, for actions that are trivially reversible.\n\nB: reviews after the money is spent. A retrospective look at an issued purchase order is an audit, not a control — the commitment already exists.\n\nD: leaves most high-impact actions ungated. Sampling is a monitoring technique; it cannot prevent the eleventh purchase order of the day from being wrong.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-4-69",
      "scenario": "",
      "domain": 2,
      "stem": "A monumental masonry firm extracts inscription orders from customer letters. The schema has a `stone_type` field with an enum of the eight stones the firm works in. Roughly one letter in twelve either names a stone the firm does not stock or describes it too vaguely to classify (\"something dark\"). The current schema forces one of the eight, and the extraction quietly picks the nearest. Which schema change addresses both cases?",
      "options": [
        "Make `stone_type` nullable so the model can return null when it cannot classify.",
        "Expand the enum to include every stone in commercial supply.",
        "Add an `\"unclear\"` member for genuinely ambiguous descriptions and an `\"other\"` member paired with a freeform detail string for stones outside the enum — the two failures are different, and null collapses them into one signal the masons cannot act on.",
        "Add a `confidence` field so low-confidence classifications can be reviewed."
      ],
      "answer": 2,
      "explanation": "Two distinct failures are being collapsed into one. \"Something dark\" is ambiguous — the letter does not determine a stone. \"Larvikite\" is outside the enum — the letter is perfectly clear and the schema cannot express it. Null represents both identically, so the masons cannot tell a letter that needs a clarifying phone call from one that needs a supplier quote. An `\"unclear\"` member and an `\"other\"` member with a freeform detail string preserve the distinction inside the schema. A is a genuine improvement over the forced enum and is the trap — it stops the fabrication but throws away which failure occurred. B is unbounded and still cannot express ambiguity. D adds a number without changing what the model is forced to assert. Source: new teaching point 6.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-4-70",
      "scenario": "",
      "domain": 7,
      "stem": "An operations team must debug a Claude system in production. Which capability most directly supports root-cause analysis?",
      "options": [
        "Higher log retention.",
        "A larger model.",
        "Traceability from a user-visible symptom through the specific request, its retrieved context, and its tool calls.",
        "More frequent deployments."
      ],
      "answer": 2,
      "explanation": "Root cause needs a path from the symptom back to the specific request and everything that shaped it — the retrieved context and the tool calls. Without that link you are guessing.\n\nA: retention preserves data you may still be unable to correlate.\n\nB: model capability does not make a system diagnosable.\n\nD: deployment frequency is unrelated.",
      "sources": []
    }
  ]
};
