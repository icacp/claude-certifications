// Claude Certified Architect – Professional · Suraj Adsul mock 6
// Source: Suraj Adsul (ccarp-practice-exams), https://github.com/SurajAdsul/ccarp-practice-exams (unofficial practice material)
window.EXAM_DATA = {
  "id": "architect-professional/surajadsul-6",
  "name": "Suraj Adsul mock 6",
  "kind": "mock",
  "title": "Claude Certified Architect – Professional",
  "subtitle": "Suraj Adsul mock 6 · 70 questions",
  "timeLimitSec": 7200,
  "passScaled": 720,
  "note": "Unofficial CCAR-P practice by Suraj Adsul (ccarp-practice-exams): 70 questions in 120 minutes, like the real exam, weighted by the exam guide's domains. 10 are multiple response: the question says how many answers to select, and it scores only when every pick is right.",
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
      "id": "architect-professional-surajadsul-6-1",
      "scenario": "",
      "domain": 3,
      "stem": "A watch servicing workshop connects six MCP servers covering parts, suppliers, service history, courier bookings, warranty, and calibration. The agent now sees roughly seventy tools and picks the wrong one often enough that technicians have lost confidence. A consultant proposes consolidating everything behind a single `workshop_action(request: string)` tool that takes a natural language request and internally routes to the right underlying tool. What is the problem with that design?",
      "options": [
        "Nothing is wrong with it; collapsing seventy tools into one is the standard remedy for tool-count degradation.",
        "The single tool will exceed the maximum length permitted for a tool description once every routing case is documented.",
        "The aggregator hides the real tool surface from the model and moves the selection decision into an opaque internal router, which typically produces worse selection rather than better — and it removes the agent's ability to inspect the chosen operation before a consequential one executes. The right fixes are improving the descriptions and using progressive availability, so the agent starts with a small discovery surface and pulls in the tools it is about to use.",
        "The design is sound but must be paired with a confirmation prompt on every call, since the agent can no longer tell which underlying tool will run."
      ],
      "answer": 2,
      "explanation": "Tool selection degrades as the model chooses among many similar options, which is the real problem here — but a natural-language aggregator does not solve it. It hides the actual tool surface behind an opaque internal router, which typically produces worse selection rather than better, and it collapses the agent's ability to inspect the chosen operation before a consequential one runs. The remedies that address the cause are better descriptions — stating when each tool is preferable to the alternatives — and progressive availability, where the agent starts with a small discovery surface and pulls in the definitions for the tools it is about to use.\n\nA: this states the anti-pattern as though it were the standard fix. Consolidation reduces the count the model sees while leaving the decision just as hard, and moves it somewhere less observable.\n\nB: description length is not the binding constraint, and a design that fails only because of a field limit would be worth fixing rather than rejecting.\n\nD: a confirmation prompt on every call is friction applied to the symptom; it makes the technicians the router, which is the job the design was supposed to do.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-6-2",
      "scenario": "",
      "domain": 4,
      "stem": "A rainwater harvesting installer's assistant costs roughly nine times its budget. Diagnostics show four distinct contributors: (i) a 14,000-token system prompt and tool catalogue re-sent on every one of thousands of daily conversations; (ii) a nightly job that scores 40,000 historical installation records, with no deadline tighter than the next morning; (iii) every inbound message, including simple \"is my part in stock\" lookups, going through the top-tier model; (iv) a retrieval step that pastes twelve full documents into each request when two would do. Which lever matches which cost?",
      "options": [
        "(i) prompt caching, because the same large prefix is processed repeatedly; (ii) the Batches API, because the volume is deferrable and independent; (iii) tier allocation per step, because the workload is heterogeneous and does not need top-tier capability throughout; (iv) trimming the retrieved content, because it is bloated and unique per request so caching would only pay write premiums on it.",
        "Prompt caching for all four, since every one of them re-sends content the model has processed before.",
        "(i) and (iv) trimming; (ii) and (iii) the Batches API, since batch reduces both deferrable volume and per-request cost regardless of tier.",
        "Move everything to the cheapest model tier first and measure; the other three levers are refinements that only matter once tier is settled."
      ],
      "answer": 0,
      "explanation": "Each lever addresses a different cost, and matching them is the whole exercise. A large prefix re-sent across thousands of conversations is a repeated prefix, which is what caching exists for. A nightly job with no deadline before morning is deferrable volume, which is what batch is for. Routing every message including trivial lookups through the top tier is over-tiered capability, which tier allocation per step addresses. Twelve documents where two would do is bloated content that is unique per request — caching it would only pay write premiums with no reads, so the answer there is to trim.\n\nB: caching helps only where a prefix actually repeats. Applied to the per-request retrieval payload it is a pure write premium.\n\nC: batch reduces the price per token; it does nothing about paying top-tier rates for an intent classification, and the interactive traffic in (iii) cannot tolerate the batch window anyway.\n\nD: a blanket downgrade is a quality cliff with no measurement, and it leaves the repeated prefix and the bloated retrieval untouched.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-6-3",
      "scenario": "",
      "domain": 6,
      "stem": "An architecture review board challenges an architect's decision to use a retrieval-based design instead of fine-tuning for a policy-lookup assistant. Two board members favor fine-tuning because a vendor demo impressed them, and the meeting is scheduled to end in a decision. Which TWO actions best serve the architect in communicating the decision? (Choose TWO)",
      "options": [
        "Brief the CIO ahead of the meeting to secure executive sponsorship so the board discussion opens from a position of established support",
        "Present both approaches side by side with their costs, risks, and maintenance implications mapped to the board's stated business priorities",
        "Walk the board through the chosen design's retrieval components in greater technical depth so its engineering rationale is evident",
        "Capture the decision in a record that documents the alternatives considered, the rationale, and the conditions that would trigger reconsideration",
        "Commit to specific accuracy figures for the retrieval approach so the board has hard numbers to weigh against the vendor's claims"
      ],
      "answer": [
        1,
        3
      ],
      "explanation": "B — A side-by-side comparison tied to the board's own priorities is how a contested trade-off is legitimately argued. D — Recording alternatives, rationale, and revisit triggers makes the decision durable and reviewable instead of dependent on who was in the room.\n\nA: Pre-arranged executive backing wins the meeting but erodes the board relationship and communicates nothing about the actual trade-off.\n\nC: More depth on the chosen design alone describes the what, not the why-over-alternatives, which is precisely what the board is contesting.\n\nE: Quoting accuracy numbers that no evaluation has yet produced trades short-term persuasion for a commitment the system may not meet.\n\nThe principle. A contested architectural decision is defended by comparing alternatives against the stakeholders' own priorities and by recording the decision with its rationale and revisit conditions. Political maneuvering, one-sided technical depth, and unbacked performance promises may win a meeting but damage the decision's durability and the architect's credibility.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-6-4",
      "scenario": "",
      "domain": 4,
      "stem": "A hotel group caches a large stable prefix containing brand voice rules, booking policy, and a rate-and-availability policy block. Rates change several times a day. Guests are quoted rates that were correct that morning but are no longer live. What is the correct design change?",
      "options": [
        "Shorten the cache lifetime to one minute so the window narrows.",
        "What is cached is the prompt prefix, so cached content that must reflect live state creates a consistency window. Keep the volatile rate data out of the cached prefix and fetch current rates per request through a tool call.",
        "Disable caching, since any cached content risks staleness.",
        "Re-write the cached prefix every time a rate changes, so the cache is always current."
      ],
      "answer": 1,
      "explanation": "Caching is the strongest cost and latency lever when a long prefix is stable, and what is stored is the prompt prefix. That is exactly why cached content which must reflect live state creates a consistency window: for the life of the cache entry, the model is reasoning over the rates that were current when the prefix was written. The design fix is architectural — keep the volatile rate data out of the cached prefix and fetch current rates per request through a call to the system that owns them.\n\nA: a one-minute window is still a window, and it degrades the caching economics until the write cost outweighs the reads.\n\nC: abandoning caching gives up the saving on the genuinely stable content — brand voice and booking policy — to solve a problem confined to one block.\n\nD: rewriting the prefix on every rate change invalidates the cache each time, which is caching with all of the write cost and none of the benefit.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-6-5",
      "scenario": "",
      "domain": 3,
      "stem": "An energy utility's field-operations agent aggregates roughly 180 tool definitions from six internal MCP servers. Definitions consume about 50,000 tokens per request, the agent frequently selects the wrong tool, and one tool can de-energise a circuit — an action field technicians must never be able to trigger through the assistant. Which two statements are correct? (Choose TWO)",
      "options": [
        "Loading tools on demand — deferred loading plus a tool-search step — can cut definition tokens substantially while keeping the tools reachable.",
        "Marking the de-energise tool for deferred loading is an adequate control, because it no longer occupies the context window.",
        "Tool-selection accuracy is independent of tool count; the entire fix lies in improving tool descriptions.",
        "Deferred loading does not remove a capability; if the role must never de-energise a circuit, that tool has to be removed from the agent's configuration.",
        "Every tool can be deferred, which eliminates the fixed definition cost completely."
      ],
      "answer": [
        0,
        3
      ],
      "explanation": "Capability bloat has two independent costs and this stem contains both. The performance cost — a large definition payload on every request plus degraded selection accuracy past roughly 30–50 tools — is what deferred loading and a tool-search step address. The security cost is separate: an action the role must never take has to be removed from the configuration, because removal is the only preventive control that makes the action impossible.\n\nB: this is the trap. Deferring a tool takes it out of the context window; it remains discoverable and callable. Lazy loading is not an authorization control.\n\nC: description quality matters, but selection accuracy demonstrably degrades with tool count. Answering only the description half misses the measured effect.\n\nE: at least one tool must remain non-deferred, and the search tool itself must never be deferred. Deferring everything is an error, not a strategy.\n\nMemorise the ranking from the least-privilege hierarchy: remove > gate > log model choice. Tool search sits on the performance axis and does not appear in that ranking at all.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-6-6",
      "scenario": "",
      "domain": 2,
      "stem": "An optician chain's engineers each maintain a personal copy of a long prompt that runs the firm's frame-compatibility review. The copies have drifted: three include a lens-thickness check, two do not, and one uses an older severity scale. Reviews are no longer comparable between engineers. What should the architect put in place?",
      "options": [
        "Define the review as a project-scoped reusable command committed to the repository, so every engineer invokes the same definition on clone, with the shared standards it references pulled in by file import rather than pasted into each copy.",
        "Publish the canonical prompt in the team wiki and ask engineers to re-copy it whenever it changes.",
        "Move the prompt into each engineer's personal configuration directory, so it loads automatically at the start of every session.",
        "Put the full review prompt into the project's always-loaded instructions file, so it applies to every interaction without being invoked."
      ],
      "answer": 0,
      "explanation": "Divergent personal copies is a distribution problem, and the fix is a single project-scoped definition committed to the repository, so every engineer invokes the same one on clone. The second half matters as much: the shared standards the review depends on should be pulled in by file import rather than pasted into the definition, so the standard lives in exactly one place and cannot drift independently.\n\nB: a wiki copy plus a re-copy convention is the current situation with a canonical source added. Drift resumes the moment someone does not re-copy.\n\nC: the personal configuration directory is per-user and not shared, which is what produced six divergent copies. Automatic loading does not make it shared.\n\nD: always-loaded project instructions are for standards that apply to every interaction. A review workflow is invoked on demand; putting it there loads it into unrelated work and still does not make it invocable as a reviewing step.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-6-7",
      "scenario": "",
      "domain": 2,
      "stem": "A falconry centre's booking assistant has a sixty-rule system prompt covering tone, safety warnings, and upsell policy. Compliance is good for the first twenty or so turns of a session and then degrades: the assistant starts skipping the bird-handling safety notice and drifts out of the house style. Engineering confirms from request logs that the system prompt is present, byte-identical, on every single request, and that the context window is nowhere near full. A developer concludes the prompt must be getting dropped somewhere in the gateway and opens a ticket to find the transmission bug. What is the correct diagnosis?",
      "options": [
        "The gateway is almost certainly stripping the system parameter after the first turn; the ticket is correct and the logs are sampled, not exhaustive.",
        "This is attention competition, not a transmission failure. If the prompt were being omitted, behaviour would diverge immediately rather than degrading after twenty turns. As the conversation grows, the model's own recent outputs and the latest user turns increasingly compete with a sixty-rule wall for attention.",
        "The context window is the constraint regardless of what the counter says, because tool definitions and retrieved documents are not included in that measurement.",
        "Sixty rules exceeds the number of instructions a system prompt can hold; the prompt must be split across multiple system blocks so each is processed separately."
      ],
      "answer": 1,
      "explanation": "The evidence rules out the transmission hypothesis. Omitting the system prompt causes behaviour to diverge immediately, not gradually after twenty turns — so a prompt that is verifiably present on every request and still drifts is a salience problem, not a delivery problem. The model's own recent outputs become a behavioural pattern that competes with the system prompt for attention, and a sixty-rule wall is especially vulnerable because no single rule is salient. The fixes are structural: condense the rules, convert the subtle distinctions into two or three contrasting few-shot examples, reinforce key constraints at natural breakpoints, and move anything that must hold every time into code.\n\nA: this contradicts the observed pattern. It also proposes to spend engineering time chasing a bug whose signature does not match the symptom.\n\nC: tool definitions and retrieved documents do count toward the context, but the scenario states the window is nowhere near full; and context capacity is not the same thing as attention. A large window does not make every detail equally salient.\n\nD: there is no per-prompt instruction limit, and splitting one system prompt across multiple blocks changes nothing about salience; the blocks are concatenated into the same prefix.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-6-8",
      "scenario": "",
      "domain": 7,
      "stem": "An architect has resolved three production incidents for a water utility's team over two months. Each time the team paged the architect for a symptom the architect had already diagnosed once before. What is the durable fix?",
      "options": [
        "Establish a standing on-call rotation that includes the architect.",
        "Capture the symptom-to-cause-to-action paths in a runbook the team owns, and define an escalation path naming what leaves the team and when, so the architect is needed only for new problems.",
        "Raise the model tier to reduce the incident rate.",
        "Hand the deployment to a managed-service provider."
      ],
      "answer": 1,
      "explanation": "Resolving an incident yourself is firefighting; teaching the symptom-to- cause path the team can follow again is support that lasts. The concrete deliverables are a runbook the team owns, capturing known symptom → likely cause → first action paths, and an escalation path that names what leaves the team and when. The goal is a team that needs the architect only for new problems.\n\nA: an on-call rotation institutionalises the dependency rather than removing it.\n\nC: the model tier is unrelated to whether the team can diagnose a known symptom.\n\nD: outsourcing moves the knowledge gap outside the organisation and costs more.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-6-9",
      "scenario": "",
      "domain": 4,
      "stem": "A postal operator's observability stack reports latency, task success rate, and error rate. Six weeks after launch the sponsor asks whether the deployment has moved first-contact resolution and average handle time. Answering requires a retrospective reconstruction from raw traces. What should have been built, and when?",
      "options": [
        "A monthly export of the technical dashboard to the sponsor, from launch.",
        "A customer survey instrument, launched alongside the deployment.",
        "A translation layer mapping technical metrics to the business metrics they drive — task success rate to first-contact resolution, latency to handle time — built when the system was designed, so the sponsor's question is answered by a live query rather than a reconstruction.",
        "Nothing in advance; the first business review is the natural point to define which business metrics matter."
      ],
      "answer": 2,
      "explanation": "The people who funded the deployment read a KPI dashboard, not a request-level trace. The observability stack needs a translation layer that maps technical metrics to the business metrics they drive — task success rate to first-contact resolution, latency to average handle time — and it has to be built when the system is designed. Built later, the first business review is answered by a retrospective reconstruction instead of a live query, which is exactly the position this team is in.\n\nA: exporting the technical dashboard hands the sponsor the same metrics in a different file. It does not answer the question they asked.\n\nB: a survey measures perception, which is useful and separate. It does not connect the deployment to first-contact resolution.\n\nD: deferring the mapping to the first business review is what created the reconstruction. By then the data was collected without the question in mind.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-6-10",
      "scenario": "",
      "domain": 5,
      "stem": "A pharmaceutical partner holds a signed BAA covering one cloud configuration and wants to add a workflow that processes protected health information on a different route, using a feature currently in beta. What is the correct position?",
      "options": [
        "The existing BAA covers the organisation, so the new route inherits it.",
        "A BAA is unnecessary, because conversation content is not retained by default.",
        "A model-based filter on health terms satisfies the obligation at runtime.",
        "BAA coverage attaches to the specific configuration in use rather than to the provider in general; the new route must be covered, and beta features are generally excluded unless explicitly listed as eligible."
      ],
      "answer": 3,
      "explanation": "BAA coverage attaches to a configuration, not to a company. A BAA that exists for one route does not extend to another, and beta features are generally excluded from coverage unless explicitly listed as eligible. Both facts have to be confirmed before PHI flows through the new workflow.\n\nA: this is the specific misreading the objective exists to catch. Coverage is per configuration.\n\nB: default non-retention of conversation content is a distinct claim from a formal agreement covering PHI handling. Do not collapse training-use, retention, and BAA coverage into one statement.\n\nC: a runtime content filter is a control, not the agreement the obligation requires. A reviewer asks for the signed artifact and the enabled setting.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-6-11",
      "scenario": "",
      "domain": 1,
      "stem": "Which of these is the clearest signal that a proposed design has assigned a deterministic business rule to a probabilistic system?",
      "options": [
        "The rule is implemented as a tool call to a rules engine.",
        "The rule is described in natural language in the system prompt and must be right every time.",
        "The rule is applied by a human reviewer.",
        "The rule is stored in a database."
      ],
      "answer": 1,
      "explanation": "A rule that must be right every time, expressed in natural language inside a system prompt, has been handed from a deterministic system to a probabilistic one. It will not throw an error — it will drift quietly and surface in an audit.\n\nA: a tool call to a rules engine is the correct assignment.\n\nC: human application is deterministic-ish and auditable, and is a valid owner for judgment calls.\n\nD: storage location says nothing about who applies the rule.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-6-12",
      "scenario": "",
      "domain": 1,
      "stem": "For each scenario, identify the most appropriate architectural pattern. Choices may be used more than once.\n\nScenario 4 of 5: A merger review requiring legal, financial, and technical assessments, each needing its own tools and specialist context, coordinated into one recommendation.",
      "options": [
        "single augmented LLM call",
        "fixed workflow",
        "autonomous agent",
        "multi-agent system"
      ],
      "answer": 3,
      "explanation": "1 → single augmented LLM call · 2 → fixed workflow · 3 → autonomous agent · 4 → multi-agent system · 5 → single augmented LLM call Scenarios 1 and 5 are single transformations with the needed context supplied — one augmented call each, with retrieval or a glossary as the augmentation; no sequencing and no planning are involved. Scenario 2 is a stable, repeating sequence, which is a workflow. Scenario 3's path depends on what each step reveals, the defining condition for an autonomous agent. Scenario 4 needs distinct specialists with their own tools and context, coordinated into one output — multi-agent.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-6-13",
      "scenario": "",
      "domain": 6,
      "stem": "A uniform rental company has agreed a 4-second end-to-end response target for its depot assistant. The pipeline is: retrieve garment history (p95 900 ms), call the stock service (p95 1.4 s), generate the reply (p95 2.1 s). The team reports the assistant \"meets the SLA on average\" and is surprised when depots complain. What has gone wrong in how the SLA was constructed?",
      "options": [
        "The target should have been set against the mean rather than p95, which is stricter than the business needs.",
        "The stock service is the bottleneck and should be cached; the SLA itself is sound.",
        "The SLA should have been agreed after launch, once real latency distributions were known.",
        "The stage budgets were never summed against the commitment. The p95 stages compose to 4.4 s before any overhead, so the pipeline cannot meet 4 s at p95 even when every stage is behaving. An SLA has to decompose into per-stage budgets that add up, and be stated at the percentile it is measured at."
      ],
      "answer": 3,
      "explanation": "The stage budgets were never reconciled with the commitment. Adding the p95s gives 4.4 s of pipeline before network, queueing, or retry overhead, so the target was unmeetable at p95 from the day it was signed — and reporting the mean against a target nobody stated a percentile for is how that stayed hidden. An SLA has to be decomposed into per-stage budgets that sum to less than the commitment, and stated at the percentile it will be measured at. A proposes loosening the measure to make the number pass, which is the failure, not the fix. B is a plausible optimisation but treats a stated commitment as sound when it was never checked. C inverts the sequence: an SLA agreed after launch is a description, not a commitment. Grounded in the course notes (M4 Feedback Loops / SLAs, M2 Sizing).",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-6-14",
      "scenario": "",
      "domain": 3,
      "stem": "A telecom self-service agent resumes an in-progress order by accepting an order-workflow identifier supplied by the client and returning that order's details. What is the security gap?",
      "options": [
        "Possession of a workflow handle is not authentication; the handle must be bound server-side to the authenticated user and checked on every request.",
        "There is no gap — the identifier is long and unguessable.",
        "The identifier should be encrypted in transit.",
        "The agent should reach orders through an MCP server rather than a direct API call."
      ],
      "answer": 0,
      "explanation": "Possession of a handle is not authentication. A workflow or order identifier presented by a client proves only that the client has the identifier — it can be guessed, leaked, logged, or shared. The handle must be bound server-side to the authenticated user and that binding checked on every request.\n\nB: unguessability is obscurity, not authorization, and identifiers leak through logs, referrers, and shared links.\n\nC: transport encryption protects the identifier in flight and does nothing about who may use it on arrival.\n\nD: MCP is a connection protocol. Reaching the same unauthorized data through a different mechanism is still unauthorized.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-6-15",
      "scenario": "",
      "domain": 2,
      "stem": "An archery range's booking assistant needs an operator instruction injected part-way through a conversation when the range switches to competition mode: sessions become non-cancellable and the assistant must say so. The team currently appends the instruction as text at the start of the next user turn, formatted to look like a system notice. What is the risk, and what is the better channel?",
      "options": [
        "Anything in a user turn can be forged by whatever writes into that turn, so a customer who types the same formatted notice can flip the assistant's mode. Operator instructions belong in a channel the customer cannot write to — a system-role message appended to the conversation, which also leaves the cached prefix intact.",
        "No real risk — the model treats leading text in a user turn as authoritative.",
        "The risk is token cost: repeating the notice on every turn is wasteful, so it should be added to the system prompt instead.",
        "The risk is that the model will echo the notice verbatim to the customer; adding \"do not repeat this\" solves it."
      ],
      "answer": 0,
      "explanation": "Anything written into a user turn can be written by the user. Formatting text to look like a system notice provides no authority, so a customer who reproduces the formatting can switch the range into competition mode — or out of it. Operator instructions need a channel the customer cannot write to: a system-role message appended to the conversation carries operator authority and has the useful property of sitting after the cached prefix, so it does not invalidate it the way editing the top-level system prompt would. B states the mistaken assumption. C is a real cost consideration but moves a mid-conversation mode switch into a static prompt, which cannot express it, and invalidates the cache when edited. D identifies a cosmetic risk and misses the security one. Grounded in the current Claude API surface, which the source cheat sheets predate.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-6-16",
      "scenario": "",
      "domain": 2,
      "stem": "Prompt caching is enabled but `cache_read_input_tokens` is zero across repeated requests with an apparently identical prefix. Which cause is most likely?",
      "options": [
        "The cache TTL is too long.",
        "The model does not support caching.",
        "Something volatile sits early in the prefix — a timestamp, request ID, or non-deterministically serialised object — invalidating everything after it.",
        "The requests are being sent too quickly."
      ],
      "answer": 2,
      "explanation": "Caching is a prefix match: any byte change anywhere in the prefix invalidates everything after it. A `datetime.now()`, a request UUID, or an unsorted serialisation early in the prompt silently defeats it.\n\nA: a long TTL does not prevent reads; it extends them.\n\nB: the models in question support caching.\n\nD: request rate does not invalidate a cache entry (though genuinely concurrent first requests can all miss while the first is still being written).",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-6-17",
      "scenario": "",
      "domain": 3,
      "stem": "A credit union serving members in two EU states has a data-residency requirement that processing stay within the EU. The integration team proposes using the direct API and setting the request-level inference region parameter. What is the correct assessment?",
      "options": [
        "Correct — set the inference region parameter to the EU value on every request.",
        "Not feasible — GDPR prohibits any processing outside the member's own state.",
        "Acceptable as proposed — residency is satisfied contractually through the data-processing agreement, so the execution region is not architecturally relevant.",
        "The parameter's supported values do not include EU pinning, so where an EU residency requirement genuinely applies the deployment should use a cloud delivery route with the region pinned and data-processing terms inherited from the existing cloud contract."
      ],
      "answer": 3,
      "explanation": "Regional processing on the direct API is controlled by the request-level inference-region parameter, whose supported values do not include an EU pin. Where a deployment carries a genuine EU data-residency requirement, the route that satisfies it is a cloud-mediated one with the region pinned, with data-processing terms inherited from the existing cloud contract. ⚠️ verify current parameter values and route availability before committing this with a partner.\n\nA: the value does not exist; the request would be rejected or silently fall outside the required boundary, which is the worse outcome.\n\nB: GDPR does not require EU residency as such; cross-border transfers are lawful with a valid transfer mechanism. The constraint here is the credit union's own residency policy, which is what rules the route in or out.\n\nC: a data-processing agreement is a contractual control, not an execution boundary. A residency obligation needs the region pinned at the integration layer and checked on every request, plus a data-flow record showing where every copy lives.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-6-18",
      "scenario": "",
      "domain": 3,
      "stem": "A rope and cordage works is adding an assistant that will (a) search the web for competitor product listings, (b) run a breaking-strain calculation in generated Python, and (c) place restocking orders in the works' own ERP. The security review asks a single question: for each of the three capabilities, who executes the code, and can the works intercept an individual call before it takes effect? Which answer is correct?",
      "options": [
        "All three execute inside the works' environment because the assistant runs on the works' servers, so all three can be intercepted identically.",
        "All three execute on Anthropic's infrastructure because they are declared in the same request, so none can be intercepted.",
        "Web search and code execution are client-side tools the works implements; the ERP order is a server-side tool, so only the ERP call is outside the works' control.",
        "Web search and code execution are server-side tools that Anthropic's infrastructure runs — declared in the request, with no execution infrastructure on the works' side and no ability to intercept individual calls; the ERP order is a client-defined, client-executed tool, so it is the one the works can gate behind confirmation, log, and validate."
      ],
      "answer": 3,
      "explanation": "Placement determines the trust boundary and the operational burden. Web search and code execution are server-side tools: you declare them in the request and the platform runs them, which means no execution infrastructure on your side and no ability to intercept an individual call — so they suit self-contained capabilities rather than actions that must pass through your own approval or audit path. The ERP order is a user-defined, client-executed tool: you define the schema, your application runs it, and you therefore get gating, logging, validation and custom rendering — along with full responsibility for sandboxing and abuse prevention.\n\nA: where the application runs is not where the tool runs. Server-side tools execute on Anthropic's infrastructure regardless of where the calling application is hosted.\n\nB: declaring tools in one request does not put them all on one side of the boundary; the tool type determines the executor.\n\nC: this inverts the classification. Web search and code execution are the server-side ones; the ERP integration is the client-side one.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-6-19",
      "scenario": "",
      "domain": 3,
      "stem": "A bakery franchise's operations assistant is connected to an MCP server fronting the franchise management system. Traces show that before doing anything useful, the assistant spends four to six tool calls discovering what data exists — listing endpoints, sampling a store record, probing which fields are populated. Latency per session is dominated by this. What should the architect add?",
      "options": [
        "A cached summary of the last discovery run, replayed at the start of each session.",
        "An MCP resource exposing the catalogue and schema — a map the assistant reads directly, so it does not have to discover the shape of the data by trial.",
        "A larger initial system prompt containing the full API documentation for the management system.",
        "A single composite tool that returns everything about a store in one call, removing the need to probe."
      ],
      "answer": 1,
      "explanation": "Four to six speculative calls to learn the shape of the data is exploratory discovery by trial, and the mechanism that removes it is a resource: a catalogue and schema the assistant reads directly as a map, then fetches detail on demand. This is progressive discovery done properly — publish a cheap map rather than either probing for the structure or loading everything up front.\n\nA: a replayed cache of the last discovery run is a hand-rolled resource that goes stale silently and has no invalidation story. The protocol already provides the mechanism.\n\nC: the full API documentation in the system prompt is the monolithic alternative: it pays for the whole surface on every request whether or not the session needs it.\n\nD: a composite everything-about-a-store tool removes some probing and returns a large payload per call, trading discovery latency for context consumption. It also does not tell the assistant what else exists.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-6-20",
      "scenario": "",
      "domain": 1,
      "stem": "A deer management estate must audit fifty stalking-lease agreements against the same twelve clauses and produce one consolidated report by the end of the week. The agreements are independent and the analysis per agreement is uniform. The coordinator splits them into ten subagents of five agreements each, purely by count. Elapsed time is far worse than expected: nine subagents finish within four minutes and one takes twenty-six, because that partition happened to contain the four longest agreements. What should change?",
      "options": [
        "Raise the number of subagents from ten to fifty, so every agreement gets its own subagent and no partition can be heavy.",
        "Balance the partitions by expected effort — agreement length or clause density — rather than by raw count. Total elapsed time for partition-then-parallel is the slowest subagent, not the average, so a few unusually heavy partitions waste the parallelism regardless of how many subagents there are.",
        "Switch to dynamic decomposition so the coordinator can reassign work when a subagent is running long.",
        "Run the twenty-six-minute partition on a faster model tier so it finishes in line with the others."
      ],
      "answer": 1,
      "explanation": "Partition-then-parallel is the right pattern for independent, uniform units with a synthesis step, and the scenario applies it correctly except in one respect: total elapsed time is `max(subagent durations)`, not the average, so partitions must be balanced by expected effort rather than raw count. When a few partitions are far heavier than the rest, the slowest one dictates total time and the parallelism is wasted — exactly the twenty-six-minute tail observed here. Agreement length or clause density is a usable proxy.\n\nA: fifty subagents does not fix the imbalance; the longest single agreement still sets the floor, and the coordination and synthesis overhead grows.\n\nC: dynamic decomposition is for investigations whose next step depends on the current finding. This work is mechanical and uniform, so it pays coordination overhead for nothing.\n\nD: a faster tier shortens the tail somewhat but leaves a structurally unbalanced partition in place, and changes the model doing the analysis on precisely the hardest agreements.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-6-21",
      "scenario": "",
      "domain": 1,
      "stem": "For each scenario, identify the most appropriate architectural pattern. Choices may be used more than once.\n\nScenario 5 of 5: Translating each incoming document into English with a glossary of approved terminology supplied as context.",
      "options": [
        "single augmented LLM call",
        "fixed workflow",
        "autonomous agent",
        "multi-agent system"
      ],
      "answer": 0,
      "explanation": "1 → single augmented LLM call · 2 → fixed workflow · 3 → autonomous agent · 4 → multi-agent system · 5 → single augmented LLM call Scenarios 1 and 5 are single transformations with the needed context supplied — one augmented call each, with retrieval or a glossary as the augmentation; no sequencing and no planning are involved. Scenario 2 is a stable, repeating sequence, which is a workflow. Scenario 3's path depends on what each step reveals, the defining condition for an autonomous agent. Scenario 4 needs distinct specialists with their own tools and context, coordinated into one output — multi-agent.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-6-22",
      "scenario": "",
      "domain": 7,
      "stem": "A flight-simulator training centre ships a `/commit` skill in the project repository. One developer wants a personal variant with a different message format and an extra pre-commit check, without changing anything for teammates. What should you recommend?",
      "options": [
        "Add `override: true` to the frontmatter of their personal copy so it takes priority.",
        "Add a condition on username inside the project skill so it behaves differently for that developer.",
        "Create `~/.claude/skills/commit/SKILL.md` with the same name, so their version wins locally.",
        "Create the personal variant under a distinct name, such as `/my-commit`, leaving the team's `/commit` untouched."
      ],
      "answer": 3,
      "explanation": "Personal skills take precedence over project skills of the same name, so reusing `commit` silently shadows the team's version for that developer: they stop receiving improvements the team makes, and the same command means two different things depending on who types it. A distinct name keeps both available and makes which one is running obvious.\n\nA: not a supported switch, and even if it were, it describes the shadowing that is the problem rather than avoiding it.\n\nB: puts per-person branching into shared configuration, so the team's skill now carries and must maintain one developer's preferences.\n\nC: precisely the collision. It works today and quietly diverges from the team's `/commit` from the next improvement onward.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-6-23",
      "scenario": "",
      "domain": 3,
      "stem": "A university research-computing team adopts Claude Code and requires that a licence-and-secrets scan run before any commit the agent makes, regardless of what the agent decides to do. Which customization layer provides that guarantee?",
      "options": [
        "CLAUDE.md, so the requirement is loaded into context at session start.",
        "A hook on the relevant lifecycle event, because hooks are deterministic code that fires on defined events and the agent cannot skip them.",
        "A Skill that packages the scan procedure so the agent can invoke it when relevant.",
        "A subagent dedicated to security review."
      ],
      "answer": 1,
      "explanation": "The customization layers split into shaping (CLAUDE.md, Skills, subagents, MCP servers — what the agent knows and does) and governing (hooks, permission boundaries, sandboxing — what it is allowed to touch). \"Must run regardless of what the agent decides\" is a governing requirement, and hooks are the deterministic gate that fires on a defined lifecycle event and cannot be skipped.\n\nA: CLAUDE.md is standing context. It is an instruction, and instructions can be reasoned past.\n\nC: a Skill is invoked when the agent judges it relevant. That judgment is precisely what the requirement removes.\n\nD: a subagent isolates work in its own context; it does not guarantee that a check runs before an action in the main session.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-6-24",
      "scenario": "",
      "domain": 6,
      "stem": "A wool scouring plant's sponsor has stated two goals for a quality-inspection assistant: it must never let a contaminated batch through, and it must not slow the line — every batch decision within four seconds, with no human in the loop. Pilot data shows the accuracy needed to satisfy the first goal requires a review step that takes about ninety seconds on the contested cases. Which TWO responses are appropriate? (Choose TWO)",
      "options": [
        "Name the tension explicitly to the sponsor and ask which goal governs when they conflict, presenting the measured trade-off rather than a recommendation dressed as a finding.",
        "Split the difference by setting a confidence threshold that routes roughly half the contested batches to review, which partially satisfies both goals.",
        "Present the option set that actually exists — full automation at a stated contamination escape rate, or a four-second decision for clear batches with the contested minority routed to a short review queue — so the sponsor chooses against real numbers.",
        "Proceed with the latency goal, since it is the measurable one, and record the contamination risk in the risk register for later review.",
        "Escalate to the sponsor's manager, since a sponsor who states incompatible goals cannot be relied on to arbitrate between them."
      ],
      "answer": [
        0,
        2
      ],
      "explanation": "The two goals are incompatible at the measured accuracy, and the architect's job is to make that visible rather than to resolve it unilaterally. Naming the tension and asking which goal governs puts the decision with the person who owns the consequences, and presenting the option set that actually exists — full automation at a stated escape rate, or fast decisions for clear batches with the contested minority queued — lets them choose against real numbers rather than against an abstraction.\n\nB: a hidden compromise. Splitting the difference produces a system that satisfies neither stated goal, and it buries an accepted contamination rate inside a threshold nobody agreed to.\n\nD: this silently picks the measurable goal over the safety goal and records the consequence as someone else's problem. A risk register entry is not consent.\n\nE: escalating over the sponsor is a relationship failure, not a design response; stating incompatible goals at the outset is normal and is what discovery exists to surface.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-6-25",
      "scenario": "",
      "domain": 1,
      "stem": "Which business-value pillar is most directly served by replacing a retrieval step with a live tool call to a system of record?",
      "options": [
        "Cost reduction.",
        "Developer productivity.",
        "Latency reduction.",
        "Accuracy and trust in the delivered answer."
      ],
      "answer": 3,
      "explanation": "Replacing a stale snapshot search with a live call to the system of record changes what the answer is, not what it costs. The pillar served is accuracy — and the trust that depends on it.\n\nA: a tool call is not primarily a cost play.\n\nB: developer productivity is unaffected by the end user's answer path.\n\nC: a live call may well be slower than a cached vector lookup.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-6-26",
      "scenario": "",
      "domain": 2,
      "stem": "A media company runs 14 distinct Claude-powered workflows (ad copy, headlines, social posts, image captions) that each embed a copy of the brand voice guide and legal disclaimer rules directly in their prompts. The guide changed last month; four workflows are still using the old version, and one workflow's prompt has grown past 20K tokens because it inlines style examples most requests never need. What prompt-reuse strategy fixes both problems?",
      "options": [
        "Factor the brand guide and disclaimer rules into a shared, versioned module, such as a Skill, that workflows reference and that loads its detailed examples only when a task needs them",
        "Merge the 14 workflows into one master prompt with a mode selector parameter so a single canonical copy of the guide remains to maintain",
        "Fine-tune a model on a corpus of brand-compliant outputs so the voice guide and disclaimer rules no longer need to appear in any workflow's prompt",
        "Add a CI check that diffs each workflow's embedded guide text against the canonical copy and fails the build on any mismatch until the owning team re-pastes the updated text"
      ],
      "answer": 0,
      "explanation": "A shared, versioned module gives one source of truth for all 14 workflows and progressive loading of bulky examples, solving the drift and the token bloat with the same mechanism.\n\nB: A mega-prompt forces every request to pay tokens for 13 irrelevant workflows' instructions and couples unrelated workflows into one fragile artifact.\n\nC: Fine-tuning bakes today's guide into weights, making next month's guide change a retraining project instead of a text edit.\n\nD: A CI diff detects drift but keeps 14 embedded copies to update and does nothing about the 20K-token prompt carrying rarely needed examples.\n\nThe principle. Shared instructions duplicated across prompts always drift; the durable fix is modularization, one versioned source of truth that workflows reference, with heavyweight material loaded only when relevant. Skills formalize exactly this pattern: packaged, reusable instructions and assets loaded on demand.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-6-27",
      "scenario": "",
      "domain": 5,
      "stem": "A credit union deploys a member-hardship triage assistant. The compliance committee asks where unequal outcomes could enter a system built on a model whose provider has published fairness evaluations. Which two entry points are the architect's to instrument? (Choose TWO)",
      "options": [
        "The retrieval corpus, which can over-represent or under-represent groups so the context the model sees is already skewed.",
        "The model's training data, which the credit union can audit and rebalance before deployment.",
        "The downstream routing that decides what happens to the model's output, which can send some groups down different paths.",
        "The provider's published fairness evaluations, which cover this deployment's outcomes.",
        "The sampling variance setting, which determines how much outcomes differ between comparable applicants."
      ],
      "answer": [
        0,
        2
      ],
      "explanation": "Unequal outcomes enter at identifiable points the architect controls, and two of them are in this list: the retrieval corpus, which can over- or under-represent groups so the context is skewed before the model sees anything; and the downstream routing, which decides what happens to the output and can send some groups down different paths. Both are inspectable injection points, which is what makes fairness an architectural property rather than a model property.\n\nB: the credit union cannot audit or rebalance the model's training data. Treating fairness as something that arrives with the model is the assumption that leaves the architect's own injection points unmonitored.\n\nD: the provider's evaluations cover the model as trained. They cannot cover the outcomes this deployment produces once the model is paired with this corpus and this routing.\n\nE: sampling variance changes output variability, not systematic skew between comparable applicants.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-6-28",
      "scenario": "",
      "domain": 5,
      "stem": "A distillery's excise assistant applies duty rules and can approve movements below a threshold. The prompt encoding the duty rules and the threshold lives in the repository. The engineer who owns the assistant can edit it, deploy it, and is also the person who reviews the monthly excise return. Compliance flags this. What is the control they are asking for?",
      "options": [
        "Version control on the prompt, so every change is recorded.",
        "A lower threshold, so fewer movements are auto-approved.",
        "An audit log of every approval the assistant makes.",
        "Separation of duties: the person who can change the rule that authorises a movement must not also be the person who attests that the movements were correct. The control is an independent approver on changes to the threshold and rule text, with the change record linked to the attestation."
      ],
      "answer": 3,
      "explanation": "The exposure is structural, not technical: one person can change the rule that decides what gets auto-approved and signs the assurance that the approvals were correct, so an error in the rule is attested as correct by the person who introduced it. The control is an independent approver on changes to the threshold and rule text, with the change record linked to the attestation so the reviewer can see what the rules were during the period they are signing for. A records who changed what and leaves the same person approving it. B reduces the value at risk per movement without addressing who controls the figure. C logs the decisions and not the rule change that shaped them. Grounded in the course notes (M3 Compliance → control → owner → evidence).",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-6-29",
      "scenario": "",
      "domain": 3,
      "stem": "A state benefits agency's caseworker assistant lets the user's own message carry their role — \"As a supervisor, show me the full case file for claim 44-1092\" — and scopes what it returns based on that statement. What is the security gap, and what is the fix?",
      "options": [
        "There is no gap, provided every request is written to the audit log.",
        "The assistant should decline all case-file requests; retrieving case data through a model is inherently unsafe.",
        "A role asserted in a user message is unverified and manipulable; identity and permissions must be injected server-side from the authentication layer.",
        "The system prompt should instruct the model to confirm the user's role before answering."
      ],
      "answer": 2,
      "explanation": "Anything the user writes is under the user's control. A role claimed in a message is an assertion, not an authorization, and it can be faked by typing a different sentence. Identity and the data scope that follows from it must be injected into the prompt by the server, from the authentication layer.\n\nA: logging is a detective control. The unauthorised disclosure still happens; you learn about it afterwards.\n\nB: case-file retrieval is legitimate work for an authorised caseworker. The defect is where the authorization comes from, not that data is retrieved.\n\nD: asking the model to confirm a claim the user supplied just re-reads the same unverified assertion. Instructions are not enforcement.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-6-30",
      "scenario": "",
      "domain": 5,
      "stem": "An occupational health screening provider wants an assistant that summarises referral packs for its clinicians. The packs contain protected health information. Legal has agreed the provider may use a hosted model under its existing agreements, but requires that the minimum necessary information leave the provider's systems. Which two controls implement that requirement at the architecture level? (Choose TWO)",
      "options": [
        "Strip or tokenise direct identifiers before the pack crosses the model boundary, and re-associate them in the provider's own systems when rendering the summary to the clinician.",
        "Add an instruction to the system prompt telling the model not to repeat identifiers in its output.",
        "Restrict the fields sent for each referral to those the summarisation task actually consumes, rather than forwarding the whole pack because it is easier.",
        "Enable the longest available retention window so that any incident can be investigated fully.",
        "Have a clinician review every summary before it is filed."
      ],
      "answer": [
        0,
        2
      ],
      "explanation": "Minimum-necessary is enforced by what crosses the boundary, so both controls act on the request itself. A removes the direct identifiers from the payload entirely and re-associates them inside the provider's systems, so the summariser never holds them. C removes the fields the task does not consume, which is the other half — a de-identified pack is still over-disclosing if it carries twenty fields for a task that reads four. B is a request, not a control; an instruction cannot un-send data already in context, and it fails open. D is backwards — longer retention increases exposure, and investigation capability is not a minimisation control. E is a quality control on the output and does nothing about what was disclosed to produce it. Grounded in the course notes (M3 Compliance, Review Routing).",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-6-31",
      "scenario": "",
      "domain": 1,
      "stem": "A kite manufacturer wants to automate replies to customer emails about spare parts. The emails are short, the parts catalogue is small and stable, and the required reply is a part number, a price, and a lead time. An engineer proposes a coordinator that dispatches to a catalogue-lookup agent, a pricing agent, and a drafting agent. What is the strongest argument against this design?",
      "options": [
        "Three agents will exceed the latency budget for an email reply.",
        "The agents will duplicate each other's catalogue lookups and double the token cost.",
        "The drafting agent will not have access to the pricing agent's output without a shared memory store.",
        "Nothing in the task requires it. The steps are known, ordered, and each has one correct answer, so a single call with the catalogue in context — or a workflow of two deterministic lookups and one generation step — does the job. Multi-agent adds latency, cost, coordination failure modes, and debugging surface, and is warranted only when a single agent genuinely cannot do the job."
      ],
      "answer": 3,
      "explanation": "The over-engineering trap. The steps are known in advance, ordered, and each has a single correct answer — that is a workflow, not an agentic problem. Multi-agent buys adaptivity the task does not need and pays for it in latency, token cost, coordination failure modes, and a debugging surface across three traces. The exam's preferred answer whenever a single agent suffices is to not refactor to multi-agent. A, B, and C are all real consequences of the proposal, but each argues against a detail of the implementation; only D addresses the choice of pattern, which is the actual error. Grounded in the course notes (M1 Pattern Selection); reinforced by the source's over-engineering trap.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-6-32",
      "scenario": "",
      "domain": 3,
      "stem": "A steeplejack firm's work-order assistant emits a trace span per tool call. Each span carries the full tool input and output, including the client name, site address, and the operative's notes. The platform team reports the tracing backend is both expensive and now in scope for the firm's data protection review. Which change addresses both problems without losing debuggability?",
      "options": [
        "Reduce the trace sampling rate to 1%, which cuts both cost and exposure.",
        "Record identifiers and shapes rather than payloads — a reference to the work order, the tool name, the outcome class, the timing and token counts — and keep the payload in the system that already owns it, retrievable by that reference when an investigation needs it.",
        "Move the tracing backend inside the firm's own network, which removes it from the review.",
        "Shorten the trace retention period to seven days."
      ],
      "answer": 1,
      "explanation": "The payload is what makes the trace both expensive and in scope for the review, and it is not what makes it useful — debugging needs to know which tool ran, in what order, with what outcome and timing, and which work order it was. Recording identifiers and shapes keeps all of that, and the payload stays in the system that already holds it lawfully, retrievable by reference when an investigation genuinely needs it. A cuts cost and exposure by 99% and cuts the chance of having the trace you need by the same amount (see item 60). C relocates the personal data without reducing it — the review scope follows the data, not the network boundary. D shortens the exposure window and leaves every span still carrying the client's address. Grounded in the course notes (M2 A-B & Obs; M3 Compliance).",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-6-33",
      "scenario": "",
      "domain": 1,
      "stem": "A partner wants Claude to summarise engineer case notes, return current stock levels for a part, approve refunds over £2,000, and extract a part number from a photo of a unit label. Which set is correctly assigned to Claude?",
      "options": [
        "Summarise case notes and return stock levels.",
        "Return stock levels and approve refunds.",
        "All four.",
        "Summarise case notes and extract the part number."
      ],
      "answer": 3,
      "explanation": "Summarising case notes is pattern-rich language work. Extracting a part number from a photo is perception plus extraction — also Claude's work, with a constrained output schema.\n\nA, B: stock level is a lookup against a system of record.\n\nB, C: approving a refund over a value threshold is a high-stakes, hard-to-reverse judgment that belongs to a human.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-6-34",
      "scenario": "",
      "domain": 2,
      "stem": "Extended thinking is enabled across all requests in a high-volume classification service to \"improve quality.\" Cost and latency are both over budget. What is the appropriate change?",
      "options": [
        "Keep extended thinking and move to a cheaper tier.",
        "Reduce max output tokens.",
        "Disable or reduce reasoning depth for this task — classification against fixed categories does not need multi-step reasoning — and validate with the eval set.",
        "Cache the responses."
      ],
      "answer": 2,
      "explanation": "Extended reasoning is for tasks that need multi-step reasoning. Classification against fixed categories does not, so reasoning depth is buying cost and latency without buying quality. Reduce or disable it, then validate on the eval set before shipping.\n\nA: keeping the wrong setting and moving tier trades quality for cost without addressing the cause.\n\nB: output tokens are not where the spend is.\n\nD: caching helps repeated prefixes, not per-request reasoning depth.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-6-35",
      "scenario": "",
      "domain": 5,
      "stem": "A gambling operator's self-exclusion assistant checks whether a customer is on the exclusion register before any account action. The team tested it thoroughly at build time, including adversarial prompts attempting to talk it past the check. It has run for fourteen months. What control is missing?",
      "options": [
        "Adversarial testing as a recurring control with a named owner and defined triggers: re-tested on a schedule, and additionally whenever the prompt, the model version, the tool set, or the retrieval corpus changes. A one-off test at build time certifies a system that no longer exists after the first change.",
        "Nothing — the control was tested and the check is deterministic.",
        "Logging of every exclusion check, so failures can be found retrospectively.",
        "A second model that independently verifies the first model's exclusion decision."
      ],
      "answer": 0,
      "explanation": "A build-time test certifies the system as it was on that day. Fourteen months later the prompt, the model version, the tool set and the corpus have all plausibly moved, and every one of those changes can reopen a path past the check — so the assurance has silently expired. The control is recurring adversarial testing with a named owner, a schedule, and change triggers so a model roll-forward or a prompt edit forces a re-test rather than waiting for the next calendar date. B confuses the register lookup being deterministic with the decision to consult it being deterministic, which is the part an adversarial prompt attacks. C finds failures after customers were harmed. D doubles the cost and leaves both models exposed to the same class of manipulation. Grounded in the course notes (M3 Guardrails, Risk Management).",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-6-36",
      "scenario": "",
      "domain": 1,
      "stem": "A pharmaceutical company's orchestrator dispatches one subagent per clinical study report across 300 reports, then synthesises the findings into a single submission-support memo. Which statement correctly describes the failure boundaries?",
      "options": [
        "Both subagent and orchestrator failures are recoverable, provided each subagent retries on error.",
        "A subagent failure is usually recoverable — retry, re-route, or flag the gap — while an orchestrator failure that loses the goal or the synthesis state usually is not; checkpoint orchestrator state and reconcile results returned against units dispatched.",
        "Orchestrator failures are recoverable because the orchestrator holds no state of its own; subagent failures are not.",
        "Neither is recoverable, so multi-agent designs should be avoided wherever completeness matters."
      ],
      "answer": 1,
      "explanation": "The asymmetry is the design point. A subagent that times out, returns malformed output, or drops a unit is recoverable if something is watching the boundary — retry, re-route, or record the gap. An orchestrator that loses the goal or its synthesis state takes the whole run with it and can strand partial subagent work. Hence: make subagent work idempotent and retryable, checkpoint orchestrator state, and reconcile results returned against units dispatched.\n\nA: subagent retries do nothing for an orchestrator failure, and a retry without a coverage check still lets a silently dropped unit through.\n\nC: this inverts the asymmetry. The orchestrator is precisely the component that holds state: the goal, the decomposition, and the synthesis.\n\nD: fan-out is the correct pattern for work that exceeds one context. The requirement is a coverage check at synthesis, not abandoning the pattern.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-6-37",
      "scenario": "",
      "domain": 4,
      "stem": "After a pipeline is migrated to a newer model version, a JSON extraction service's parse-error rate jumps from 2% to 14% overnight. Inspecting failures shows the outputs are factually correct but now often wrapped in markdown code fences or prefixed with 'Here is the extracted data:', which the strict parser rejects. What is the most accurate diagnosis and first-line fix?",
      "options": [
        "The new model version hallucinates more freely, so the team should add a retrieval step that grounds its outputs in the source records",
        "The new model underperforms on structured extraction for this workload, so the pipeline should be rolled back to the previous model version",
        "The parser is too strict for real model output, so add a post-processing step that strips code fences and preamble text before the JSON parse runs on each response",
        "A prompt-model mismatch: instructions tuned to the old model no longer bind the new one, so re-validate the prompt and enforce structured output"
      ],
      "answer": 3,
      "explanation": "Prompts encode assumptions about a specific model's behavior; a version change breaks those assumptions, and the durable fix is re-validating the prompt, enforcing structure mechanically, and adding a migration regression suite.\n\nA: The extracted content is factually correct; this is a formatting compliance failure, not hallucination, so grounding machinery solves a problem the system doesn't have.\n\nB: Rollback is a stopgap that forfeits the upgrade and ignores the root cause; the failures are stylistic and fixable, not capability regressions.\n\nC: Defensive parsing is a reasonable belt-and-suspenders addition, but alone it patches symptoms while leaving the prompt's format contract unverified against the new model's behavior.\n\nThe principle. Prompts are model-version-specific artifacts: a migration can silently break format contracts even when underlying capability improves. Treat model upgrades like dependency upgrades — run a regression eval, adjust prompts, and enforce output structure mechanically rather than by instruction alone.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-6-38",
      "scenario": "",
      "domain": 7,
      "stem": "A rush matting manufacturer's CI generates tests for changed files. Two complaints arrive in the same week. The first: the generated tests are low-value — they assert that getters return what was set. The second: for one module, the generated tests duplicate scenarios the existing suite already covers. An engineer proposes one fix for both: a stronger prompt. What are the two distinct fixes?",
      "options": [
        "Both are prompt problems; one prompt covering test value and deduplication solves them.",
        "Low-value tests need few-shot examples; duplicates need a post-generation dedupe script.",
        "Both are scope problems; restricting generation to changed public methods solves them.",
        "Low-value tests are a standards problem — document in project configuration what makes a test worth writing here, and which fixtures and helpers exist. Duplicate tests are a context problem — the generator cannot avoid what it cannot see, so the module's existing test files must be in the prompt context. Neither fix solves the other."
      ],
      "answer": 3,
      "explanation": "The two complaints look alike and have different causes. Low value is a standards gap: the generator does not know what this codebase considers a test worth writing, or which fixtures exist, so it writes the tests that are always writable. That belongs in project configuration, which CI reads. Duplicates is a context gap: the generator cannot avoid scenarios it cannot see, so the module's existing test files have to be in the prompt. Fixing the standards does nothing about duplicates; supplying the existing tests does nothing about value. A is the engineer's proposal and solves at most one. B treats value as a formatting problem and duplicates as a post-processing one. C narrows the scope and leaves both defects inside it. Source: new teaching point 24.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-6-39",
      "scenario": "",
      "domain": 7,
      "stem": "A team adopts AI-assisted coding and merge velocity increases, but two incidents trace back to generated code that passed review without anyone fully understanding it. What is the missing artifact?",
      "options": [
        "A stricter linter configuration.",
        "A verification checklist defining the checks AI-generated output must pass — correctness, security, maintainability, and human understanding — before production.",
        "A ban on AI-generated code in production paths.",
        "A larger model for code generation."
      ],
      "answer": 1,
      "explanation": "The deliverable that diligence produces is a verification checklist: the explicit checks AI-generated output must pass before production, covering correctness, security, maintainability, and human understanding. Automate what can be automated (tests, evals) so the checklist becomes a gate rather than a reviewer's judgment call.\n\nA: a linter catches style, not \"nobody understood this.\"\n\nC: banning generated code discards the gain instead of governing it.\n\nD: a better model does not create the review discipline.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-6-40",
      "scenario": "",
      "domain": 1,
      "stem": "A subsea cable repair company runs a fault-investigation agent over vessel logs, splice records and test results. In code review, a colleague proposes capping the loop at fifteen tool calls, after which it returns \"investigation incomplete\". How should this proposal be characterised?",
      "options": [
        "Correct: an iteration cap is the recommended primary stopping mechanism because it bounds cost in production.",
        "Partly correct: the cap is a legitimate safety bound, but `stop_reason` reaching `end_turn` remains the signal that the work is finished, and hitting the cap should surface as an incomplete investigation to be escalated, not as a normal completion.",
        "Incorrect: replace the cap with a wall-clock timeout, since elapsed time is a better proxy for completion than call count.",
        "Unnecessary: a well-written system prompt instructing the agent to use the minimum tools needed removes the need for any bound."
      ],
      "answer": 1,
      "explanation": "Two different things are being conflated: the signal that the work is finished and the bound that stops a runaway. `stop_reason` reaching `end_turn` is the signal; the cap is the bound. Keeping both is right — production agents are routinely bound by per-turn budgets — but a run that ends on the cap has not finished, and reporting it as a completion buries an incomplete investigation under a normal-looking response. The cap should raise the run as incomplete.\n\nA: makes the bound the signal. A genuine multi-vessel fault trace can need more than fifteen calls, and this design cuts it off and calls that success.\n\nC: swaps one bound for another. Elapsed time is no more a completion signal than call count, and it is a worse budget control because it varies with API latency rather than work done.\n\nD: a prompt cannot bound anything. The whole reason a cap exists is that the model's trajectory is the control flow and no instruction constrains it deterministically.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-6-41",
      "scenario": "",
      "domain": 5,
      "stem": "For each risk scenario, identify the most appropriate primary control. Choices may be used more than once.\n\nScenario 4 of 5: A content generator must be prevented from producing text that breaches advertising standards before it is ever displayed.",
      "options": [
        "preventative guardrail",
        "human-in-the-loop validation",
        "monitoring and audit"
      ],
      "answer": 0,
      "explanation": "1 → preventative guardrail · 2 → human-in-the-loop validation · 3 → monitoring and audit · 4 → preventative guardrail · 5 → monitoring and audit Scenarios 1 and 4 are absolute \"never, before it is displayed\" requirements — they must be prevented, not caught afterwards, which makes them guardrails. Scenario 2 is a consequential judgement on each individual decision, which is what a human gate is for. Scenarios 3 and 5 are about reconstruction after the fact and trend detection across a fleet — the audit trail and fleet monitoring respectively. Note that the primary control follows the shape of the requirement, not the severity of the risk.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-6-42",
      "scenario": "",
      "domain": 2,
      "stem": "An architect must choose a context strategy for an agent that works through a 400-page regulatory filing across many turns. Cost at production volume is the binding constraint. Which strategy fits, and why?",
      "options": [
        "Progressive — retrieve just-in-time, summarise across turns, and load only what the next step needs.",
        "Monolithic — load the full filing every turn so nothing is missed.",
        "Monolithic, but with a smaller model to offset cost.",
        "Progressive, but only if accuracy requirements are low."
      ],
      "answer": 0,
      "explanation": "Progressive staging — retrieve just-in-time, summarise across turns, load only what the next step needs — is the strategy for long documents at production volume, and most production workloads belong here.\n\nB: reloading 400 pages every turn multiplies cost by turn count for context the step does not need.\n\nC: a smaller model does not fix a strategy that loads far too much per request; it degrades quality while still overspending.\n\nD: progressive strategies are not a low-accuracy compromise; combined with good retrieval they are usually the higher-quality choice.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-6-43",
      "scenario": "",
      "domain": 4,
      "stem": "A slate roofing company reports that its survey assistant now costs £0.04 per request, down from £0.06. The finance director asks why the monthly bill has risen. Investigation shows the assistant now takes an average of 2.9 exchanges to reach a usable survey, up from 1.6. What is the correct reading?",
      "options": [
        "The per-request figure has been miscalculated and should be recomputed.",
        "The denominator is wrong. The unit that matters is cost per completed survey, which has risen from about £0.096 to about £0.116 despite the per-request fall — and a per-request metric rewards making each request cheaper and less capable, which is what pushed the work into extra exchanges.",
        "The rise is caused by increased volume rather than by the change in exchanges per survey.",
        "Cost per request is the right metric; the exchange count is a separate quality concern."
      ],
      "answer": 1,
      "explanation": "The per-request figure is arithmetically correct and answers the wrong question. The business buys completed surveys, not requests, so the unit cost is 0.04 × 2.9 ≈ £0.116 against 0.06 × 1.6 ≈ £0.096 — a 21% rise. Worse, the metric is actively misleading: the cheapest way to improve cost-per-request is to make each request less capable, which pushes work into additional exchanges and raises the bill. Cost metrics need a denominator that is a unit of delivered value. A assumes an arithmetic error where there is a definitional one. C is contradicted by the exchange data. D treats the exchange count as unrelated when it is the multiplier. Grounded in the course notes (M2 Sizing, A-B & Obs).",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-6-44",
      "scenario": "",
      "domain": 4,
      "stem": "A velodrome's session-planning assistant produces two kinds of truncated output. In one case the plan stops mid-sentence after a long generation. In the other, a long multi-day planning conversation stops producing useful output entirely. An engineer raises the same limit in both cases and one of them keeps failing. What is the distinction, and what should the team do?",
      "options": [
        "They are the same failure with different symptoms; the correct fix in both cases is to raise the output cap and, if that fails, to switch to a model with a larger context window.",
        "The two cases have different `stop_reason` values and different fixes. Hitting the requested output cap means the output was truncated — raise the cap, stream, or split the task. The conversation no longer fitting the model's context window is an input problem that no output-cap change can solve; it needs compaction, trimming, or summarisation, and retrying the same oversized request cannot succeed. Log which one occurred so the team stops fixing the wrong limit.",
        "The distinction is not observable from the response; the team must reproduce each case locally with token counting to tell them apart.",
        "Both are context-window problems; the output cap is a soft limit that the model exceeds when the conversation is long."
      ],
      "answer": 1,
      "explanation": "The two cases carry different `stop_reason` values and have different fixes. Hitting the requested output cap means the response was truncated: raise the cap, stream, or split the task. The conversation exceeding the model's context window is an input-side problem that no output-cap change can address — it needs compaction, trimming, or summarisation, and re-sending the same oversized request cannot succeed. They look similar because both produce incomplete work, which is exactly why production code should branch on the field and log which one occurred; otherwise the team keeps adjusting the wrong limit.\n\nA: treating them as one failure is the mistake being tested. Moving to a larger window also masks rather than fixes an unmanaged context in a long-running conversation.\n\nC: the distinction is directly observable on every response; no reproduction is required, only logging the field that is already there.\n\nD: the output cap is enforced, not advisory. The model does not exceed it because the conversation is long.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-6-45",
      "scenario": "",
      "domain": 5,
      "stem": "A radiopharmacy deploys an internal assistant over its dose-preparation records. Site policy prohibits staff at one site from reading another site's records. In testing the assistant refused every harmful prompt the team tried, so they shipped without a separate access control. In production, an ordinary in-domain request for another site's batch record was answered in full. What is the correct diagnosis and fix?",
      "options": [
        "The system prompt was not emphatic enough about site boundaries; strengthen its wording and re-test.",
        "The trained refusals are working but incomplete; add an output classifier that detects cross-site record content before the response is returned.",
        "This is a model defect; raise it with the vendor and pin to a version that refuses the request.",
        "The rule was never in any layer. Trained alignment covers broad harm, not deployment-specific policy, so the site boundary must be enforced by a deterministic authorization check that runs before the record lookup."
      ],
      "answer": 3,
      "explanation": "Two layers were collapsed into one. Training-time alignment reduces broad classes of harm and is general by design; it knows nothing about this organisation's site boundaries. The request was harmless in general terms, so nothing refused it — the rule was never given to any layer. Deployment-specific policy is enforced at inference time, and an access rule of this kind is an authorization decision, which must be deterministic and run before the lookup.\n\nA: the same category error one step louder. A system prompt is guidance, not enforcement, and the failing request was not adversarial: it was ordinary and in-domain, which is exactly what instructions handle worst.\n\nB: an output classifier could catch some leaked content, but it fires after the retrieval has already happened and it judges text rather than entitlement. Screening does not authorize.\n\nC: treats a missing control as a model defect. No model version will enforce a site boundary it has never been told about.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-6-46",
      "scenario": "",
      "domain": 4,
      "stem": "A customer-facing assistant has 8.2s p95 end-to-end latency. Stage timings: retrieval 300ms, request queuing 150ms, time-to-first-token 900ms, and the remainder is generation of answers averaging 1,200 output tokens, most of which is boilerplate restating the user's question and policy disclaimers before a short actual answer. The team proposes migrating to a faster model tier, projecting a 25% throughput gain at some accuracy risk. What should they do instead?",
      "options": [
        "Cache retrieval embeddings and run the retrieval and queuing stages in parallel to strip their combined 450ms from the critical path of every request at any traffic level",
        "Cut output length — trim boilerplate via prompt and format changes and stream tokens — since generating 1,200 redundant tokens dominates the 8.2s",
        "Proceed with the faster model tier, since a 25% generation-throughput gain applies to the dominant stage and largely justifies the accuracy risk",
        "Raise the concurrency limits on the serving infrastructure and autoscale earlier to eliminate queuing delays during peak load"
      ],
      "answer": 1,
      "explanation": "Output-token generation is the dominant term, most of those tokens add no value, and shortening answers plus streaming attacks the bottleneck directly with zero accuracy trade-off — making the risky model swap unnecessary.\n\nA: Retrieval and queuing together are 450ms of an 8,200ms budget; optimizing them is bounded to a ~5% improvement no matter how well it is done.\n\nC: A model swap does target the right stage but buys less improvement than simply not generating 800+ redundant tokens, while introducing an accuracy risk the free fix avoids.\n\nD: Queuing is 150ms; infrastructure scaling addresses under 2% of the latency budget.\n\nThe principle. Latency optimization starts with a stage breakdown and attacks the dominant term — and for LLMs, generated output length is usually that term, since latency scales with output tokens. Exhaust free wins like shorter outputs and streaming before accepting accuracy risk from model changes.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-6-47",
      "scenario": "",
      "domain": 1,
      "stem": "A brewery group runs the same quality-release procedure at four plants. It must run identically everywhere, the platform team must be able to update it centrally, and a bad change must be reversible. How should the capability be packaged?",
      "options": [
        "As instructions in each plant's system prompt, which keeps the procedure close to the people who use it.",
        "As direct tool use — expose the release checks as functions the model calls, and let each plant wire them up.",
        "As a shared document each plant copies into its own repository, so changes can be reviewed locally.",
        "As a versioned Skill that packages the procedure, its instructions, and any scripts as one governed unit, because the procedure is repeated, distributed across teams, and needs versioning and a way back."
      ],
      "answer": 3,
      "explanation": "Packaging sits on a spectrum: prompt-only instructions, direct tool use, and a Skill — a versioned, reusable unit bundling the procedure, its instructions, and any scripts as one governed artifact. Reach for a Skill when the same procedure runs repeatedly, must be distributed across teams or products, and must be versioned and governed. All three conditions hold here, and the rollback requirement is decisive: a shared asset with no version and no way back is a liability the moment more than one team depends on it.\n\nA: four copies of the procedure in four system prompts drift into four slightly different behaviours, and there is no central update path.\n\nB: direct tool use is how the checks execute; it does not package the procedure or govern its versions, and it leaves each plant to wire it up differently.\n\nC: a copied document has the same drift problem as a copied prompt, with the update burden on four separate teams.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-6-48",
      "scenario": "",
      "domain": 6,
      "stem": "A confined-space entry contractor is handing an atmospheric-monitoring assistant to its operations team. The architect has written a design document covering component boundaries, the retrieval strategy, the escalation rules, and the rejected alternatives. Operations asks what else they need. What belongs in a separate runbook rather than in the design document?",
      "options": [
        "The procedures for the situations operations will actually face: what the failure looks like from outside, what to check first, which dependency to test, how to disable the assistant safely, who to call, and what to record. A design document explains why the system is shaped as it is; a runbook tells the person holding the pager what to do at 3 a.m.",
        "The rationale for choosing retrieval over fine-tuning, since operations will be asked to justify it.",
        "The full prompt text, so operations can read what the system is being told.",
        "The eval suite results, so operations can see the expected accuracy."
      ],
      "answer": 0,
      "explanation": "The two documents answer different questions for different readers at different times. A design document answers why is it like this for someone changing it. A runbook answers what do I do now for someone holding the pager during a failure — what the symptom looks like from outside, the first check, which dependency to test, how to disable the assistant safely, the escalation contact, and what to record. Operations is asking for the second and has been given the first. B is design-document content by definition. C is reference material that does not tell anyone what to do. D sets an expectation but supports no action during an incident. Grounded in the course notes (M4 Documentation, Entry Point).",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-6-49",
      "scenario": "",
      "domain": 3,
      "stem": "For each integration need, identify the most suitable connection mechanism. Choices may be used more than once.\n\nScenario 2 of 5: A deterministic nightly batch job needs to push records into a data warehouse with no model involvement in the transfer itself.",
      "options": [
        "MCP server",
        "direct API integration",
        "agent-to-agent protocol"
      ],
      "answer": 1,
      "explanation": "1 → MCP server · 2 → direct API integration · 3 → agent-to-agent protocol · 4 → MCP server · 5 → direct API integration Scenarios 1 and 4 need standardised, reusable, discoverable access for many present and future consumers — the case MCP exists for, and the reason to pay for a discovery layer at all. Scenarios 2 and 5 are deterministic, tightly scoped calls inside a pipeline the organisation already owns, where direct integration is simpler and no discovery is needed; in 2 the model is not even involved in the transfer. Scenario 3 crosses an organisational trust boundary between autonomous agents, which is agent-to-agent.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-6-50",
      "scenario": "",
      "domain": 5,
      "stem": "An international NGO's donor-support assistant answers from a programme wiki that field partners can edit. Input screening on the user's message is in place and tested. What is the remaining exposure?",
      "options": [
        "Nothing further — the wiki is a first-party source, so retrieved text is trusted.",
        "Restrict retrieval to an allowlist of wiki domains, which closes the gap.",
        "Instructions can arrive inside retrieved content and tool outputs, which user-input screening never sees; retrieved text and tool results need their own screening pass before they are appended to the model's context.",
        "An output filter on the response, which will catch anything a malicious wiki edit causes the model to produce."
      ],
      "answer": 2,
      "explanation": "User-input screening catches instructions the user sends directly. It never sees instructions embedded in retrieved documents or tool outputs, which arrive after the input gate has already passed the request. In a retrieval system whose corpus is editable by parties outside the review path, that is the dominant injection vector, and it needs its own control: screen retrieved content and tool results with the same class of classifier before appending them to the model's context.\n\nA: a first-party source that third parties can edit is not a trusted source. Provenance is about who can write, not who hosts.\n\nB: domain allowlisting controls where content comes from, not what is in it. The malicious text arrives from the allowlisted domain.\n\nD: an output filter judges the text the model produced. If the injected instruction caused a tool call with a side effect, the action has already happened by the time the filter runs.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-6-51",
      "scenario": "",
      "domain": 5,
      "stem": "A bank's loan-assistant design routes every Claude output to a human reviewer before release. Six weeks in, reviewers are approving items in under three seconds each. What has gone wrong?",
      "options": [
        "Nothing — universal review is the safest possible design.",
        "The reviewers need more training.",
        "Routing by volume rather than by stakes has made review a rubber stamp; route by stakes so scrutiny lands where it matters.",
        "The model is too accurate for review to add value."
      ],
      "answer": 2,
      "explanation": "Routing everything to review saturates reviewers, and three-second approvals mean the control has become ceremonial. Route by stakes — reversibility and consequence — so attention lands where it changes the outcome.\n\nA: universal review is not the safest design; it is a design that reliably degrades into no review.\n\nB: training does not fix a queue that is structurally too large to read.\n\nD: the approval speed reflects reviewer overload, not model accuracy.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-6-52",
      "scenario": "",
      "domain": 1,
      "stem": "A grain-terminal operator's team is deciding whether to split its contract-review assistant into a coordinator with subagents, or keep it as a single agent. Which two conditions would justify introducing subagents? (Choose TWO)",
      "options": [
        "Total token cost would fall, because each subagent works within a smaller context than a single agent holding the whole task.",
        "The work contains genuinely independent strands that can be pursued in parallel, with no data dependency forcing them into sequence.",
        "Accuracy improves with the number of agents, since more agents examine the material.",
        "Subagents share memory across calls, so context established once is available to all of them and does not need re-establishing.",
        "One part of the work produces verbose intermediate output — a wide multi-file investigation — where only a summary needs to reach the main agent, so isolating it protects the main context."
      ],
      "answer": [
        1,
        4
      ],
      "explanation": "Subagents earn their overhead in two situations. Genuinely independent, parallelisable strands with no data dependency forcing sequence — the work can actually happen concurrently, so the wall-clock saving is real. And work that produces verbose intermediate output, such as a wide multi-file investigation, where only a summary needs to reach the main agent — isolating it protects the main context from detail nobody needs downstream. Every subagent re-establishes context, re-explores and reports back, so the payoff has to exceed that overhead.\n\nA: total token cost typically rises, not falls: context is passed to each subagent explicitly, each re-establishes its own understanding, and the coordinator then reads every report.\n\nC: more agents does not mean more accuracy. Additional agents add coordination surface and places to lose information.\n\nD: subagents do not share memory across calls, and do not inherit the coordinator's history. This is a factual inversion of the isolation property, which makes it the most dangerous distractor: designing on it produces agents that silently lack context.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-6-53",
      "scenario": "",
      "domain": 3,
      "stem": "A forensic-accounting firm's engagement assistant uses an MCP server for its document-management system. Each analyst configured the server themselves, pasting a long-lived service token into a local config file. A new analyst has no server at all, and the token has appeared in a screenshot shared in chat. What should the architect put in place?",
      "options": [
        "Rotate the token, distribute the new one through the firm's password manager, and document the local configuration step in the onboarding checklist.",
        "Move the server to a managed hosting arrangement so no analyst needs local configuration.",
        "Have each analyst build the configuration from a template committed to the repository, with the token still supplied locally.",
        "Define the server in a project-scoped configuration file committed to version control, with the credential injected by environment-variable substitution rather than written into the file — so every analyst gets the server on clone and no secret is ever committed."
      ],
      "answer": 3,
      "explanation": "Two defects with one fix. The server is configured per-analyst, so it does not exist for anyone who has not done the manual step — server definitions the team depends on belong in a project-scoped configuration file committed with the code, so they arrive on clone. And the credential belongs outside the file: environment-variable substitution lets the configuration be shared while the secret is supplied locally from a secret store, so nothing sensitive is ever committed or screenshot-able from the config.\n\nA: rotating the token and documenting the manual step treats this as an incident plus a process gap. Both recur, because the structure that produced them is unchanged.\n\nB: managed hosting changes where the server runs and not how it is configured or how the credential is supplied.\n\nC: a committed template with a locally-pasted token fixes discovery and leaves the secret-handling exactly as it is. This is the closest wrong answer: it gets half the problem.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-6-54",
      "scenario": "",
      "domain": 4,
      "stem": "A veterinary group pins its model version in configuration. A deprecation notice states the pinned version retires in 90 days. What does the migration require?",
      "options": [
        "Switch the configuration to a floating alias so a retirement can never break the deployment again.",
        "Wait until closer to the retirement date, then swap the identifier, since the replacement is from the same family.",
        "Move to the most capable available tier, which removes the question of whether quality holds.",
        "Treat the version change as a release: run the curated eval set against the replacement with a delta threshold agreed in advance, pin the new version explicitly, and record the change in the version-update runbook."
      ],
      "answer": 3,
      "explanation": "Model version pinning is an operational discipline that applies to every architecture: pin the version, monitor the deprecation notices, and maintain a version-update runbook. A version change is a change to system behaviour, so it is a release — which means a curated eval set, a grading function, and a delta threshold set before the run, not after the numbers arrive.\n\nA: a floating alias converts a scheduled, testable migration into an unannounced behaviour change in production. It removes the deadline, not the risk.\n\nB: waiting compresses the eval, remediation, and rollback window into the last days before an outage. The 90 days is the migration window.\n\nC: moving up a tier changes cost and latency across the deployment and still requires the same eval to show quality holds. It answers a question nobody asked.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-6-55",
      "scenario": "",
      "domain": 4,
      "stem": "A willow basketry cooperative extracts committee decisions, action owners, and agreed prices from meeting transcripts. Each transcript is long but comfortably inside the context window. Accuracy is poor: the facts are scattered across a meandering discussion, and decisions taken early are frequently revised near the end. The team is weighing four options. Which TWO statements are correct? (Choose TWO)",
      "options": [
        "Adding more few-shot examples of the desired output shape is the highest-leverage fix, because the failure is that the model does not know what a decision record should look like.",
        "Mechanical chunking is the right first move, since splitting the transcript reduces the amount of irrelevant text in any one request.",
        "A model-driven pre-extraction pass — one call that surfaces the decisions, owners, amounts and dates into a structured intermediate, then a second call that extracts against that intermediate — directly targets this failure mode, because it keeps the model focused on the parts that matter.",
        "Setting temperature to 0 would remove the variability that causes scattered facts to be missed.",
        "Chunking would spread the haystack across requests and lose the cross-section relationships that make a late revision override an early decision."
      ],
      "answer": [
        2,
        4
      ],
      "explanation": "The failure is that facts are scattered through a meandering transcript and revised late — a needle-in-a-haystack problem, not a does-not-know-the-output-shape problem. A model-driven pre-extraction pass targets it directly: one call surfaces decisions, owners, amounts and dates into a structured intermediate, and extraction then runs against that focused representation, which substantially reduces the rate at which scattered details are missed or conflated. E identifies why the obvious alternative fails: chunking spreads the haystack across requests and destroys exactly the cross-section relationship that lets a late revision override an early decision.\n\nA: few-shot examples help when extraction patterns are unusual or the output convention is subtle. They do not by themselves help the model find a fact buried among unrelated content.\n\nB: this is the option E refutes. Chunking is for documents that exceed the context window or contain genuinely independent sections; here the document fits and the sections are not independent.\n\nD: temperature removes variability without addressing the mismatch, and on current models it is not an available lever in the first place.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-6-56",
      "scenario": "",
      "domain": 5,
      "stem": "A defence contractor's workload must run on an environment holding the required government authorization at the correct impact level. The architect has identified an authorized route and wants to specify the newest available model in the design. What must be confirmed first?",
      "options": [
        "Nothing further — any authorized route offers the same model list as the commercial route.",
        "That the commercial route can be used with additional encryption, which is equivalent for this impact level.",
        "That the required impact level determines which models are offered, so naming the level settles the question.",
        "Which model versions the authorized route currently offers — authorized government environments run on a model lag, so the newest commercial model may not be available there."
      ],
      "answer": 3,
      "explanation": "Authorized government environments run on a model lag: the newest models reach them after the commercial release. Confirming which model versions the chosen authorized route currently offers is part of the route decision, because a design that names an unavailable model is a design that cannot be deployed on the route its compliance obligation requires. ⚠️ verify current authorization scope and model availability before committing this with a partner.\n\nA: model availability differs across authorized routes and lags the commercial catalogue. Assuming parity is the specific error the item tests.\n\nB: encryption does not substitute for an authorization at the required impact level. A non-authorized path is ruled out before any other trade-off applies.\n\nC: the impact level determines which environments qualify, not which model versions those environments currently serve.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-6-57",
      "scenario": "",
      "domain": 2,
      "stem": "An application prepends the current timestamp and a request ID to the top of its system prompt, followed by 9,000 tokens of static policy content, then the user's message. Prompt caching is enabled but the cache hit rate is near zero. What is the most likely cause?",
      "options": [
        "The dynamic values at the start of the prompt change the prefix on every request, so no cached prefix can ever match",
        "The policy content is too long to be eligible for caching",
        "Prompt caching only applies to user messages, not system prompts",
        "The cache is being evicted because the application sends requests too frequently"
      ],
      "answer": 0,
      "explanation": "Caching matches on the prompt prefix. A timestamp and a request ID at position zero make every prefix unique, so the 9,000 static tokens sitting behind them can never be reached by a match. Moving the dynamic values after the static block restores cacheability without changing what the model is told.\n\nB: this is not a real caching restriction — long static content is the case caching exists to serve, and 9,000 tokens is comfortably above the minimum rather than beyond a maximum.\n\nC: misstates how caching applies. The system prompt is the usual place for a cacheable prefix, which is exactly why the ordering error here is so costly.\n\nD: would not zero the hit rate. Frequent requests keep a cache entry warm rather than evicting it; infrequent ones are what let a TTL lapse.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-6-58",
      "scenario": "",
      "domain": 3,
      "stem": "A spice importer's tariff-classification assistant retrieves from a corpus of customs notices. Its answers are fluent and specific but wrong often enough to matter. Tracing a wrong answer shows the notice containing the correct classification never appeared among the retrieved chunks at all. What is the most appropriate next step?",
      "options": [
        "Move the generation step to a higher model tier so it reasons better over the retrieved material.",
        "Add a re-ranking stage over the retrieved chunks and re-deploy.",
        "Measure retrieval as its own system: build a labelled set of queries mapped to the chunks that should be returned, score recall at the current k, and let that measurement decide whether the fix is chunking, indexing or k.",
        "Raise the similarity threshold so only strongly-matching chunks are passed to the model."
      ],
      "answer": 2,
      "explanation": "The correct notice never entered the context, so the generation step never had a chance. That makes this a retrieval failure, and retrieval quality is invisible in the output — it has to be measured as its own system, against a labelled set of queries mapped to the chunks that should be returned. Recall at the current k tells you whether the problem is that the chunk does not exist in a usable form (chunking), cannot be matched (indexing), or is ranked below the cut-off (k or fusion). The measurement selects the fix.\n\nA: a stronger model reasons better over what it is given. It cannot reason over a notice that is not in the window.\n\nB: a re-ranker reorders the candidates retrieval already returned. If the right notice is not in the candidate set, re-ranking cannot promote it, and shipping it unmeasured means you will not know either way.\n\nD: raising the threshold shrinks the candidate set. Applied to a recall failure it removes more of the material you are already failing to retrieve.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-6-59",
      "scenario": "",
      "domain": 6,
      "stem": "A fertility clinic tells an architect that nurses spend too long writing up consultations and asks for Claude to draft the note from dictation. Two sentences in, the architect sketches an augmented-call design and promises a prototype. The stakeholder mentions \"there's a review step in there somewhere, but it's a quick check\" and the architect agrees to add one. Two weeks later compliance review establishes that a clinician must authorise every note before it enters the record, that the dictation carries identifiable health data, and that the clinic operates under two different retention regimes. What went wrong?",
      "options": [
        "The sketched pattern was wrong for a clinical workflow; a routing workflow was needed.",
        "The stakeholder should have volunteered the authorisation and retention constraints unprompted.",
        "The promised prototype timeline was too aggressive to allow a proper design phase.",
        "Proposing an architecture ended the elicitation. The must-not-do and must-prove questions were never asked, and a plausible sketch reads as competence, so the stakeholder stops supplying the constraints that would have ruled it out."
      ],
      "answer": 3,
      "explanation": "The failure is procedural, not architectural. Once a plausible architecture is on the table the elicitation stops: the stakeholder hears a confident design and reasonably assumes the necessary information has been gathered, so they stop volunteering constraints. The must-not-do and must-prove questions were never asked, and every constraint that surfaced at compliance review — clinician authorisation as an architectural gate, identifiable health data in the context window, two retention regimes — would have come out of a direct question in those categories.\n\nA: an augmented call may well still be the right pattern once the authorisation gate and data handling are designed in. The pattern was not the error.\n\nB: stakeholders describe outcomes; the constraints sit underneath and are the architect's job to elicit. \"It's just a quick check\" was a constraint offered and not chased.\n\nC: the timeline was a symptom of the same premature confidence, not the cause. A longer estimate built on the same missing constraints fails the same review.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-6-60",
      "scenario": "",
      "domain": 7,
      "stem": "A gold leaf signwriting workshop has four developers sharing one repository. One developer notices that Claude Code seems to remember their preferred build command and a debugging insight about the gilding-simulation module across sessions, without either being written into `CLAUDE.md`. They ask where this is stored and whether their colleagues see it. What is correct?",
      "options": [
        "It is stored in the repository's `.claude/` directory and is shared with everyone who clones the repo, so colleagues do see it.",
        "It is stored in the conversation transcript and is reloaded when a session is resumed; colleagues do not see it, and it is lost when a new session is started.",
        "It is auto memory — a separate system Claude maintains for itself, stored per project on that developer's machine. Its `MEMORY.md` entrypoint loads at the start of every conversation up to a bounded size, with topic files read on demand rather than at session start. It is machine-local and does not sync to colleagues, though all worktrees of the same repository share one auto-memory directory.",
        "It is inferred each session from the git history and the shape of the codebase, so every developer's Claude Code will independently arrive at the same conclusions."
      ],
      "answer": 2,
      "explanation": "This is auto memory — a system Claude maintains for itself, separate from the `CLAUDE.md` and rule files a developer writes, storing build commands, debugging insights, architecture notes and workflow habits it discovers during sessions. It lives per project under the user's own Claude directory. Its `MEMORY.md` entrypoint is loaded at the start of every conversation up to a bounded size, while topic files are read on demand rather than at session start. It is machine-local and does not sync to colleagues or to cloud environments, though all worktrees and subdirectories of the same repository share one auto memory directory.\n\nA: auto memory is not in the repository and is not shared; the repository-tracked mechanisms are `CLAUDE.md` and `.claude/rules/`, which is exactly the distinction the developer is asking about.\n\nB: it persists across separate conversations, not just across resumes of one, which is why the developer noticed it at all.\n\nD: nothing is re-derived from git history each session; the notes were written by Claude during earlier sessions and read back at the start of later ones.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-6-61",
      "scenario": "",
      "domain": 3,
      "stem": "An agent has grown to 45 registered tools spanning six business domains. Tool-selection accuracy has dropped, latency has increased, and analysis shows a third of the tools have never been invoked in production. What should the architect do first?",
      "options": [
        "Write longer descriptions for all 45 tools so the model can distinguish them more reliably",
        "Upgrade to a more capable model that can handle a larger tool catalogue",
        "Require the model to list all 45 tools and justify its choice before every invocation",
        "Audit and remove unused or overlapping tools, and consider progressive discovery so only relevant tools are presented per request"
      ],
      "answer": 3,
      "explanation": "This is capability bloat. Removing dead and overlapping tools directly restores selection accuracy — fifteen never-invoked tools are pure distraction in every request — and progressive discovery keeps the per-request tool surface small as the catalogue keeps growing. The audit is first because it is the cheapest and it is where the evidence already points.\n\nA: adds context without reducing confusion. Longer descriptions for 45 tools means more tokens describing choices the model should never have been offered.\n\nB: treats the symptom at higher cost. A more capable model degrades more slowly with tool count but still degrades, and the fifteen dead tools remain dead.\n\nC: adds latency and tokens to every call while making the model reason over the same bloated catalogue it is already failing to navigate.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-6-62",
      "scenario": "",
      "domain": 2,
      "stem": "A pest-control franchise's technician assistant runs long multi-turn sessions. To manage context, the team compacts the conversation whenever it grows large. Technicians report that after a compaction the assistant becomes vague about specifics — treatment concentrations become \"the standard dilution\", service dates become \"recently\", and the property's square footage disappears entirely. Which two changes address this? (Choose TWO)",
      "options": [
        "Maintain a structured facts block — property ID, service dates, concentrations, treatment history, current status — injected into every prompt, outside the summarised history, so the values survive regardless of what compaction does to the narrative.",
        "Increase the output token limit so summaries have room to retain more detail.",
        "Trim verbose tool results to the fields the task needs at the point they enter the conversation, so the window fills more slowly and compaction is needed less often.",
        "Move to a model with a larger context window as the primary remedy, so compaction is rarely triggered.",
        "Instruct the model to re-derive any missing specifics from the conversation history when it needs them."
      ],
      "answer": [
        0,
        2
      ],
      "explanation": "Summarisation reliably degrades exactly what technicians are losing — numbers, dates and specifics become approximations — so the values must live outside the summarised narrative. A structured facts block re-sent in every prompt is authoritative regardless of what compaction does to the history. And trimming verbose tool results to the needed fields at ingestion means the window fills more slowly, so compaction runs less often in the first place. One protects the facts, the other reduces the frequency of the event that endangers them.\n\nB: a larger output limit changes how much the model can write. It does not affect what a summarisation pass preserves.\n\nD: a bigger window postpones compaction at higher cost per call and leaves long sessions with the same failure once they reach the new limit. Reasonable as a contributing measure, wrong as the primary remedy.\n\nE: instructing the model to re-derive missing specifics from history asks it to recover data that the summarisation removed. There is nothing to re-derive from.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-6-63",
      "scenario": "",
      "domain": 4,
      "stem": "A production assistant's quality has degraded intermittently over two weeks. Latency, model version, and prompts are unchanged. Which TWO data sources are most useful for diagnosing the cause? (Choose TWO)",
      "options": [
        "End-to-end traces of affected sessions, including retrieved context and tool inputs/outputs",
        "The total number of requests served per day",
        "The billing dashboard showing spend by model",
        "Analysis of the input distribution for drift (new query types, formats, or languages the system was not designed for)",
        "Uptime statistics for the API endpoint"
      ],
      "answer": [
        0,
        3
      ],
      "explanation": "With code, model, and prompts unchanged, the cause is almost certainly in what is flowing through the system. Traces show what it actually did in the failing sessions — including which document was retrieved and what the tools returned — and drift analysis shows whether the inputs have changed under it. Together they cover both halves of \"nothing changed, yet something did.\"\n\nB: this is volume — it does not explain a quality change. Serving more or fewer requests says nothing about whether the answers were right.\n\nC: this is spend, not quality. The billing dashboard would look identical whether the answers were correct or nonsense.\n\nE: this is availability, not quality. The endpoint being up is compatible with every response it served being wrong.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-6-64",
      "scenario": "",
      "domain": 3,
      "stem": "A cold-chain pharmaceutical courier's dispatch agent calls an MCP tool that queries a temperature-telemetry service. When the service is slow, the tool returns `isError: true` with the content `\"Operation failed\"`. The agent's behaviour after a failure is erratic: sometimes it retries immediately, sometimes it abandons the shipment check, sometimes it reports the shipment as compliant. What should change?",
      "options": [
        "Add exponential backoff inside the tool so transient slowness is absorbed before the agent ever sees an error.",
        "Return a structured error carrying the category (transient, validation, business, permission), whether it is retryable, a readable message, the query attempted, and any partial results — the agent's decision is arbitrary because the generic string gives it nothing to decide on.",
        "Increase log verbosity around the tool so the erratic behaviour can be traced and corrected in the prompt.",
        "Have the tool raise an exception instead, so the failure propagates to a single top-level handler."
      ],
      "answer": 1,
      "explanation": "The agent's behaviour is arbitrary because the error gives it nothing to decide on. `\"Operation failed\"` cannot distinguish a timeout worth retrying from a validation problem needing a changed request, a policy refusal that will never succeed, or a permission failure that needs escalation. A structured error carrying category, retryability, a readable message, what was attempted and any partial results turns each of those into a determined choice. Reporting the shipment compliant is the worst symptom, and it comes from the same root: nothing in the response distinguishes \"no problem found\" from \"could not check\".\n\nA: backoff inside the tool absorbs transient slowness and hides every other category behind the same opaque string. It also makes the tool's latency unpredictable to the caller.\n\nC: more log volume around a payload that carries no information produces more text and no more signal. This is the standard wrong answer to an observability problem: the fix is typed outcomes at the boundary, not verbosity.\n\nD: an exception collapses recovery to one top-level handler, which is further from a per-failure decision, not closer.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-6-65",
      "scenario": "",
      "domain": 1,
      "stem": "A cider mill wants Claude to draft tasting notes from a fixed set of laboratory measurements and a press-run record. The output is checked by a blender before publication, the inputs are always the same shape, and there is no branch in the work. The team proposes a routing workflow that hands unusual press runs to an agentic investigation loop, \"so we're covered either way\". What should the architect recommend?",
      "options": [
        "Build both paths and measure which is used more often before simplifying.",
        "Start with the agentic loop, which is the most flexible option and can be constrained later.",
        "Build the routing workflow but leave the agentic branch unimplemented for now.",
        "A single bounded call with the measurements and press record attached is the whole task: the output is verifiable and no branch depends on what the model decides. Reaching for a second pattern here defers the decision about what problem is being solved rather than solving it."
      ],
      "answer": 3,
      "explanation": "Walk the factors and nothing rules out the simplest pattern. The input shape is fixed, the output is verified by a blender before publication, and there is no branch whose direction depends on what the model decides — so a single bounded call with the measurements attached is the whole task. \"Covered either way\" is the tell: a second pattern is being added because the problem has not been decided, and that is a deferred decision rather than an applied pattern.\n\nA: builds and maintains two designs to discover something a look at the input shape already answers, and doubles the surface to be evaluated and governed.\n\nB: reaches for the highest-autonomy pattern for a task whose path is fully known. It buys non-determinism, open-ended runtime and an audit gap in exchange for flexibility that will never be used.\n\nC: a router with one real branch is a workflow with a redundant classifier in front of it, plus an unimplemented path that will be assumed to exist.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-6-66",
      "scenario": "",
      "domain": 5,
      "stem": "A medical-gas supplier's dispatch agent can release cylinders to sites. An engineer proposes a judge model that reads each proposed release and decides whether it is permitted under the site's contract and hazard classification. What is the correct assessment?",
      "options": [
        "Authorization must be deterministic so the decision can be proved and replayed on demand: an allowlist of permitted actions plus identity and scope checks. A judge model belongs on interpretive output screening, not on the decision to permit an action with a physical consequence.",
        "The judge model is acceptable provided its reasoning is logged with every decision.",
        "The judge model is acceptable provided two independent runs must agree before release.",
        "Move the judge to the input side so it screens the request rather than the action."
      ],
      "answer": 0,
      "explanation": "Authorization is the one control point where a model-based check is almost never right. The decision must be provable and replayable — a reviewer has to be able to establish that this caller was permitted to take this action in this context, months later — and a judge model gives you a probabilistic verdict that cannot be reconstructed. An allowlist of permitted actions plus identity and scope checks is auditable by construction. Judge models belong on output screening, where the question genuinely needs language understanding.\n\nB: logging the reasoning gives you a record of a probabilistic decision. It documents the gap rather than closing it, and a reviewer cannot replay it.\n\nC: two runs of an evadable check are still evadable, and correlated errors mean agreement is weaker evidence than it appears.\n\nD: screening the request decides whether it reaches the model. It does not decide whether the resulting action is permitted, which is a different question asked at a different point.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-6-67",
      "scenario": "",
      "domain": 3,
      "stem": "A parts-lookup assistant uses pure semantic (vector) retrieval. Users searching by exact part numbers such as \"KX-2481-B\" often receive results for similar but incorrect parts, while natural-language queries work well. Which retrieval strategy best resolves this?",
      "options": [
        "Pure keyword search across the whole catalogue, replacing semantic retrieval entirely",
        "A larger embedding model so part numbers embed more distinctly",
        "Instructing users to describe parts in natural language instead of using part numbers",
        "Hybrid retrieval combining keyword/exact matching with semantic search, weighted by query type"
      ],
      "answer": 3,
      "explanation": "Exact identifiers are where lexical matching wins and embeddings blur — \"KX-2481-B\" and \"KX-2481-D\" are near-identical in vector space and categorically different in the warehouse. Natural language is where semantic search wins. Hybrid retrieval matches the strategy to the query shape instead of forcing one mechanism onto both.\n\nA: breaks the natural-language queries that currently work. Trading one half of the traffic for the other is not a fix.\n\nB: marginally improves a fundamentally lexical problem. Embeddings encode similarity, and near-identical part numbers are genuinely similar as strings — that is the whole difficulty.\n\nC: pushes the system's failure onto users, and part numbers are the most precise input available; discouraging them discards information.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-6-68",
      "scenario": "",
      "domain": 4,
      "stem": "A team reports that their assistant \"hallucinates.\" Investigation shows the failures cluster on questions about a policy that changed last quarter. Which diagnosis fits?",
      "options": [
        "Prompt failure — the instructions are underspecified.",
        "Model mismatch — the tier is too low.",
        "Knowledge-boundary failure — the model is answering from training data instead of an authoritative current source.",
        "Context-window overflow."
      ],
      "answer": 2,
      "explanation": "Failures clustering on a policy that changed last quarter is the signature of a knowledge-boundary failure: the model is answering from training data rather than from an authoritative current source. The fix is retrieval or a tool call, not prompt tuning.\n\nA: underspecification produces diffuse failures, not ones clustered on a single recently-changed topic.\n\nB: a tier upgrade does not make training data current.\n\nD: overflow presents as truncation, not confident staleness.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-6-69",
      "scenario": "",
      "domain": 1,
      "stem": "Serrano Health is architecting a Claude-based prior-authorization solution. The CFO's success criterion is cost per case; the chief medical officer's (CMO's) is a hard service-level target of p95 turnaround under 15 minutes. The architecture must credibly serve both pillars in the value case presented to the board. Which TWO architecture decisions most directly serve these two pillars? (Choose TWO)",
      "options": [
        "Tier the model selection: route routine authorization requests to a faster, cheaper model and escalate only complex cases to the most capable model.",
        "Standardize on the most capable model for each case to maximize clinical accuracy on determinations, accepting the higher spend as the price of quality.",
        "Batch incoming authorization requests for overnight processing to obtain the lowest available per-token pricing on the full case volume.",
        "Design asynchronous processing with queue-depth and per-stage latency monitoring alerted against the 15-minute p95 target.",
        "Add a second full Claude review pass on each case to catch errors before determinations are released to clinicians and members."
      ],
      "answer": [
        0,
        3
      ],
      "explanation": "A — Routing by case complexity attacks cost per case directly while keeping the fast path fast, serving both the CFO's and CMO's criteria at once. D — An SLA is only credible if the architecture measures and alerts against it continuously; queue and stage-latency instrumentation is what turns the 15-minute p95 from a hope into an operated commitment.\n\nB: Uniform top-tier model spend maximizes exactly the metric the CFO is accountable for, paying premium rates on the routine majority that does not need it.\n\nC: Overnight batching optimizes unit cost by sacrificing the latency SLA entirely; a 15-minute p95 is architecturally incompatible with day-scale batch windows.\n\nE: A universal second pass roughly doubles cost and adds latency to each case, degrading both pillars for an accuracy gain better achieved by selective escalation.\n\nThe principle. When stakeholders hold different value pillars, look for architecture decisions that serve both simultaneously (complexity-based routing) and for the instrumentation that makes an SLA an engineered property rather than an aspiration. Decisions that maximize one pillar by sacrificing the other, like overnight batching or universal premium-model use, fail the combined value case.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-6-70",
      "scenario": "",
      "domain": 4,
      "stem": "For each of the following scenarios, identify the system issue present. Choices may be used more than once.\n\nScenario 2 of 5: An assistant instructed to \"respond concisely\" returns three-paragraph answers because the system prompt also contains conflicting instructions to \"explain your reasoning in detail.\"",
      "options": [
        "prompt failure",
        "hallucination",
        "model mismatch"
      ],
      "answer": 0,
      "explanation": "1 → model mismatch · 2 → prompt failure · 3 → hallucination · 4 → model mismatch · 5 → hallucination Scenarios 1 and 4 are capability gaps between the chosen model and the task — mismatch. Note the tell in each: performance is fine on the easy version of the task and the prompt is not at fault, so the model is the variable. Scenario 2 is a self-contradicting instruction set, so the prompt is the defect. Scenarios 3 and 5 are confident fabrications ungrounded in the source data or the tool result — hallucination, and in 5 specifically the failure to say \"not found\" when the tool said exactly that.",
      "sources": []
    }
  ]
};
