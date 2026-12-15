// Claude Certified Architect – Professional · Suraj Adsul mock 9
// Source: Suraj Adsul (ccarp-practice-exams), https://github.com/SurajAdsul/ccarp-practice-exams (unofficial practice material)
window.EXAM_DATA = {
  "id": "architect-professional/surajadsul-9",
  "name": "Suraj Adsul mock 9",
  "kind": "mock",
  "title": "Claude Certified Architect – Professional",
  "subtitle": "Suraj Adsul mock 9 · 70 questions",
  "timeLimitSec": 7200,
  "passScaled": 720,
  "note": "Unofficial CCAR-P practice by Suraj Adsul (ccarp-practice-exams): 70 questions in 120 minutes, like the real exam, weighted by the exam guide's domains. 5 are multiple response: the question says how many answers to select, and it scores only when every pick is right.",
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
      "id": "architect-professional-surajadsul-9-1",
      "scenario": "",
      "domain": 6,
      "stem": "A geotechnical drilling contractor's operations director has approved a Claude system that classifies borehole logs. In the design review the director asks for \"the accuracy figure we can put in the client contract,\" and is visibly unhappy to be told the system is 94% accurate on the evaluation set. \"Our lab is either right or it's wrong. I can't sell 94%.\" What is the most effective way to close this gap?",
      "options": [
        "Reframe the commitment: what is contracted is not a single accuracy number but the end-to-end outcome, which includes what happens to the residual errors. Show the accuracy broken down by log type, the review route every low-confidence or high-impact classification takes, and the correction turnaround — so the director is selling a process with a known error-handling path rather than a probability.",
        "Re-run the evaluation on a larger set until the figure reaches a number the director finds acceptable.",
        "Remove the accuracy figure from all client-facing material and describe the system qualitatively instead.",
        "Explain that all machine learning systems are probabilistic and that the director's expectation of determinism is simply mistaken."
      ],
      "answer": 0,
      "explanation": "The gap is not arithmetic, it is what is being committed to. A stakeholder who runs a laboratory hears \"94%\" as an admission that six logs in a hundred are simply wrong with no recourse. Reframing the commitment around the end-to-end outcome — accuracy segmented by log type, the review route that low-confidence and high-impact classifications take, and the turnaround for corrections — lets the director contract for a process with a known error-handling path. That is both more honest and more sellable than a bare probability.\n\nB: enlarging the evaluation set until the number looks better is measurement theatre; it changes the estimate's precision, not the system's behaviour, and invites a commitment the system cannot keep.\n\nC: removing the figure hides the very information the client needs, and it will surface anyway the first time a classification is disputed.\n\nD: correct on the facts and useless as communication. Telling a sponsor their expectation is mistaken does not give them anything to put in a contract.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-9-2",
      "scenario": "",
      "domain": 6,
      "stem": "An agricultural show society is recording the decision to build its entry assistant as a retrieval-based system rather than a fine-tuned model. Which content most determines whether the record is still useful a year later, when the person who wrote it has left?",
      "options": [
        "A detailed description of the retrieval implementation as it was built.",
        "The alternatives that were considered with the specific reason each was rejected, together with the conditions that would make a rejected option the better one — the change in cost, volume, or accuracy that should trigger a revisit.",
        "The names of everyone who attended the decision meeting and the date it was taken.",
        "The accuracy and cost figures the chosen option achieved during the pilot."
      ],
      "answer": 1,
      "explanation": "What ages badly in a decision record is not what was decided but why the alternatives lost. A year on, the reader's real question is whether the rejection still holds — and they can only answer it if the record says what was rejected, on what grounds, and what would have to change for the answer to flip. Recording the revisit conditions turns a historical note into a live decision. A documents the implementation, which the code already documents and which will have drifted. C is provenance metadata that supports no judgement. D is evidence for the decision as taken and says nothing about what was given up. Grounded in the course notes (M4 Tradeoffs, Documentation); exam-02 tested \"decision record with reversal triggers\", this tests why.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-9-3",
      "scenario": "",
      "domain": 6,
      "stem": "A toy manufacturer's sponsor takes the closing outcome document to their CFO to justify expanding the warranty-claims assistant. The document records request volume, median and p95 latency, and error rate. The CFO asks what the deployment changed for the business and the sponsor cannot answer. Which two fields would have made the document usable? (Choose TWO)",
      "options": [
        "Per-request cost and the model tier used at each pipeline step.",
        "The business metric as it stood before deployment and the same metric afterwards, measured on the identical definition — here, claim resolution time.",
        "A list of the features shipped during the engagement.",
        "The control that makes the before-and-after comparison auditable rather than asserted, together with the named owner of ongoing measurement.",
        "A breakdown of eval scores by claim category."
      ],
      "answer": [
        1,
        3
      ],
      "explanation": "Volume, latency and error rate are real and they measure that the system runs, which is not the question a CFO asks. The outcome document has to carry the business metric before deployment and the same metric after, measured on an identical definition — without the before number there is no story — and the control that makes the comparison auditable rather than asserted, together with the owner of ongoing measurement. Without the control, the after number is a claim.\n\nA: per-request cost and tier are inputs to the run-cost side of the value calculation. They are not the business outcome, and the CFO's question survives them unanswered.\n\nC: a feature list describes activity. It is the least convertible of all these into a number a budget holder can defend.\n\nE: eval scores by claim category are exactly the right instrument for a different question: whether quality is uniform across segments. They are not a business outcome.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-9-4",
      "scenario": "",
      "domain": 1,
      "stem": "A partner request contains four steps: read an incident report, classify its severity against the partner's published severity matrix, retrieve the affected asset's maintenance history, and draft a customer notification. Which two steps should Claude own?",
      "options": [
        "Read the incident report and draft the notification.",
        "Classify severity and retrieve maintenance history.",
        "All four, with a human approving the final send.",
        "Read the incident report and classify severity."
      ],
      "answer": 0,
      "explanation": "Reading the report is language work; drafting the notification is language work. Classifying against the partner's published severity matrix is rule application that belongs to the existing system, and retrieving maintenance history is a lookup against a system of record.\n\nB: both of these belong to existing systems.\n\nC: over-assigning to Claude with a human at the end is the classic decomposition failure; the human approval does not repair a misassigned rule.\n\nD: classification against a maintained matrix should not be probabilistic.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-9-5",
      "scenario": "",
      "domain": 6,
      "stem": "A sailmaker's supplier-review deliverable is generated as continuous prose. It contains a three-year cost comparison across five suppliers, a chronology of delivery failures, a set of technical findings about cloth specifications, and a narrative assessment of each relationship. The commercial lead says the document is thorough and unusable — extracting the cost comparison means reading four paragraphs and doing arithmetic. What should change?",
      "options": [
        "Add a summary table at the top of the document repeating the key figures.",
        "Shorten the document, since the volume of prose is what makes it hard to use.",
        "Render each part according to its content type — the cost comparison as a table, the delivery failures in chronological order, the technical findings as a structured list, the relationship assessment as prose — because form is part of whether a deliverable communicates.",
        "Split the document into four separate deliverables, one per content type."
      ],
      "answer": 2,
      "explanation": "Form is part of whether a deliverable communicates, and this document forces four content types through one. Match rendering to type: the cost comparison as a table, the delivery failures in chronological order, the technical findings as a structured list, the relationship assessment as prose. \"Thorough and unusable\" is the exact diagnosis — the content is present and the presentation prevents use.\n\nA: a summary table at the top helps the cost comparison and leaves the chronology and the technical findings buried in prose. It also duplicates figures, creating a consistency risk.\n\nB: length is not the problem. A shorter document that still flattens a five-supplier cost matrix into paragraphs is equally unusable.\n\nD: four separate deliverables fragments a supplier review whose value is in reading the cost, reliability and technical picture together.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-9-6",
      "scenario": "",
      "domain": 6,
      "stem": "For each activity, identify the lifecycle phase in which it primarily belongs. Choices may be used more than once.\n\nScenario 3 of 5: Walking the client's engineers through the runbooks and transferring operational ownership.",
      "options": [
        "discovery",
        "design",
        "handoff",
        "monitoring and iteration"
      ],
      "answer": 2,
      "explanation": "1 → discovery · 2 → design · 3 → handoff · 4 → monitoring and iteration · 5 → discovery Activities 1 and 5 establish the problem and its success definition, which is discovery — note that agreeing how success will be measured belongs here, before any design commits to meeting it. Activity 2 makes architectural choices against agreed requirements: design. Activity 3 transfers operational ownership: handoff. Activity 4 uses production evidence to drive the next improvement cycle: monitoring and iteration.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-9-7",
      "scenario": "",
      "domain": 6,
      "stem": "An organic fertiliser producer is receiving the multi-agent research system its partner built, and its own team will maintain it. Which two items are most essential in the hand-over package? (Choose TWO)",
      "options": [
        "A recorded walkthrough of the system running end to end on a representative task.",
        "The contracts between components — each subagent's input and output schema, the tool inventory with its scopes and permissions, and the error taxonomy with what each failure means and who handles it.",
        "The prompt files annotated inline, explaining the intent of each instruction.",
        "Model and pricing details as of hand-over, so the team can project running cost.",
        "The evaluation set with instructions to run it and the current baseline scores, so the team can tell whether a change made things better or worse."
      ],
      "answer": [
        1,
        4
      ],
      "explanation": "A receiving team needs to know what it must not break and how to tell whether it did. The component contracts — per-subagent input and output schemas, the tool inventory with scopes and permissions, the error taxonomy and its ownership — define the invariants; the evaluation set with baseline scores and instructions to run it makes any change verifiable.\n\nA: useful onboarding material that documents behaviour rather than contracts, and it goes stale with the first change they make.\n\nC: the annotated prompts are the implementation, which is exactly what they will be modifying. Comments explain today's instructions; they do not tell you what a change is allowed to affect.\n\nD: dates immediately, and it is a projection rather than something needed to operate or safely modify the system.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-9-8",
      "scenario": "",
      "domain": 1,
      "stem": "Nordbank Wealth generates quarterly suitability letters for 30,000 clients: fetch portfolio data, apply a fixed set of disclosure rules, and render the letter in a regulator-approved format. The steps are identical for every client, and auditors must be able to trace exactly what happened at each stage. Which architectural pattern best fits?",
      "options": [
        "An autonomous agent with tool access that decides at runtime which data to fetch and how to compose each letter.",
        "A single comprehensive prompt containing the portfolio data, the disclosure rules, and formatting instructions in one Claude call.",
        "A prompt-chained workflow with fixed, ordered steps and validation checkpoints between each stage of the letter pipeline.",
        "A multi-agent system where specialist agents for data, compliance, and drafting negotiate the final letter."
      ],
      "answer": 2,
      "explanation": "Fixed steps with inter-stage checkpoints match a fully predictable process, and each stage's inputs and outputs create the audit trail regulators require.\n\nA: Agent autonomy adds run-to-run variability and cost precisely where the process demands determinism and auditability, buying flexibility the task never uses.\n\nB: A single monolithic call works at small scale but gives auditors no intermediate artifacts and makes one failure mode indistinguishable from another.\n\nD: Multiple negotiating agents maximize coordination overhead and nondeterminism for a task with zero runtime ambiguity to resolve.\n\nThe principle. Pattern selection follows task predictability: when the steps are known in advance and identical every run, a structured workflow beats agentic autonomy on cost, latency, reliability, and auditability. Reserve agents for problems whose path cannot be predetermined.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-9-9",
      "scenario": "",
      "domain": 6,
      "stem": "A waste-management deployment's cost per interaction crosses the envelope agreed in discovery. Investigation shows usage is legitimate, the driver is a genuine increase in service requests, and volume is forecast to keep rising. What does the feedback loop require the architect to do?",
      "options": [
        "Downgrade the model tier on the affected step to bring cost back inside the envelope.",
        "Cap usage at the volume the envelope was set for until the next budget cycle.",
        "Absorb the overage, since the driver is legitimate business growth rather than a defect.",
        "Identify the driver, then bring a tradeoff to the stakeholder, because the budget itself may need revisiting — and that decision belongs to the sponsor rather than to a silent architectural change."
      ],
      "answer": 3,
      "explanation": "The governance table maps the cost signal to a trigger and to an architect's action: identify the driver, then bring a trade-off to the stakeholder if the budget itself needs revisiting. Here the driver is legitimate growth, which means the envelope agreed in discovery no longer describes the business — and resetting it is the sponsor's decision, not an architectural change made quietly inside the deployment.\n\nA: a silent tier downgrade changes system behaviour to protect a number the sponsor set, without telling them, and without an eval showing quality holds.\n\nB: capping usage throttles legitimate business volume to fit a budget that was drawn before that volume existed.\n\nC: absorbing the overage removes the signal from the loop entirely, and the conversation happens later, with a larger number and less goodwill.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-9-10",
      "scenario": "",
      "domain": 6,
      "stem": "A chimney sweep franchise is about to sign an SLA for its booking assistant. The proposed terms are p95 latency under two seconds, 99.5% availability and an eval quality score above 0.90. Asked where the numbers come from, the team says they \"sound about right for a system like this\". What should the architect insist on?",
      "options": [
        "The numbers are reasonable industry defaults and can be adopted as they stand.",
        "Benchmark a competitor's booking assistant and set the thresholds to match.",
        "Adopt the numbers now and revisit them after ninety days of production data.",
        "Each threshold must trace to something tangible — latency to the user-experience expectation captured in discovery, availability to how critical the deployment is to the business, quality to the eval results and acceptance criteria already agreed — because a threshold that traces to nothing cannot be defended the first time it is breached."
      ],
      "answer": 3,
      "explanation": "An SLA commits the team to a measurement, a breach definition and a consequence, and the threshold is the part that has to be defensible. Each one traces to something tangible: latency to the user-experience expectation captured in discovery, availability to how critical the deployment is to the business, quality to the eval results and acceptance criteria already agreed. A number that traces to nothing cannot be defended the first time it is breached, and cannot be renegotiated on any principled basis either.\n\nA: \"reasonable defaults\" is the same untraceable number with a more confident label. It commits the team contractually to a figure nobody chose for a reason.\n\nB: a competitor's threshold encodes their users' expectations and their business criticality, neither of which has been established here.\n\nC: signs the commitment first and looks for the justification later, which is the wrong order for a contractual term. Production data should inform the threshold before it is agreed.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-9-11",
      "scenario": "",
      "domain": 1,
      "stem": "A logistics partner asks for an assistant that \"reads a delivery exception, decides the SLA credit owed, looks up the customer's contract tier, and emails the account manager.\" The SLA credit amount is defined in a rules table the partner's billing team maintains and audits quarterly. Applying decomposition, which assignment is correct for deciding the SLA credit?",
      "options": [
        "Claude, because interpreting an exception narrative is language work.",
        "A human, because any customer-facing credit is a judgment call.",
        "Claude with a confidence threshold, escalating to a human below the threshold.",
        "An existing system, because the credit is a deterministic rule the partner already maintains."
      ],
      "answer": 3,
      "explanation": "The SLA credit is a deterministic rule the partner already defines, maintains, and audits. Routing it to Claude introduces a knowledge-boundary limitation for no benefit: the rules table changes and the model has no reliable way to know when its understanding went stale. Claude calls the rules engine; the existing system decides.\n\nA: reading the exception narrative is language work, but deciding the credit is rule application. The step boundary is the point of the exercise.\n\nB: a human is the right owner for judgment calls and exceptions, not for a rule the organisation has already encoded and audits.\n\nC: a confidence threshold on a deterministic rule is a false comfort. The model can be confidently wrong; the rules table is simply correct.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-9-12",
      "scenario": "",
      "domain": 2,
      "stem": "A national museum's cataloguing assistant runs about 40 times a day with a 900-token fixed instruction block and a large per-item description. The team proposes prompt caching to cut cost. What should the architect say?",
      "options": [
        "Enable it; caching always reduces cost when a fixed block exists.",
        "At this call frequency and prefix size the cache write may cost more than it saves — the economics depend on how large the stable prefix is and how often it is reused within the cache lifetime, so model it before enabling.",
        "Caching is unavailable for workloads under 1,000 requests per day.",
        "Move the per-item description ahead of the instruction block so the prefix changes less often."
      ],
      "answer": 1,
      "explanation": "Caching is a design decision, not a default. The write has its own cost, and the savings depend on how large the stable prefix is and how often it is reused inside the cache lifetime. A 900-token prefix at roughly 40 calls a day may never amortise the writes — model it before switching it on.\n\nA: \"always reduces cost\" is the belief this scenario exists to correct.\n\nC: there is no volume floor on the feature. The constraint is economic, not a product limit.\n\nD: this is backwards, and it is the classic cache-miss cause: dynamic content ahead of the fixed block changes the prefix on every request, so the cache never hits at all.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-9-13",
      "scenario": "",
      "domain": 6,
      "stem": "During discovery, a client's executive sponsor insists the AI solution must be \"100% accurate\" before launch. As the architect, what is the most effective response?",
      "options": [
        "Agree to the requirement and add extended testing phases until accuracy reaches 100%",
        "Explain that LLM systems are probabilistic, then work with the sponsor to define measurable acceptance criteria and an error-handling strategy aligned to business risk",
        "Decline the engagement, since the requirement cannot be met",
        "Propose a smaller model to reduce the risk of errors"
      ],
      "answer": 1,
      "explanation": "The architect's job is to convert an unachievable absolute into an achievable agreement: explain the probabilistic nature of the system, then replace \"100%\" with measurable acceptance criteria and an error-handling strategy proportionate to business risk. The sponsor's underlying concern — that errors will be costly — is legitimate and is what the error-handling strategy actually answers.\n\nA: commits to the impossible. No amount of extended testing reaches 100% on a probabilistic system, so this defers the confrontation to the moment the deadline arrives.\n\nC: walks away from a solvable conversation. The requirement is a misunderstanding, not an impasse.\n\nD: changes the error rate — in the wrong direction — rather than the expectation, and leaves the 100% requirement formally in place.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-9-14",
      "scenario": "",
      "domain": 2,
      "stem": "A partner wants a single reusable asset that encodes their document formatting conventions so Claude applies them consistently across several products, with versioning. Which packaging option fits?",
      "options": [
        "A longer system prompt copied into each product.",
        "A few-shot example block appended to each request.",
        "A fine-tuned model.",
        "A Skill — a versioned, reusable unit loaded when relevant."
      ],
      "answer": 3,
      "explanation": "A Skill is the versioned, reusable unit — packaged once, loaded when relevant, shared across products. That is exactly the described requirement.\n\nA: copying a prompt into each product guarantees divergence and gives no versioning.\n\nB: few-shot blocks are per-request content, not a managed asset.\n\nC: fine-tuning is the wrong tool for encoding formatting conventions, and prompting should be exhausted first.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-9-15",
      "scenario": "",
      "domain": 6,
      "stem": "A desalination plant's operations assistant is a monolith the team wants split into services. The work touches dozens of files and turns on decisions about service boundaries and module dependencies. Which approach should the architect take?",
      "options": [
        "Begin making incremental changes, letting the natural service boundaries emerge from the code as work proceeds.",
        "Begin implementing from a detailed upfront instruction that specifies the structure of each service.",
        "Explore and plan first — map the dependencies, propose boundaries with their trade-offs, and agree them before any code moves.",
        "Begin implementing and switch to planning if the work turns out to be more complicated than expected."
      ],
      "answer": 2,
      "explanation": "The expensive decisions in a monolith split are the boundaries, and they are cheapest to change before any code moves. Exploring the dependencies, proposing boundaries with their trade-offs, and agreeing them first is what makes the subsequent execution mechanical — this is what planning before execution is for.\n\nA: discovers boundaries by paying for the wrong ones. Migrations half-completed along a boundary you then abandon are the most expensive state to be in.\n\nB: presumes the answer the exploration was supposed to produce, and commits the team to it in the form of an instruction nobody has tested against the dependency graph.\n\nD: inverts the cost curve: complexity in this work reveals itself after changes are spread across dozens of files, which is the point at which planning is least useful and most expensive.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-9-16",
      "scenario": "",
      "domain": 6,
      "stem": "A dairy cooperative's demand-forecasting assistant was handed over eight months ago with a full architecture package. Nobody was named as its owner and no review cadence was set. Members began noticing degraded forecasts around month five; the cooperative learned of it in month seven, from a complaint. What was missing from the design?",
      "options": [
        "A named owner, a stated review cadence, and defined conditions that trigger re-evaluation — established when the system was designed, so drift is detected by an operating process rather than by a complaint.",
        "A model-drift detector comparing forecast accuracy against realised demand.",
        "A support contract with the implementing partner covering the post-handover period.",
        "A member feedback channel making it easier to report forecast problems."
      ],
      "answer": 0,
      "explanation": "The handover package covered design and said nothing about operation, so there was no owner, no review cadence, and no defined trigger for re-evaluation — which is why a month-five degradation surfaced in month seven through a complaint. Those three things are design-time decisions: naming who is accountable, how often the system is reviewed, and what conditions force a re-look means drift is caught by an operating process rather than by a member noticing.\n\nB: a drift detector is exactly the kind of control the design should include, and on its own it produces an alert with no named recipient and no cadence for acting on it. Ownership is what makes the detector effective.\n\nC: a support contract buys someone to call once a problem is known. It does not establish who notices.\n\nD: an easier feedback channel improves the path that already found the problem — two months late. It optimises detection-by-complaint rather than replacing it.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-9-17",
      "scenario": "",
      "domain": 3,
      "stem": "A SaaS provider serves 40 school districts from one Claude integration using a single API key. When one district's start-of-term spike trips the organisation-level rate limit, every district is affected and the team cannot attribute the load to its source. What is the correct architectural change?",
      "options": [
        "Raise the organisation-level rate limit and monitor for further spikes.",
        "Queue all requests through a single worker so bursts are smoothed out.",
        "Isolate tenants so usage is attributable and bounded — scope keys per workspace with per-workspace spend and rate limits, grouping tenants where the count runs high.",
        "Move the highest-volume district onto a different model tier."
      ],
      "answer": 2,
      "explanation": "A multi-tenant system on one shared key has no way to attribute a limit breach to the tenant that caused it, and no way to bound one tenant's spend. The architectural answer is tenant isolation with keys scoped to a workspace, each carrying its own spend and rate limits. Workspace counts are capped per organisation, so group tenants where the number runs high rather than assuming one workspace per tenant scales indefinitely.\n\nA: a higher ceiling moves the breach later and still leaves every district absorbing the impact with no attribution.\n\nB: smoothing bursts adds latency for everyone and still shares one budget and one limit.\n\nD: a different model tier changes cost and speed, not isolation or attribution.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-9-18",
      "scenario": "",
      "domain": 6,
      "stem": "A heraldry registry's finance director has approved a Claude-based research assistant on the basis of a unit-cost figure measured during a 200-request pilot. Rollout will take the service to roughly 60,000 requests per month, and the director's forecast simply multiplies the pilot figure by 300. The architect knows the production design will add prompt caching over a large shared prefix, move the overnight bulk classification to the Batches API, and route simple lookups to a smaller model tier. What should the architect communicate, and why does it matter?",
      "options": [
        "Nothing yet — the forecast is conservative, so any deviation will be favourable and can be reported after the fact.",
        "That the pilot figure is unreliable because 200 requests is too small a sample, and that a larger pilot should be run before any forecast is given.",
        "That unit cost is the wrong metric entirely and the director should be tracked on total spend against budget instead.",
        "That cost does not scale linearly from the pilot: caching, batching, and tier routing are step changes whose benefit depends on volume and on how often the shared prefix repeats, so the pilot's per-request figure is the wrong basis. Give the director a forecast built from the production design with the assumptions stated — cache hit rate, batch share, tier mix — and the point at which each stops holding, so a variance later reads as a named assumption breaking rather than as a surprise."
      ],
      "answer": 3,
      "explanation": "The pilot's per-request figure is the wrong basis for a 300× extrapolation because the production design changes the cost structure rather than just the volume. Caching only pays once a prefix actually repeats across requests; batching applies only to the deferrable share; tier routing depends on the mix of simple and hard traffic. Each is a step change with a threshold, so the honest deliverable is a forecast built from the production design with its assumptions named — expected cache hit rate, batch share, tier mix — and the conditions under which each stops holding. That way a later variance reads as a stated assumption breaking rather than as a surprise.\n\nA: a forecast the architect knows to be built on the wrong model is not conservative, it is unexamined; and the direction of the error is not guaranteed either, since a low cache hit rate would push cost the other way.\n\nB: sample size is a secondary concern. Even a perfectly measured pilot figure would extrapolate wrongly, because the production architecture is not the pilot architecture.\n\nC: total spend against budget is a useful control but not a substitute for a unit-cost model; without one, the director cannot tell whether an overrun is volume or design.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-9-19",
      "scenario": "",
      "domain": 6,
      "stem": "A golf-club management group's support agent still scores 91% on the evaluation set built at launch fourteen months ago, but member complaints have been rising for two months. In that period the club launched new membership tiers and a booking app, and the traffic mix and phrasing have shifted. What should the architect do?",
      "options": [
        "Investigate the complaints individually and fix the cases they reveal.",
        "Re-baseline the evaluation set on a schedule: resample from recent production traffic, add the categories and failure modes seen since launch, retire cases that no longer represent traffic, keep a stable core for comparability, and re-run the baseline.",
        "Add every complaint to the evaluation set as a new case, so the set grows toward the real failure distribution.",
        "Increase the size of the evaluation set so it covers more of the input space."
      ],
      "answer": 1,
      "explanation": "An evaluation set is a sample of a distribution that moves, so a stable score against a stale sample is a measurement failure rather than good news. Re-baselining on a schedule — resample recent traffic, add new categories and observed failure modes, retire unrepresentative cases, keep a stable core for comparability, re-run the baseline — restores the link between the score and reality.\n\nA: fixes instances without restoring measurement, so the next shift in the traffic mix produces the same silent divergence.\n\nC: turns the set into a complaint log, biased toward cases that generate complaints and unrepresentative of volume, and comparability with the launch baseline is lost anyway.\n\nD: grows a sample of the old distribution. More cases from fourteen months ago do not cover membership tiers that did not exist then.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-9-20",
      "scenario": "",
      "domain": 6,
      "stem": "A pharmaceutical deployment's governance table maps eval-score, latency, and cost signals to review triggers. A compliance lead asks what happens if none of those thresholds is crossed for an entire quarter. What is the correct answer?",
      "options": [
        "No review is required; thresholds exist precisely so that attention is not wasted.",
        "Some reviews are calendar-driven rather than metric-driven — a scheduled output audit against the documentation standard and a scheduled residency confirmation fire regardless of whether any threshold moved.",
        "The thresholds should be tightened until something triggers.",
        "The compliance lead should schedule an ad-hoc review whenever they feel one is warranted."
      ],
      "answer": 1,
      "explanation": "In regulated deployments some reviews fire on the calendar rather than on a metric. A scheduled output audit against the documentation standard and a scheduled data-residency confirmation happen regardless of whether any threshold moved, and they are design-time obligations rather than tasks bolted on later. The residency failure in the course's own case study happened exactly this way: a correct control at design time, silently false in production, with nothing watching.\n\nA: this is the assumption the checkpoint exists to defeat. A control can stop operating without any metric moving.\n\nC: tightening thresholds until something fires manufactures noise and still does not produce the scheduled evidence a reviewer will ask for.\n\nD: an ad-hoc review at someone's discretion is not a governance rule, and it produces no schedule a reviewer can inspect.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-9-21",
      "scenario": "",
      "domain": 6,
      "stem": "A commercial dive company chose a coordinator-with-subagents architecture over a single agent eighteen months ago. A new engineering lead asks why: running cost is 2.2 times a single-agent estimate, and nobody can say what would justify going back. What was missing?",
      "options": [
        "Full documentation of the current architecture, so at least the design as built is understood.",
        "A decision record: the problem, the options considered, why this one was chosen, the constraints and assumptions it rests on, and the conditions that would reverse it — such as the parallel strands collapsing into a sequence, or the cost premium exceeding the latency benefit it buys.",
        "A fresh comparison run now, adopting whichever architecture is cheaper on current traffic.",
        "A briefing for the new lead explaining the original reasoning, with the outcome of that discussion recorded."
      ],
      "answer": 1,
      "explanation": "A decision record carries what the architecture itself cannot: the problem, the options considered, the reasoning, the assumptions and constraints it rests on, and the conditions that would reverse it. The reversal triggers are the part being missed here — without them, \"is 2.2× still justified?\" has no answer except someone's memory.\n\nA: documents what exists, not why it was chosen or what would change the choice. The new lead's question stays unanswered.\n\nC: re-decides without recovering the original constraints, which may still hold, and produces another undocumented outcome for the next lead to query.\n\nD: transfers the reasoning into one more person's memory, which is how it was lost the first time.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-9-22",
      "scenario": "",
      "domain": 6,
      "stem": "A rice mill's grading-report assistant works reliably on reports up to about twenty pages. Beyond that, extraction accuracy on the moisture and breakage fields falls sharply. Roughly 8% of reports exceed twenty pages. What is the correct feasibility verdict and how should it be recorded?",
      "options": [
        "Not feasible: an architecture that fails on part of the input distribution cannot be signed off.",
        "Feasible as scoped, with the page limit noted in the design document for the build team.",
        "Feasible with constraints: the page threshold is part of the architecture, so it goes into the statement of work together with the failure mode it produces when violated, not into an internal design note.",
        "Feasible as scoped; a chunking strategy can be added later if long reports become common."
      ],
      "answer": 2,
      "explanation": "The verdict is feasible with constraints, and the constraint is part of the architecture, not a footnote to it. A boundary condition that lives in an internal design note is invisible to the business owner who signs the scope and to the operations team that will meet the 8% of reports that exceed the threshold. It goes into the statement of work with the failure mode named, so both parties know what the system is built to handle and what happens when the boundary is crossed.\n\nA: a bounded failure mode affecting 8% of inputs is a constraint to document, not a disqualifier. \"Not feasible\" is reserved for a limitation that cannot be compensated for within the scope and budget.\n\nB: the verdict is right and the record is wrong. A constraint the business owner never agreed to is one that surfaces as a defect in production.\n\nD: defers the design decision and states a feasibility verdict that assumes the deferred work will be done. It is also the \"feasible as scoped\" verdict applied to a system that is not.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-9-23",
      "scenario": "",
      "domain": 6,
      "stem": "A driving-school group's expansion analysis draws on two sources for learner pass rates in a target region. A regulator's dataset reports 47%; an industry association's survey reports 39%. The synthesis agent reports 47%, selecting the regulator as the more authoritative source. What should it have done?",
      "options": [
        "Report the average of the two figures, noting the range.",
        "Report the more conservative figure, since an expansion decision should not rest on the optimistic end.",
        "Preserve both values with their source, date and methodology, flag that they conflict, and pass the reconciliation to the decision-maker — silently choosing one manufactures confidence the evidence does not support, and the reader cannot tell a choice was made.",
        "Withhold the pass-rate figure entirely until the discrepancy is resolved with the two sources."
      ],
      "answer": 2,
      "explanation": "Two sources disagree, and the correct handling is to preserve both with source, date and methodology, flag the conflict, and pass reconciliation to the decision-maker. Methodology is why: a regulator's administrative dataset and an association survey measure different populations by different means, and that difference is more informative than either number. Silently selecting one manufactures confidence the evidence does not support, and the reader cannot tell that a choice was made at all.\n\nA: averaging two figures produced by different methodologies yields a number that neither source supports and that describes nothing.\n\nB: choosing the conservative figure is a defensible decision and it is the decision-maker's to take, made with both figures visible. Made silently in synthesis, it hides the range.\n\nD: withholding the figure until the discrepancy is resolved may block the analysis indefinitely, and the disagreement is itself a finding worth reporting.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-9-24",
      "scenario": "",
      "domain": 6,
      "stem": "A community energy co-operative's board rejected the architect's recommendation. The architect had presented: a preferred option, its accuracy and cost figures, and a statement that it was \"the industry standard approach.\" The board's objection was that they could not tell what they were giving up. Which two failures does this identify? (Choose TWO)",
      "options": [
        "The alternatives and what each would have bought were not presented, so the board had no basis for judging the recommendation against anything.",
        "The recommendation was too technical for a board audience.",
        "The trade-off was not stated in the board's terms — what the preferred option costs them in the dimensions they care about, not only in the dimensions where it wins.",
        "The accuracy figure should have been omitted, since a board cannot interpret it.",
        "An appeal to industry standard practice is not evidence and should never be used."
      ],
      "answer": [
        0,
        2
      ],
      "explanation": "The board's objection was precisely that it could not see what it was giving up, and two things caused that. A: with no alternatives presented, the recommendation is unanchored — a board cannot approve a choice when it has not been shown a choice. C: the trade-off was stated only where the preferred option wins; what it costs in the dimensions the board cares about — lead time, dependency, ongoing spend — was absent. B is a plausible diagnosis that the objection contradicts: the board understood the material well enough to identify what was missing. D would remove evidence. E is overstated — industry practice is legitimate supporting context, it just cannot substitute for a trade-off. Grounded in the course notes (M4 Tradeoffs, objection categories).",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-9-25",
      "scenario": "",
      "domain": 1,
      "stem": "A beekeeping cooperative's document-analysis subagent fails on a predictable set of PDFs: some have corrupted sections that raise parser exceptions, some are password-protected, and the parser occasionally hangs on very large files. Any exception terminates the subagent and returns a bare error to the coordinator, which must then decide whether to retry, skip, or fail the run. The coordinator now spends most of its turns on routine error handling. What architectural improvement is most effective?",
      "options": [
        "Add a dedicated error-handling agent that watches a shared failure queue and issues restart instructions directly to subagents.",
        "Have the coordinator validate every document before dispatch and reject anything likely to fail.",
        "Have the subagent always return a success status with error details in metadata, so the coordinator's handling path stays uniform.",
        "Recover locally in the subagent for what it can resolve — time out and retry the hang, record and skip the encrypted file, try an alternative parser on the corrupt one — and escalate only what it cannot, with the attempts made and any partial results."
      ],
      "answer": 3,
      "explanation": "Handle failures at the lowest level able to resolve them, and escalate only what remains — with the attempts made and any partial results attached. A hung parser is a timeout-and-retry; an encrypted file is a recorded skip; a corrupt one may parse with a different library. None of those needs the coordinator's attention, and the ones that do arrive with enough context for a real decision.\n\nA: adds a component that has no more information than the subagent did, and gives it a second control path into subagents, so two things can now restart the same work.\n\nB: corruption cannot be detected without parsing, and a hang cannot be predicted from metadata. This moves the failure into the coordinator, which is where the problem already is.\n\nC: reporting failure as success guarantees silent incompleteness: the coordinator's uniform path is uniform because it no longer knows anything went wrong.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-9-26",
      "scenario": "",
      "domain": 6,
      "stem": "An elevator maintenance company asks a partner architect to \"add Slack notifications\" to its dispatch assistant, which already notifies technicians by email and SMS. Slack offers incoming webhooks (simple, one-way), bot tokens (delivery confirmation and programmatic control), and a full app (two-way events, requires workspace approval). The request does not say which is wanted. What is the best next step?",
      "options": [
        "Implement incoming webhooks now, matching the one-way pattern the existing email and SMS channels already use.",
        "Implement a bot-token integration, since it is the option that keeps delivery confirmation available if the client later wants it.",
        "Establish the requirements before implementing: one-way posting or threaded two-way replies, whether delivery confirmation is needed, who can approve a workspace installation, channel posts or direct messages, and how message content is retained.",
        "Build a webhook version and a bot-token version and let the client choose after seeing both running."
      ],
      "answer": 2,
      "explanation": "The three Slack mechanisms differ in architecture, in who must approve the installation, and in what happens to message content — so this is a requirements question wearing the costume of an implementation task. Asking now is cheap; discovering the requirement after committing to webhooks means rebuilding the notification path and re-seeking approval.\n\nA: matching the existing one-way pattern is a reasonable default, but it forecloses delivery confirmation and threaded replies. If either is needed, the work is redone rather than extended.\n\nB: picking the more capable mechanism \"in case\" incurs token management, scope approval and operational surface the client may not want, and still guesses at the two-way requirement.\n\nD: building two implementations to answer a question that a conversation answers is a poor use of the budget, and a running prototype tends to become the decision by default.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-9-27",
      "scenario": "",
      "domain": 6,
      "stem": "A canal trust is taking over a heritage-listing assistant from the delivery team. The delivery team's plan is to hand over the code, the documentation, and a training session. Six weeks later the trust reports the assistant \"has got worse\" and has no idea what to do. What did the handover plan omit?",
      "options": [
        "A support contract with the delivery team.",
        "Access to the delivery team's monitoring dashboards.",
        "The operating model: who owns the eval suite and re-runs it, who may change the prompt and under what review, what is monitored and by whom, what threshold triggers investigation, and who decides when the system should be withdrawn. Code and documentation transfer artefacts; they do not transfer the ongoing responsibilities that keep a probabilistic system working.",
        "A longer training session covering the retrieval architecture in more depth."
      ],
      "answer": 2,
      "explanation": "Code, documentation and training transfer artefacts. What was not transferred is the operating model — who runs the eval suite and when, who may change the prompt and under what review, what is monitored and by whom, what threshold triggers investigation, and who can decide to withdraw the system. A probabilistic system degrades quietly, so without those responsibilities assigned, \"it has got worse\" is the first anyone hears and there is no defined next step. A keeps the delivery team responsible and defers the transfer. B provides visibility with nobody accountable for looking. D deepens understanding of a design the trust is not being asked to change. Grounded in the course notes (M4 Handoff, Feedback Loops); exam-05 tested the hand-over contract, this tests the operating model it must define.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-9-28",
      "scenario": "",
      "domain": 6,
      "stem": "A construction group's deployment plan for a permit-tracking assistant covers discovery, design, build, and handoff, each with an owner and a date. What is missing?",
      "options": [
        "Discovery — the plan starts from requirements that were never elicited.",
        "A second design review between build and handoff.",
        "Monitoring and iteration: the governance table mapping each production signal to a review trigger, an owner, and a required action, built before launch rather than after the first incident.",
        "A training phase for the permit team before handoff."
      ],
      "answer": 2,
      "explanation": "The plan stops at handoff, which means the deployment goes live with no decision layer above the observability stack. The monitoring-and-iteration stage is where the governance table lives: each signal mapped to a review trigger, an owner, and a required action, including the slow drifts that never cross a hard threshold. That table has to exist before launch — built afterwards, it is written in response to the incident it should have prevented.\n\nA: discovery is present in the plan; the gap is at the other end of the lifecycle.\n\nB: another design review does not create the operating routine that keeps a live deployment trustworthy.\n\nD: user training matters for adoption but is not the missing lifecycle stage, and it does not tell anyone what to do when the eval score slides.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-9-29",
      "scenario": "",
      "domain": 6,
      "stem": "A sign-language interpreting agency asks a partner architect for a booking assistant and says it \"just needs to feel effortless for the deaf user\". Nothing else about the experience has been specified. What is the best next move in the discovery call?",
      "options": [
        "Record \"effortless booking experience\" as the requirement and design against it.",
        "Propose an architecture in the call to keep momentum, and refine the details afterwards.",
        "Benchmark two competitors' booking flows and match whichever is faster.",
        "Ask what would make it not feel effortless, and turn each answer into a specific item: what the system must do, what it must not do, what it must cost, and what it must prove."
      ],
      "answer": 3,
      "explanation": "\"Effortless\" is a stakeholder's summary of an experience, not something the architecture can be built or measured against. The move that converts it is the inversion — what would make it not effortless? — because the answers are constraints: a latency the user must not notice, a re-entry of data that must not happen, an exception that must move quietly to a human. Sorting them into must-do, must-not-do, must-cost and must-prove is what produces a design record instead of an impression.\n\nA: writes the preference down as though it were the requirement. Nothing in it can be designed against, tested or breached, so the first real constraint surfaces during review rather than during discovery.\n\nB: the exact failure mode this call is at risk of. A plausible sketch reads as competence and the stakeholder stops volunteering constraints; the ones that would have ruled the sketch out arrive weeks later.\n\nC: a competitor's flow encodes their constraints, not this agency's. Deaf users' interpreter-booking needs are precisely the thing that will not transfer.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-9-30",
      "scenario": "",
      "domain": 5,
      "stem": "A police forensics lab pinned its exhibit-summarisation deployment to an approved region and recorded the choice in the design document. Eight months later, an audit found request metadata being written to a store in a second region: a logging configuration had changed four months earlier. Nobody had noticed. What was the design failure?",
      "options": [
        "The delivery route chosen at design time was the wrong one for this obligation.",
        "The logging configuration change should have been caught in code review.",
        "A compliant route is a prerequisite, not proof. Each obligation needs a named owner and a living evidence artefact — here, a data-flow record showing where every copy lives, revalidated on a cadence — because a control nobody owns can stop operating with no one accountable.",
        "Data-residency obligations are the cloud provider's responsibility once the region is configured."
      ],
      "answer": 2,
      "explanation": "Choosing a compliant route is a prerequisite, and the team treated it as proof. What was missing is what a reviewer actually checks: for each obligation, a technical control, a named owner, and a living evidence artefact — here a data-flow record showing where every copy lives, revalidated on a cadence. The control was true at design time and silently false four months later, and nothing was watching the difference because nobody owned it.\n\nA: the route was correct. The failure was that nothing kept it true as the deployment changed.\n\nB: code review might have caught this particular change and will not catch the next configuration drift, a new log sink, or a provider default. It is a useful control that does not substitute for ownership and evidence.\n\nD: configuring a region is one control among several. Logs, caches, monitoring and retention paths all have to be validated against the boundary, and that validation is the deployer's obligation.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-9-31",
      "scenario": "",
      "domain": 6,
      "stem": "A maritime radio station operator has run a Claude-backed distress-log triage assistant for eleven months. Conversations with duty officers routinely span several shifts and are resumed days later. A regulatory change now requires a different escalation threshold, and the team updates the system prompt to reflect it. Within a day, duty officers report the assistant contradicting itself inside single conversations — applying the old threshold in some turns and the new one in others. What should have been designed in from the start?",
      "options": [
        "A hard cut-over that terminates all in-flight conversations at the moment the prompt changes, so no conversation can span the boundary.",
        "System prompt versioning, with each conversation associated with the version it started under, plus a deliberate migration strategy for conversations that must move to the new version. Applying a new policy midstream to a conversation whose earlier turns were produced under the old one is what produces the contradictions.",
        "A rule requiring escalation thresholds to be stated by the duty officer at the start of each conversation, so the prompt never needs to carry them.",
        "Storing the threshold in the conversation's first user turn rather than the system prompt, so it travels with the conversation automatically."
      ],
      "answer": 1,
      "explanation": "Conversations that span shifts and are resumed days later outlive a single policy version, so a mid-flight prompt change puts old context and new behaviour in the same conversation — which is what produces contradictions inside a single thread. Versioning the system prompt and associating each conversation with the version it started under keeps a conversation internally consistent, and a deliberate migration strategy handles the conversations that genuinely must move to the new threshold. This is a lifecycle design decision that has to be made before the first policy change, not after it.\n\nA: terminating every in-flight conversation is disruptive in a distress-log context and does not generalise; regulatory changes will recur.\n\nC: pushing the threshold onto duty officers moves a compliance obligation to the people least placed to track it, and it will drift between officers.\n\nD: the first user turn is not a durable configuration surface; it is subject to the same summarisation and trimming as the rest of the conversation, and it does not solve the mid-flight change either.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-9-32",
      "scenario": "",
      "domain": 6,
      "stem": "A construction group's handover package contains a thorough architecture diagram, a deployment runbook, and a decision log with rejected alternatives. The inheriting engineer is productive within a week. Four months later an auditor asks the group to show that its data-retention control is operating. Nobody can. What was missing?",
      "options": [
        "Nothing — the auditor's request is outside the scope of architecture documentation.",
        "The documentation served the handoff recipient but not the compliance reviewer: for each obligation it needed the technical control, the owner accountable for it, the evidence artifact showing the control is live, and whether that evidence is current and sufficient for review.",
        "A pointer to the model provider's compliance documentation, which evidences the control.",
        "A separate compliance document, which should be written when an audit is announced."
      ],
      "answer": 1,
      "explanation": "Architecture documentation serves three readers — the inheriting engineer, the compliance reviewer, and the architect who returns months later — and a document built for one of them is incomplete even when it is detailed. This package serves the handoff recipient well: diagram, runbook, decisions with rejected alternatives. What it lacks is the compliance reviewer's half: for each obligation, the technical control that satisfies it, the owner accountable for it, the evidence artifact showing the control is operating, and whether that evidence is current and sufficient for review. A control no one can demonstrate is indistinguishable from one that is not running.\n\nA: evidencing controls is squarely inside the architect's documentation obligation; it is one of the six completeness fields.\n\nC: the provider's compliance page describes the platform. It is not evidence that this deployment's retention control is configured and operating.\n\nD: writing the compliance record when an audit is announced means reconstructing months of configuration history under time pressure, which is the most expensive place to find a gap.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-9-33",
      "scenario": "",
      "domain": 6,
      "stem": "A school crossing patrol service wants Claude to triage incident reports filed by patrol officers, flagging those that need a same-day safety investigation. In discovery the operations manager says only \"flag the serious ones accurately.\" The architect needs one more question before the evaluation design can be settled. Which question most directly determines the design?",
      "options": [
        "How many incident reports are filed per week, so the throughput requirement can be sized?",
        "Which model tier does the service expect to use, so cost can be estimated?",
        "Which system will the triage output be written into, so the integration mechanism can be chosen?",
        "Which mistake costs more — a serious incident that is not flagged, or a routine incident that is flagged and pulls a supervisor out for nothing — and roughly by how much?"
      ],
      "answer": 3,
      "explanation": "\"Flag the serious ones accurately\" is not yet a specification, because accuracy is not a single number when the two error types have different costs. A missed serious incident and a false alarm that wastes a supervisor's afternoon are not interchangeable, and which one the service fears more determines the operating threshold, the shape of the evaluation set, whether the metric is precision- or recall-weighted, and whether a human review step is required at all. Eliciting the asymmetry — even roughly — turns an unmeasurable goal into a design constraint.\n\nA: throughput sizes the infrastructure. It does not tell you what \"accurately\" means, and a system that is fast and wrong fails the actual requirement.\n\nB: tier selection is downstream of knowing the accuracy target; choosing it first is optimising an unspecified objective.\n\nC: the integration mechanism is a real question but a later one. It changes how the output is delivered, not what counts as a correct output.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-9-34",
      "scenario": "",
      "domain": 5,
      "stem": "A lifeboat station's tasking assistant produced a materially wrong station-readiness summary during a live callout. The duty controller noticed and overrode it. Afterwards, nobody could say who was responsible for deciding whether to keep using the assistant, the prompt had already been changed twice by different people, and there was no record of which version produced the wrong summary. What was missing?",
      "options": [
        "Better testing before deployment, which would have caught the defect.",
        "A human-in-the-loop requirement on every readiness summary.",
        "A rollback mechanism to revert to the previous prompt.",
        "An incident process for the assistant: who declares an incident, what is frozen when one is declared — prompt, model version, configuration — what evidence is captured, and who decides on continued operation. Without it, the response itself destroys the evidence."
      ],
      "answer": 3,
      "explanation": "Every symptom is an incident-process gap, and the most damaging one is that the response destroyed the evidence: by the time anyone asked which version produced the summary, two people had changed the prompt. The process has to name who declares an incident, what is frozen on declaration — prompt, model version, configuration, and the relevant traces — what is captured, and who owns the decision on continued operation. A is true of most incidents and does not explain the inability to investigate this one. B is a control that may or may not be justified and is a separate decision from being able to respond when something goes wrong. C is a capability the team appears to have used casually twice; it is part of a response, not a substitute for one. Grounded in the course notes (M3 Risk Management, Review Routing).",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-9-35",
      "scenario": "",
      "domain": 6,
      "stem": "For each activity, identify the lifecycle phase in which it primarily belongs. Choices may be used more than once.\n\nScenario 4 of 5: Reviewing production evaluation trends and prioritising the next round of prompt improvements.",
      "options": [
        "discovery",
        "design",
        "handoff",
        "monitoring and iteration"
      ],
      "answer": 3,
      "explanation": "1 → discovery · 2 → design · 3 → handoff · 4 → monitoring and iteration · 5 → discovery Activities 1 and 5 establish the problem and its success definition, which is discovery — note that agreeing how success will be measured belongs here, before any design commits to meeting it. Activity 2 makes architectural choices against agreed requirements: design. Activity 3 transfers operational ownership: handoff. Activity 4 uses production evidence to drive the next improvement cycle: monitoring and iteration.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-9-36",
      "scenario": "",
      "domain": 2,
      "stem": "A poultry hatchery's support agent selects tools accurately on explicit requests, but errors concentrate on ambiguous ones — \"I need help with my recent order\" could mean the order record or the customer account. The team has decided to add few-shot examples. Which approach is most effective?",
      "options": [
        "Replace the examples with \"use when\" and \"do not use when\" clauses in each tool description.",
        "Group the examples by tool: all the customer-lookup cases together, then all the order-lookup cases.",
        "Add ten to fifteen examples of clear, unambiguous requests covering typical scenarios for both tools.",
        "Add four to six examples drawn from the ambiguous cases where it actually fails, each showing the reasoning that picks one tool over the plausible alternative."
      ],
      "answer": 3,
      "explanation": "Examples earn their tokens where the decision is genuinely hard, and the transferable part is the reasoning that discriminates between the plausible options. Four to six examples drawn from the failing ambiguous cases, each showing why one tool was chosen over the alternative, teaches the comparison the agent is getting wrong.\n\nA: worth doing in general, but declarative \"use when\" clauses do not demonstrate a comparative decision under ambiguity, and descriptions were not identified as the problem here.\n\nB: grouping by tool removes the contrast that makes the boundary visible. The signal lives in adjacent pairs that differ slightly and route differently.\n\nC: spends tokens on cases already handled correctly, and teaches the easy discrimination the agent has already learned.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-9-37",
      "scenario": "",
      "domain": 4,
      "stem": "A bamboo flooring manufacturer discovered by chance that its synthesis agent was omitting findings from the middle of large inputs. Having restructured the input, the team wants this to be a measured property rather than something noticed in production. What is the most effective way to measure it?",
      "options": [
        "Have a second model grade each synthesis output for completeness on a five-point scale.",
        "Have reviewers check a weekly sample of reports for findings that were available but not used.",
        "Build a programmatic probe: insert known marker facts at controlled positions in inputs of controlled sizes, then measure how often each marker is used in the output, so positional recall is measured per position and per input size and can be regression-tested.",
        "Compare outputs from before and after the restructuring on a set of real research tasks and judge which reads better."
      ],
      "answer": 2,
      "explanation": "Positional recall is a mechanical property, so measure it mechanically: inject known markers at controlled positions in inputs of controlled sizes and measure how often each is used. That yields a number per position and per input size, it is cheap to re-run as a regression test, and it does not depend on anyone's judgement of quality — the right methodology for this kind of claim.\n\nA: grades quality without knowing what was available to cite. A fluent report that missed the middle scores well, which is exactly the failure being measured.\n\nB: finds it eventually, at review cost, and cannot isolate position or input size. It also asks reviewers to notice absences, the hardest thing to see.\n\nD: measures a change against unknown ground truth. Without knowing what was in the middle, \"reads better\" cannot tell you whether the middle was used.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-9-38",
      "scenario": "",
      "domain": 6,
      "stem": "An architect's discovery notes for an agricultural lender record what the system must do, what it must cost, and what it must prove. Which category is missing, and why does its absence matter most?",
      "options": [
        "What the system must not do — the boundaries, prohibited actions, and cases that must route to a human, which stakeholders rarely volunteer and which usually determine where the gates belong.",
        "How many users the system will have, which determines the model tier.",
        "Which cloud the partner uses, which determines the delivery route.",
        "What competitors are building, which determines the feature set."
      ],
      "answer": 0,
      "explanation": "The four categories are must-do, must-not-do, must-cost, and must-prove. Must-not-do is the one stakeholders almost never volunteer, and it is where the boundaries, prohibited actions, and human-routing cases live — which is to say, it is what determines where the gates belong in the architecture. Its absence is how a \"quick review step\" turns out to be a mandatory authorization gate two weeks into the build.\n\nB: user count feeds the volume estimate in must-cost; it is an input to a category already present.\n\nC: the cloud is a delivery-route constraint, real but downstream of the requirement set.\n\nD: competitor features are not a constraint the architecture is designed against.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-9-39",
      "scenario": "",
      "domain": 1,
      "stem": "A telecom's design review keeps stalling because \"Claude Code,\" \"MCP,\" and \"Bedrock\" are being argued about as if they were alternatives to one another. Which statement resolves the confusion?",
      "options": [
        "They are three competing integration options; the team should pick whichever its engineers know best.",
        "MCP and Bedrock are both delivery routes, and Claude Code is the only entry point Anthropic offers.",
        "They are interchangeable, because the same model sits underneath each of them.",
        "They sit in three different layers — Claude Code is an entry point, MCP is a build-time interface, Bedrock is a delivery route — and every deployment makes all three decisions."
      ],
      "answer": 3,
      "explanation": "Entry point (who opens it), build-time interface (what the code is written against), and delivery route (whose infrastructure the request terminates on) are three separate decisions made with three different stakeholders. Collapsing them is the single most common source of muddled architecture conversations.\n\nA: they are not alternatives; every deployment picks one of each layer.\n\nB: Bedrock is a delivery route, MCP is a build-time interface, and Anthropic ships several entry points (claude.ai, Claude Code, Cowork, and others).\n\nC: \"it's all Claude\" is exactly the reasoning that put an engineering entry point in front of a non-engineering audience in the course's worked failure. The model is the same; the wrapper is not.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-9-40",
      "scenario": "",
      "domain": 6,
      "stem": "A bagpipe reed making workshop is taking handover of a Claude-based quality-grading assistant from the consultancy that built it. The handover pack contains the architecture, the runbook, the evaluation set and its baseline, the decision record with the rejected alternatives, and the monitoring dashboards. The workshop's technical lead reads it and says one thing is missing that would matter most in eighteen months. What is it?",
      "options": [
        "A cost model projecting spend at three volume scenarios, so the workshop can budget beyond the first year.",
        "Decommissioning criteria: the stated conditions under which the workshop should turn the assistant off or replace it — the accuracy floor below which it stops being worth operating, the volume below which the economics stop working, the failure classes that would end its use outright, and who has the authority to make that call. Without them, a system that has stopped earning its keep tends to be kept running because no one is empowered to stop it.",
        "Contact details for the consultancy's on-call engineers, so the workshop has an escalation path after the support period ends.",
        "A training plan for the workshop's graders, so they can operate the system without consultancy support."
      ],
      "answer": 1,
      "explanation": "The pack covers how the system works, how to run it, how it was evaluated, why it was designed that way, and how to watch it — everything about operating the system, and nothing about stopping. Decommissioning criteria close that gap: the accuracy floor below which it stops being worth running, the volume below which the economics fail, the failure classes that would end its use outright, and — critically — who holds the authority to make that call. Without them, a system that has quietly stopped earning its keep tends to keep running, because turning it off is nobody's job.\n\nA: a cost model is genuinely useful and is a budgeting artefact; it tells the workshop what the system costs, not whether it should still exist.\n\nC: escalation contacts matter during the support period and expire with it; the eighteen-month question outlives them.\n\nD: operator training is a handover concern that the runbook largely serves, and it addresses how to use the system rather than when to retire it.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-9-41",
      "scenario": "",
      "domain": 6,
      "stem": "During discovery, a partner says \"our reps just need it to be fast.\" What is the correct next move?",
      "options": [
        "Design for the lowest achievable latency.",
        "Elicit the specific number and the context — what latency, measured at which percentile, and what happens when it is exceeded.",
        "Propose the fastest model tier.",
        "Record \"low latency\" as a requirement and move on."
      ],
      "answer": 1,
      "explanation": "Discovery is structured elicitation. \"Fast\" is not a requirement — a number, a percentile, and a consequence are. Without them you cannot design to it or write an SLA against it.\n\nA: optimising for an unstated target overspends against an unknown.\n\nC: proposing a solution during discovery is the failure mode where the call turns into a design session.\n\nD: recording the adjective preserves the ambiguity into the build.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-9-42",
      "scenario": "",
      "domain": 6,
      "stem": "Two months after launch, sponsor enthusiasm is fading because the fortnightly report shows only technical metrics: token spend, latency, and uptime. What change would most improve stakeholder alignment?",
      "options": [
        "Report against the business success criteria agreed at discovery (e.g. hours saved, resolution rate, error reduction), with technical metrics as supporting detail",
        "Increase reporting frequency from fortnightly to daily",
        "Remove the report entirely and rely on ad-hoc conversations",
        "Add more technical metrics so the report looks more thorough"
      ],
      "answer": 0,
      "explanation": "Sponsors funded a business outcome, so the report should lead with the success criteria they agreed at discovery and carry the technical metrics as supporting evidence. That closes the feedback loop between what was promised and what is being delivered, which is what sustains sponsorship — enthusiasm is fading because the report never mentions what they bought.\n\nB: this is more of the wrong content, more often. Daily uptime figures do not become a business case.\n\nC: removes the loop entirely, leaving the sponsor with nothing to point at when the budget is questioned.\n\nD: deepens the mismatch by adding more of exactly what is not landing.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-9-43",
      "scenario": "",
      "domain": 6,
      "stem": "A production Claude system emits dashboards for latency, token spend, and error rate. Stakeholders still say they have \"no idea if it's working.\" What is missing?",
      "options": [
        "More granular dashboards.",
        "Alerting thresholds on the existing metrics.",
        "A longer retention period for the metrics.",
        "A feedback loop that carries outcome signals back to a stakeholder who can act, rather than only operational telemetry."
      ],
      "answer": 3,
      "explanation": "Latency, spend, and error rate are operational telemetry — they tell you the system is running, not that it is working. A feedback loop carries outcome signals to someone who can act on them.\n\nA, B, C: more granularity, alerting, and retention all improve the operational view. None of them answer \"is this delivering the outcome?\"",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-9-44",
      "scenario": "",
      "domain": 2,
      "stem": "A charcoal burning cooperative runs a high-traffic customer assistant with prompt caching enabled. The system prompt is stable and cached. The team now wants the assistant to operate in two modes — retail and trade — implemented by swapping in a different set of tools per mode, and to inject the customer's current order status into the system prompt whenever a webhook reports a change. Both changes are proposed for the same release. What should the architect flag?",
      "options": [
        "Both changes are fine; caching operates on the messages array, which neither change touches.",
        "Both changes are cache-hostile and should be reimplemented. Caching is an exact prefix match rendered in the order tools, then system prompt, then messages. Tool definitions render first, so swapping the tool set per mode invalidates everything; pass the mode as message content instead. Rewriting the system prompt on every state change re-processes the whole conversation uncached; inject fast-changing state late in the context, as a clearly labelled state block alongside the latest user turn.",
        "Only the mode switch is a problem; system prompt edits are safe because the system prompt renders after the tools and so cannot invalidate them.",
        "Only the state injection is a problem; tool definitions are not part of the cached prefix and can be varied freely."
      ],
      "answer": 1,
      "explanation": "Caching is an exact prefix match, and the cache key is the rendered request in the order tools, then system prompt, then messages. Both proposed changes attack that prefix. Tool definitions render first, so swapping the tool set per mode invalidates everything downstream of position zero — modes should be passed as message content instead. Rewriting the system prompt whenever a webhook fires makes every state change re-process the entire conversation uncached; on a high-traffic cached agent the right pattern is to keep the system prompt frozen and inject fast-changing state late in the context, as a clearly labelled state block alongside the latest user turn.\n\nA: caching covers tools and system prompt as well as messages; treating it as a messages-only mechanism is what makes both changes look safe.\n\nC: the system prompt renders after the tools, but that means a system-prompt change invalidates everything after it — the whole message history — which is the larger share of a long conversation.\n\nD: tool definitions are not merely part of the cached prefix, they are the first thing in it, so varying them is the most destructive of the two changes.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-9-45",
      "scenario": "",
      "domain": 4,
      "stem": "A subsea-survey contractor extracts pipeline-defect measurements from ROV inspection reports. Field-level confidence scores route low-confidence extractions to a reviewer; the high-confidence band is auto-approved. Twelve months in, the review queue's error rate is well understood and the auto-approved band has never been measured. What should the architect add?",
      "options": [
        "Ongoing stratified random sampling of the auto-approved band — the automated path is precisely where nobody is looking, so an error pattern there can persist indefinitely, and patterns emerge as the input mix drifts.",
        "A second model that independently re-extracts every auto-approved report, with disagreements routed to review.",
        "A raised confidence threshold, so a larger share of extractions reaches the reviewer and the measured population grows.",
        "A monthly report of confidence-score distribution, so a downward shift in scores flags emerging problems."
      ],
      "answer": 0,
      "explanation": "The automated band is the only part of the system nobody is measuring, and it is the part with no human in the loop — so an error pattern there can persist indefinitely and unnoticed. Ongoing stratified random sampling of auto-approved extractions is the standard control, and ongoing matters as much as stratified: error patterns emerge as the input mix drifts, so a one-time pre-launch validation does not stay true. Measuring the review queue only measures the cases already caught.\n\nB: full independent re-extraction of everything auto-approved removes the cost benefit of automation, which is the reason the band exists. Sampling gets most of the assurance for a fraction of the spend.\n\nC: raising the threshold grows the review queue and shrinks the unmeasured band without measuring it. The remaining automated band is still unaudited.\n\nD: a confidence-distribution shift is a useful leading indicator of some changes and says nothing about whether high-confidence extractions are correct. Confidence is the thing under suspicion.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-9-46",
      "scenario": "",
      "domain": 6,
      "stem": "An NGO's discovery record for a grant-reporting assistant captures what the system must do, the actions it must never take, and the evidence it must be able to produce for the donor's auditor. The architect issues a feasibility verdict. What was not gathered?",
      "options": [
        "What the system must not do — prohibitions were recorded but not tested against the workflow.",
        "What the system must cost — the volume forecast, the per-interaction ceiling, and the latency target, which are inputs to the verdict rather than details to settle later.",
        "What the system must prove — the evidence obligations were named but not mapped to controls.",
        "Nothing — all four discovery categories are present."
      ],
      "answer": 1,
      "explanation": "Discovery forces a vague statement into four categories: what the system must do, what it must not do, what it must cost, and what it must prove. Here the must-do, must-not-do, and must-prove categories are all captured — and the must-cost category, which carries the volume forecast, the per-interaction ceiling, and the latency target, is missing. Those are inputs to the feasibility verdict, and a verdict is only as sound as the constraints gathered before it.\n\nA: the prohibited actions were recorded. Testing them against the workflow is design work, not a missing discovery category.\n\nC: the evidence obligations were gathered. Mapping each to a control is the next step, in the compliance register, and does not make the category absent.\n\nD: three of four is not all four, and the missing one is the one that most often turns a confident verdict into a renegotiation.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-9-47",
      "scenario": "",
      "domain": 4,
      "stem": "A catering company uses Claude to generate menu-costing spreadsheets and then, in the same session, to review them for arithmetic and allergen errors. The review consistently passes work that a chef later finds errors in. What should the architect change?",
      "options": [
        "Add explicit review criteria naming arithmetic reconciliation and allergen cross-checking as required checks.",
        "Increase the review step's reasoning depth so it examines the spreadsheet more thoroughly.",
        "Split the review into two passes — arithmetic first, allergens second — so neither is diluted by the other.",
        "Run the review in an independent instance without the generation context — a session that produced the work retains its own reasoning and is less likely to challenge its own decisions."
      ],
      "answer": 3,
      "explanation": "A session that generated the work retains its own reasoning and is less likely to challenge its own decisions — which is precisely the observed pattern of a review that passes work a chef then finds errors in. An independent instance without the generation context approaches the spreadsheet as an artifact rather than as a conclusion it already reached.\n\nA: explicit criteria are a real improvement and worth having, and they do not remove the self-review bias. The same session applying better criteria to its own output still defends its own arithmetic.\n\nB: more reasoning depth applied to the model's own prior conclusions deepens the same commitment.\n\nC: two focused passes address attention dilution, which is a different failure and not indicated here (the review is missing errors in work it produced, not diluting attention across too much material).",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-9-48",
      "scenario": "",
      "domain": 4,
      "stem": "A production assistant handling 40,000 requests/day currently logs only the final response text and an HTTP status code. Users report that answers 'sometimes get worse in the afternoon,' but engineers cannot reproduce the issue or tell whether it stems from retrieval, prompt assembly, model behavior, or load. Which observability change most directly enables diagnosing this class of intermittent quality issue?",
      "options": [
        "Add uptime and error-rate alerting on the assistant's API endpoint so the on-call engineer is paged when availability or error rates degrade under afternoon load",
        "Retain every final response in the logs for 90 days instead of 14 so more historical examples of degraded answers are available for review",
        "Instrument per-request structured traces capturing prompt version, retrieved chunks, model parameters, token counts, and per-stage latency",
        "Send users a short daily in-product satisfaction survey to quantify how much answer quality actually varies between morning and afternoon hours"
      ],
      "answer": 2,
      "explanation": "Stage-level traces make each response decomposable after the fact, so engineers can compare afternoon traces against morning ones and localize the fault to retrieval, prompt assembly, model, or load without needing to reproduce it live.\n\nA: Availability alerting detects outages, but the system is up and returning 200s; quality degradation is invisible to uptime monitors.\n\nB: Longer retention yields more examples of the symptom but no additional information per example — final text alone cannot reveal which stage misbehaved.\n\nD: Surveys can confirm the pattern exists but produce coarse, delayed signal with no causal detail about which pipeline stage degrades.\n\nThe principle. For LLM systems, meaningful observability means logging the full context of each generation — inputs, retrieved context, prompt version, model parameters, tokens, and stage latencies — not just outputs. Intermittent quality issues are diagnosed by decomposing recorded traces, because they rarely reproduce on demand.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-9-49",
      "scenario": "",
      "domain": 4,
      "stem": "A kiln-dried firewood retailer's order assistant has been evaluated monthly against a 400-item golden set since launch. Scores have been stable at 88–90% for seven months. Three months ago the retailer opened a trade channel; trade orders now make up 40% of volume and have a different shape — bulk quantities, delivery scheduling, credit terms. The eval score is unchanged at 89%. Customer complaints have doubled. What is the defect?",
      "options": [
        "The golden set is too small to detect a change of this size.",
        "The monthly cadence is too infrequent; the suite should run on every change.",
        "The golden set no longer represents the traffic. Built before the trade channel existed, it contains none of the request shape that now accounts for 40% of volume — the score is stable because it is measuring a shrinking slice of reality. Eval sets need re-baselining against the live distribution on a trigger, not only on a schedule.",
        "The complaints are a support-quality issue rather than a model-quality issue."
      ],
      "answer": 2,
      "explanation": "The suite is stable because it is frozen. Built before the trade channel existed, it contains none of the bulk-quantity, scheduling, or credit-terms shapes that are now 40% of traffic — so the score describes performance on a shrinking, unrepresentative slice while the complaints describe the rest. Eval sets need a trigger for re-baselining against the live distribution: a new channel, a new customer segment, a change in request mix, not merely the passage of time. A is wrong in the same way as item 6 — the set is unrepresentative, not underpowered. B would run an unrepresentative suite more often. D dismisses a doubling of complaints that coincides exactly with the distribution shift. Grounded in the course notes (M2 Evals, POC to Prod).",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-9-50",
      "scenario": "",
      "domain": 6,
      "stem": "A thatching contractor's operations manager asks for \"an assistant that knows our jobs.\" In discovery the architect writes down: quotes must reference the correct reed type; the assistant must never commit to a start date; and staff want it in the existing scheduling tool. In the design review the manager rejects the design because it does not check whether the roof is listed — something no one mentioned. Which discovery failure does this illustrate?",
      "options": [
        "The requirements were gathered from the wrong stakeholder; the roofers should have been interviewed instead of the manager.",
        "Constraints were captured but the domain rules that make a quote correct were never elicited, because discovery collected what the manager volunteered rather than walking the actual task end to end and asking what makes an answer wrong.",
        "The discovery session was too short to cover the full scope of the work.",
        "The requirements were not written into a signed document, which is what stops a stakeholder adding new ones later."
      ],
      "answer": 1,
      "explanation": "Discovery collected the constraints the manager could volunteer — integration point, a prohibition, an output requirement — and none of the domain rules that determine whether a quote is right. Those rules are usually invisible to the person describing the job, because to them they are simply how quoting works. Eliciting them means walking the task as it is actually performed and asking what makes an answer wrong, not what the assistant should do. A is plausible but wrong: the manager knew about listed buildings and would have said so if asked the right question. C treats it as a time problem, which more of the same questioning would not have solved. D turns a discovery failure into a contractual one — signing an incomplete requirement set does not make it complete.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-9-51",
      "scenario": "",
      "domain": 6,
      "stem": "An insurer's CTO approved a full-context design after being told the per-call cost. Six weeks later the monthly invoice is a five-figure line, and unwinding the design is expensive because the system was built around it. Which element was missing from the tradeoff presentation?",
      "options": [
        "The technical accuracy of the per-call figure.",
        "What the choice costs to reverse once the system depends on it — the third element of the gain / give-up / reversal-cost frame.",
        "A more detailed architecture diagram.",
        "The name of the model tier in use."
      ],
      "answer": 1,
      "explanation": "Every tradeoff presentation has three elements: what you gain, what you give up, and what it costs to reverse the choice after the system depends on it. The third is the one most often skipped and most often load-bearing. The CTO approved a per-call number, not a monthly bill and not the cost of unwinding a design the product had grown around.\n\nA: the figure was accurate. An accurate presentation can still answer the wrong question.\n\nC: more diagram detail does not surface reversal cost.\n\nD: the tier was known. The missing element is a consequence, not a specification.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-9-52",
      "scenario": "",
      "domain": 6,
      "stem": "A partner's stakeholder asks, \"what happens if the assistant is wrong?\" Which response reflects correct SLA and feedback-loop practice?",
      "options": [
        "\"The model is highly accurate, so this is unlikely.\"",
        "\"We log all errors for later review.\"",
        "\"A human reviews every output.\"",
        "\"We define the error budget, the signal that detects a breach, who is notified, and the remediation path — and that is what the SLA commits to.\""
      ],
      "answer": 3,
      "explanation": "An SLA answers the \"what if it's wrong\" question concretely: the error budget, the detecting signal, the notified party, and the remediation path.\n\nA: a confidence assertion is not a commitment.\n\nB: logging is detection at best, and commits to nothing.\n\nC: universal human review is a design choice, not an SLA, and (see item 13) usually degrades.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-9-53",
      "scenario": "",
      "domain": 6,
      "stem": "For each activity, identify the lifecycle phase in which it primarily belongs. Choices may be used more than once.\n\nScenario 1 of 5: Interviewing frontline staff to understand how quotes are produced today and where time is lost.",
      "options": [
        "discovery",
        "design",
        "handoff",
        "monitoring and iteration"
      ],
      "answer": 0,
      "explanation": "1 → discovery · 2 → design · 3 → handoff · 4 → monitoring and iteration · 5 → discovery Activities 1 and 5 establish the problem and its success definition, which is discovery — note that agreeing how success will be measured belongs here, before any design commits to meeting it. Activity 2 makes architectural choices against agreed requirements: design. Activity 3 transfers operational ownership: handoff. Activity 4 uses production evidence to drive the next improvement cycle: monitoring and iteration.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-9-54",
      "scenario": "",
      "domain": 2,
      "stem": "A mining company proposes moving a document-intelligence pipeline from its current tier to a cheaper one. The eval set of 250 stratified reports returns a lower overall average, with the drop concentrated in two report types that fall below the per-type floor agreed before the run. Everything else stays within tolerance. What should the architect do?",
      "options": [
        "Ship the migration — the overall average is still within an acceptable band and the saving is material.",
        "Keep the entire pipeline on the current tier; a floor breach on any type rejects the migration outright.",
        "Lower the per-type floor to what the data shows and proceed, since the threshold was set without evidence.",
        "Reject the migration as proposed and route the two failing report types to the stronger tier through the existing classifier while the rest move down — the per-type breakdown surfaces a partial migration that a single overall score would have hidden."
      ],
      "answer": 3,
      "explanation": "The rollback criterion was set before the data arrived, and two document types crossed it, so the migration as proposed is rejected. The salvage is the part worth learning: route the two failing types to the stronger tier through the existing classifier and move the rest down, which captures most of the saving without accepting the regression. A single overall score would have hidden that option — the stratified, per-type breakdown is what surfaced it.\n\nA: shipping on the average is exactly what the per-type floor exists to prevent, and the failure would land on two specific document classes in production.\n\nB: keeping everything on the stronger tier is defensible but leaves the saving on the table for the types that passed comfortably.\n\nC: moving the threshold after seeing the data is not setting a standard; it is writing the acceptance criteria after the build.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-9-55",
      "scenario": "",
      "domain": 6,
      "stem": "For each activity, identify the lifecycle phase in which it primarily belongs. Choices may be used more than once.\n\nScenario 2 of 5: Selecting the retrieval strategy and defining the guardrail architecture for the agreed use case.",
      "options": [
        "discovery",
        "design",
        "handoff",
        "monitoring and iteration"
      ],
      "answer": 1,
      "explanation": "1 → discovery · 2 → design · 3 → handoff · 4 → monitoring and iteration · 5 → discovery Activities 1 and 5 establish the problem and its success definition, which is discovery — note that agreeing how success will be measured belongs here, before any design commits to meeting it. Activity 2 makes architectural choices against agreed requirements: design. Activity 3 transfers operational ownership: handoff. Activity 4 uses production evidence to drive the next improvement cycle: monitoring and iteration.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-9-56",
      "scenario": "",
      "domain": 6,
      "stem": "A water utility's deployment produces the following signals in one week. Which two should escalate to a stakeholder review rather than staying inside the delivery team? (Choose TWO)",
      "options": [
        "Latency p99 rose 40 ms and remains inside the agreed budget.",
        "Cost per interaction crossed the budget threshold agreed in discovery.",
        "One malformed request arrived from a client already known to be misbehaving.",
        "The scheduled data-residency confirmation required by the deployment's compliance obligation is due.",
        "A 2 a.m. batch job logged a retry that then succeeded."
      ],
      "answer": [
        1,
        3
      ],
      "explanation": "Both cross a line someone already agreed to. A cost breach changes a decision the stakeholder owns — it crosses a budget envelope they signed up to in discovery. A scheduled residency confirmation is a regulated checkpoint whose trigger is the calendar, not a metric. Both escalate on a pre-defined trigger rather than reactively.\n\nA: inside budget is inside budget. This is internal monitoring at most.\n\nC: a known bad client producing one malformed request is noise.\n\nE: a retry that succeeded is the reliability design working as intended.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-9-57",
      "scenario": "",
      "domain": 1,
      "stem": "A solar installer's engineering team submits a change touching sixteen files across its sizing calculator. A single review pass over all sixteen returns detailed comments on four files, near-silence on the rest, a missed unit-conversion bug in an obvious place, and one pattern flagged in one file and approved in identical code in another. What should the architect change?",
      "options": [
        "Restructure into focused passes — each file analysed on its own for local issues, then a separate pass over the relationships between files for cross-file data flow — because the failure is attention dilution across too much material at once.",
        "Require that changes be submitted in batches of no more than four files.",
        "Move the review to a larger-context model tier so all sixteen files are comfortably in scope.",
        "Run three independent full passes and report only findings that appear in at least two of them."
      ],
      "answer": 0,
      "explanation": "All four symptoms — deep on some files, near-silent on others, an obvious bug missed, a pattern flagged in one place and approved in identical code elsewhere — are attention dilution across too much material at once. The fix is focused passes: each file analysed on its own for local issues, then a separate pass over the relationships between files for cross-file data flow, so the cross-file class is examined deliberately rather than incidentally.\n\nB: capping submission size moves the burden to developers and improves nothing about the system. A sixteen-file change is a legitimate change.\n\nC: a larger context window is a capacity answer to an attention problem. All sixteen files already fit; the model is not failing to receive them.\n\nD: consensus across three inconsistent passes suppresses real bugs: the unit-conversion error found by one pass and missed by two is discarded. This is the most dangerous option, because it looks like rigour.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-9-58",
      "scenario": "",
      "domain": 1,
      "stem": "A construction group wants an assistant that investigates subcontractor payment disputes. The team cannot enumerate in advance which records a given dispute will require. A wrong disbursement is expensive and awkward to reverse, and the finance controls team must be able to point at the step that approved any payment. Which two factors argue against choosing an agent here? (Choose TWO)",
      "options": [
        "Error cost — an agent exposes a costly, hard-to-reverse decision to the model's output distribution across multiple turns, with no code boundary where a guard can sit.",
        "Predictability — the steps cannot be enumerated in advance, which is what rules the agent out.",
        "Latency budget — agent runtime is open-ended, which is the deciding constraint for a payment workflow.",
        "Observability — the trajectory reads as a transcript, so there is no discrete, auditable step to point at when the controls team asks which one approved the payment.",
        "Cost — an agent always costs more per request than a workflow that does the same work."
      ],
      "answer": [
        0,
        3
      ],
      "explanation": "Walk the five factors in sequence and the first one that rules a pattern out is the deciding one. Error cost rules the agent out: a costly, hard-to-reverse disbursement gets exposed to the model's output distribution across multiple turns, with no code boundary where a deterministic guard can sit. Observability rules it out independently: an agent's trajectory reads as a transcript, so when the controls team asks which step approved a payment, the answer is a model turn rather than a discrete auditable step.\n\nB: this is the trap. Not being able to enumerate the steps is the argument for an agent, which is why the tension in this scenario is real: the task shape favours an agent and the consequences do not.\n\nC: agent runtime is open-ended, but nothing in the stem establishes a user-visible latency deadline. It is not the deciding factor here.\n\nE: false as stated. Cost is driven by how much context accumulates and how many model calls are made; a poorly designed workflow can cost more than a well-designed agent. Design matters more than the pattern label.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-9-59",
      "scenario": "",
      "domain": 6,
      "stem": "A wildlife park's visitor-experience assistant was built by one engineer who has since left. The project has a thorough architecture diagram and a decision log. Two new engineers cannot reproduce the working setup: the assistant has no tools, its conventions are not applied, and the reviewing command their predecessor demonstrated does not exist for them. The predecessor's laptop had all three configured. What was the underlying mistake?",
      "options": [
        "The handover document did not include a setup checklist listing the configuration each engineer must create locally.",
        "Configuration that the whole team depends on was written at user scope — personal, per-machine, outside version control — rather than in project-scoped files committed with the code, so nothing arrived on clone.",
        "The architecture diagram documented runtime structure but not the development environment, which is a separate artifact.",
        "The project lacked an onboarding script to provision each engineer's environment from the documented design."
      ],
      "answer": 1,
      "explanation": "All three failures share one cause: configuration the whole team depends on was written at user scope — personal, per-machine, outside version control — so none of it arrived with the code. Tool definitions, conventions and shared commands all belong in project-scoped files committed alongside the repository. The architecture diagram and decision log being excellent is what makes this diagnostic: the documentation was fine, the artifacts were not shared.\n\nA: a setup checklist documents the manual reconstruction of something that should not require reconstruction, and it drifts from reality as the configuration changes.\n\nC: the environment is indeed undocumented, and treating it as a documentation gap prescribes another document. The fix is to commit the configuration, not to describe it.\n\nD: a provisioning script automates recreating per-machine state that version control would simply carry. It is machinery built around the wrong scope choice.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-9-60",
      "scenario": "",
      "domain": 6,
      "stem": "A university library consortium's automated review averages fifteen findings per pull request with a 40% false-positive rate. The measured bottleneck is investigation: developers open each finding to read the rationale before deciding. The project's CLAUDE.md already documents the patterns the team accepts, and stakeholders have explicitly rejected anything that hides findings before a developer sees them. What change best addresses the investigation cost?",
      "options": [
        "Have every finding carry its reasoning, the evidence it rests on, and a confidence estimate inline, so triage happens from the list instead of by opening each one.",
        "Add a post-processor that suppresses findings matching historical false-positive signatures.",
        "Display only findings above a confidence threshold, keeping the rest in the logs.",
        "Split findings into blocking issues and advisory suggestions, with different handling for each level."
      ],
      "answer": 0,
      "explanation": "The stated constraint is that nothing may be hidden, and the measured cost is time per finding. Carrying the reasoning, the evidence and a confidence estimate inline moves triage into the list: a developer can dismiss or accept most findings without opening them, and every finding remains visible as the stakeholders required.\n\nB: suppression by signature is the filtering that was explicitly rejected, and it hides the category most likely to contain novel true positives.\n\nC: also filtering, and it makes the system's confidence the arbiter of visibility, which is what the stakeholders declined to delegate.\n\nD: a useful presentation change that does not touch the bottleneck: an advisory finding still has to be read and understood before it can be dismissed.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-9-61",
      "scenario": "",
      "domain": 6,
      "stem": "A stakeholder demands sub-second complete responses from an assistant that performs multi-step retrieval and reasoning. Engineering analysis shows the pipeline cannot complete in under three seconds. Which approach best manages this expectation?",
      "options": [
        "Accept the sub-second requirement and hope optimisation closes the gap later",
        "Remove the retrieval and reasoning steps so the target can be met",
        "Commit to sub-second responses for demonstrations only",
        "Present the latency breakdown, negotiate an SLA that reflects the pipeline's realistic envelope, and propose experience improvements such as streaming and progress indicators"
      ],
      "answer": 3,
      "explanation": "Expectation management is grounded in engineering reality: show the per-stage latency budget so the number is not an assertion, agree an SLA the pipeline can honour, and improve perceived speed with streaming and progress feedback. The stakeholder's real concern is responsiveness, and streaming addresses that without falsifying the total.\n\nA: signs up to miss. Committing to a target engineering has already shown to be unreachable guarantees a broken commitment later.\n\nB: sacrifices the capability that justifies the system. An assistant without retrieval and reasoning is fast and useless.\n\nC: guarantees the gap surfaces in production, and builds the demonstration on a configuration that will never ship.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-9-62",
      "scenario": "",
      "domain": 6,
      "stem": "A partner's stakeholders keep re-litigating a design decision at every meeting. Which lifecycle practice addresses this?",
      "options": [
        "Escalate to the executive sponsor.",
        "Reduce the number of stakeholders in the meeting.",
        "Document the decision with its rationale and rejected alternatives, and reference that record when the question recurs.",
        "Re-run the analysis each time."
      ],
      "answer": 2,
      "explanation": "A decision record with rationale and rejected alternatives converts a recurring debate into a reference. Re-litigation usually means the reasoning was never written down.\n\nA: escalation resolves one instance by authority, not the pattern.\n\nB: removing stakeholders removes participants, not the ambiguity.\n\nD: re-running the analysis each time is the cost you are trying to avoid.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-9-63",
      "scenario": "",
      "domain": 6,
      "stem": "Six months after launch, a new engineering team inherits an AI-powered routing system. The architecture documentation includes detailed component diagrams, API specifications, and data-flow charts, yet the team keeps asking questions like \"Why is there a rules layer in front of the model?\" and \"Why was the vector store chosen over the existing search cluster?\" What is the most important gap for the architect to close?",
      "options": [
        "Add sequence diagrams showing runtime interactions between components so the team can trace request paths through the system end to end",
        "Expand each component's section with deeper configuration and deployment detail so the team has less to reverse-engineer",
        "Add decision records that capture the context, alternatives considered, and rationale behind the major architectural choices",
        "Schedule a series of recorded live walkthrough sessions where the original engineers explain the system's workings to the new team"
      ],
      "answer": 2,
      "explanation": "The team's questions are all why questions, and decision records with context, alternatives, and rationale are the artifact that answers them durably.\n\nA: More runtime diagrams describe behavior in richer detail but still answer what the system does, not why it was built that way.\n\nB: Deeper component detail compounds the existing pattern — thorough description of parts whose purpose remains unexplained.\n\nD: Walkthroughs transfer rationale verbally but leave nothing behind; the knowledge evaporates again with the next team change.\n\nThe principle. Documentation that describes components without recording decisions leaves successors unable to distinguish deliberate constraints from accidents. Decision records — context, alternatives, rationale, consequences — are what make an architecture maintainable across team changes, because they preserve the why, not just the what.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-9-64",
      "scenario": "",
      "domain": 6,
      "stem": "A partner asks the Architect to run a demo that \"advances the deal.\" What distinguishes an effective demo from a weak one?",
      "options": [
        "It shows the widest possible range of capabilities.",
        "It uses the most capable model available.",
        "It runs entirely without failure.",
        "It demonstrates the specific decision the stakeholder must make next, on the partner's own data or a faithful proxy."
      ],
      "answer": 3,
      "explanation": "An effective demo targets the next decision the stakeholder has to make, using their own data or a faithful proxy, so what they see maps onto what they must approve.\n\nA: breadth impresses and decides nothing.\n\nB: the model tier is not what the stakeholder is evaluating.\n\nC: a flawless run on irrelevant data still leaves the decision unmade.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-9-65",
      "scenario": "",
      "domain": 5,
      "stem": "For each risk scenario, identify the most appropriate primary control. Choices may be used more than once.\n\nScenario 3 of 5: Compliance needs to demonstrate, months later, exactly what an agent did and why during a disputed transaction.",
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
      "id": "architect-professional-surajadsul-9-66",
      "scenario": "",
      "domain": 6,
      "stem": "A sailmaking group's technology sponsor asks why the quarterly bill for its rigging-specification assistant tripled after a rebuild. The team explains that it now uses a coordinator with four subagents. The sponsor asks what the previous design could not do, and nobody can answer without reconstructing the reasoning from memory. What was missing?",
      "options": [
        "A cost forecast produced before the rebuild and shared with the sponsor.",
        "A monthly spend report broken down by agent, so the increase would have surfaced earlier.",
        "A recorded decision capturing the alternative considered, the specific constraint that ruled it out, and the cost consequence accepted in exchange — so the trade-off can be re-examined against a stated rationale rather than reconstructed.",
        "Sponsor sign-off on the architecture before implementation began."
      ],
      "answer": 2,
      "explanation": "The sponsor's question is answerable only from a recorded decision: the alternative that was considered, the specific constraint that ruled it out, and the cost consequence accepted in exchange. With it, the trade-off can be re-examined against a stated rationale — including the legitimate conclusion that it is no longer worth it. Without it, the team is reconstructing its own reasoning from memory, which is neither credible to a sponsor nor reliable.\n\nA: a cost forecast tells the sponsor what the bill would be, not what the money buys. The question asked is what the previous design could not do.\n\nB: per-agent spend reporting surfaces the increase sooner and still cannot say why the increase was accepted.\n\nD: sign-off records that the sponsor agreed. It does not record the reasoning, so four quarters later the same question is unanswerable.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-9-67",
      "scenario": "",
      "domain": 6,
      "stem": "For each activity, identify the lifecycle phase in which it primarily belongs. Choices may be used more than once.\n\nScenario 5 of 5: Facilitating a workshop to agree what 'success' will mean and how it will be measured.",
      "options": [
        "discovery",
        "design",
        "handoff",
        "monitoring and iteration"
      ],
      "answer": 0,
      "explanation": "1 → discovery · 2 → design · 3 → handoff · 4 → monitoring and iteration · 5 → discovery Activities 1 and 5 establish the problem and its success definition, which is discovery — note that agreeing how success will be measured belongs here, before any design commits to meeting it. Activity 2 makes architectural choices against agreed requirements: design. Activity 3 transfers operational ownership: handoff. Activity 4 uses production evidence to drive the next improvement cycle: monitoring and iteration.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-9-68",
      "scenario": "",
      "domain": 6,
      "stem": "A vintage aircraft restoration firm's leadership approved a quoting assistant after a demo in which it produced three accurate quotes in a row from photographs and a job description. In production it is accurate about 60% of the time. Nothing changed technically. The sponsor now believes the team misrepresented the system. What should the architect have done at the demo?",
      "options": [
        "Refused to demo until production accuracy had been measured.",
        "Stated the basis of the demo alongside it: that the three cases were hand-picked, that no accuracy figure existed yet, and what would have to be measured before a number could be trusted. A demo shows that a capability exists, never how often it works.",
        "Demoed a failure case as well as the successes.",
        "Deferred the accuracy question to the pilot phase, which is where it belongs."
      ],
      "answer": 1,
      "explanation": "A demo establishes that a capability exists. It says nothing about frequency, and hand-picked cases say less than nothing because the selection is invisible to the audience. Stating the basis at the time — these are chosen cases, there is no accuracy figure yet, here is what would have to be measured before there is one — costs nothing at the demo and is the difference between a sponsor who was informed and a sponsor who believes they were misled. A forgoes a legitimate and useful way to build confidence in a direction. C helps but is still anecdote; two anecdotes do not establish a rate. D is exactly the deferral that created the problem. Grounded in the course notes (M4 Tradeoffs, Discovery).",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-9-69",
      "scenario": "",
      "domain": 6,
      "stem": "A consultancy is handing a completed solution to the client's internal engineering team, who will own it going forward. Beyond the code itself, which artefact set is most critical to a successful handoff?",
      "options": [
        "A recording of the final stakeholder demonstration",
        "The complete history of prompt drafts explored during development",
        "Architecture documentation with decision records explaining key trade-offs, operational runbooks, and evaluation baselines the team can re-run",
        "A list of features that were considered but not built"
      ],
      "answer": 2,
      "explanation": "The receiving team needs to operate and evolve the system. Decision records explain why it is the way it is, so the new owners do not undo a deliberate trade-off by accident; runbooks explain how to keep it running; and evaluation baselines let them verify their own changes safely. Those three are what ownership actually requires.\n\nA: this is an artefact of the journey, not a tool for ownership. A demo recording shows what the system did once, under chosen conditions.\n\nB: this is history, not operational knowledge. The drafts that were rejected are far less useful than a record of why the surviving design was chosen.\n\nD: documents what was not built, which tells the new owners nothing about running what was.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-9-70",
      "scenario": "",
      "domain": 6,
      "stem": "A corporate travel agency runs two review modes: a pre-merge check that blocks the merge, and an overnight deep analysis that posts detailed findings the next morning. Developers complain that \"the review is slow, and sometimes findings turn up after we've already merged\". What should the architect do?",
      "options": [
        "Move both modes into the pre-merge check so every finding arrives before the merge.",
        "Move the deep analysis earlier in the day so its results land before the merge window opens.",
        "Publish a stated service level per mode — what the blocking check covers and its target turnaround, what the deep analysis covers and when its results appear — and make explicit which findings block a merge and which are raised as follow-up work.",
        "Merge the two modes into a single review that runs on every push, so there is one behaviour to explain."
      ],
      "answer": 2,
      "explanation": "The complaint is an expectations mismatch, not a performance problem: one mode is a gate and the other is a scheduled analysis, and nobody said so. A stated service level per mode — coverage, turnaround, and which findings block a merge versus which are raised as follow-up work — aligns what developers expect with what each mode is for.\n\nA: puts a 24-hour-tolerant deep analysis in a blocking path, converting a communication problem into a release-blocking one.\n\nB: narrows the window without defining anything, and breaks as soon as contributors work across time zones.\n\nD: pays deep-analysis cost on every push and still cannot block, since a long-running analysis in a merge gate is exactly what nobody wants.",
      "sources": []
    }
  ]
};
