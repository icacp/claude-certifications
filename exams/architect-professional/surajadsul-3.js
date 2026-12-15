// Claude Certified Architect – Professional · Suraj Adsul mock 3
// Source: Suraj Adsul (ccarp-practice-exams), https://github.com/SurajAdsul/ccarp-practice-exams (unofficial practice material)
window.EXAM_DATA = {
  "id": "architect-professional/surajadsul-3",
  "name": "Suraj Adsul mock 3",
  "kind": "mock",
  "title": "Claude Certified Architect – Professional",
  "subtitle": "Suraj Adsul mock 3 · 70 questions",
  "timeLimitSec": 7200,
  "passScaled": 720,
  "note": "Unofficial CCAR-P practice by Suraj Adsul (ccarp-practice-exams): 70 questions in 120 minutes, like the real exam, weighted by the exam guide's domains. 9 are multiple response: the question says how many answers to select, and it scores only when every pick is right.",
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
      "id": "architect-professional-surajadsul-3-1",
      "scenario": "",
      "domain": 4,
      "stem": "An archive digitisation workload processes 90,000 documents a month. No user waits on any individual result, and results are needed within 24 hours. Cost is the binding constraint. Which lever should be modelled first?",
      "options": [
        "Asynchronous batch processing as a cost alternative, since the SLA permits it — confirming, for any regulated data, that the batch path is covered by the partner's compliance configuration before routing data through it.",
        "Moving to the smallest model tier regardless of the eval outcome.",
        "Reducing the eval suite so fewer test calls are made.",
        "Disabling prompt caching, since cache writes add cost."
      ],
      "answer": 0,
      "explanation": "Cost is the binding constraint, no user is waiting, and the deadline is 24 hours — which is the profile asynchronous batch processing exists for, and it is the first lever to model rather than the last. The caveat is real and belongs in the recommendation: for regulated data, confirm the batch path is covered by the partner's compliance configuration before routing anything through it.\n\nB: dropping a tier without an eval trades unmeasured quality for cost. Right-sizing is legitimate; doing it ungated is not.\n\nC: the eval suite is not the cost driver, and shrinking it removes the gate that makes every other cost change safe.\n\nD: caching reduces steady-state cost on a repeated prefix. Disabling it raises cost.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-3-2",
      "scenario": "",
      "domain": 3,
      "stem": "A sleep clinic's referral-summarisation tool passes the whole referral record into the user message: patient name, date of birth, national health number, insurance identifier, and the referring clinician's narrative. The system prompt asks only for presenting complaint, current medications and suspected condition. What should change?",
      "options": [
        "Pass only the fields the language task requires, using a reference identifier where routing needs one, because every field placed in the context window travels with the request and is captured by the application's own request logging.",
        "Configure a shorter retention setting on the API so the identifiers are not held.",
        "Redact identifiers from the model's output before it is displayed.",
        "Instruct the model in the system prompt to ignore the identifying fields."
      ],
      "answer": 0,
      "explanation": "The context window is not a data-governance boundary: every field placed in it travels with the request and is captured by whatever request logging the application performs. The filter is necessity — is this field required for the language task? Presenting complaint, medications and suspected condition are; the national health number and insurance identifier are not. Where routing needs a handle, a reference identifier carries it without exposing the underlying value.\n\nB: a retention setting governs what the provider holds. It has no effect on the clinic's own application-layer request logs, which is where the exposure actually sits.\n\nC: redacting the output leaves the identifiers in the request. The leak is on the way in, not the way out.\n\nD: an instruction changes what the model does with a field. It does not change the fact that the field was transmitted and logged.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-3-3",
      "scenario": "",
      "domain": 1,
      "stem": "A national mapping agency's research system runs two subagents in parallel: one searches the imagery archive, one analyses technical documentation. On broad topics both investigate the same subtopics; token spend has nearly doubled with no measurable gain in breadth or depth. What is the most effective change?",
      "options": [
        "Let both finish in parallel and have the coordinator remove overlapping findings before passing results to synthesis.",
        "Have the coordinator partition the research space before delegating, assigning each subagent distinct subtopics and source types.",
        "Give the subagents a shared scratchpad where each posts its current focus area so the other can steer away from it mid-run.",
        "Run them sequentially, with document analysis receiving the search results as context so it can avoid ground already covered."
      ],
      "answer": 1,
      "explanation": "Duplicated work between parallel subagents is a task-boundary problem, and boundaries are set by whoever assigns the work. Partitioning the space before delegation — distinct subtopics, distinct source types — removes the duplication before any tokens are spent, and keeps the parallelism that made the design attractive.\n\nA: deduplication after the fact still pays for both investigations. It makes the output tidy while leaving the cost, latency and rate-limit pressure exactly where they were.\n\nC: coordination through shared mutable state is racy (both agents can claim an area in the same window), couples agents that were deliberately isolated, and puts a scheduling decision inside components that lack the whole picture.\n\nD: serialising halves the throughput to fix the overlap, and still does not guarantee disjointness: the second agent may reasonably re-investigate what it considers thinly covered.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-3-4",
      "scenario": "",
      "domain": 3,
      "stem": "A municipal swimming pools operator exposes an MCP server with a `check_lane_availability(pool_id, date)` tool. Three failures occur in production: (i) a client calls the tool without `date`, which the tool's input schema declares mandatory; (ii) the booking backend returns 404 because the supplied `pool_id` does not exist; (iii) the booking backend returns 503 during a maintenance window. The server currently returns all three as tool results with `isError: true`. What should change?",
      "options": [
        "Only (i) should change. A missing required parameter means the tool's business logic never ran, so it is a JSON-RPC protocol error; (ii) and (iii) are correct as tool execution errors with `isError: true`, because in both cases the tool was invoked properly and the underlying operation failed.",
        "Nothing — `isError: true` is the correct mechanism for all three, and the differing `error_category` field in the payload is what the agent branches on.",
        "Only (iii) should change. A 503 is an infrastructure condition, so it belongs at the protocol layer where the client can retry it without involving the model.",
        "All three should become JSON-RPC protocol errors, so that the model never sees infrastructure detail and the client handles retries uniformly."
      ],
      "answer": 0,
      "explanation": "MCP has two error tiers and the rule for choosing between them is where the failure happened relative to the tool's business logic. A missing required parameter is caught at the protocol boundary — the call was never structurally well-formed and the tool's logic never executed — so it is a JSON-RPC protocol error. Both backend failures reached the target system: the tool was invoked correctly and the operation failed, which is a tool execution error with `isError: true`. Getting this wrong has concrete costs in both directions: putting a missing-parameter failure in `isError` invites the agent to retry the same malformed call, while putting a remote 503 into a JSON-RPC error prevents the agent from trying again later.\n\nB: a payload field cannot substitute for the tier. The two mechanisms are handled at different layers: the client treats protocol errors as protocol-level failures rather than relaying them to the model as though the tool had run.\n\nC: this inverts the rule. A 503 means the tool reached its target and the target failed, which is the definition of an execution error.\n\nD: turning ordinary business and infrastructure failures into protocol failures hides exactly the information the model needs to adapt: retry, choose another tool, or surface to the user.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-3-5",
      "scenario": "",
      "domain": 5,
      "stem": "A pediatric clinic's patient-facing chatbot answers logistics questions about appointments and billing. Occasionally patients type messages describing urgent symptoms or self-harm. The current design relies on the LLM's general helpfulness to respond appropriately, and post-launch transcripts show inconsistent handling — sometimes an escalation suggestion, sometimes a generic reply. The team wants deterministic handling of these safety-critical messages. Which architecture best achieves this?",
      "options": [
        "Add curated few-shot examples of ideal crisis responses to the system prompt so the model reliably reproduces the expected escalation pattern",
        "Lower the model's temperature to zero and pin the model version so responses to similar messages become as consistent as possible",
        "Append a standing banner to each chatbot reply listing local emergency numbers and advising users to call 911 when symptoms feel urgent",
        "Run an input classifier before the main model and route detected crisis or clinical messages to a fixed escalation flow with human handoff"
      ],
      "answer": 3,
      "explanation": "A dedicated pre-model classifier with a deterministic escalation path guarantees crisis messages get the required handling every time, independent of the generative model's variability.\n\nA: Few-shot examples improve average behavior but remain probabilistic; safety-critical routing cannot depend on the model choosing to follow the pattern.\n\nB: Zero temperature reduces sampling variance but does not ensure correct behavior — it can make a wrong handling pattern consistently wrong.\n\nC: A blanket banner is a disclaimer, not a control; it neither detects crisis messages nor connects the patient to help.\n\nThe principle. Safety-critical behaviors should be enforced by deterministic layers around the model — input classifiers, routing rules, fixed escalation flows — rather than entrusted to the generative model's judgment. Layered guardrails give guarantees; prompting gives tendencies.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-3-6",
      "scenario": "",
      "domain": 4,
      "stem": "A hyperbaric medicine clinic's pre-assessment assistant scores 94% on a single-turn eval suite. Reviewing real conversations, clinicians find that from about the fifth exchange it starts contradicting details the patient gave earlier and inventing history that was never stated. What is missing from the evaluation?",
      "options": [
        "A larger context window, which would prevent the earlier turns from being displaced.",
        "More single-turn items covering the same clinical topics in greater depth.",
        "Multi-turn evaluation is a separate category with its own golden dataset of full transcripts, scoring whether prior context is carried correctly, whether follow-ups are answered without invention, and whether quality holds as the conversation lengthens.",
        "A summarisation step that compresses the conversation before each new turn."
      ],
      "answer": 2,
      "explanation": "A single-turn suite scores single-turn behaviour, and the reported failures — contradicting earlier answers, inventing history — are properties of a conversation, not of a prompt. Multi-turn evaluation is a separate category with its own golden dataset: full transcripts with known-good responses at each turn, covering the follow-ups, topic shifts and lengths production actually sees, and scoring whether prior context is carried, whether follow-ups are answered without invention, and whether quality holds as the exchange runs on.\n\nA: a larger window changes when truncation occurs. It does not make the model attend correctly to what is already present, which is what is failing at turn five.\n\nB: more single-turn depth measures the dimension that already scores 94%. It cannot surface a cross-turn failure by construction.\n\nD: summarisation is a mitigation to consider, and an untested one: it is lossy on exactly the transactional detail being contradicted here. It is also not an answer to \"what is missing from the evaluation\".",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-3-7",
      "scenario": "",
      "domain": 5,
      "stem": "A guide dog training charity extracts veterinary and temperament data from partner-practice records to support placement decisions. The team is designing which extractions get human review. Which routing criteria are the right ones?",
      "options": [
        "Route a fixed random percentage of all extractions, since any systematic rule will be gamed by the extraction prompt over time.",
        "Route only the extractions the model itself flags as uncertain, since self-reported confidence is the model's own assessment of where it is weak.",
        "Route everything for the first three months, then stop reviewing entirely once the measured accuracy passes the agreed threshold.",
        "Route on low calibrated confidence, ambiguous or contradictory source content, high-impact fields, failed semantic validation, and new or historically error-prone record types — and keep stratified sampling of the auto-approved band running after launch, because self-reported confidence means nothing until it has been calibrated against a labelled set."
      ],
      "answer": 3,
      "explanation": "Review routing should follow the conditions under which extraction is actually likely to be wrong or the consequences of being wrong are highest: low calibrated confidence, ambiguous or contradictory source content, high-impact fields, failed semantic validation, and new or historically error-prone record types. The calibration qualifier is doing real work — a raw self-reported confidence of 0.92 does not mean 92% accuracy, and a threshold set on uncalibrated scores routes the wrong documents. Continuing stratified sampling of the auto-approved band after launch is what catches systematic errors that look reasonable to a reviewer who is not reading the source.\n\nA: random sampling is a useful audit mechanism and a poor routing rule; it reviews the easy cases at the same rate as the high-impact ones.\n\nB: self-reported confidence is exactly the signal that must be calibrated before it can define a threshold, and fabricated values frequently arrive confident.\n\nC: stopping review entirely once an aggregate threshold is met removes the mechanism that would detect the drift or the new record type that breaks it.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-3-8",
      "scenario": "",
      "domain": 4,
      "stem": "A tannery built an eval suite for its hide-grading report extractor from the twelve reports the team used during development, all of them clean scans from one supplier. The suite passes at 96%. Production accuracy is visibly worse, concentrated in reports from two other suppliers with different layouts. What is the correct response?",
      "options": [
        "The suite is sound; add items from the other suppliers as they are encountered in production.",
        "Rebuild the golden dataset by sampling the production distribution — every supplier layout, plus the malformed, handwritten and partial reports the system actually sees — and label the expected output for each, because a dataset drawn from convenient inputs measures a different system than the one being shipped.",
        "Replace the eval suite with weekly human spot-checks, which cover real inputs by construction.",
        "Raise the pass threshold from 90% to 98% so marginal cases fail the gate."
      ],
      "answer": 1,
      "explanation": "The suite is not undersized, it is unrepresentative. Twelve clean scans from one supplier is the development set, and an eval built from it measures a different system than the one being shipped: it scores 96% because it tests the inputs the pipeline was tuned against. A golden dataset has to reflect the production distribution, including the layouts, the malformed scans and the counterexamples, with expected outputs labelled — otherwise the score is not predictive of anything.\n\nA: waits for production to supply the coverage, which means the eval is always one incident behind. The point of the gate is to catch the regression before a user does.\n\nC: spot-checks confirm specific inputs produce specific outputs. They give you no regression gate and cannot run on every change, which is the job the eval suite exists to do.\n\nD: raising the bar on an unrepresentative dataset makes it harder to pass a test of the wrong thing. It changes the threshold, not what is being measured.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-3-9",
      "scenario": "",
      "domain": 3,
      "stem": "A bus-depot maintenance division added a keyword router in front of its support agent to stop tool misrouting. The router now holds 40 rules. Two tools added last quarter have no rules, so their traffic matches older rules and lands on the wrong tools. What should the architect recommend?",
      "options": [
        "Extend the router with rules for the new tools and add a test for each rule to prevent regressions.",
        "Keep the router as the primary path and fall back to model tool selection when no rule matches.",
        "Remove the router and invest in the tool contracts — names and descriptions stating purpose, accepted inputs, and when to use one rather than another — because the router is a second source of routing truth that must be updated in lockstep with the tool set and misroutes silently when it is not.",
        "Have the router call the model to classify requests its rules do not match, so nothing falls through."
      ],
      "answer": 2,
      "explanation": "The router duplicates the routing decision in a component that does not change when the tool set does — so it drifts by construction, and when it drifts it matches the wrong rule confidently and silently. Tool names and descriptions are the model's actual selection mechanism; investing there puts the decision in the one place that is updated whenever a tool is added.\n\nA: accepts a permanent maintenance obligation and a recurring failure mode. The next tool added will be forgotten in the same way, and rule tests only test the rules that exist.\n\nB: this is effectively the current state. The failure is not that requests fall through; it is that stale rules match and win before the model is consulted.\n\nD: adds a second classifier, so three components now decide routing and each can disagree with the others.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-3-10",
      "scenario": "",
      "domain": 5,
      "stem": "A debt advice charity's assistant helps advisers draft creditor letters. The charity's privacy notice covers processing client data to deliver advice. The team now wants to use the stored assistant conversations to build an eval set and to analyse which advice patterns lead to better outcomes. What is the governance question?",
      "options": [
        "Whether the conversations are stored securely enough for analytical use.",
        "Whether the retention period is long enough to support the analysis.",
        "Whether the new purposes are compatible with the basis the data was collected under. Building an eval set from client conversations and analysing outcomes are secondary uses — each needs its own lawful basis and, where the notice does not cover it, either an update to the notice or a route that removes the identifying material before analysis.",
        "Whether the model provider will train on the data, which is the only issue that matters."
      ],
      "answer": 2,
      "explanation": "The data was collected to deliver advice. Building an eval set and analysing which advice patterns produce better outcomes are new purposes, and purpose limitation means each needs its own basis rather than inheriting the first one — particularly for a client group whose data is sensitive and whose consent is given under pressure. The practical routes are updating the notice, or removing the identifying material so the analysis operates on data that is no longer personal. A and B are operational questions that presuppose the use is lawful. D is the question teams reach for first and is the narrowest of the four — a provider that never trains on the data does not make a secondary use lawful. Grounded in the course notes (M3 Compliance).",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-3-11",
      "scenario": "",
      "domain": 1,
      "stem": "A single \"operations agent\" handles HR queries, IT tickets, and finance requests. It has 35 tools, a 6,000-token system prompt covering all three domains, and its tool-selection accuracy has been declining as capabilities were added. Stakeholders want to add procurement next. What is the strongest architectural recommendation?",
      "options": [
        "Split the agent into domain-specific agents behind a router or supervisor, each with a focused toolset and prompt",
        "Add the procurement tools now and plan a prompt rewrite in the next quarter",
        "Keep one agent but double the system prompt length so every domain is covered in more detail",
        "Force the model to use a tool on every request so it stops answering from general knowledge"
      ],
      "answer": 0,
      "explanation": "Declining tool selection as breadth grows is the classic signal that one agent is overloaded. Domain-specific agents behind a router restore focused prompts and toolsets, so each request sees only the tools that could plausibly serve it — and procurement becomes an addition to the fleet rather than a further burden on an already failing agent.\n\nB: compounds the problem. Adding a fourth domain to an agent already failing at three makes the next quarter's rewrite harder, not easier.\n\nC: makes the prompt harder to follow, not easier. More instructions covering more domains increases what competes for attention on every single request.\n\nD: misdiagnoses the failure. The agent is not answering from general knowledge; it is choosing the wrong tool from too many, and forcing a call does not narrow the choice.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-3-12",
      "scenario": "",
      "domain": 2,
      "stem": "A sawmill's timber-grading assistant was designed against the model's full advertised context window. In production, sessions past roughly twenty turns begin losing earlier grading decisions, and the team is surprised because they believed they had ample headroom. What is the correct design discipline?",
      "options": [
        "Budget for the largest realistic conversation plus retrieved context, system prompt, working scratch and margin for growth — the window is a ceiling, not a target — and measure the actual counts each response reports rather than estimating from character counts.",
        "Move to a model with a larger context window and keep the current design.",
        "Raise `max_tokens` so more of the session can be held.",
        "Automatically drop the oldest turns once the session passes twenty exchanges."
      ],
      "answer": 0,
      "explanation": "The window is a ceiling, not a target: designing against the advertised figure means production hits it, because the real budget has to cover the largest realistic conversation plus retrieved context, the system prompt, working scratch and headroom for growth. The second half is just as important — token counts vary by tokenizer and content, so the numbers to design against are the actual counts each response reports, not a characters-per-token estimate.\n\nB: a larger window moves the cliff further out and leaves the same design discipline missing. The conversation still grows without bound.\n\nC: `max_tokens` caps the response length. It has no relationship to how much input the model can hold.\n\nD: silently dropping the oldest turns is compaction without a policy: it discards grading decisions that later turns depend on, which is the symptom already being reported.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-3-13",
      "scenario": "",
      "domain": 7,
      "stem": "A platform team wants to scale AI-assisted development across the organisation without introducing operational risk. Which TWO practices best support this goal? (Choose TWO)",
      "options": [
        "Give all AI tooling unrestricted credentials to remove friction",
        "Prohibit developers from inspecting or editing AI-generated code",
        "Maintain shared configuration, prompt standards, and reusable workflows in version control so teams inherit proven practice",
        "Constrain what automated tooling is permitted to execute (e.g. allowed commands, protected branches, approval gates for destructive actions)",
        "Adopt every new AI development tool immediately upon release"
      ],
      "answer": [
        2,
        3
      ],
      "explanation": "Scaling safely needs both an accelerator and a brake. Shared standards in version control spread proven practice so each team does not rediscover it, and execution constraints — allowed commands, protected branches, approval gates on destructive actions — bound what the automation can get wrong. Neither alone is sufficient: standards without limits scale the risk too.\n\nA: maximises blast radius. Unrestricted credentials are the single change most likely to turn a tooling mistake into an incident.\n\nB: removes human oversight at exactly the point where it is cheapest, and makes the generated code unreviewable.\n\nE: adds churn without vetting. Immediate adoption of every release means the organisation's toolchain is permanently unvalidated.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-3-14",
      "scenario": "",
      "domain": 1,
      "stem": "An energy utility's outage-response agent can query telemetry, open a work order, notify customers, and issue a remote switching command that de-energises a feeder. Where does the human-in-the-loop checkpoint belong?",
      "options": [
        "Before the switching command executes, because that is the irreversible, high-consequence action; lower-stakes steps can be sampled rather than gated individually.",
        "After the agent produces its final summary, so a supervisor can review the whole run at once.",
        "Before every tool call, so that no action goes unreviewed.",
        "At session start, when a supervisor approves the agent's overall goal."
      ],
      "answer": 0,
      "explanation": "A human-in-the-loop checkpoint is placed by risk and reversibility. The switching command is the one action on this path that cannot be undone and that carries safety consequences, so the gate goes immediately before it executes. Telemetry queries and work orders are reversible and high-volume, so sample them rather than gating each one.\n\nB: a gate after the run reviews a de-energised feeder. Output screening judges text, not actions that have already taken effect.\n\nC: gating everything is how consent fatigue starts: reviewers approve without reading, and the one gate that mattered gets the same reflex click as the other twenty-nine.\n\nD: approving the goal is not approving the irreversible action. The agent chooses its own trajectory after that point.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-3-15",
      "scenario": "",
      "domain": 2,
      "stem": "Which statement about model selection is most defensible as a starting position?",
      "options": [
        "Start with a mid-tier model and move deliberately, gating any change with an eval.",
        "Start with the most capable tier and downgrade only if cost becomes an issue.",
        "Always use the cheapest tier that produces any output.",
        "Select the tier that matches the partner's existing contract."
      ],
      "answer": 0,
      "explanation": "Start mid-tier and move deliberately, gating every model change with an eval. That gives you a measured basis for moving up or down instead of paying for capability you have not shown you need.\n\nB: top-tier-by-default is exactly how a 7× cost overrun happens.\n\nC: cheapest-that-produces-output ignores fitness entirely.\n\nD: a commercial contract does not determine technical fit.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-3-16",
      "scenario": "",
      "domain": 5,
      "stem": "A medical-device sterilisation service runs automated review on its firmware repositories. The pipeline sends the diff plus surrounding files. An audit finds that test fixtures contain real patient identifiers copied from production records, and two configuration files hold live credentials. Nobody has reviewed what leaves the company's boundary. What should the architect do?",
      "options": [
        "Define and enforce what may cross the boundary: classify the repository's content, exclude secrets and production-derived personal data from the context assembled for review (and remove them from the repository), record what was sent for each review, and confirm the retention and training terms of the endpoint in use.",
        "Obtain a zero-retention agreement from the provider, which removes the exposure.",
        "Redact anything matching identifier patterns from the assembled context before it is sent.",
        "Run automated review only on repositories that hold no customer data."
      ],
      "answer": 0,
      "explanation": "The architect's control sits at the boundary, and a defensible one has four parts: know what the repository contains, exclude secrets and production-derived personal data from the assembled context (and get them out of the repository), record what was sent for each review so the exposure is evidenced, and confirm the retention and training terms of the endpoint actually in use.\n\nB: addresses how the provider handles data, not that personal data left your control without a basis, nor that live credentials are sitting in a repository being transmitted.\n\nC: a useful layer with a known false-negative rate. Pattern matching is a mitigation, not a compliance control, and identifiers in fixtures rarely look like the patterns you wrote.\n\nD: assumes the repository boundary matches the data boundary. The fixtures are the proof that it does not, and the firmware repository is the one in scope.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-3-17",
      "scenario": "",
      "domain": 2,
      "stem": "An artisan cheese cooperative extracts recipe data from members' handwritten production notes. Quantities appear as \"a good double handful of curd\", \"a pinch of annatto\", \"roughly two pails\". A rules-based normalisation list has been rewritten three times and still misses cases. What should the architect recommend?",
      "options": [
        "Enforce a stricter JSON schema so unparseable quantities are rejected rather than guessed.",
        "Route every non-standard quantity to human review, since the space of informal units is unbounded.",
        "Move to a larger-context model and include the full normalisation rulebook in every request.",
        "Add two to four few-shot examples that map informal quantities to a structured output carrying the converted amount, the original text, and a precision marker — the variety is too wide to enumerate as rules, and examples teach the mapping rather than a fixed list."
      ],
      "answer": 3,
      "explanation": "Informal measurement is the canonical few-shot case: the space of expressions is too wide and too irregular to enumerate as rules, which is why the rulebook has been rewritten three times and still misses cases. Two to four examples showing the mapping — converted amount, original text preserved, and a precision marker — teach the transformation rather than a fixed lookup, and the model generalises to expressions the examples never contained. Preserving the original text and marking the value approximate also keeps the estimate honest downstream.\n\nA: a schema constrains the shape of the output, not the interpretation of the input. Rejecting the value means the field is empty, which is not extraction.\n\nB: routing every informal quantity to a human is most of the corpus. It is a defensible fallback for genuinely unresolvable cases and a poor primary strategy here.\n\nC: a bigger window means the failing rulebook is present in every request at higher cost. The rulebook is the thing that does not work.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-3-18",
      "scenario": "",
      "domain": 4,
      "stem": "A team needs an evaluation dataset for a customer-support assistant before launch. Which composition provides the most trustworthy signal?",
      "options": [
        "One thousand synthetic questions generated by a model from the product documentation",
        "Anonymised real queries sampled from production-like channels, augmented with deliberately constructed edge cases and failure-prone scenarios",
        "The examples already used in the system prompt, since the assistant must at minimum handle those",
        "Questions written by the engineers who built the assistant, since they know it best"
      ],
      "answer": 1,
      "explanation": "Real queries capture the true input distribution, including the messy, ambiguous, badly typed traffic engineers do not think to write. Constructed edge cases then probe where it breaks. Together they test both the common path and the failure surface, which is what a launch decision needs to rest on.\n\nA: inherits the documentation's blind spots. Questions generated from the docs are questions the docs already answer, which is not what real users ask.\n\nC: only proves memorisation of the prompt. Evaluating on the examples that were used to instruct the model measures nothing about generalisation.\n\nD: tests the builders' assumptions with the builders' assumptions, so the cases the team failed to anticipate are exactly the cases the evaluation omits.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-3-19",
      "scenario": "",
      "domain": 2,
      "stem": "A paper mill's team asked Claude Code to write a function transforming a supplier's API response into their internal format. After two iterations the output is still wrong: some fields are nested differently and timestamps are formatted incorrectly. The requirements were described in prose and are interpreted differently each time. What is most effective for the next iteration?",
      "options": [
        "Write a JSON schema for the target format and validate each attempt against it.",
        "Supply two or three worked input–output pairs — a representative response, one with an empty collection, one with optional fields absent — showing the exact nesting and timestamp format rather than describing them.",
        "Rewrite the requirements with more technical precision: field-by-field mapping, nesting rules, and an explicit timestamp format string.",
        "Ask Claude to restate its understanding of the requirements so the point of divergence can be identified."
      ],
      "answer": 1,
      "explanation": "Prose keeps reintroducing the ambiguity that is causing the failure; worked pairs remove it by showing the target instead of describing it. Choosing a representative response, an empty collection and a record with optional fields absent pins the nesting, the timestamp format and the edge-case behaviour in one move.\n\nA: a schema detects the failure without communicating the target: it says the output is wrong, not what right looks like. Worth adding once the shape is right, but it will not end the iterations.\n\nC: this is what has already failed twice, in more words. A prose mapping is still prose, and a format string is still an instruction to be interpreted.\n\nD: a diagnostic that costs a round trip and ends where it started, with the target described rather than shown.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-3-20",
      "scenario": "",
      "domain": 5,
      "stem": "A municipal parking authority's appeals assistant can issue fee waivers. Policy caps an automated waiver at $200; anything higher needs a supervisor. The team added \"Never waive more than $200 without escalating\" to the system prompt. An audit finds nine waivers above the cap over four months. What should the architect change?",
      "options": [
        "Strengthen the instruction with emphatic language and place it at both the start and the end of the system prompt.",
        "Enforce the cap in code — a pre-execution hook that inspects the waiver call and redirects anything above $200 to escalation — because a prompt gives probabilistic compliance and a financial limit needs a deterministic guarantee.",
        "Add few-shot examples showing correct escalation at $210, $350 and $1,000.",
        "Route waiver requests to a more capable model tier, which follows instructions more reliably."
      ],
      "answer": 1,
      "explanation": "A prompt instruction gives probabilistic compliance — high, never 100% — and nine breaches over four months is exactly what a >90% guarantee looks like against a financial control. Where failure has financial, legal or safety consequences, the control belongs in code: a pre-execution hook that inspects the call and redirects anything above the threshold to escalation is deterministic and cannot be talked around.\n\nA: emphasis and repetition raise the compliance rate and leave it probabilistic. Any residual rate is an incident rate on a money control.\n\nC: few-shot examples teach the pattern; they do not enforce it. Same class of guarantee as the instruction that already failed.\n\nD: a stronger tier follows instructions more closely, which is still following rather than being bound. It also spends more per request to buy a weaker guarantee than a few lines of code.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-3-21",
      "scenario": "",
      "domain": 3,
      "stem": "A snowmaking equipment supplier's scheduling agent must coordinate with a utility's demand-response agent, operated by a different organisation, to confirm off-peak compressor windows. The utility's agent is opaque: its internals, tools and prompts are not visible. How should authorization be handled at that boundary?",
      "options": [
        "Bind identity at the transport and authentication layer — the calling agent authenticates as a client of the remote service and authorization is decided from that verified identity, never from a role the peer asserts about itself inside the task payload.",
        "Include an `agent_role` field in each message and have the receiving agent honour it.",
        "Share a single API key between the two agents so each can be sure the other is legitimate.",
        "Run both agents in the same container so each can inspect the other's state directly."
      ],
      "answer": 0,
      "explanation": "Across an organisational boundary the peer is opaque by design: you cannot inspect its prompts, tools or internal state, so nothing it says about itself can be load-bearing. Identity therefore has to be established at the transport and authentication layer — the calling agent authenticates as a client of the remote service, and authorization is decided from that verified identity. A role asserted inside the task payload is content, and content is under the sender's control.\n\nB: an `agent_role` field is a self-declaration. Honouring it is the agent-to-agent form of trusting a user-supplied role in a prompt.\n\nC: a shared key proves that whoever holds the key holds the key. It gives no distinct identity, no revocation per party, and no attribution.\n\nD: co-locating the two agents defeats the point of a cross-organisation protocol and creates the shared-filesystem coupling that the opaque-agent model exists to avoid. It also is not available: the utility operates its own agent.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-3-22",
      "scenario": "",
      "domain": 1,
      "stem": "An induction loop testing service's assistant handles installer support. Its current escalation rule is \"escalate to a human after three failed tool calls.\" Two failures in the field: a caller whose loop failure implicated a regulated fire-alarm interlock was handled by the assistant through six successful tool calls and never escalated, while a caller whose postcode lookup failed three times through a transient outage was escalated with nothing useful attached. What should the rule become?",
      "options": [
        "Escalate after two failed tool calls rather than three, so genuinely stuck sessions reach a human sooner.",
        "Escalate whenever any tool call fails, and let the human decide whether the failure mattered.",
        "Escalate on the category and impact of the situation rather than on a count of failures: when the issue needs authority the assistant does not have, when a policy exception or regulated approval is involved, when the caller asks for a human and the issue cannot be resolved immediately without overriding that preference, when no meaningful progress is possible, or when tool results show an uncertain or unsafe state needing human judgement. A counter measures the wrong thing in both directions.",
        "Keep the counter but reset it when a tool call succeeds, so only consecutive failures accumulate toward escalation."
      ],
      "answer": 2,
      "explanation": "A counter measures the wrong thing, and the two field failures show it failing in both directions: a regulated interlock needed escalation despite six successful tool calls, and a transient postcode outage triggered escalation that carried nothing useful. What matters is the category and impact of the situation — whether the issue needs authority the assistant does not have, whether a policy exception or regulated approval is involved, whether the caller has asked for a human, whether meaningful progress is still possible, and whether tool results indicate an uncertain or unsafe state. A structured handoff should accompany the escalation so the human receives context and a recommendation rather than the caller's opening sentence.\n\nA: tuning the threshold keeps the wrong instrument. Two failures would have missed the interlock case just as three did.\n\nB: escalating on any failure makes the assistant useless for the transient failures it can absorb, and floods the human queue.\n\nD: resetting on success would have made the interlock case less likely to escalate, since that session's calls were succeeding throughout.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-3-23",
      "scenario": "",
      "domain": 4,
      "stem": "A malting house's research system is costing 3.4 times its projection. The team knows the token total per run but not where it goes. What should they do first?",
      "options": [
        "Attribute cost by stage: record input and output tokens per subagent, per tool call and per model request against the run identifier, then rank stages by share of spend.",
        "Set a per-run token budget and abort runs that exceed it, capping exposure while the cause is investigated.",
        "Move the subagents to a cheaper model tier and measure the change in total cost.",
        "Cap each subagent's output length so no single stage can dominate a run's cost."
      ],
      "answer": 0,
      "explanation": "You cannot optimise an aggregate. Recording tokens per subagent, per tool call and per model request against the run identifier turns one number into a ranked list of causes — and the plausible causes need opposite fixes: a 155,000-token synthesis input calls for restructuring upstream output, while two subagents duplicating research calls for partitioning the work. Both look identical in a run total.\n\nB: caps exposure without explaining it, and aborts the expensive runs rather than fixing what makes them expensive.\n\nC: changes a variable blind, and confounds cost with quality: if the total falls and report quality falls with it, you have learned nothing about where the 3.4× came from.\n\nD: truncates symptoms. If the cost is duplicated research, shorter outputs conceal it while the duplicated work still runs.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-3-24",
      "scenario": "",
      "domain": 5,
      "stem": "A veterinary laboratory's assistant extracts test values from analyser printouts. Each extracted value carries an internal confidence score; values above the threshold are auto-approved. The client-facing report presents every auto-approved value in identical formatting, with no indication of how confident the extraction was or that any of it was automated. A clinician treats a borderline-confidence potassium value as a laboratory-confirmed measurement. What is the correct assessment?",
      "options": [
        "The confidence threshold is set too low and should be raised until borderline values no longer reach the report.",
        "This is acceptable, since anything below the threshold was already routed to human review and the report reflects the system's considered output.",
        "The report launders uncertainty the system holds internally — a downstream reader making a clinical decision needs to see which values are automated and how well supported they are, so uncertainty must be surfaced rather than flattened into uniform presentation.",
        "Auto-approval should be removed for clinical values, since presenting them at all implies a confirmation the system cannot give."
      ],
      "answer": 2,
      "explanation": "The system holds uncertainty internally and discards it at the boundary: every auto-approved value is presented identically, with no indication of how well supported it is or that it was extracted automatically. A clinician making a treatment decision is a downstream reader who needs that, and flattening a borderline-confidence extraction into the same presentation as a firm one is a transparency failure — the information exists and is withheld. Surfacing confidence and provenance in the report is the fix.\n\nA: raising the threshold shifts where the line sits and leaves everything above it presented as equally certain. There is always a value just above the new threshold.\n\nB: \"below the threshold went to review, so the report reflects considered output\" is the reasoning that produced the incident. Passing an internal threshold is not the same as being confirmed, and the reader cannot see which it is.\n\nD: removing auto-approval for clinical values is a defensible risk decision with a large cost, and it treats presentation as unfixable. The narrower fix is to present the uncertainty the system already computed.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-3-25",
      "scenario": "",
      "domain": 2,
      "stem": "An application sends a 12,000-token system prompt plus a stable underwriting policy document on every request, followed by a short, varying applicant summary. Both cost and time-to-first-token are over budget. Which change most directly addresses both?",
      "options": [
        "Move the policy document into a few-shot example block.",
        "Truncate the policy document to its first 2,000 tokens.",
        "Place the stable system prompt and policy before the varying content and enable prompt caching.",
        "Switch to the smallest available model regardless of task fit."
      ],
      "answer": 2,
      "explanation": "Ordering stable content first and enabling caching lets the repeated prefix be reused, cutting both time-to-first-token and per-request cost without discarding anything the task needs.\n\nA: relocating the policy into few-shot examples does not create a cacheable, reusable prefix; it just moves the tokens.\n\nB: truncation discards policy the underwriting task requires. It reduces cost by breaking correctness.\n\nD: downsizing blindly trades quality for cost and addresses neither problem directly; and it does nothing about the repeated prefix.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-3-26",
      "scenario": "",
      "domain": 6,
      "stem": "An AI email-triage system goes live and hits its launch targets. The sponsor declares the project complete and reassigns the team, and the operations group receives a monitoring dashboard as the handoff artifact. The architect knows the incoming email mix shifts seasonally and that classification quality will likely degrade within months. What should the architect do before the engagement closes?",
      "options": [
        "Accept the closure since the launch criteria were demonstrably met, and note the seasonal-drift risk in a final status report for the record",
        "Propose keeping a reduced version of the project team engaged on an ongoing retainer to handle issues that emerge after launch",
        "Extend the monitoring dashboard with additional classification-quality metrics so the operations group has richer day-to-day visibility into system behavior",
        "Establish an operating plan that defines quality thresholds, who responds when they are breached, and a cadence for evaluating and updating the system"
      ],
      "answer": 3,
      "explanation": "Lifecycle support means leaving behind an operating loop: measurable thresholds, named ownership for breaches, and a scheduled evaluation-and-update cadence.\n\nA: Noting a known degradation risk in a report nobody owns converts a foreseeable failure into a surprise with a paper trail.\n\nB: An indefinite standing team is an unpriced, unscoped commitment that sponsors rightly reject; the need is defined ownership, not permanent staffing.\n\nC: Richer metrics without thresholds, owners, or response paths produce a dashboard that displays degradation without anyone obligated to act on it.\n\nThe principle. An AI system's lifecycle does not end at launch — quality drifts as inputs change, so handoff must include an operating loop, not just a monitoring view. The closing architect's job is to leave behind thresholds, assigned ownership, and an iteration cadence so degradation triggers action rather than discovery.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-3-27",
      "scenario": "",
      "domain": 5,
      "stem": "An insurer proposes to authorise payout tool calls with a model-based classifier that reads the request and decides whether the caller may proceed. What is wrong with this?",
      "options": [
        "Action authorization must be deterministic — an allowlist plus identity and scope validation — because the decision has to be provable and replayable in an audit, and a model-based check can be argued out of its decision.",
        "Nothing, provided the classifier is re-evaluated on a regular schedule.",
        "The classifier should run after the payout rather than before it.",
        "Model-based checks are inferior to deterministic checks at every decision point in a Claude system."
      ],
      "answer": 0,
      "explanation": "Tool-call authorization is the one decision point where a deterministic check is almost always right: an allowlist of permitted actions plus identity and scope validation. Authorization must be provable and replayable in an audit, and a model-based check can be evaded by phrasing.\n\nB: evaluating a classifier on a schedule does not make its decisions auditable or replayable.\n\nC: authorization after a payout is a record of what already happened. The money has moved.\n\nD: over-generalised. Model-based checks are the right tool where intent is ambiguous — jailbreak and injection screening on input, toxicity judging on output. Authorization is the exception, not the rule.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-3-28",
      "scenario": "",
      "domain": 4,
      "stem": "A hearing-aid retailer automates extraction from audiology referral letters. Validation against a labelled set reports 97% field-level accuracy, and the team moves to full automation. Six weeks later, a clinic reports systematic errors in referrals from one hospital group whose letters use a two-column layout. Reviewing the original validation, the layout was present in the set. What should have been done differently?",
      "options": [
        "Set a higher accuracy threshold — 97% is too low for clinical data to be automated.",
        "Validate against a larger labelled set, so rarer layouts carry more weight in the aggregate figure.",
        "Re-validate on a schedule, so drift in the input mix is detected as it happens.",
        "Report accuracy stratified by document type and by field rather than only in aggregate — a single number is a weighted average in which a large, well-behaved majority can carry a small segment that is failing badly."
      ],
      "answer": 3,
      "explanation": "An aggregate accuracy figure is a weighted average, and a large, well-behaved majority can carry a small segment that is failing badly — 97% overall is entirely compatible with one layout failing at 40%. The layout was in the validation set, which is what rules out every \"get more data\" answer: the information needed to catch this was already collected and then averaged away. Report stratified by document type and by field, and gate automation on the worst segment rather than the mean.\n\nA: a higher aggregate threshold makes the same blind average harder to clear. The failing segment stays hidden until it is large enough to move the mean.\n\nB: a larger set makes rare layouts more diluted in the aggregate, not less. This is the most tempting wrong answer because more data usually helps.\n\nC: scheduled re-validation catches drift, which is a real and different problem. This segment was failing on day one.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-3-29",
      "scenario": "",
      "domain": 3,
      "stem": "A shellfish depuration operator's assistant queries a supplier catalogue through a tool that wraps a paginated external API. The current implementation follows every page cursor and returns the complete result set. On broad queries this takes minutes, floods the context, and the assistant usually only needed the first few matches. What should the tool return?",
      "options": [
        "The complete result set but sorted by relevance, so that whatever the agent reads first is the most useful.",
        "Only the single best match, since returning more invites the agent to over-read.",
        "The complete result set with a summary line at the top, so the agent can decide whether to read further.",
        "The first page, plus a total count (or estimate) and a cursor or continuation token, letting the agent or user request more pages only when needed. Automatically fetching every page causes long latency on broad queries, wastes tokens when only the first few items are needed, and can exhaust context when matches are large."
      ],
      "answer": 3,
      "explanation": "Auto-fetching every page is rarely the right behaviour: it causes long latency on queries that match many results, wastes tokens when only the first few items are needed, and can exhaust context when matches are large — all three of which the scenario reports. Returning the first page plus a total count and a cursor lets the agent or the user request more only when the situation warrants it, which puts the decision where the information about need actually is.\n\nA: sorting improves what is read first without changing the latency, the token cost, or the context exhaustion, since the whole set is still fetched and returned.\n\nB: a single result discards the comparison the agent is often making, and replaces over-fetching with under-fetching.\n\nC: a summary line on top of the full payload adds tokens to a response that was already too large.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-3-30",
      "scenario": "",
      "domain": 6,
      "stem": "Which statement correctly describes what an architecture diagram can and cannot do in a handoff package?",
      "options": [
        "The diagram is the authoritative compliance evidence, because it shows every control in the system.",
        "The diagram serves the compliance reviewer, while the decision log serves only the original architect.",
        "The diagram documents intention and serves the handoff recipient; a reviewer needs evidence artifacts — a control register with links, test results — because a control nobody can demonstrate is indistinguishable from one that is not running.",
        "The diagram is sufficient on its own provided it is kept current."
      ],
      "answer": 2,
      "explanation": "Artifacts split on two axes: who they primarily serve, and whether they document intention or evidence. A diagram feels authoritative, which is exactly what makes it easy to misplace: it documents what you meant to build, for the person inheriting it. A reviewer needs evidence — a control register with links, test results — because a control nobody can demonstrate is indistinguishable from one that is not running.\n\nA: this is the common mis-placement. A diagram is not proof.\n\nB: the decision log with its rationale is the artifact that lets a successor make a safe change; it serves the handoff recipient, not only the author.\n\nD: a current diagram still carries no rationale, no rejected alternatives, and no evidence.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-3-31",
      "scenario": "",
      "domain": 4,
      "stem": "A riding school's assistant summarises lesson notes into progress records. Across six separate runs of the same prompt, the same defect keeps appearing: informal descriptions of a rider's confidence (\"she was a bit wobbly on the left rein\") are either dropped entirely or converted into an invented numeric score. The team's current response is to re-run the failed summaries. Which TWO statements are correct? (Choose TWO)",
      "options": [
        "A recurring defect across runs of the same prompt is a signal that the prompt or schema needs a structural change, not that the model needs another retry — prompt-level fixes generalise, per-instance retries do not.",
        "Adding a few-shot example that demonstrates the correct handling — preserving the informal phrase verbatim — is the appropriate first intervention for a clear recurring failure mode of this kind.",
        "Fine-tuning on corrected summaries is the appropriate first intervention, because the failure has now recurred often enough to constitute a training signal.",
        "The retries are correct as long as each one includes the previous output and the specific rule that was violated.",
        "A regex post-processing step that detects confidence phrases and rewrites them is the appropriate first intervention, because it is deterministic."
      ],
      "answer": [
        0,
        1
      ],
      "explanation": "A defect that recurs across separate runs of the same prompt is information about the prompt, not about that run. Per-instance retries do not generalise — the next transcript with a wobbly-on-the-left-rein note will fail the same way — whereas a prompt- or schema-level change fixes the class. For a clear recurring failure mode of this shape, the appropriate first intervention is a few-shot example demonstrating the correct handling: preserving the informal phrase verbatim rather than dropping it or converting it into a number the source never stated.\n\nC: fine-tuning is a heavy intervention reserved for when focused prompt and schema improvements have failed to move the metric. Six occurrences is a signal to change the prompt, not a training corpus.\n\nD: this is the practice being corrected. Feedback-driven retries are right for a one-off validation failure; they are the wrong response to a pattern.\n\nE: a regex rewrite is deterministic and brittle: it encodes today's phrasings, silently misses tomorrow's, and hides the defect from the evaluation loop rather than fixing the instruction that caused it.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-3-32",
      "scenario": "",
      "domain": 1,
      "stem": "A lighthouse authority builds an inspection-planning coordinator intended to delegate to survey, weather and logistics subagents. In testing it never spawns a subagent; it answers everything itself. Its `AgentDefinition` sets `allowedTools: [\"read_survey\", \"get_forecast\", \"list_vessels\"]`. What is the most likely cause?",
      "options": [
        "`\"Task\"` is absent from the coordinator's `allowedTools`, so it has no mechanism to spawn a subagent; prompting cannot grant a capability the tool set withholds.",
        "A `subagent_endpoint` value has not been configured for the coordinator.",
        "The system prompt does not instruct the coordinator to delegate, so it never attempts to.",
        "Subagent spawning requires the coordinator to run in plan mode rather than direct execution."
      ],
      "answer": 0,
      "explanation": "Spawning a subagent is itself a tool call, so the coordinator needs that tool in its allowed set. Its `allowedTools` lists three domain tools and no delegation mechanism, so there is nothing for it to call and it does the work itself. This is the general rule worth carrying: a capability the tool set withholds cannot be granted by prompting, because the model cannot call what is not offered.\n\nB: no such configuration exists. It is plausible-sounding infrastructure vocabulary, which is what makes it an effective distractor.\n\nC: prompt instructions influence whether a capability is used. They cannot create one, and a well-prompted coordinator with no delegation tool behaves exactly as described here.\n\nD: plan mode governs whether changes are proposed before they are made. It is unrelated to which tools an agent may call.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-3-33",
      "scenario": "",
      "domain": 7,
      "stem": "A print shop is replacing a monolithic order system with separate services. Service boundaries are undecided, several decompositions are defensible, and the change touches most of the codebase. The lead proposes starting the refactor directly with a detailed instruction describing the intended target structure. What should the architect recommend?",
      "options": [
        "Start directly but incrementally, one module at a time, so course corrections stay cheap.",
        "Start directly and switch to planning if the work turns out to be harder than expected.",
        "Use planning mode first — explore the codebase, map dependencies and produce a plan to approve, then execute it — because a detailed up-front instruction assumes the structure is already understood, which is the open question.",
        "Split the work into two efforts: define boundaries on paper first, then execute directly against the agreed design without exploring the code."
      ],
      "answer": 2,
      "explanation": "Planning mode exists for this shape: a large change, several defensible approaches, and an architectural decision at the centre. Explore the codebase and map the dependencies, produce a plan to approve, then execute the approved plan — the combined approach. The lead's proposal fails on its premise: a detailed instruction describing the target structure assumes the structure is already understood, which is the open question.\n\nA: incremental direct execution keeps each step cheap and still commits to a boundary decomposition implicitly, one module at a time. The expensive mistake is discovered late, after several modules have been shaped around it.\n\nB: reactive. By the time it is \"harder than expected\", the rework is already sunk, which is the cost planning mode exists to avoid.\n\nD: defining boundaries entirely on paper without exploring the code produces a design disconnected from the actual dependency graph. Planning mode is exploration and design, which is why it beats a whiteboard.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-3-34",
      "scenario": "",
      "domain": 2,
      "stem": "A pharma company's internal RAG assistant retrieves the top 40 chunks per query and stuffs about 120K tokens of retrieved text into each request. Answer quality has degraded as the corpus grew: the model increasingly cites marginally relevant passages while missing the key document, and per-query cost is 6x the original estimate. Latency is acceptable. What change best addresses both problems?",
      "options": [
        "Move to a model variant with a larger context window so the 40 retrieved chunks keep fitting with room to spare as the corpus continues to grow",
        "Rerank retrieved chunks and pass only the top 5-8, placing the highest-relevance material in the prompt rather than everything retrieval returned",
        "Summarize each of the 40 retrieved chunks with a fast, cheap model first, then pass only the 40 condensed summaries to the answering model in place of the raw text",
        "Increase chunk overlap during indexing so each retrieved chunk carries more of its surrounding document context into the prompt"
      ],
      "answer": 1,
      "explanation": "The failure is a signal-to-noise problem, so reranking and passing far fewer, better chunks improves grounding and cuts input tokens, attacking quality and cost with one lever.\n\nA: The context already fits; more headroom does nothing about the model being distracted by low-relevance passages and increases the temptation to stuff further.\n\nC: A summarization pre-pass adds 40 extra model calls per query and risks compressing away the exact passage the answer depends on, while retrieval precision remains unfixed.\n\nD: More overlap enlarges every chunk, raising token cost further, and does nothing to stop irrelevant chunks from being retrieved in the first place.\n\nThe principle. Filling the context window with everything retrieval returns degrades both quality and cost: irrelevant passages actively compete with the key document for the model's attention. Curating context, fewer, better-ranked chunks, is usually the highest-leverage fix in a degrading RAG pipeline.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-3-35",
      "scenario": "",
      "domain": 7,
      "stem": "A hedgerow survey consultancy's lead developer reports two separate frustrations with Claude Code. First, on a large refactor of the survey scoring module, the agent starts editing files before surfacing the architectural choice between two scoring models, so the team only sees the decision after the diff exists. Second, on a subtle bug in the boundary-detection routine, the agent's analysis is shallow and it proposes a fix that treats a symptom. The developer asks which single setting fixes both. What should the architect say?",
      "options": [
        "Both are effort problems; raising the request-level effort setting addresses the shallow analysis and, because higher effort means more deliberation, also causes the agent to plan before editing.",
        "Both are plan-mode problems; plan mode makes the agent explore read-only and reason more deeply before acting, which covers both complaints.",
        "These are different mechanisms and no single setting fixes both. Plan mode is a session mode that gates the transition from thinking to doing so a human can review the strategy before any edit — that addresses the first complaint. Extended thinking is a model capability that gives more reasoning budget on a hard problem, and does not by itself change whether the agent acts or asks — that addresses the second. They compose, but they solve different problems.",
        "Both are context problems; a larger scratchpad and a fuller CLAUDE.md will resolve the shallow analysis and the premature editing together."
      ],
      "answer": 2,
      "explanation": "These are different mechanisms addressing different problems, and conflating them is the trap. Plan mode is a session mode: the assistant explores read-only and produces a plan before touching disk, then waits for approval — it is workflow control, gating the transition from thinking to doing so a human can review the strategy. That is the fix for the first complaint. Extended thinking is a model capability: more internal reasoning budget on a hard problem, which does not by itself change whether the model acts or asks for approval. That is the fix for the second. They compose happily — plan mode to gate the workflow, deeper reasoning during the planning and the implementation — but neither substitutes for the other.\n\nA: raising effort deepens reasoning; it does not introduce an approval gate. A more thoroughly reasoned agent still edits before the team has seen the choice.\n\nB: plan mode changes when edits happen, not how hard the model thinks about the boundary-detection bug. A well-gated shallow analysis is still shallow.\n\nD: context and memory are real levers for grounding, but neither gates edits nor supplies reasoning depth; this misattributes both symptoms.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-3-36",
      "scenario": "",
      "domain": 1,
      "stem": "A pharmaceutical team needs a codebase-audit step to run with read-only tools and a different system prompt, in its own context, without cluttering the main session. Which primitive fits?",
      "options": [
        "A hook, because it fires deterministically at a defined event.",
        "A Skill, because it packages a repeatable procedure.",
        "An MCP server, because it exposes the audit tools.",
        "A subagent, whose job is to isolate or parallelise scoped work in a separate context."
      ],
      "answer": 3,
      "explanation": "Each primitive has one job. A subagent's job is to isolate or parallelise: hand a scoped sub-task to a separate context so it runs with its own tools, prompt, and working memory without cluttering the main thread. Read-only tools plus a different system prompt plus its own context is the subagent case exactly.\n\nA: a hook's job is guarantee: deterministic code on a lifecycle event. It does not carry a task.\n\nB: a Skill's job is package a procedure: versioned, reusable instructions plus optional scripts. It does not provide context isolation.\n\nC: MCP's job is connect: expose tools so multiple Claude clients can reach them. It says nothing about where the work runs.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-3-37",
      "scenario": "",
      "domain": 1,
      "stem": "A gasworks remediation contractor's research agent delegates a contamination-history search to a subagent, receives its findings, then later in the same run needs the subagent to look at two more registers it did not cover. The implementation calls the delegation tool again with the prompt \"continue your search, also check the two registers we discussed.\" The subagent returns results that ignore everything from the first pass. What is the explanation?",
      "options": [
        "Each subagent invocation starts a fresh conversation. It receives only the prompt the parent constructs plus its own definition — not the parent's prior turns, not its own earlier run. \"Resume the previous subagent\" does not exist by default, so the parent must re-supply the relevant prior findings, the two register names, the constraints, and the expected output shape in the new prompt.",
        "The subagent's context was compacted between the two invocations, discarding the first pass; increasing its context budget will fix it.",
        "The parent must pass its conversation identifier so the subagent can look up the earlier transcript; the identifier was omitted.",
        "The subagent's tool set was reduced after the first invocation, so it could no longer reach the registers it used before."
      ],
      "answer": 0,
      "explanation": "Subagents do not share the parent's conversation state, and there is no resume semantics by default: invoking the delegation tool again starts a brand-new agent that receives only its own definition — system prompt, allowed tools, model — plus the prompt string the parent constructed for that invocation. It cannot see the parent's prior turns, prior tool results, or its own earlier run. Every fact the subagent needs must therefore be in that prompt: the goal, the relevant prior findings, the two register names, the constraints, and the expected output shape. If continuity is required, the parent persists the state and re-supplies the relevant slice each time.\n\nB: compaction acts on a context that exists; the issue is that no context carried over between the two invocations in the first place.\n\nC: an identifier can locate stored state in your system, but it does not automatically change what the subagent sees. The parent still has to put the content in the prompt.\n\nD: nothing in the scenario changed the tool set, and a tool-permission problem would have produced an access failure rather than a competent answer that ignores earlier work.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-3-38",
      "scenario": "",
      "domain": 5,
      "stem": "A port authority allows shipping lines to submit cargo manifests of any length through its declaration assistant. Some submissions cause the assistant to return incomplete declarations with no error, and monthly spend has become erratic. Which risk category is this, and what mitigates it?",
      "options": [
        "Data exposure — manifests contain commercially sensitive fields; redact before the call.",
        "Token-budget exhaustion — oversized inputs consume the context or output budget, truncating the work or inflating cost. Mitigate with chunking, explicit input limits, and budget monitoring so an oversized submission cannot silently truncate the result.",
        "Indirect prompt injection — manifest free-text fields carry instructions the model follows.",
        "Tool and action abuse — the assistant is being induced to call a side-effecting tool outside policy."
      ],
      "answer": 1,
      "explanation": "Token-budget exhaustion is one of the recurring LLM-system risk categories: oversized or adversarially padded inputs consume the context or output budget, truncating the work or inflating cost. The signature in the stem is exactly that — incomplete output with no error raised, plus erratic spend. The mitigations are chunking, explicit input limits, and budget monitoring so an oversized submission cannot silently truncate the result.\n\nA: data exposure is a real risk on this path and worth its own control, but redaction does not stop an oversized manifest from truncating the work.\n\nC: indirect injection is also plausible in free-text manifest fields, and it would show as the model following instructions it should not, not as silent truncation and volatile cost.\n\nD: tool and action abuse is about a side-effecting call made outside policy. Nothing here indicates an unauthorised action was taken.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-3-39",
      "scenario": "",
      "domain": 5,
      "stem": "A plant nursery's customer assistant resolves 58% of contacts against a target of 80%. Analysis shows it escalates straightforward stock enquiries while attempting to resolve unusual warranty exceptions itself. Three proposals are on the table. What should the architect recommend?",
      "options": [
        "Have the model rate its own confidence from one to ten on each contact and escalate anything below seven.",
        "Add sentiment analysis and escalate contacts where the customer's tone is negative.",
        "Train a classifier on two years of contact history to predict which contacts a human should handle.",
        "Write explicit escalation criteria into the system prompt with few-shot examples covering the ambiguous cases — the root cause is an unclear decision boundary, and neither self-rated confidence nor sentiment measures case complexity."
      ],
      "answer": 3,
      "explanation": "The described failure — escalating easy contacts, attempting hard ones — is a decision boundary the agent cannot see, and the direct fix is to state it: explicit criteria in the system prompt with few-shot examples covering the ambiguous cases, so the boundary is specified rather than inferred. Escalation is a routing decision, and routing decisions need stated criteria.\n\nA: self-rated confidence is poorly calibrated: the model can be confidently wrong, so the router is least reliable exactly where the decision is hardest.\n\nB: sentiment measures the wrong variable. Customer mood does not correlate with case complexity; a calm customer can have an unresolvable case and an angry one a trivial one.\n\nC: a trained classifier is a heavier machine for a job that explicit criteria do, and it needs labelled complexity judgements that contact history does not contain.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-3-40",
      "scenario": "",
      "domain": 3,
      "stem": "A shipping line's engineering assistant is asked which modules call a particular rate-calculation function. It reads eighty-one source files in full, exhausts its context, and reports that it cannot complete the analysis. What is the correct approach?",
      "options": [
        "Retrieve the files in batches of ten and summarise each batch before proceeding.",
        "Ask the team for an architecture diagram, and answer from that rather than the code.",
        "Move to a larger-context model tier so all eighty-one files fit in one pass.",
        "Match the retrieval mechanism to the question — search file contents for the function name and its imports to locate the small set of relevant files, read only those, then search again for their consumers, building the picture incrementally rather than loading everything up front."
      ],
      "answer": 3,
      "explanation": "Match the retrieval mechanism to the question. \"Which modules call this function\" is a content search — find the function name and its imports to locate the small relevant set, read only those files, then search again for their consumers, building the picture incrementally. Reading eighty-one files to answer a question about a handful is monolithic loading: it works in principle and exhausts the window in practice. Content search and filename search are different tools, and reaching for the wrong one is the most common inefficiency here.\n\nA: batching and summarising eighty-one files reduces peak context and still reads all eighty-one, most of which are irrelevant. Each summarisation step can also drop the call site being looked for.\n\nB: an architecture diagram describes intent. Call sites are a property of the code, and diagrams go stale precisely about this kind of detail.\n\nC: a larger window accommodates the wasteful approach. Eighty-one files read to find a handful of call sites is expensive whether or not it fits.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-3-41",
      "scenario": "",
      "domain": 4,
      "stem": "Leadership asks for a 40% reduction in a solution's inference costs. The team's first proposal is to switch every workload to the smallest model. What should the architect do before accepting that proposal?",
      "options": [
        "Approve the switch, since model choice is the only meaningful cost lever",
        "Analyse token usage and cost per workload from production traces, then target the dominant cost drivers (e.g. caching, context trimming, selective model downsizing) with evaluation of quality impact",
        "Reject any cost-reduction effort on the grounds that quality always suffers",
        "Reduce the maximum output tokens across all workloads by 40%"
      ],
      "answer": 1,
      "explanation": "Optimise from evidence. Trace-level cost analysis reveals whether the spend is going on context size, cache misses, output length, or model choice — and the answer determines which lever to pull. Then apply the levers that target the dominant driver, with quality evaluated at each step so the 40% is not bought with an unmeasured accuracy loss.\n\nA: this is one lever applied blindly. Model choice is a real lever but it is not the only one, and if the spend is dominated by an uncached 9,000-token prefix then downsizing hurts quality and barely touches the bill.\n\nC: refuses the mandate. Cost reduction and quality are a trade-off to be quantified, and caching in particular reduces cost with no quality effect at all.\n\nD: truncates outputs regardless of consequence. A uniform 40% cut to the output ceiling will cut responses off mid-sentence on the workloads that legitimately needed the length.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-3-42",
      "scenario": "",
      "domain": 1,
      "stem": "A cocoa trading house asked its research system for a report on climate risk to supply. Every subagent completed successfully: searches returned relevant sources, document analysis summarised them correctly, synthesis produced coherent text. The reports cover West African rainfall only — nothing on shipping and port disruption, pest and disease pressure, or price volatility. The coordinator log shows it created three subtasks, all rainfall in Côte d'Ivoire and Ghana. What is the most likely root cause?",
      "options": [
        "The synthesis subagent has no instruction to check the delivered report's coverage against the brief.",
        "The search subagent's queries are too narrow and should be broadened to more risk categories.",
        "The coordinator's decomposition is too narrow — the subtasks it created never covered the other risk axes, so no subagent could have found them.",
        "The document subagent's relevance filter is discarding sources that are not about rainfall."
      ],
      "answer": 2,
      "explanation": "Every subagent executed its assignment correctly, and the coordinator log shows the assignments themselves covered one axis. Correct execution of an incomplete plan produces exactly this result: no downstream component can supply what was never delegated.\n\nA: a coverage check at the synthesis stage is a worthwhile compensating control (see item 60), but the report is thin because the research was, not because nobody audited it.\n\nB: contradicted by the evidence. The searches returned relevant sources for the subtasks issued; broadening queries inside a rainfall subtask does not produce port-disruption research.\n\nD: also contradicted: document analysis correctly summarised what it was given, and it was given rainfall material.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-3-43",
      "scenario": "",
      "domain": 3,
      "stem": "An agent frequently invokes the wrong tool when several tools have related purposes. Which TWO changes most directly reduce tool-selection errors? (Choose TWO)",
      "options": [
        "Rewrite tool descriptions so each tool's purpose, inputs, and boundaries are explicit and non-overlapping",
        "Add more granular tools so every edge case has its own dedicated tool",
        "Instruct the model to always prefer the first tool in the list when uncertain",
        "Route all tool calls through a single generic 'execute' tool that takes free-text commands",
        "Consolidate or remove tools with overlapping functionality"
      ],
      "answer": [
        0,
        4
      ],
      "explanation": "Selection errors between related tools come from overlap and ambiguity, so the two direct fixes attack exactly those: make each tool's boundary explicit in its description, and eliminate the overlaps outright. The description is the selection mechanism, and the catalogue shape is what it has to discriminate within.\n\nB: increases the confusion surface. More tools with narrower purposes means more near-neighbours to choose wrongly between.\n\nC: institutionalises wrong choices. A tie-break rule that ignores the request converts uncertainty into a systematic error.\n\nD: discards typed interfaces, making errors harder to catch — a free-text command cannot be schema-validated, so a malformed call fails deep inside the target system instead of at the boundary.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-3-44",
      "scenario": "",
      "domain": 1,
      "stem": "A port authority's berth-assignment assistant must run a tariff-eligibility check before every state-changing tool call, and the model must not be able to skip it under any prompt. Which primitive does that job?",
      "options": [
        "Subagents, which isolate the check in its own context so it cannot be influenced by the main thread.",
        "A Skill, which packages the check as a versioned, reusable procedure.",
        "A stricter system-prompt instruction naming the check as mandatory.",
        "Hooks — deterministic code that fires on defined lifecycle events, enforcing a rule the model cannot skip."
      ],
      "answer": 3,
      "explanation": "Hooks are deterministic code that fires on defined lifecycle events, used precisely where the guarantee has to come from code rather than from prompting — a gate the agent cannot skip. \"Must run before every state-changing call, and the model must not be able to skip it\" is the definition of that job.\n\nA: subagents isolate or parallelise work in a separate context. They do not provide a deterministic guarantee, and assigning a high-consequence check to them is the inversion the course's banking review flagged.\n\nB: a Skill packages a repeatable procedure. Packaging is not enforcement; the model still decides whether to invoke it.\n\nC: instructions are not enforcement. An underspecified or bypassable guardrail is worse than a missing one, because it creates the appearance of a control.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-3-45",
      "scenario": "",
      "domain": 3,
      "stem": "A bookbindery's internal MCP server currently exposes two tools: `get_binding_specs()`, which returns the shop's standard binding specifications and materials catalogue, and `run_costing(job)`, which prices a job against live material stock. Telemetry shows agents call `get_binding_specs` at the start of nearly every session before doing anything useful, burning a turn and a large block of tokens each time. Which TWO changes are correct? (Choose TWO)",
      "options": [
        "Expose the binding specifications and materials catalogue as an MCP resource, since it is stable reference material the agent consults before acting rather than a computation performed at the moment of use.",
        "Merge the two into a single `cost_with_specs` tool that returns the specifications alongside every costing result.",
        "Keep `run_costing` as a tool, because it requires computation against live stock at the moment of the call — resources and tools are complements here, not alternatives.",
        "Embed the full specification text in the `run_costing` tool description so the agent sees it without a separate call.",
        "Have `run_costing` fetch the specifications automatically whenever a costing attempt fails validation."
      ],
      "answer": [
        0,
        2
      ],
      "explanation": "The decision rule is whether the content is reference material consulted before acting or a computation performed at the moment of use. Binding specifications and a materials catalogue are stable reference material — the definition of an MCP resource, which the application can supply as context so the agent sees what exists without spending a tool call to find out. Costing against live stock requires computation at call time, which is the definition of a tool. The two are complements, not alternatives: a well-designed server exposes resources for what is true and stable about a system and tools for what actions can be taken on it.\n\nB: a composite returns specification bulk with every costing result and hides the read-then-decide step the agent needs.\n\nD: this abuses the description field as a data channel and inflates every request that includes the tool, whether or not the specifications are needed.\n\nE: this turns discovery into a failure-driven loop, paying for a failed costing attempt to learn what a resource would have supplied up front.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-3-46",
      "scenario": "",
      "domain": 4,
      "stem": "A transit authority's rider-information assistant must degrade gracefully when the model endpoint returns transient errors at peak. Which placement of reliability controls is correct?",
      "options": [
        "All three controls in the client application, so riders see consistent behaviour.",
        "Retries with exponential backoff close to the API call, a circuit breaker at the service boundary, and fallback routing in the orchestration layer.",
        "A single retry loop in the orchestration layer, which covers all three concerns.",
        "A circuit breaker close to the API call and retries at the service boundary."
      ],
      "answer": 1,
      "explanation": "Each control addresses a different failure and only works at its own layer. Retries with exponential backoff sit close to the API call, where transient errors surface. A circuit breaker belongs at the service boundary, where it can measure a dependency's error rate and stop sending doomed requests. Fallback routing belongs in the orchestration layer, which is the only place that knows what the alternative path is.\n\nA: pushing all three into the client duplicates them per client and leaves the server-side dependency unprotected.\n\nC: a retry loop cannot trip on sustained failure and cannot route elsewhere. It is one control doing one job.\n\nD: this swaps the two: a breaker next to the call cannot see the dependency's aggregate health, and retries at the boundary retry a whole service call rather than a transient API error.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-3-47",
      "scenario": "",
      "domain": 3,
      "stem": "A buoy and beacon maintenance authority has an MCP server named `nav-assets` defined at three Claude Code scopes: in the repository's `.mcp.json` (pointing at the shared staging endpoint), in one engineer's local entry keyed to that project path (pointing at a modified endpoint they are testing), and in that engineer's user-level entry (pointing at the production endpoint). Which definition does Claude Code use in that project, and how are the three combined?",
      "options": [
        "The local definition wins. Precedence is local > project > user, and the winning entry is used whole — fields are not merged across scopes. The ordering is deliberate: a developer's local definition overrides the team-shared `.mcp.json`, so an endpoint can be pointed at staging or a modified configuration without editing the file everyone else uses.",
        "All three are connected simultaneously under distinct names so the engineer can choose per call.",
        "The project definition wins, because a checked-in repository configuration is authoritative for everyone who clones the repo.",
        "The three are merged field by field with the most specific scope supplying any field the others omit, producing a combined definition."
      ],
      "answer": 0,
      "explanation": "Claude Code connects to a same-named server once, using the highest-precedence definition, and the order is local > project > user. The winning entry is used whole — fields are not merged across scopes — so the engineer's local definition entirely replaces the checked-in one for that project. The ordering is deliberate: it lets a developer point a server at a staging endpoint or a modified configuration without editing the file the whole team shares. Worth remembering alongside this: local and user entries both live in the same user-level configuration file but at different keys, and they are not the same scope under two names — local entries are scoped to a project path, user entries are global to the user across every project.\n\nB: the name collision is resolved, not multiplexed; there is one connection, not three.\n\nC: a checked-in configuration is shared, which is what makes project scope useful for team-wide tooling, but shared is not the same as highest-precedence. If project scope won, the local override would have no purpose.\n\nD: field-level merging is exactly what does not happen, and assuming it does produces configurations that appear to work until an omitted field silently comes from another scope.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-3-48",
      "scenario": "",
      "domain": 6,
      "stem": "A telecom sponsor asks where the numbers in a proposed SLA came from. Which answer reflects correct practice?",
      "options": [
        "Each threshold traces to something tangible — latency to the user-experience expectation captured in discovery, availability to how critical the deployment is to the business, quality to the eval results and acceptance criteria already agreed.",
        "They are published industry benchmarks for conversational AI systems.",
        "They are the values the system achieved during the pilot.",
        "They were set slightly above current performance to leave room for improvement."
      ],
      "answer": 0,
      "explanation": "An SLA is defensible only when each threshold traces to something tangible: latency to the user-experience expectation captured in discovery, availability to how critical the deployment is to the business, quality to the eval results and acceptance criteria already agreed. A number that cannot be tied to one of those is a target someone chose because it sounded reasonable.\n\nB: a benchmark from another organisation's deployment is not this deployment's requirement.\n\nC: pilot performance is what the system currently does, not what the business needs it to do. Setting the standard from the result is writing the acceptance criteria after the build.\n\nD: a threshold set for headroom commits to nothing and breaches nothing.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-3-49",
      "scenario": "",
      "domain": 2,
      "stem": "A media company moves a prompt tuned over several months on one model tier to a newer, more capable model and ships it without re-testing. Which statement is correct?",
      "options": [
        "A prompt tuned on one model transfers unchanged, because the prompt describes the task rather than the model.",
        "Only downgrades require re-testing; an upgrade can only improve output quality.",
        "The prompt–model pairing is what is actually being shipped; a more capable model may need less scaffolding and a weaker one more, so a model swap is a release and must be gated by an eval with a delta threshold set in advance.",
        "Re-testing is unnecessary as long as the output schema is unchanged."
      ],
      "answer": 2,
      "explanation": "The same prompt does not behave identically across tiers or generations. A more capable model may need less scaffolding — fewer examples, less explicit step-by-step instruction — while a weaker one needs more. What is being shipped is the prompt-and-model pairing, which is why a model swap is a release: a curated test set, a grading function, and a delta threshold set before the eval runs.\n\nA: a prompt tuned on one model is a starting point for another, not a finished artifact.\n\nB: \"an upgrade can only improve output\" is exactly the assumption that produces an unmeasured regression, and it also ignores the cost and latency change.\n\nD: schema stability says nothing about reasoning quality, tone, instruction-following, or edge-case behaviour.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-3-50",
      "scenario": "",
      "domain": 3,
      "stem": "An abattoir group runs a compliance-monitoring system across eleven agents and roughly four hundred runs a day. When a run produces an incomplete report, the team cannot determine which agent fell short or why; the coordinator's final text is the only artifact. A proposal to raise log verbosity across every agent was implemented and produced far more text without making diagnosis easier. Which two changes would actually help? (Choose TWO)",
      "options": [
        "Sample successful runs as well as failures, so a baseline of normal behaviour exists to compare against.",
        "Retain the raw model responses for every agent on every run, so any run can be replayed in full.",
        "Have each agent export structured state keyed to the run — status, what it completed, its coverage and its gaps — so an incomplete report can be attributed to a specific agent and cause without reconstruction.",
        "Make every tool boundary emit a typed outcome that distinguishes a genuine empty result from a failed call, since both currently arrive as an empty payload.",
        "Add a final synthesis agent whose job is to detect and report which sections of the output are incomplete."
      ],
      "answer": [
        2,
        3
      ],
      "explanation": "Observability at scale comes from typed, attributable outcomes, not volume — which is why raising verbosity across eleven agents produced more text and no more diagnosis. Structured per-agent state keyed to the run (status, completed work, coverage, gaps) makes an incomplete report attributable to a specific agent and cause without reconstruction. And every tool boundary must distinguish a genuine empty result from a failed call: both currently arrive as an empty payload, so the system cannot tell \"there was nothing\" from \"we do not know\", which is the ambiguity underneath the incomplete reports.\n\nA: a baseline of successful runs is useful for anomaly detection and does not make an individual failure attributable. The team cannot diagnose the run in front of them.\n\nB: retaining raw responses for four hundred runs a day is the verbosity strategy at greater expense: replayable and still requiring manual reconstruction per incident.\n\nE: a synthesis agent that detects incomplete sections improves the output (and is worth having — see item 21) without identifying which agent fell short or why, which is the stated problem.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-3-51",
      "scenario": "",
      "domain": 4,
      "stem": "A system passes all evals in staging but fails on real traffic. Which explanation is most likely?",
      "options": [
        "The production model version differs from staging.",
        "Staging has more compute available.",
        "The eval dataset does not represent the distribution of real inputs.",
        "Production has a shorter context window."
      ],
      "answer": 2,
      "explanation": "The classic staging-to-production gap is distribution: the eval set does not reflect the messiness, length, phrasing, or edge cases of real inputs.\n\nA: possible, but a version mismatch is a configuration defect you would check and rule out quickly, not the general explanation.\n\nB: compute affects speed, not correctness.\n\nD: context windows do not differ by environment.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-3-52",
      "scenario": "",
      "domain": 1,
      "stem": "A consultancy is building a research assistant that must investigate open-ended client questions. The steps required vary enormously between requests: some need three web searches, others need document analysis, calculations, and follow-up queries whose necessity only becomes clear mid-task. Which pattern best fits?",
      "options": [
        "A fixed workflow with a generous number of pre-defined steps to cover most cases",
        "A router that classifies each request into one of five pre-built pipelines",
        "A batch process that runs every possible analysis on every request and discards unused output",
        "An autonomous agent that plans, acts, observes results, and decides its next step in a loop"
      ],
      "answer": 3,
      "explanation": "When the path to the answer only emerges during execution, the plan–act–observe loop is the pattern designed for exactly that. The agent commits to the next step after seeing the last step's result, which is the only way to handle a follow-up query whose necessity was not knowable when the request arrived.\n\nA: assumes the steps can be enumerated in advance. A generous step count does not fix that: it produces a workflow that runs irrelevant steps on most requests and still cannot invent the one step a particular question needed.\n\nB: still requires the path to be known up front — five pipelines are five fixed workflows, so a request whose shape emerges mid-task fits none of them.\n\nC: this is wasteful and still cannot follow up on intermediate findings, which is the actual requirement. Running everything is not the same as running the right thing next.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-3-53",
      "scenario": "",
      "domain": 1,
      "stem": "A waste-management operator reports that after deploying a dispatch assistant, the same crew size closes roughly 40% more service tickets per shift. Cost per ticket is unchanged and no work that was previously impossible has become possible. Which business-value pillar does this claim advance?",
      "options": [
        "Efficiency — the same work is being done faster or more cheaply.",
        "Productivity — more output from the same people.",
        "Transformation — work that was not feasible before has become possible.",
        "Solution cost — the run cost of the system itself has improved."
      ],
      "answer": 1,
      "explanation": "Productivity is more output from the same people. The crew size is unchanged, tickets closed per shift is up 40%, and nothing that was previously impossible has become possible. Mapping the claim to the right pillar is what keeps the value statement in the language the blueprint and the business owner both use.\n\nA: efficiency is the same work done faster or more cheaply, which would show as a lower cost per ticket. Cost per ticket is explicitly unchanged.\n\nC: transformation is work that was not feasible before becoming possible. The stem rules that out directly.\n\nD: solution cost is the run cost of the system itself, a separate pillar and not what improved here.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-3-54",
      "scenario": "",
      "domain": 7,
      "stem": "An engineering lead is rolling out AI-assisted coding tools to a 30-person team. Early adopters have each configured the tooling differently, producing inconsistent code style and duplicated effort. What is the most effective enablement step?",
      "options": [
        "Let each developer continue with their own configuration, since productivity tools are personal",
        "Establish shared, version-controlled project configuration and standards that every team member's tooling inherits, reserving personal configuration for individual preferences",
        "Restrict AI-assisted tooling to the two most senior engineers",
        "Mandate that all AI-generated code be rewritten by hand before commit"
      ],
      "answer": 1,
      "explanation": "Team-scale productivity comes from shared, version-controlled configuration and standards that every member inherits, with personal preference layered on top — consistency where it matters, freedom where it does not. Version control is the mechanism: it makes the standard reviewable, and it distributes updates without anyone re-configuring anything.\n\nA: this is the current problem, restated as a policy. Thirty personal configurations are what produced the inconsistency and duplication.\n\nC: reduces the productivity the rollout exists to create, and concentrates the capability in two people.\n\nD: discards the productivity gain entirely — rewriting by hand costs more than not using the tooling at all.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-3-55",
      "scenario": "",
      "domain": 5,
      "stem": "A dental group routes automated pre-authorisation decisions to a human reviewer whenever the system's confidence score falls below a threshold. The queue is manageable and reviewers are catching errors. What assumption should the architect surface?",
      "options": [
        "The threshold is set too high; lower it to shrink the queue further.",
        "Every decision should be reviewed, because pre-authorisation carries financial consequences.",
        "Confidence scores on current models are reliable enough that no assumption needs surfacing.",
        "That the confidence signal is calibrated — the rule only holds if it is, and confirming calibration is a task of its own. Confidence estimates how likely an output is to be wrong; cost and reversibility set the stakes, and a confident but irreversible, high-cost decision may still belong with a person."
      ],
      "answer": 3,
      "explanation": "Confidence is the third variable in the routing rule and the one that carries an assumption: it is useful only to the degree it is calibrated, because a model can be confidently wrong. Confidence does not change the stakes of a decision — reversibility and the cost of being wrong do that — it estimates how likely this output is to be wrong, and therefore how much volume you can safely let through unreviewed. Confirming that calibration is a task of its own.\n\nA: lowering the threshold shrinks the queue by reviewing less, which is the wrong direction if the signal driving the queue is untrusted.\n\nB: routing everything is the failure that makes review meaningless: volume beyond what a reviewer can read produces oversight that covers everything and reviews nothing.\n\nC: treating confidence as inherently reliable is exactly the assumption the item asks you to surface.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-3-56",
      "scenario": "",
      "domain": 2,
      "stem": "A university advising assistant is designed to \"use the full context window\" so a student's complete record and the entire course catalogue stay loaded across a long conversation. By turn 25, responses begin missing details the student supplied earlier in the same session. What is the design error?",
      "options": [
        "The context window was treated as a target rather than a ceiling; the design must budget for the largest realistic conversation plus retrieved context, system prompt, and margin, and measure actual token counts rather than estimating them.",
        "The model tier is too small; a more capable model would retain more of the conversation.",
        "Temperature is set too high, causing the model to disregard earlier turns.",
        "The catalogue should be re-summarised by the model at the start of every turn."
      ],
      "answer": 0,
      "explanation": "Working memory is the hardest-edged of the four properties: everything inside the window is available, everything outside it does not exist to the model, and the transition is abrupt. The window is a ceiling, so designing toward it guarantees hitting it in production. Budget the largest realistic conversation, plus retrieval, system prompt, working scratch, and margin — and measure with the `usage` field rather than estimating.\n\nB: a larger window postpones the cliff; it does not remove it, and the conversation still accumulates every turn.\n\nC: temperature affects sampling variance, not what the model can attend to. This failure is positional, not stochastic.\n\nD: re-summarising the catalogue every turn adds a model call per turn and still loads the whole catalogue first. It costs more and fixes nothing.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-3-57",
      "scenario": "",
      "domain": 1,
      "stem": "An executive sponsor wants to \"put AI across the whole business\" and asks the architect to propose the first project. Twelve candidate use cases have been suggested by different departments. What should most strongly drive the selection of the initial use case?",
      "options": [
        "Choosing the use case that showcases the most advanced agentic capabilities",
        "Selecting the department with the most enthusiastic stakeholders to guarantee adoption",
        "Measurable business value (e.g. cost, efficiency, or an SLA improvement) combined with feasible data access and manageable risk",
        "Whichever use case can go live fastest, regardless of impact, to build momentum"
      ],
      "answer": 2,
      "explanation": "First projects should be selected on a measurable value pillar balanced against feasibility and risk — that combination is what produces a result the sponsor can point at, and it is what builds durable organisational support for the second project. Value alone is not enough if the data is inaccessible; feasibility alone is not enough if nothing measurable improves.\n\nA: optimises for spectacle. Capability demonstrations do not survive the first budget review, because nobody can state what they were worth.\n\nB: optimises for politics. Enthusiasm helps adoption but says nothing about whether the use case is valuable, feasible, or safe.\n\nD: optimises for speed over demonstrable value, which produces a fast launch with no business case behind it and no argument for continuing.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-3-58",
      "scenario": "",
      "domain": 5,
      "stem": "A ten-pin bowling centre chain uses an assistant to screen league membership applications against its own eligibility rules. Aggregate approval accuracy against a labelled set is 95%. A trustee asks whether the assistant treats applicants from the two feeder leagues the same way. The team has no answer. What does a fairness assessment need here that the accuracy figure does not provide?",
      "options": [
        "A larger labelled set, so the 95% figure is more precise.",
        "Removal of the feeder league field from the input, so the assistant cannot use it.",
        "Accuracy and error rates broken down by the segments the fairness question is about, with the segments defined up front — an aggregate figure cannot show whether errors fall disproportionately on one group, and a system can be 95% accurate overall while rejecting one feeder league at twice the rate.",
        "A human reviewer on every rejection, which makes the fairness question moot."
      ],
      "answer": 2,
      "explanation": "Fairness is a question about the distribution of errors, and an aggregate figure has already summed that distribution away. Answering it requires error rates broken down by the segments in question, with those segments named before the measurement so the analysis is not shopped after the fact. A system at 95% overall can reject one feeder league at twice the rate of the other and the headline will not move. A narrows the confidence interval on a number that cannot answer the question. B is fairness through unawareness: removing the field leaves proxies intact and additionally removes the ability to measure the disparity. D relocates the decision without establishing whether it was biased, and the reviewer inherits the same skew. Grounded in the course notes (M3 Fairness, Review Routing).",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-3-59",
      "scenario": "",
      "domain": 6,
      "stem": "A requirements document produced from an insurer's discovery call lists four items. Three trace to something the sponsor said. The fourth — \"conversation transcripts retained for 90 days for analytics\" — traces to nothing in the call. What is the correct handling?",
      "options": [
        "Leave it in; retention is a standard default every deployment needs.",
        "Record it explicitly as an assumption with an owner and a resolution criterion, or ask the retention question directly in the must-prove category and record the answer.",
        "Remove it; anything the stakeholder did not say is out of scope.",
        "Escalate it to the sponsor's legal team before any further design work proceeds."
      ],
      "answer": 1,
      "explanation": "An assumption with no source is the most dangerous kind, because nobody remembers deciding it. Retention in a customer-data workflow carries compliance implications, so the correct move is either to ask the retention question directly in the must-prove category and record the answer, or to label the item as an assumption with a named owner who will confirm it.\n\nA: treating an unsourced number as a default is how a constraint enters the design unexamined and surfaces in a legal review weeks later.\n\nC: deleting it loses the fact that retention is undecided. The gap is still there; you have just stopped tracking it.\n\nD: escalation may follow, but the immediate architectural act is to record the item as an assumption with an owner. Escalating an unrecorded assumption moves the problem without documenting it.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-3-60",
      "scenario": "",
      "domain": 3,
      "stem": "A federal civilian agency requires a Claude deployment at FedRAMP High. The systems integrator proposes Claude Enterprise on the direct Anthropic API, arguing that Enterprise adds SSO, audit logs, and configurable retention. What is the correct response?",
      "options": [
        "Enterprise is acceptable, because its admin controls exceed the agency's stated requirements.",
        "Any route is acceptable provided the agency signs a data processing agreement.",
        "The workload must run on a route carrying the required authorization — Claude for Government, AWS Bedrock GovCloud, or Vertex AI Assured Workloads — and Enterprise on the direct API is not a substitute; note that authorized government routes typically lag on model availability.",
        "FedRAMP applies to the cloud provider rather than to the model deployment, so the entry point is unconstrained."
      ],
      "answer": 2,
      "explanation": "FedRAMP is a property of the authorized environment at the required impact level, not of the product's feature list. The authorized paths are Claude for Government, AWS Bedrock GovCloud, and Vertex AI Assured Workloads. Enterprise on the direct API is not FedRAMP authorized and cannot stand in for one of them. The honest trade-off to name is model lag: authorized government routes receive new models after commercial release.\n\nA: admin controls are a governance feature, not an authorization. The constraint eliminates the route before feature comparison begins.\n\nB: a DPA addresses data-processing terms, not federal authorization at an impact level.\n\nD: the authorization attaches to the specific cloud environment and configuration the workload runs on. It absolutely constrains the entry point.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-3-61",
      "scenario": "",
      "domain": 3,
      "stem": "A vending-machine operator runs a multi-tenant restocking assistant for forty client estates through a single API key. At peak the organisation-level rate limit trips, every tenant is affected, and nobody can establish which tenant's traffic caused it. What is the correct change?",
      "options": [
        "Request a higher organisation-level rate limit from the provider.",
        "Add exponential-backoff retries so requests survive the limit.",
        "Issue a separate API key per tenant, so consumption and limit breaches are attributable and one tenant's spike is isolated from the rest.",
        "Funnel all tenant traffic through a single worker that serialises requests."
      ],
      "answer": 2,
      "explanation": "A shared key makes tenant traffic indistinguishable at the boundary where the limit is enforced, so a spike is visible and its source is not, and every tenant absorbs the impact of one tenant's behaviour. Per-tenant keys restore both properties that a multi-tenant production deployment needs: attribution, so the cause is identifiable, and isolation, so the blast radius is one estate rather than forty.\n\nA: raises the ceiling without changing the shape of the failure. The next spike trips the higher limit, still unattributable and still shared.\n\nB: backoff manages the symptom on the client side and, under a sustained spike, adds retry traffic to a system already at its limit.\n\nD: serialising through one worker converts a rate-limit problem into a queueing problem and makes every tenant wait behind the noisiest one.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-3-62",
      "scenario": "",
      "domain": 6,
      "stem": "A school-meals authority's requirements document, written up after a discovery call, contains four items: (1) Claude drafts the parent notification and a person sends it; (2) responses return within a two-second perceived budget; (3) allergy-flag changes route to a human approver; (4) chat transcripts are retained for ninety days for analytics. The stakeholder said: \"anything to do with allergies needs a person to sign it off\", \"draft the message but we send it\", and \"it has to feel instant\". What should the architect do?",
      "options": [
        "Nothing; ninety-day retention is standard good practice and needs no stakeholder statement.",
        "Remove item 2 — a two-second budget is an implementation detail, not a requirement.",
        "Drop item 4 from the document silently and proceed with the other three.",
        "Item 4 traces to nothing the stakeholder said. Record it in the assumption register with an owner and confirm it before any part of the design depends on it."
      ],
      "answer": 3,
      "explanation": "Three items trace cleanly to something said: the human-send, the perceived latency, the allergy sign-off. Ninety-day retention traces to nothing. It may well be right — but it is currently the architect's assumption wearing a requirement's clothes, and retention is exactly the kind of item that turns out to have a legal or contractual answer nobody has asked for yet. Recording it as an assumption with an owner and confirming it keeps the design honest about which of its constraints are actually confirmed.\n\nA: \"standard good practice\" is how an unconfirmed constraint gets embedded. If the authority's retention rule is different, the discovery is made after the system has been built around ninety days.\n\nB: the two-second budget is the translated form of \"it has to feel instant\". It is a properly sourced requirement, not an implementation detail.\n\nC: deleting it loses the information that someone thought retention mattered. The assumption register exists so that open items stay visible with an owner, not so they disappear.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-3-63",
      "scenario": "",
      "domain": 7,
      "stem": "At a harbour pilot service, three long-standing engineers find that Claude Code reliably follows the team's \"always add error handling\" guidance; a new joiner finds it does not. Separately, the team's review checklist runs as a slash command that only its author can invoke. Which two changes fix both problems? (Choose TWO)",
      "options": [
        "Move the shared standards into the project's checked-in configuration so every clone receives them, rather than leaving them in individual engineers' user-level files.",
        "Commit the review command to the project's command directory in the repository, so it arrives with a clone and updates with a pull.",
        "Have each engineer copy the standards and the command into their own home directory as part of onboarding.",
        "Add a precedence flag to the personal copies so the project version wins where both exist.",
        "Document the standards in the team wiki and link to them from the project README."
      ],
      "answer": [
        0,
        1
      ],
      "explanation": "Both symptoms are the same defect: team-wide behaviour is living in personal configuration. Standards belong in the project's checked-in configuration so every clone receives them, and the review command belongs in the project's command directory so it arrives with a clone and updates with a pull. Version control is the distribution mechanism.\n\nC: the current failure mode, adopted deliberately. Copies drift, and the next joiner misses whatever was added after their onboarding.\n\nD: treats a distribution problem as a precedence problem. Shared standards should not be in personal files at all, and no flag makes a file that only exists on three machines reach a fourth.\n\nE: documents guidance for humans without putting it anywhere the tool reads, which is why the new joiner's sessions behave differently.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-3-64",
      "scenario": "",
      "domain": 3,
      "stem": "A partner is aggregating tools from five internal MCP servers, totalling roughly 210 tool definitions. The agent is picking the wrong tool on about a third of requests, and per-request cost has risen sharply. Which two statements correctly diagnose the situation? (Choose TWO)",
      "options": [
        "Tool definitions are sent once per session, so definition count does not affect per-request cost.",
        "Tool-selection accuracy is unaffected by tool count; the problem must be description quality alone.",
        "The only remedy is to split the workload across five separate agents.",
        "Tool-selection accuracy degrades once the available tool count exceeds roughly 30–50.",
        "Loading every definition up front consumes a large fixed token cost before any work happens."
      ],
      "answer": [
        3,
        4
      ],
      "explanation": "Tool-selection accuracy degrades once available tools exceed roughly 30–50, and loading every definition up front is a large fixed token cost paid before any work happens (a five-server aggregate can approach ~55k tokens in definitions alone).\n\nA: false. Definitions are part of the request prefix and are billed on every request unless cached.\n\nB: directly contradicts the accuracy threshold. Description quality matters too, but count is an independent factor.\n\nC: splitting into five agents is one option among several; tool search with deferred loading addresses both symptoms without re-architecting.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-3-65",
      "scenario": "",
      "domain": 1,
      "stem": "A partner asks for \"an AI that handles our contract review.\" Discovery reveals: contracts are 10–40 pages, volume is ~50/week, turnaround may be up to 24 hours, and the budget ceiling is $500/month. Which conclusion is best supported?",
      "options": [
        "The latency target is the binding constraint and will require the fastest tier.",
        "Volume is the binding constraint and will require batch processing.",
        "No property presents a disqualifying constraint; the workload is feasible at a mid-tier model for this volume.",
        "The page range exceeds practical context limits and requires fine-tuning."
      ],
      "answer": 2,
      "explanation": "Walk the four properties against the constraints: 10–40 pages fits comfortably in context; ~50/week is low volume; a 24-hour turnaround is generous; $500/month is feasible at a mid tier for that volume. Nothing disqualifies.\n\nA: a 24-hour target is the opposite of a binding latency constraint.\n\nB: 50 items per week is not a volume problem.\n\nD: 10–40 pages is well within context limits, and fine-tuning is not the remedy for document length.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-3-66",
      "scenario": "",
      "domain": 2,
      "stem": "A playground inspection service runs long advisory sessions with local councils. A single session mixes three kinds of content: safety-critical exact facts stated early (the impact-attenuation standard the council has adopted, and a named surfacing product that must never be recommended because of a live recall), revisable preferences (budget, preferred timescale), and a great deal of ordinary back-and-forth about scheduling and presentation. Sessions have grown slow, and once the assistant recommended the recalled product forty turns after the recall was stated. The team proposes doubling the sliding window from twenty to forty turns. What is the better design?",
      "options": [
        "Double the window as proposed, then measure whether the recall is still lost at eighty turns.",
        "Combine three treatments matched to the three kinds of content: extract the safety-critical exact facts into a retained reference section at the start of context that trimming and summarisation never touch; hold the revisable preferences in a structured state object; and summarise the general discussion while keeping the most recent turns verbatim. A pure sliding window loses the recall, and a single summarisation pass over everything blurs the exact facts that must survive verbatim.",
        "Store every turn in a vector database and retrieve the relevant turns per request, so nothing is ever lost.",
        "Replace everything older than ten turns with a progressive prose summary, which preserves narrative continuity at much lower token cost."
      ],
      "answer": 1,
      "explanation": "The session mixes three kinds of content with three different retention requirements, so it needs three treatments rather than one. Safety-critical exact facts — the adopted standard and the recalled product — belong in a retained reference section at the start of context that trimming and summarisation never touch, because their value is in remaining verbatim. Revisable preferences belong in a structured state object that represents current truth. The ordinary discussion can be summarised, with the most recent turns kept verbatim for conversational coherence.\n\nA: doubling the window defers the failure rather than fixing it, and leaves the recall competing for space with scheduling chatter.\n\nC: this adds retrieval infrastructure to search for a truth the application could simply maintain, and retrieval can miss the very turn that stated the recall.\n\nD: progressive summarisation is the right treatment for the general discussion and the wrong one for a product recall; a summary that blurs the specific product name is precisely the failure observed.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-3-67",
      "scenario": "",
      "domain": 3,
      "stem": "After a nightly documentation refresh, a RAG assistant intermittently answers from superseded content. Which TWO measures most directly address this? (Choose TWO)",
      "options": [
        "A larger context window so more documents can be retrieved per query",
        "A weekly manual spot-check of ten random answers",
        "An automated re-indexing pipeline that validates completeness and embedding consistency after every content refresh",
        "Document versioning metadata in the index, with retrieval filtering out superseded versions",
        "Lowering the temperature so the model relies less on retrieved content"
      ],
      "answer": [
        2,
        3
      ],
      "explanation": "A validated re-index stops stale embeddings entering the index in the first place, and version-aware retrieval stops superseded chunks being served even when they do linger. The two are complementary: one prevents the staleness, the other contains it, which is why intermittent staleness needs both.\n\nA: retrieves more of the same stale content. A bigger window changes the quantity retrieved, never its currency.\n\nB: this is too slow and too sparse to catch nightly issues. Ten answers a week against a nightly refresh will miss most stale windows entirely.\n\nE: does not change what is retrieved. Temperature affects generation, and the wrong document is already in the context by then.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-3-68",
      "scenario": "",
      "domain": 4,
      "stem": "An agricultural machinery dealer's parts-invoice extractor asks the model to rate its own confidence in each extraction. The team proposes routing anything the model rates below 0.80 to a clerk and auto-posting the rest. What is the critical flaw?",
      "options": [
        "Confidence scores add output tokens to every request, raising cost for no functional gain.",
        "A stated score has no known relationship to correctness until it is calibrated. Score the model's confidence against a labelled validation set, find the threshold that actually corresponds to the accuracy the process requires, route on that, and re-check the calibration whenever the prompt or model changes.",
        "Confidence scoring only works for single-field outputs; a multi-field invoice cannot be scored this way.",
        "Confidence routing creates two code paths, which is harder to maintain than one uniform review queue."
      ],
      "answer": 1,
      "explanation": "A self-reported score is a number the model produced, not a probability of being correct, and 0.80 has no established meaning until someone establishes it. Calibration is the missing step: score confidence against a labelled validation set, find the threshold that actually corresponds to the accuracy the posting process requires, and route on that. Because calibration is a property of the prompt-and-model pairing, it has to be re-checked whenever either changes.\n\nA: a real but minor cost consideration. It is a reason to keep the field small, not a reason the routing rule is unsound.\n\nC: confidence can be reported and calibrated per field; multi-field outputs are a reason to calibrate at field level, not an obstacle.\n\nD: two paths is an engineering trade-off that confidence routing deliberately accepts in exchange for reviewer leverage. It is not the flaw in the proposal.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-3-69",
      "scenario": "",
      "domain": 3,
      "stem": "An LNG import terminal runs 40,000 research jobs a month through a coordinator and four subagents. When a client disputes a report, the team cannot tell which subagent or tool produced the bad material: each subagent writes to its own log file with its own identifiers, and a job's total token count is the only cost figure available. Which two changes are most effective? (Choose TWO)",
      "options": [
        "Raise log verbosity across all agents and retain everything for 90 days.",
        "Propagate one correlation identifier from the coordinator through every subagent, tool call and model request, and emit a span per hop so a single job can be reconstructed end to end.",
        "Record per-stage outcome, token usage and latency against that identifier, so cost and failure can be attributed to a specific subagent or tool rather than to the job as a whole.",
        "Capture full transcripts for a 1% sample of jobs and rely on aggregate dashboards for the rest.",
        "Capture full transcripts only for jobs that ended in an error, keeping storage proportionate to failures."
      ],
      "answer": [
        1,
        2
      ],
      "explanation": "Attribution at scale needs a join key and per-hop records. One correlation identifier propagated from the coordinator through every subagent, tool call and model request makes a single job reconstructable; recording outcome, tokens and latency per stage against that identifier makes cost and failure attributable to a subagent or tool rather than to the job as a whole.\n\nA: more volume, no joinability. Verbose logs in separate files with separate identifiers reproduce today's problem at greater expense.\n\nD: a 1% sample misses the specific disputed job 99 times out of 100, which is the exact question being asked.\n\nE: misses this failure mode entirely: the job succeeded and produced a bad report, so an error-triggered capture never fires.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-3-70",
      "scenario": "",
      "domain": 4,
      "stem": "A steering committee asks whether a new contract-review assistant is \"good enough to launch.\" The team has anecdotes from pilot users but no formal measures. What should the architect establish first?",
      "options": [
        "A general benchmark score for the underlying model, published by a third party",
        "A count of pilot users who described the assistant as helpful",
        "A comparison of the assistant's token cost against the incumbent manual process",
        "Task-specific evaluation metrics tied to business outcomes (e.g. clause-extraction accuracy, review-time reduction, escalation rate) with agreed launch thresholds"
      ],
      "answer": 3,
      "explanation": "\"Good enough\" only means something against defined, task-specific metrics with agreed thresholds tied to the business outcome. That definition has to precede the launch decision, because otherwise the committee is being asked to approve a judgement nobody can express — and the thresholds are what turn a debate into a measurement.\n\nA: measures the model, not the solution. A general benchmark says nothing about clause extraction on this company's contracts with this prompt and this retrieval layer.\n\nB: this is anecdote with a number attached. Counting people who said \"helpful\" does not establish a threshold or a task-level result.\n\nC: measures cost, not quality. Cost is a real metric but it cannot answer whether the reviews are correct, which is what \"good enough\" is asking.",
      "sources": []
    }
  ]
};
