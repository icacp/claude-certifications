// Claude Certified Architect – Professional · Suraj Adsul mock 7
// Source: Suraj Adsul (ccarp-practice-exams), https://github.com/SurajAdsul/ccarp-practice-exams (unofficial practice material)
window.EXAM_DATA = {
  "id": "architect-professional/surajadsul-7",
  "name": "Suraj Adsul mock 7",
  "kind": "mock",
  "title": "Claude Certified Architect – Professional",
  "subtitle": "Suraj Adsul mock 7 · 70 questions",
  "timeLimitSec": 7200,
  "passScaled": 720,
  "note": "Unofficial CCAR-P practice by Suraj Adsul (ccarp-practice-exams): 70 questions in 120 minutes, like the real exam, weighted by the exam guide's domains. 11 are multiple response: the question says how many answers to select, and it scores only when every pick is right.",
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
      "id": "architect-professional-surajadsul-7-1",
      "scenario": "",
      "domain": 1,
      "stem": "A commercial fishing group built a quota-reconciliation pipeline after the prototype produced identical results on five consecutive runs. Each output is treated as a fixed value and written to the reconciliation ledger with no check. Two weeks into production, re-processing the same landing report yields a different categorisation. Which property was misread?",
      "options": [
        "Non-determinism — the same input can produce different outputs across runs, which is precisely why evaluation frameworks exist; a demo is not evidence of determinism.",
        "The knowledge boundary — the model lacks current quota rules and should retrieve them.",
        "Working memory — the reports exceed what fits in the context window.",
        "Steerability — the instruction was ambiguous and the model drifted from intent."
      ],
      "answer": 0,
      "explanation": "The property is non-determinism: the same input can produce different outputs across runs, which is why evaluation frameworks exist — you cannot certify behaviour you observed once. Five clean demo runs are not evidence of determinism, and a design that writes each output to a ledger as a fixed value has built a probabilistic component into a place that requires a repeatable one.\n\nB: a knowledge-boundary problem would show as confidently wrong quota rules, and would be fixed by retrieval or a tool call, not by checks around output stability.\n\nC: working memory is about what fits in the window. Nothing here suggests the reports are too large; the same report produced different results.\n\nD: steerability describes drift from intent on ambiguous instructions. The instruction is not the variable that changed between the two runs.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-7-2",
      "scenario": "",
      "domain": 5,
      "stem": "Which statement about human-in-the-loop design is correct?",
      "options": [
        "Human review should be placed where a wrong decision is hard to reverse or high in consequence, so reviewer attention is spent where it changes outcomes.",
        "Human review should be applied uniformly to maximise safety.",
        "Human review should be applied only to low-volume paths.",
        "Human review is unnecessary when eval scores exceed 95%."
      ],
      "answer": 0,
      "explanation": "Place review where a wrong decision is hard to reverse or high in consequence. Reviewer attention is a scarce resource; spending it uniformly spends it where it changes nothing.\n\nB: uniform review is the anti-pattern from item 13.\n\nC: volume is the wrong axis in either direction.\n\nD: an aggregate eval score does not bound the consequence of the specific cases that fail.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-7-3",
      "scenario": "",
      "domain": 1,
      "stem": "A lace-making cooperative generates pattern variations with an evaluator–optimiser loop: a generator proposes a pattern, an evaluator scores it for \"authenticity to the regional tradition,\" and the generator revises until the evaluator passes it. The loop routinely runs to its iteration cap without converging, and the patterns it eventually emits are no better than the first draft. What is the root cause?",
      "options": [
        "The evaluator cannot reliably separate good from bad on a criterion with no objective definition, so its scores are effectively noise and the loop has nothing to climb. Evaluator–optimiser works only when the quality signal is objectively checkable; a subjective criterion needs a human judgement or a decomposition into checkable sub-criteria.",
        "The generator's prompt is too weak and needs examples of authentic patterns.",
        "The iteration cap is too low; raising it will let the loop converge.",
        "The evaluator and generator should use different models to avoid correlated errors."
      ],
      "answer": 0,
      "explanation": "Evaluator–optimiser converges only when the evaluator can reliably rank candidates. \"Authenticity to the regional tradition\" has no objective definition, so the scores are close to noise, the generator has no gradient to follow, and the loop burns its cap without improving — the observed behaviour exactly. The pattern's precondition is a checkable quality signal; where the criterion is genuinely subjective, the options are a human judgement in the loop or decomposition into sub-criteria that are checkable (stitch density, motif inventory, thread count). B improves the first draft and leaves the loop still unable to tell whether a revision helped. C buys more iterations of the same non-convergence. D decorrelates errors on a signal that has no truth to be correlated against. Source: new teaching point 2.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-7-4",
      "scenario": "",
      "domain": 3,
      "stem": "A partner needs their orchestrator agent to delegate work to a specialist compliance agent that a different vendor builds, deploys, and versions independently. The two must not share memory, tools, or direct resource access. Which mechanism fits?",
      "options": [
        "An MCP server exposing the compliance checks as tools.",
        "An agent-to-agent protocol, where the remote agent is discovered via its published capability document and treated as opaque.",
        "Subagents inside a single orchestrated session.",
        "A shared code library imported by both agents."
      ],
      "answer": 1,
      "explanation": "Independently built, deployed, and versioned by a different vendor, with no shared memory, tools, or resource access — that is the opaque-agent case, and an agent-to-agent protocol is the mechanism, with capability discovery via the remote agent's published card.\n\nA: wrapping another organisation's autonomous agent as a set of tools collapses a stateful, multi-turn peer into stateless function calls.\n\nC: subagents live inside one orchestrated session and share the container and filesystem. That is the opposite of the stated isolation requirement.\n\nD: a shared library couples two independently deployed systems at build time.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-7-5",
      "scenario": "",
      "domain": 3,
      "stem": "For which situation is a direct API integration the better choice over an MCP server?",
      "options": [
        "Five different Claude clients need the same tool.",
        "The partner wants tools reachable from Claude Desktop.",
        "Exactly one application will ever call this capability.",
        "The partner wants to share tools with an external vendor."
      ],
      "answer": 2,
      "explanation": "MCP's payoff is reuse across clients. If exactly one application will ever call the capability, MCP adds architectural overhead without the payback — a direct integration is the simpler, defensible choice.\n\nA, B, D: each involves more than one consumer, or an external consumer, which is precisely when MCP earns its complexity.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-7-6",
      "scenario": "",
      "domain": 4,
      "stem": "A greeting-card publisher's copy-generation service shows healthy dashboards: median latency inside budget, error rate under 0.3%, mean cost per request close to the modelled figure. The monthly invoice is three times the forecast. What is the most likely explanation and the right instrumentation response?",
      "options": [
        "The forecast was built on optimistic assumptions and should simply be revised upward.",
        "Aggregate metrics hide the tail. Decompose cost per request rather than averaging it, and a small fraction of requests — typically the longest inputs — will be found consuming most of the budget. That band is what the fix must target.",
        "Prompt caching is not enabled; switch it on across all prompts and re-measure.",
        "Move all traffic to a cheaper tier and accept the quality trade-off."
      ],
      "answer": 1,
      "explanation": "Every dashboard here reports a central tendency, and a mean cost per request is exactly the statistic that hides a heavy tail. Decomposing cost per request rather than averaging it typically shows a small fraction of requests — the longest inputs — consuming most of the budget while the median stays comfortably inside the modelled figure. That band is what the fix has to target, and it is invisible until the aggregate is broken open.\n\nA: revising the forecast to match the invoice accepts the spend without understanding it, and the next distribution shift moves it again.\n\nC: caching helps where a large stable prefix is called often. Applied blindly it can cost more than it saves on infrequent prompts, and it does not address a tail driven by input length.\n\nD: a blanket downgrade trades quality across all traffic to solve a problem concentrated in a small band, and does it without an eval.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-7-7",
      "scenario": "",
      "domain": 2,
      "stem": "A pest-control group's booking assistant sends only the newest user message on each request, assuming the service retains the conversation. Users report the assistant forgetting details from two turns earlier. A developer also wants to switch the assistant into a terser mode mid-conversation, and has been editing the top-level system instruction to do it — after which the first request in the new mode is markedly slower and more expensive. What is the correct assessment?",
      "options": [
        "Both problems are cache effects; a longer cache lifetime resolves them together.",
        "The service does retain conversation state, but only within a session window that the assistant's idle periods exceed.",
        "The API is stateless, so every request must carry the full history — conversation state is the application's responsibility. And the mode switch should be appended as a system-role message within the message list rather than edited into the top-level instruction, because editing the front of the prompt invalidates the cached prefix for the whole conversation. ⚠️ Verify current model support for in-conversation system messages.",
        "History should be summarised and the summary sent instead of the full transcript, with the mode switch written into the summary."
      ],
      "answer": 2,
      "explanation": "Two distinct facts, one root understanding. The API is stateless: nothing persists between requests, so every call must carry the full history and conversation state is the application's responsibility — which is why sending only the newest message loses everything earlier. And caching is a prefix match, so editing the top-level system instruction changes the front of the prompt and invalidates the cached prefix for the whole conversation; appending a system-role message within the message list places the new instruction after the cached history and leaves it intact. ⚠️ Verify current model support for in-conversation system messages — the capability is model-gated.\n\nA: a longer cache lifetime does not address statelessness at all, and does not help the mode switch: the problem is invalidation by content change, not expiry by time.\n\nB: the service does not retain conversation state under any window. This is the most tempting distractor because it explains the symptom plausibly and leads to building a session-timeout workaround for a non-existent mechanism.\n\nD: sending a summary instead of the transcript is a deliberate context-management technique with a known cost (specifics degrade), not a correction of the misunderstanding, and it does nothing about the cache invalidation.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-7-8",
      "scenario": "",
      "domain": 1,
      "stem": "For each scenario, identify the most appropriate architectural pattern. Choices may be used more than once.\n\nScenario 3 of 5: Investigating a production incident where the diagnostic path depends entirely on what each log query reveals.",
      "options": [
        "single augmented LLM call",
        "fixed workflow",
        "autonomous agent",
        "multi-agent system"
      ],
      "answer": 2,
      "explanation": "1 → single augmented LLM call · 2 → fixed workflow · 3 → autonomous agent · 4 → multi-agent system · 5 → single augmented LLM call Scenarios 1 and 5 are single transformations with the needed context supplied — one augmented call each, with retrieval or a glossary as the augmentation; no sequencing and no planning are involved. Scenario 2 is a stable, repeating sequence, which is a workflow. Scenario 3's path depends on what each step reveals, the defining condition for an autonomous agent. Scenario 4 needs distinct specialists with their own tools and context, coordinated into one output — multi-agent.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-7-9",
      "scenario": "",
      "domain": 6,
      "stem": "Midway through a build, stakeholders keep requesting additions — new data sources, extra user groups, additional output formats. Which TWO practices best manage this while preserving the relationship? (Choose TWO)",
      "options": [
        "Absorb all requests silently to keep stakeholders happy",
        "Assess each request against the agreed success criteria and scope baseline, making the impact visible before accepting it",
        "Refuse all changes until the original scope has shipped",
        "Implement the requests but quietly reduce testing to stay on schedule",
        "Re-baseline timeline, cost, and risk with sponsor sign-off when accepted changes materially alter the plan"
      ],
      "answer": [
        1,
        4
      ],
      "explanation": "Healthy change management makes each request's impact visible against the agreed baseline, and formally re-baselines timeline, cost, and risk when accepted changes move it. The relationship survives because nothing is hidden: stakeholders get to choose knowingly between the addition and the schedule.\n\nA: erodes the project invisibly. Silent absorption means the schedule slips for reasons the sponsor never agreed to and cannot see.\n\nC: erodes the relationship. A blanket refusal treats every request as illegitimate, including the ones that genuinely matter more than something already in scope.\n\nD: trades quality for schedule in the dark, which is the most damaging option here: the sponsor is not told that the cost of their addition was paid out of testing.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-7-10",
      "scenario": "",
      "domain": 6,
      "stem": "Six weeks after handoff, the partner's team cannot explain why a particular routing threshold was set to 0.85. What practice would have prevented this?",
      "options": [
        "More comprehensive code comments.",
        "A longer handoff meeting.",
        "Recording design rationale — the decision, its alternatives, and the constraint that drove it — in a durable artifact rather than leaving it in the Architect's head.",
        "Assigning a dedicated support engineer."
      ],
      "answer": 2,
      "explanation": "Design rationale that lives only in the Architect's head does not survive the handoff. The threshold's value, the alternatives, and the constraint that drove it belong in a durable artifact.\n\nA: comments explain code, not architectural constraint.\n\nB: a longer meeting still transfers nothing durable.\n\nD: a support engineer inherits the same gap.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-7-11",
      "scenario": "",
      "domain": 1,
      "stem": "A veterinary group's inbound client messages fall into distinct kinds: billing questions, prescription refill requests, clinical triage, and emergencies that must reach a person immediately. Each kind needs different handling and a different backend. Which workflow sub-pattern fits?",
      "options": [
        "Chaining — each message passes through the same ordered stages.",
        "Evaluator-optimizer — draft a reply, grade it, and revise until it passes.",
        "Routing — a classifier reads the message and sends it down the path its kind requires, including a direct path to a human queue.",
        "A single augmented call handling all four kinds from one instruction set."
      ],
      "answer": 2,
      "explanation": "Routing is the shape where inputs vary in kind and different kinds require different handling: a classifier reads the message and sends it down the path its kind requires — a retrieval index for billing questions, a transactional service for refills, a human queue for emergencies. Same entry point, different handling paths.\n\nA: chaining applies where every input passes through the same ordered stages. Here the point is that they must not.\n\nB: evaluator-optimizer applies where a single attempt is not reliable enough and a check drives revision. Nothing in the stem describes a quality loop.\n\nD: one instruction set covering four kinds with different backends is how the emergency path ends up handled like a billing question.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-7-12",
      "scenario": "",
      "domain": 1,
      "stem": "A claims-processing solution uses four specialist agents: intake, fraud screening, policy validation, and payout calculation. The business requires a complete, ordered audit trail of every decision, and later agents must not run if an earlier agent flags an exception. Which orchestration strategy best satisfies these requirements?",
      "options": [
        "A supervisor/orchestrator that invokes each specialist in sequence, records outcomes, and halts the chain on an exception",
        "Peer-to-peer handoffs where each agent decides which agent to invoke next",
        "Running all four agents in parallel and merging their outputs at the end",
        "A shared message board that all agents monitor and respond to opportunistically"
      ],
      "answer": 0,
      "explanation": "A supervisor gives central sequencing, a single point at which to record the ordered audit trail, and the authority to halt on an exception — all three stated requirements, guaranteed structurally rather than hoped for. The ordering and the stop condition live in the orchestrator's code, not in any agent's judgement.\n\nB: makes ordering and halting emergent rather than guaranteed. If each agent chooses its successor, the audit trail's shape depends on runtime decisions and no component owns the stop rule.\n\nC: violates the requirement that later stages not run after a flag — parallel execution means fraud screening and payout calculation are already running when the exception is raised.\n\nD: leaves sequencing and exception handling to chance. Opportunistic response is the opposite of the deterministic, ordered trail the business asked for.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-7-13",
      "scenario": "",
      "domain": 4,
      "stem": "A caravan park's booking assistant was changed to a new prompt. Overall booking-completion rate rose from 71% to 76%, and the change shipped. Two months later, complaints from touring-pitch customers are up sharply. Analysis shows completion for touring pitches fell from 68% to 61%, while completion for static caravans rose from 74% to 88%. In the trial period the traffic mix had shifted towards static caravans. What does this show?",
      "options": [
        "The trial was too short and should have run for a full season.",
        "The touring-pitch decline is within normal variation and not attributable to the change.",
        "The completion rate is the wrong metric and should be replaced by customer satisfaction.",
        "An aggregate improvement can hide a regression in a segment when the segment mix changes between periods — the headline rose because more of the traffic sat in the segment that improved, not because the system got better for everyone. Metrics that gate a release must be reported by segment, with the mix held constant or explicitly accounted for."
      ],
      "answer": 3,
      "explanation": "The headline moved because the mix moved, not because the system improved for anyone. With static caravans over-represented in the trial period and improving sharply, the weighted average rose while touring pitches — the segment that regressed — were diluted out of the number. Gating metrics have to be reported per segment, with the mix either held constant across periods or explicitly adjusted for; otherwise a composition shift is indistinguishable from a genuine improvement. A would have collected more data of the same confounded kind. B is contradicted by a seven-point fall alongside a rise in complaints. C discards a metric that works fine once it is decomposed. Grounded in the course notes (M2 A-B & Obs; segmenting a blended metric).",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-7-14",
      "scenario": "",
      "domain": 4,
      "stem": "A brass band instrument hire business is planning a bulk extraction over its historical hire agreements and needs to know, before submitting anything, whether a typical agreement plus the extraction tool definition will fit comfortably in the context window, and roughly what the job will cost. An engineer proposes estimating with a widely used open-source tokenizer library already in the codebase for another provider. What should the architect recommend?",
      "options": [
        "Use the API's token-counting endpoint, which returns the exact input token count for a prospective request, is model-specific, and is free to call. Third-party tokenizers built for other providers are calibrated to different vocabularies and miscount — particularly on code and non-English text — which is exactly the wrong error to build a context-fit decision on.",
        "Use the tokenizer library, since token counts are close enough across providers for a budgeting exercise and it avoids an extra API round trip.",
        "Submit a small sample through the synchronous API and read the usage figures from the responses, since only a real request reflects true tokenisation.",
        "Estimate from character count using a fixed characters-per-token ratio, which is provider-independent and adequate for planning."
      ],
      "answer": 0,
      "explanation": "The API's token-counting endpoint returns the exact input token count for a prospective request, is model-specific, and is free to call — which makes it the correct instrument for deciding whether a document plus its tool definition fits, and for estimating the cost of a bulk job before submitting it. Third-party tokenizers built for other providers are calibrated to different vocabularies and miscount, and they miscount most on exactly the content where the margin matters.\n\nB: \"close enough\" is the assumption that fails. An undercount here produces a context-fit decision that looks safe and is not, discovered only when a portion of the batch errors.\n\nC: sampling through the synchronous API does give real numbers, but it costs tokens and latency to learn what a free endpoint reports directly, and it still has to be repeated per document shape.\n\nD: a fixed characters-per-token ratio is a cruder version of the same error, and it is provider-independent only in the sense of being uniformly wrong.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-7-15",
      "scenario": "",
      "domain": 2,
      "stem": "An antiquarian book dealer's provenance research system aggregates subagent output into roughly 75,000 tokens before synthesis. Monitoring shows the synthesis agent reliably cites material from the first 15,000 tokens and the last 10,000, but frequently omits findings in the middle 50,000 even when they answer the research question directly. How should the aggregated input be restructured?",
      "options": [
        "Lead with a key-findings digest, then organise the body under explicit section headings so the middle of the input is navigable rather than undifferentiated.",
        "Summarise every subagent's output down to a combined 20,000 tokens so the whole input sits in the reliably processed range.",
        "Split synthesis into two calls, processing the search findings to completion first and then adding the document findings.",
        "Rotate which subagent's output appears first from run to run, so both sources get top position over time."
      ],
      "answer": 0,
      "explanation": "Attention is not uniform across a long input: material at the start and end is used far more reliably than material in the middle. Putting a key-findings digest first uses the strongest position for the content that matters most, and explicit section headings give the body a structure the model can navigate rather than a wall of undifferentiated text.\n\nB: dropping to 20,000 tokens discards the detail synthesis exists to work from. It solves a positional problem by deleting the material.\n\nC: two passes split the comparison the synthesis step is for: findings that should be weighed against each other never appear together, and state has to be carried across the boundary.\n\nD: rotation distributes the loss rather than removing it. Every run still loses its middle; you just cannot predict which source it comes from.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-7-16",
      "scenario": "",
      "domain": 1,
      "stem": "A turret-clock maintenance company runs an agent that plans each engineer's day. The agent reads the job list, decides visit order, and writes the route. It occasionally produces routes that revisit the same tower twice or skip a job with a contractual deadline. Investigation shows the ordering decision is a constrained optimisation over a known job set with known travel times. Which two changes best address this? (Choose TWO)",
      "options": [
        "Raise the model tier for the planning step so it reasons more carefully about the constraints.",
        "Move the ordering step out of the model and into a deterministic solver, leaving the agent to gather inputs and explain the resulting route.",
        "Add few-shot examples of correctly ordered routes covering the common tower clusters.",
        "Express the contractual deadline as a hard constraint the solver enforces, rather than as an instruction the model is asked to respect.",
        "Have a second agent review each route and send it back when it finds a violation."
      ],
      "answer": [
        1,
        3
      ],
      "explanation": "The step has a closed input set, known costs, and a checkable definition of correct — that is an optimisation, not a judgement, and a solver returns the right answer every time where a model returns a plausible one most of the time. D completes it: a contractual deadline expressed as an instruction is advisory; expressed as a solver constraint it cannot be violated. A buys a better failure rate on a problem that should have none. C has the same ceiling — examples make violations rarer, not impossible. E adds a second probabilistic component to check the first, doubling cost and latency to catch some fraction of an error class that a solver eliminates. Grounded in the course notes (M1 Decomposition, Pattern Selection).",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-7-17",
      "scenario": "",
      "domain": 2,
      "stem": "A system prompt contains a critical rule (\"never quote internal pricing\") buried in the middle of 12,000 tokens of product context. The rule is followed inconsistently. Rewording it has not helped. Which change is most likely to improve adherence?",
      "options": [
        "Repeat the rule verbatim after every paragraph of product context",
        "Move the critical rule to the beginning or end of the prompt and separate rules from reference content with clear structure",
        "Reduce the temperature to zero so the model behaves deterministically",
        "Switch the rule to upper case so the model treats it as higher priority"
      ],
      "answer": 1,
      "explanation": "Critical rules buried mid-context suffer from positional attention effects. Placing the rule at the start or end, and structurally separating rules from reference material so the two are not competing in the same undifferentiated block, is the highest-leverage fix — and the fact that rewording failed is the evidence that position, not phrasing, is the problem.\n\nA: bloats the prompt and dilutes it further. Dozens of repetitions add thousands of tokens and make every other instruction compete against the noise.\n\nC: affects sampling randomness, not rule salience. A rule the model is not attending to is not followed more reliably at temperature zero; the same omission simply becomes repeatable.\n\nD: this is superstition. Capitalisation is not a priority mechanism, and it leaves the rule in the same weak position.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-7-18",
      "scenario": "",
      "domain": 5,
      "stem": "A pharmacy benefit manager's claims assistant can call `verify_member`, `lookup_claim` and `issue_adjustment`. Telemetry shows that in roughly 9% of sessions the assistant calls `issue_adjustment` using a member name taken from the chat, without a verified member ID, producing adjustments against the wrong account. What is the most effective change?",
      "options": [
        "Rewrite the system prompt to state that member verification must always precede an adjustment.",
        "Add a programmatic precondition that blocks `lookup_claim` and `issue_adjustment` until a verified member ID has been returned by `verify_member` — when correct behaviour is a required ordering, software gives a deterministic guarantee that prompt-level guidance cannot.",
        "Add few-shot examples in which the assistant verifies the member before every adjustment.",
        "Introduce a classifier that detects adjustment intent and routes those sessions to a stricter agent configuration."
      ],
      "answer": 1,
      "explanation": "When correct behaviour is a required ordering, software gives a deterministic guarantee that prompt-level guidance cannot. A precondition that blocks the downstream tools until a verified member ID exists makes the failure impossible rather than unlikely — and 9% of sessions producing adjustments against the wrong account is what \"unlikely\" looks like at volume in a regulated setting.\n\nA: a clearer instruction reduces the rate. The remaining rate is misapplied claims adjustments.\n\nC: few-shot examples demonstrate the sequence without enforcing it. Same class of guarantee that has already failed.\n\nD: a classifier that detects adjustment intent addresses routing, not ordering. It is a heavier machine solving a different problem, and the stricter configuration it routes to still needs the precondition.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-7-19",
      "scenario": "",
      "domain": 2,
      "stem": "An ice rink chain's booking-and-incident assistant runs every pipeline step on the highest model tier. Ninety days in, monthly cost is six times the figure in the proposal, median latency is well above the agreed target, and customer-satisfaction scores are unchanged from the pre-launch baseline. What is the right correction?",
      "options": [
        "Cut the retrieved context per call until the cost lands inside the ceiling.",
        "Move every step to the cheapest tier and monitor for complaints.",
        "Build an eval set covering what each step actually does, then select a tier per step against it, keeping the top tier only where the eval shows it earns its place.",
        "Leave the tiers alone and enable prompt caching on the system prompt."
      ],
      "answer": 2,
      "explanation": "No tier decision was ever made, and the absence of a deliberate choice is not neutral — it defaults to the most expensive option on every step. The fix is to build the eval set that should have existed during design, covering what each step actually does, and choose a tier per step against it. Typically a classification or routing step moves down several tiers with no measurable regression while one step genuinely needs the top tier; unchanged satisfaction scores are evidence that most of the spend is buying nothing.\n\nA: cuts input to control cost, degrading quality on a system whose quality is already not the problem. It also leaves the latency issue untouched.\n\nB: an undirected downgrade with no eval is the same mistake inverted: a tier decision made without evidence, this time risking regression instead of cost.\n\nD: caching reduces the input cost of a stable prefix. It does nothing about running every step on the most expensive tier, and nothing about latency.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-7-20",
      "scenario": "",
      "domain": 5,
      "stem": "A scrap-metal recycler extracts weights and material grades from weighbridge tickets, with a human reviewing anything uncertain. The team wants to formalise the routing. Which two design choices are correct? (Choose TWO)",
      "options": [
        "Output confidence per extracted field and calibrate the review threshold against a labelled validation set, rather than choosing a threshold by intuition.",
        "Have the model state how confident it is in plain language at the end of each extraction, and route to review whenever it expresses doubt.",
        "Set one global threshold derived from the system's aggregate accuracy figure and apply it to every ticket type.",
        "Escalate every ticket whose extraction the model did not explicitly describe as certain.",
        "Route extractions whose source is ambiguous — smudged, overwritten, or from an unfamiliar ticket format — to review regardless of confidence score, and keep auditing the automated band."
      ],
      "answer": [
        0,
        4
      ],
      "explanation": "Confidence must be per field and the threshold must be calibrated against a labelled validation set — a threshold chosen by intuition is an unmeasured routing decision on every ticket. And confidence score is not the only routing input: extractions whose source is ambiguous (smudged, overwritten, an unfamiliar format) belong in review regardless of the score, because the score itself is least trustworthy on inputs unlike the calibration set. Continuing to audit the automated band closes the loop.\n\nB: a model's plain-language expression of confidence is the same poorly calibrated self-assessment as a numeric self-rating, with the added problem of being unparseable.\n\nC: one global threshold derived from an aggregate figure inherits the aggregate's blindness: it will be too loose for the hardest ticket type and too tight for the easiest.\n\nD: routing on whether the model volunteered certainty makes the router a function of phrasing. It escalates verbose hedging and auto-approves confident errors.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-7-21",
      "scenario": "",
      "domain": 3,
      "stem": "A media group's editorial agent needs live rights-and-clearance status for individual assets from an internal rights-management system that the same team owns and can schematise. A vendor proposes exposing the rights system as an independently deployed agent and delegating to it over an agent-to-agent protocol. What is the correct assessment?",
      "options": [
        "The vendor's proposal is correct, because delegation scales better than tool calls.",
        "Either mechanism is equivalent; the choice is a matter of team preference.",
        "This is a tool call, not a delegation: the rights system is a function the team owns and can schematise, so a tool exposed through the direct API — or through MCP if the same tool must be reachable from more than one Claude client — is the right mechanism.",
        "Neither fits; rights data should be served from a nightly export instead."
      ],
      "answer": 2,
      "explanation": "The test is what sits on the other side. Here it is a system the same team owns and can schematise — a function with a request and a result — which makes it a tool, not an autonomous peer. Expose it through the direct API if only this product will use it, or through MCP if the same tool must be reachable from more than one Claude client. An agent-to-agent protocol is for delegating to an agent another team builds, deploys, and versions independently.\n\nA: introducing a protocol surface and its auth model to call your own service is cost without payback. Delegation is not a scaling technique here.\n\nB: the mechanisms are not equivalent: one is a call-and-result inside your trust boundary, the other is a task lifecycle across an organisational boundary.\n\nD: a nightly export is retrieval standing in for live state, which is the wrong mechanism for \"current clearance status\" and would return confidently stale answers.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-7-22",
      "scenario": "",
      "domain": 4,
      "stem": "A partner wants to know whether a proposed change improved quality. Which is the strongest evidence?",
      "options": [
        "A statistically meaningful improvement on the acceptance metrics defined before the change, measured on held-out cases.",
        "Positive feedback from three pilot users.",
        "Reduced token usage.",
        "Fewer support tickets in the following week."
      ],
      "answer": 0,
      "explanation": "A meaningful movement on metrics defined before the change, measured on held-out cases, is the only claim that survives scrutiny. Defining the metric afterwards invites selecting the one that happened to move.\n\nB: three pilot users is anecdote.\n\nC: cheaper is not better.\n\nD: a one-week ticket count is confounded by everything else that changed.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-7-23",
      "scenario": "",
      "domain": 3,
      "stem": "A shipping chandler's procurement assistant reaches its ERP through an MCP server configured with a single long-lived service account. Every call succeeds and no user has ever reported a permission problem. During an audit, the chandler cannot show which buyer authorised a particular purchase order the assistant raised, and cannot restrict one buyer's assistant from touching another division's suppliers. What is the correct assessment?",
      "options": [
        "This is an authorization and audit gap, not a connectivity one — the integration authenticates successfully while collapsing every user into one identity, so there is no per-user permission boundary and no attributable trail. Credentials must carry the acting user's identity, with authorization enforced server-side.",
        "The gap is in logging; adding the requesting user's ID to each call's log record restores attribution.",
        "The service account's scope is too broad; narrowing it to the minimum set of ERP operations resolves the finding.",
        "This is acceptable for a machine integration, provided the service account's credentials are rotated on a schedule."
      ],
      "answer": 0,
      "explanation": "Every call succeeding is the point: authentication works, and authorization does not exist. A single service account collapses every buyer into one identity, so there is no per-user permission boundary to restrict one division's suppliers from another's, and no attributable trail to answer who authorised a purchase order. Credentials must carry the acting user's identity with authorization enforced server-side. \"It authenticates\" and \"it is authorized correctly\" are different claims, and no user complaint will ever surface the difference.\n\nB: logging the requesting user's ID produces a record the application asserts about itself. It is an application-side claim, not an independently-enforced boundary, and it still cannot prevent cross-division access.\n\nC: narrowing the service account's scope reduces blast radius for every user equally. It cannot express \"this buyer, these suppliers\", which is the finding.\n\nD: rotation limits the window on a compromised credential and has no bearing on per-user authorization or attribution. Machine integrations acting on behalf of identifiable users still need those.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-7-24",
      "scenario": "",
      "domain": 1,
      "stem": "A land-surveying firm's title-research coordinator needs three independent lookups for each parcel: the deed registry, the easement index and the tax roll. Neither result depends on the others. The coordinator currently spawns one subagent, waits for it, spawns the next, waits, then spawns the third. Parcel research takes nine minutes. What should change?",
      "options": [
        "Issue all three subagent calls in a single coordinator turn so they run concurrently, and serialise only where a genuine data dependency exists.",
        "Combine the three lookups into one subagent with all three tools, removing two spawn cycles.",
        "Reduce each subagent's context budget so it completes faster.",
        "Cache registry results across parcels, since adjacent parcels share many records."
      ],
      "answer": 0,
      "explanation": "Multiple subagent calls issued in a single coordinator turn run concurrently. Three independent lookups with no data dependency between them are the textbook case, and issuing them across successive turns and awaiting each serialises work for no reason — which is where most of the nine minutes goes. Serialise only where a genuine dependency exists.\n\nB: one subagent with all three tools removes two spawn cycles and still performs the three lookups sequentially inside one context. It also concentrates three sets of tool output into a single agent's window.\n\nC: a smaller context budget does not change the fact that the three lookups happen one after another.\n\nD: cross-parcel caching is a sound optimisation for a different problem (repeated records) and leaves the per-parcel critical path serialised.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-7-25",
      "scenario": "",
      "domain": 3,
      "stem": "An architect proposes a design where an MCP server accepts the token the client presents and forwards it unchanged to a downstream API. What is the problem?",
      "options": [
        "Nothing — this is the standard delegation pattern.",
        "Token passthrough: the server must not accept tokens that were not issued for it, because it breaks audience validation and the downstream audit trail.",
        "It adds latency to every call.",
        "It requires the client and server to share a signing key."
      ],
      "answer": 1,
      "explanation": "Token passthrough is an explicitly forbidden anti-pattern: an MCP server must not accept tokens that were not issued for it. Doing so breaks audience validation, bypasses controls keyed to the audience, and corrupts the downstream audit trail — the downstream service sees an identity that is not the caller's.\n\nA: it is an anti-pattern, not the standard pattern.\n\nC: latency is not the concern.\n\nD: shared signing keys are unrelated to audience validation.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-7-26",
      "scenario": "",
      "domain": 5,
      "stem": "A lending model shows different approval rates across demographic groups. The partner's position is that fairness is the model provider's responsibility. Which correction is right?",
      "options": [
        "They are correct; bias originates in pre-training.",
        "Unequal outcomes can enter through the partner's data, features, thresholds, and routing; the deploying organisation must measure and explain outcomes in its own system.",
        "Fairness cannot be measured in generative systems.",
        "Switching model providers resolves the issue."
      ],
      "answer": 1,
      "explanation": "Unequal outcomes can enter through the deploying organisation's own data, feature choices, thresholds, and routing rules. Fairness is not fully inherited from the model provider; the deployer must measure and explain outcomes in its own system.\n\nA: pre-training is one contributor, not the whole causal path.\n\nC: outcome disparities are measurable, which is precisely the obligation.\n\nD: changing provider does not change the deployer's data or thresholds.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-7-27",
      "scenario": "",
      "domain": 4,
      "stem": "A commercial laundry is about to build an assistant that classifies incoming linen-damage claims and calculates settlements. The team plans to write the prompt, ship it to a pilot site, and refine it from whatever the site reports. The architect pushes back. What should be built first?",
      "options": [
        "A fallback path to a human for any claim the assistant cannot classify, so pilot users are never blocked.",
        "A test set defined before implementation — representative claims with their expected classifications and settlements, deliberate edge cases, and the accuracy and latency the system must meet — plus a prompt iterated on a sample of it, so the pilot measures against a stated bar instead of defining one retrospectively.",
        "Detailed observability, so pilot behaviour can be reconstructed and analysed in full.",
        "A second independent implementation to compare against, establishing which approach performs better before the pilot."
      ],
      "answer": 1,
      "explanation": "Define the test set before implementation: representative claims with expected classifications and settlements, deliberate edge cases, and the accuracy and latency the system must meet — then iterate the prompt against a sample of it. Without that, the pilot has no bar to measure against, so \"whatever the site reports\" becomes the specification retrospectively, and every disagreement about whether the system is good enough is unresolvable. Iterating on a sample first also avoids discovering a prompt defect after the pilot has run on real claims.\n\nA: a human fallback is a necessary operational control and measures nothing. A pilot that never blocks a user can still be systematically wrong about settlements.\n\nC: observability lets you reconstruct what happened. It does not tell you whether what happened was correct, which requires expected outputs.\n\nD: two implementations compared against each other establishes which is better without establishing whether either is acceptable, at twice the build cost.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-7-28",
      "scenario": "",
      "domain": 7,
      "stem": "An engineering group's platform team is writing guidance for long debugging sessions with Claude Code. Two problems recur: engineers resume a week-old named session and get answers built on file contents that have since changed, and codebase exploration fills the window with output nobody needs, leaving no room for the fix. Which two practices should the guidance recommend? (Choose TWO)",
      "options": [
        "Start a fresh session, opening it with a short summary of what was established, whenever enough has changed that prior tool results are stale — a new session with an accurate summary is more reliable than resuming onto stale file reads.",
        "Delegate verbose exploration to an isolated context — a forked skill or an exploration subagent that returns only a summary — so discovery output never enters the main session.",
        "Raise the context limit for debugging sessions so both the exploration output and the fix have room.",
        "Compact repeatedly as the primary strategy, since it reclaims window space without losing the session.",
        "Keep one long-lived session per investigation, so context accumulated over the week is never lost."
      ],
      "answer": [
        0,
        1
      ],
      "explanation": "Two problems, two mechanisms. When enough has changed that prior tool results are stale, a fresh session opened with a short accurate summary of what was established is more reliable than resuming onto week-old file reads — the instinct to preserve a long session is wrong once the underlying files have moved. And verbose exploration belongs in an isolated context: a forked skill or an exploration subagent that reads widely and returns only a summary, so discovery output never enters the main session and there is room left for the fix.\n\nC: raising the limit accommodates the exploration output rather than keeping it out. The same session fills the larger window with the same material.\n\nD: compaction as the primary strategy destroys exactly the specifics a debugging session depends on: file paths, line numbers, exact error strings, version numbers.\n\nE: one long-lived session per investigation is the practice that produced the first problem. Context accumulated over a week is partly stale, and stale context is worse than absent context because it looks authoritative.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-7-29",
      "scenario": "",
      "domain": 3,
      "stem": "A seismic monitoring network indexes long technical reports for its analysis assistant. Documents are split into fixed 800-token windows. Retrieval returns fragments of measurement tables separated from their headers and units, and the assistant cannot tell whether a returned figure is from 2019 or 2024, or which network it describes. What should the architect change?",
      "options": [
        "Increase the chunk size to 3,000 tokens so most tables fit inside a single chunk.",
        "Switch to sentence-boundary chunking with a larger overlap between chunks.",
        "Chunk on the document's structure so a table stays with its header and caption, and attach metadata to every chunk — document, section, publication date, network, issuing body — so retrieval can filter and answers can be attributed.",
        "Retrieve more chunks per query and let the model reassemble the tables from the fragments."
      ],
      "answer": 2,
      "explanation": "There are two separate defects and this fixes both. Fixed windows cut tables away from the headers and units that make their numbers meaningful, so chunk on document structure to keep the unit of meaning intact. And a chunk with no metadata cannot be dated, filtered or attributed, so attach document, section, date, network and issuing body at index time.\n\nA: helps some tables and wastes context on others, and a 3,000-token chunk still carries no date or network, so the attribution failure is untouched.\n\nB: sentence boundaries are the right instinct for prose and the wrong unit for tabular data; overlap duplicates rows without restoring headers.\n\nD: pays more tokens per query to reassemble what was destroyed at index time, and still cannot tell 2019 from 2024 because that information was never stored.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-7-30",
      "scenario": "",
      "domain": 3,
      "stem": "A public-health agency's orchestrator must delegate case-classification work to a specialist agent that a partner agency builds, hosts, and versions independently. How does the calling agent learn what the remote agent can do and how to authenticate to it?",
      "options": [
        "From the MCP server manifest the remote agent publishes.",
        "From a shared code library both agencies import at build time.",
        "From the remote agent's published capability document at a well-known endpoint, which declares its skills, supported modalities, and accepted authentication schemes; identity then travels at the HTTP transport layer rather than in the protocol payload.",
        "From the orchestrator's static subagent roster, configured at deployment time."
      ],
      "answer": 2,
      "explanation": "A remote agent that another organisation builds, hosts, and versions is discovered through its published capability document at a well-known endpoint — the Agent Card — which declares its skills, supported input/output modalities, and the authentication schemes it accepts. Identity is established at the HTTP/transport layer, not carried in the protocol payload, which is why standard client-server security applies.\n\nA: MCP is the vertical axis: agent to tools. It is not how one autonomous agent discovers another's capabilities.\n\nB: a shared library is a build-time coupling between two codebases, which is exactly what independent deployment and versioning rule out.\n\nD: a static subagent roster is in-platform orchestration inside one session and one organisation. Subagents are context-isolated but share the container and filesystem; agents across organisations share nothing.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-7-31",
      "scenario": "",
      "domain": 4,
      "stem": "A ski resort's guest-services assistant tested a revised prompt across May and June, showing a clear improvement in task success. Winter traffic brings a different mix of requests — lift-status queries, avalanche-closure questions, and equipment-rental exceptions — almost absent from the test period. What should the architect do before shipping?",
      "options": [
        "Extend the test by one week to increase confidence in the observed effect.",
        "Ship it and monitor task success weekly, rolling back if it degrades.",
        "Increase the sample size in the same window until the confidence interval tightens.",
        "Validate the change against the input distribution the system will actually see, including the seasonal request classes absent from the test window — prompt changes interact with input types, and a change that helps typical inputs can degrade edge classes that appear rarely in the test period and frequently later."
      ],
      "answer": 3,
      "explanation": "LLM experiments carry a failure mode classical A/B tests do not: interaction effects between the treatment and specific input types. A prompt change that improves performance on the inputs present during the test window can degrade performance on classes that appear rarely then and frequently later — and a seasonal business is the clearest case of that. Test-period and input-distribution alignment matters more here than in most software contexts.\n\nA: another week of the same distribution adds precision about the wrong population.\n\nB: shipping and monitoring exposes the winter classes to a change that has never been evaluated against them, in the season when volume is highest.\n\nC: more samples of summer traffic tighten a confidence interval around a result that does not transfer.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-7-32",
      "scenario": "",
      "domain": 2,
      "stem": "For a well-specified extraction task with a rigid output schema running at very high volume, which prompting approach is the appropriate starting point?",
      "options": [
        "Chain-of-thought with extended thinking enabled, to maximise accuracy.",
        "Fine-tuning, because the task is repetitive.",
        "A multi-agent design with a verifier subagent.",
        "Zero-shot or few-shot with a constrained output schema; reserve chain-of-thought for tasks that need multi-step reasoning."
      ],
      "answer": 3,
      "explanation": "Match technique to task complexity. A well-specified extraction with a rigid schema needs constraint, not deliberation; chain-of-thought is for multi-step reasoning and costs tokens and latency at volume.\n\nA: reasoning depth adds cost and latency without addressing schema conformance.\n\nB: the standing guidance is to exhaust prompting before considering fine-tuning.\n\nC: a verifier subagent is heavy machinery for a schema-constrained extraction.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-7-33",
      "scenario": "",
      "domain": 4,
      "stem": "A pewter foundry extracts invoice data. On a batch of supplier invoices, validation flags a set where the date in the letterhead is three weeks earlier than the date in the payment terms footer. The model currently picks the letterhead date, which is the convention the prompt specifies. Accounts later find several of these were genuine supplier errors that should have been queried. What should the extraction do instead?",
      "options": [
        "Switch the convention to the footer date, which is closer to the payment obligation.",
        "Return null for the date when the two disagree, so the record is obviously incomplete.",
        "Add a validation-retry loop so the model re-reads the invoice and resolves the discrepancy itself.",
        "Extract both dates and emit a `conflict_detected` flag when they disagree, so an inconsistency in the source becomes a signal the business can act on rather than a choice the extraction silently makes."
      ],
      "answer": 3,
      "explanation": "The source document is internally inconsistent, which is information the business needs and the extraction is currently destroying. Extracting both values and raising a `conflict_detected` flag converts a silent choice into a signal accounts can act on — the supplier gets queried, which is the correct outcome. The general rule is to extract redundantly and let inconsistencies bubble up rather than resolving them inside the extraction. A replaces one arbitrary convention with another and keeps the errors invisible. B discards both known values and tells accounts nothing about why. C asks the model to adjudicate a discrepancy that has no correct answer from the document alone; retry-with-feedback fixes output errors, not source defects. Source: new teaching point 18.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-7-34",
      "scenario": "",
      "domain": 5,
      "stem": "A benefits agency routes only low-confidence, high-cost eligibility determinations to human review, so the queue holds fewer than 20 items a day. Reviewers still approve nearly everything within seconds. What is missing?",
      "options": [
        "A second reviewer on every item.",
        "A lower confidence threshold, so more items reach review.",
        "Mandatory retraining on the eligibility rules.",
        "The reviewer's view — the inputs that drove the determination, the model's output, and the reason the item was flagged — without which a reviewer cannot tell an edge case from routine traffic."
      ],
      "answer": 3,
      "explanation": "Two independent failures make review collapse, and this stem shows the second one. Volume has already been fixed — the queue is small and stakes-routed. What remains is the reviewer's view: without the inputs, the output, and the reason the item was flagged, the reviewer has nothing to check the output against and cannot distinguish an edge case from routine traffic.\n\nA: two reviewers with no context produce two uninformed approvals.\n\nB: lowering the threshold rebuilds the volume problem that stakes-based routing just solved.\n\nC: reviewers who know the rules still cannot apply them to an output whose inputs and flag reason they cannot see.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-7-35",
      "scenario": "",
      "domain": 3,
      "stem": "For each integration need, identify the most suitable connection mechanism. Choices may be used more than once.\n\nScenario 4 of 5: A new internal knowledge base should be discoverable and usable by any current or future agent in the organisation.",
      "options": [
        "MCP server",
        "direct API integration",
        "agent-to-agent protocol"
      ],
      "answer": 0,
      "explanation": "1 → MCP server · 2 → direct API integration · 3 → agent-to-agent protocol · 4 → MCP server · 5 → direct API integration Scenarios 1 and 4 need standardised, reusable, discoverable access for many present and future consumers — the case MCP exists for, and the reason to pay for a discovery layer at all. Scenarios 2 and 5 are deterministic, tightly scoped calls inside a pipeline the organisation already owns, where direct integration is simpler and no discovery is needed; in 2 the model is not even involved in the transfer. Scenario 3 crosses an organisational trust boundary between autonomous agents, which is agent-to-agent.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-7-36",
      "scenario": "",
      "domain": 5,
      "stem": "A résumé-screening assistant is found to score candidates from certain postcodes systematically lower. Names and demographic fields were already excluded from the input. What does this outcome most likely indicate, and what is the appropriate response?",
      "options": [
        "Proxy variables (such as postcode) can encode protected characteristics; conduct structured bias evaluation across demographic slices and remediate, with ongoing fairness monitoring",
        "The system is functioning correctly, since no protected attribute was directly used",
        "The training data of the base model is at fault and nothing can be done at the application layer",
        "The issue is cosmetic and can be resolved by hiding scores from recruiters"
      ],
      "answer": 0,
      "explanation": "Removing explicit attributes does not remove bias, because correlated proxies — postcode, school, employment gaps — carry the same signal. The response is structured evaluation across demographic slices to measure the disparity, remediation, and standing fairness monitoring so the fix is shown to hold rather than assumed to.\n\nB: mistakes formal compliance for fairness. Not using a protected attribute is not the same as not discriminating on it, which is exactly what the postcode pattern demonstrates.\n\nC: ignores the application layer's real levers — input design, evaluation across slices, thresholds, and review routing are all available, and the disparity is measurable here regardless of its origin.\n\nD: hides the harm instead of fixing it. The candidates are still scored lower and still rejected; only the visibility of the mechanism changes.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-7-37",
      "scenario": "",
      "domain": 2,
      "stem": "A gliding club summarises flight logs for its safety officer. Each summary call sends the club's 6,000-token operating handbook, the 400-token summarisation instructions, the current month's logs, and a timestamp header reading \"Generated at 14:32 on 3 August.\" Costs are higher than modelled and the cache hit rate is near zero. Which two changes reduce cost without reducing output quality? (Choose TWO)",
      "options": [
        "Shorten the operating handbook by removing sections the summariser rarely uses.",
        "Move the timestamp out of the leading prefix so the stable handbook and instructions form an unchanging prefix that can be cached across calls.",
        "Order the request so the stable content — handbook, then instructions — comes first and the volatile content, the logs and any per-call header, comes last.",
        "Drop to a smaller model tier for the summarisation step.",
        "Reduce the number of logs summarised per call."
      ],
      "answer": [
        1,
        2
      ],
      "explanation": "Caching is a prefix match: everything up to the breakpoint must be byte-identical between calls, so a timestamp near the front invalidates the 6,400 tokens behind it on every single call — which is why the hit rate is near zero. B removes the invalidator and C enforces the ordering the mechanism requires: stable content first, volatile content last. Together they turn the handbook and instructions into a reusable prefix at roughly a tenth of the input price on reads. A and E cut cost by cutting input, which changes what the summariser sees — the question asks for savings without reducing output quality. D trades quality for cost by definition and does not address the cache at all. Grounded in the course notes (M1 Model & Context Strategy) and the current caching contract.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-7-38",
      "scenario": "",
      "domain": 4,
      "stem": "A team's eval suite reports 94% pass on a summarisation feature, but users complain the summaries omit required regulatory disclosures. The evals score fluency and length. What is the defect?",
      "options": [
        "The pass threshold is set too low.",
        "The eval measures the wrong thing — it does not encode the acceptance criterion that actually matters.",
        "The sample size is too small.",
        "The model tier is mismatched to the task."
      ],
      "answer": 1,
      "explanation": "The eval measures fluency and length; the acceptance criterion that matters is presence of required disclosures. A high pass rate against the wrong metric is worse than no metric — it manufactures false confidence.\n\nA: raising the threshold on the wrong metric changes nothing.\n\nC: sample size is not the issue when the measurement itself is misaimed.\n\nD: the model is producing what it was asked and scored for.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-7-39",
      "scenario": "",
      "domain": 3,
      "stem": "A jewellery assay office's support agent answers questions against a corpus of certificates and assay reports indexed in a vector store. Customers quote exact references — \"certificate AG-2019-44821\" — and retrieval returns semantically similar passages while missing the exact record. Recall is 61% on identifier queries and 88% on descriptive questions. What should the architect change?",
      "options": [
        "Retrieve more chunks per query and rerank them with the model before answering.",
        "Classify the query shape and retrieve accordingly — identifiers through a lexical index or a direct record lookup with metadata filters, descriptive questions through the semantic index, and both combined when a query contains both.",
        "Give each certificate number its own chunk so it has a distinct vector of its own.",
        "Fine-tune the embedding model on the certificate corpus so identifiers embed more distinctly."
      ],
      "answer": 1,
      "explanation": "Retrieval mechanism must match query shape. An identifier is a lexical token with no useful semantics, so it belongs in a keyword index or a direct record lookup with metadata filters; descriptive questions belong in the semantic index; a query containing both needs both, combined. The 61%/88% split is the symptom of one mechanism serving two query shapes.\n\nA: pays more for a search conducted in the wrong space. Reranking cannot promote a record that vector search never returned.\n\nC: misunderstands embeddings: near-identical identifier strings embed close together, which is why a neighbouring certificate is returned instead of the requested one. Isolating each number makes that worse, not better.\n\nD: expensive, slow to iterate, and it does not make an arbitrary string retrievable by exact match. Fine-tuning cannot turn approximate similarity into exact lookup.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-7-40",
      "scenario": "",
      "domain": 1,
      "stem": "In the four-properties framework, which mitigation correctly pairs with the knowledge boundary limitation?",
      "options": [
        "Route the lookup to an authoritative live source through tool use or retrieval.",
        "Constrain the output schema and validate it.",
        "Lower the temperature.",
        "Add more few-shot examples."
      ],
      "answer": 0,
      "explanation": "The knowledge boundary is about currency and coverage: the model may present stale or niche information with the same confident tone as established fact. The mitigation is to route the lookup to an authoritative live source through tool use or retrieval.\n\nB: schema constraint mitigates output-shape problems, not staleness.\n\nC: temperature affects variance, not whether training data is current.\n\nD: examples do not make the model's knowledge fresher.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-7-41",
      "scenario": "",
      "domain": 3,
      "stem": "A hospital network wants the same three tools — patient-record lookup, appointment search, and formulary check — reachable from Claude Desktop, from an internal clinician web app, and from a partner's triage product. Which integration mechanism fits, and what is the trade-off you should name?",
      "options": [
        "An MCP server; the trade-off is reusability across clients against added architectural complexity.",
        "Direct API in each client; the trade-off is more code but full control per client.",
        "The Agent SDK in each client; the trade-off is a managed loop against loss of fine-grained control.",
        "Claude Code with a shared configuration; the trade-off is fast setup against weaker governance."
      ],
      "answer": 0,
      "explanation": "Three different clients need the same tools. That is the case MCP exists for: build the server once, connect it everywhere. The honest trade-off is reusability across clients against added architectural complexity.\n\nB: direct API in each client means implementing and maintaining the same three integrations three times.\n\nC: the Agent SDK supplies an agent loop, not a cross-client tool-sharing convention. It solves a different problem.\n\nD: Claude Code is a developer entry point, not an integration layer for a clinician app or a partner product.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-7-42",
      "scenario": "",
      "domain": 3,
      "stem": "A boat lift operator's assistant calls a lock-availability tool. During one incident the tool returned a transient error and the agent retried continuously for four minutes, issuing 51 calls, until the conversation was abandoned. The retry logic classifies errors correctly and applies exponential backoff with jitter. Where is the gap?",
      "options": [
        "In the tool contract: it signals that an error is retryable but not for how long or how many times. A retry budget belongs in the contract — a maximum attempt count and a `retryAfter` hint the caller honours — with exhaustion producing a structured give-up the agent can act on. Fifty-one retries is a missing budget, not a misbehaving model.",
        "In the backoff curve — the intervals grow too slowly and should double from a higher base.",
        "In the system prompt, which should instruct the agent to stop retrying after three attempts.",
        "In the error classification, which has wrongly marked a persistent failure as transient."
      ],
      "answer": 0,
      "explanation": "Everything in the retry policy is correct and the contract does not tell it when to stop. \"Retryable\" without a budget is an invitation to retry forever, which is what 51 calls in four minutes is. The budget belongs in the tool contract — a maximum attempt count and a `retryAfter` hint the caller honours — and exhaustion should produce a structured give-up the agent can act on (escalate, use a fallback, tell the user) rather than a silent stall. B would reach the same total more slowly. C puts a hard operational limit in a probabilistic channel, and the agent has no reliable count anyway. D is contradicted by the stem: the error genuinely was transient — it simply lasted longer than the caller was willing to wait, which is what a budget expresses. Source: new teaching point 12.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-7-43",
      "scenario": "",
      "domain": 3,
      "stem": "A partner's agent must call a third-party API that authenticates with an API key. Which approaches keep the secret out of reach of code running in the agent's execution sandbox? (Choose TWO)",
      "options": [
        "Put the key in the system prompt so the model can use it when needed.",
        "Write the key to a file in the sandbox with restrictive permissions.",
        "Store the key as a vault credential that is substituted into the outbound request at egress.",
        "Pass the key in the first user message of the session.",
        "Keep the credential host-side and expose the authenticated call as a custom tool your orchestrator executes."
      ],
      "answer": [
        2,
        4
      ],
      "explanation": "A vault credential is substituted into the outbound request at egress, so code in the sandbox — including code the model wrote — never sees it. Alternatively, keep the credential host-side and expose the authenticated call as a custom tool your orchestrator executes; the sandbox never holds the secret either way.\n\nA, D: prompts and messages persist in session history and compaction summaries. A secret placed there is durably readable for the life of the session. This is the worst option, not a shortcut.\n\nB: a file in the sandbox is readable by anything running in the sandbox, which is the exact threat model.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-7-44",
      "scenario": "",
      "domain": 4,
      "stem": "A vineyard cooperative submits 800 tasting notes for structured extraction as one asynchronous job. 762 succeed; 38 fail because the notes exceed the per-request limit. The team resubmits the whole set of 800 unchanged and gets the same 38 failures, having paid twice for the 762. What should the design include?",
      "options": [
        "A pre-submission length check that rejects oversized notes before the job is built.",
        "Splitting every job into batches of 100, so a failure affects less work.",
        "A retry of the failed subset with a longer timeout, which resolves length-related failures.",
        "A correlation identifier on each request so failures can be tied back to their source note, then a change of strategy for those notes — chunking the long ones — before resubmitting only the 38. Resubmitting unchanged repeats the same failure."
      ],
      "answer": 3,
      "explanation": "Two things make the 38 recoverable cheaply: a correlation identifier on each request, so a failure can be tied back to its source note, and a change of strategy for those notes before resubmission. Resubmitting unchanged repeats the same length failure, which is what happened — and without correlation the team could not have resubmitted a subset even if it had chunked them. Paying twice for 762 successes is the avoidable cost.\n\nA: a pre-submission length check prevents the failure prospectively and is worth adding. It does not tell the team how to recover the notes that are genuinely too long, which still need chunking.\n\nB: batches of 100 limit the blast radius and leave the same failure and the same inability to isolate it, eight times over.\n\nC: a longer timeout addresses latency. These failures are length-related, so more time changes nothing.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-7-45",
      "scenario": "",
      "domain": 5,
      "stem": "A mobile library service runs an assistant over a vector index built from borrower correspondence so staff can find prior requests. A borrower exercises their right to erasure. The team deletes the borrower's rows from the source database and confirms the deletion in writing. Two weeks later the assistant surfaces a paraphrase of that borrower's correspondence, including their address. What did the deletion process miss?",
      "options": [
        "The model retained the borrower's data from a previous conversation and needs its context cleared.",
        "The retention period on conversation logs had not yet elapsed, so the data was legitimately still present.",
        "The model was fine-tuned on the corpus and the borrower's data is now in the weights.",
        "The embedding index is a separate copy of the source text that the database deletion never touched. Erasure has to propagate to every derived store — index, chunk payloads, cached retrieval results — through a documented mechanism with a verification step."
      ],
      "answer": 3,
      "explanation": "An embedding index is a derived copy, not a view. The chunk text sits in the index payload, and the vectors were computed from it; deleting the source row leaves both untouched. Erasure is an architectural obligation across every derived store — index, chunk payloads, caches, and any scheduled export — with a documented mechanism and a verification step, because \"we deleted it from the database\" is a claim the organisation has now made in writing and cannot substantiate. A misreads it as conversational state. B would be a different (and also unlawful) problem, but the data here is in the index, not the logs. C is a real erasure problem for fine-tuned models, but nothing in the scenario involves training. Grounded in the course notes (M3 Compliance) rather than the source.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-7-46",
      "scenario": "",
      "domain": 1,
      "stem": "A modular-housing factory's search subagent queries three source categories in one run. Standards databases return fifteen documents. Supplier bulletins return \"0 results\". The patent database returns \"connection timeout\". All three are currently reported to the coordinator as `partial: true`. Which error-propagation design gives the coordinator what it needs?",
      "options": [
        "Aggregate the outcomes into a single coverage figure — \"67% of sources covered\" — with the detail available in logs on request.",
        "Report both the timeout and the empty result as failures requiring a coordinator decision, since neither returned usable material.",
        "Retry transient failures inside the subagent and report only what still fails after the retries are exhausted.",
        "Distinguish them by kind: the timeout is an access failure whose answer is unknown and which carries a retry decision; \"0 results\" is a completed query whose answer is \"nothing published\", which is a finding rather than a failure."
      ],
      "answer": 3,
      "explanation": "\"0 results\" and \"connection timeout\" look alike in a `partial` flag and are opposite in meaning. The empty result is a completed query whose answer — nothing published — is itself a finding worth reporting. The timeout leaves the answer unknown and carries a retry decision. The coordinator can only act correctly if the propagation preserves that distinction.\n\nA: a coverage percentage discards exactly the information the decision turns on, and puts it in logs the coordinator does not read.\n\nB: forces a pointless retry of a query that already answered, and risks converting a real absence into an assumed gap in the final report.\n\nC: hides the retry decision, and its budget, from the only component that knows the task's deadline — and still fails to separate \"empty\" from \"failed\" once the retries are done.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-7-47",
      "scenario": "",
      "domain": 1,
      "stem": "A dry stone walling contractor's scheduling agent has four candidate operations. Which TWO are appropriate to combine into a single composite tool? (Choose TWO)",
      "options": [
        "\"Retrieve the available waller profiles\" and \"select the waller for the job\", because the two always happen together in the scheduler.",
        "\"Look up the site's grid reference\" and \"fetch the local weather forecast for that grid reference\", where the second mechanically requires the first and no decision is made in between.",
        "\"Check whether a scaffold tower is free for a date\" and \"reserve that tower\", because another job can take the tower between two separate calls.",
        "\"Retrieve the last three inspection reports for a wall\" and \"write the repair recommendation\", because the recommendation always follows the reports.",
        "\"Fetch the customer's outstanding balance\" and \"apply a discount\", because both concern the same customer record."
      ],
      "answer": [
        1,
        2
      ],
      "explanation": "Composition is appropriate where it preserves the model's required judgement. B is a mechanical sequence with no decision between the steps: the grid reference is needed only to fetch the forecast, so combining them removes an unnecessary round trip and the failure coupling that comes with it. C is the atomicity case: another job can take the tower between a separate check and a separate reserve, so leaving them apart creates a race window that the composite closes.\n\nA: selecting a waller is a judgement call the model should make after inspecting the candidates; combining retrieval with selection hides the decision inside the tool.\n\nD: writing a recommendation requires the model to read and weigh the inspection reports first; this is the \"retrieve sources and write the conclusion\" anti-pattern.\n\nE: applying a discount is a decision with policy implications, not a mechanical consequence of reading a balance; the two also have different authorisation requirements.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-7-48",
      "scenario": "",
      "domain": 5,
      "stem": "An architect places a single output filter at the end of the pipeline and declares the safety design complete. What is the principal weakness?",
      "options": [
        "Output filters add latency.",
        "A single control at one point offers no defence in depth — screening and authorization must be placed along the path so the system degrades safely when one control fails.",
        "Output filters cannot detect PII.",
        "The filter should be placed on the input instead."
      ],
      "answer": 1,
      "explanation": "One control at one point has no defence in depth: when it fails, nothing is behind it. Screening and authorization belong along the path — at user input, at retrieved content, at tool invocation, at output, and at logging — so the system degrades safely.\n\nA: latency is a cost of the control, not its weakness.\n\nC: output filters can detect PII; the flaw is placement and singularity.\n\nD: moving the single control to the input reproduces the same problem facing the other way.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-7-49",
      "scenario": "",
      "domain": 2,
      "stem": "A sports league is deciding whether to enable an expanded reasoning pass on its match-report generation workload. Which two statements are correct? (Choose TWO)",
      "options": [
        "Expanded reasoning is effectively free when the visible answer is short, because only the returned text is billed.",
        "The reasoning pass should be turned on when a measured accuracy gap remains after the prompt itself has been worked, not on the assumption that it cannot hurt.",
        "On current models the correct control is a fixed per-request reasoning-token budget.",
        "The tokens the reasoning pass consumes are billed at the model's output rate and add latency to every call that uses it.",
        "Enabling it on a lightweight routing classifier reliably improves routing accuracy enough to justify the cost in most deployments."
      ],
      "answer": [
        1,
        3
      ],
      "explanation": "The reasoning pass is a cost and latency trade-off. The tokens it consumes are billed at the model's output rate and add latency to every call that uses it, so the decision must come from a measured accuracy gap that remains after the prompt itself has been worked — not from the assumption that more reasoning cannot hurt. Without that evidence you are paying on every request with no proof it moves the metric. ⚠️ verify current parameters and billing behaviour against the platform documentation.\n\nA: false. Billing follows the tokens actually consumed during reasoning, not the length of what is returned or displayed.\n\nC: the fixed per-request reasoning-token budget is the older control and is deprecated or removed on current models; an effort setting is the recommended control. ⚠️ verify per model.\n\nE: this is the pattern from the worked cost-overrun case, where reasoning had been enabled on a routing classifier that needed none and added measurable latency and cost to every request through it.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-7-50",
      "scenario": "",
      "domain": 1,
      "stem": "Meridian Capital is building a due-diligence system: for each acquisition target it must analyze 200+ documents across financial, legal, and regulatory dimensions and produce one integrated memo. The architect proposes an orchestrator that dispatches specialist subagents per dimension. Which TWO design decisions are most critical to making this multi-agent architecture work? (Choose TWO)",
      "options": [
        "Provide each specialist subagent with the full 200-document corpus so material that later proves relevant to its dimension is already in view.",
        "Have the orchestrator assign each specialist a scoped task with an explicit output contract defining the schema its findings must follow.",
        "Allow subagents to message each other freely during analysis so overlapping findings get reconciled peer-to-peer as they emerge.",
        "Run the specialists strictly sequentially so each one can read and build on the previous specialist's conclusions before it starts.",
        "Synthesize the final memo in a single agent that works from the specialists' distilled findings rather than the raw source documents."
      ],
      "answer": [
        1,
        4
      ],
      "explanation": "B — Scoped tasks with explicit output contracts are what let independent agents work in parallel and still produce results the orchestrator can reliably combine. E — A single synthesizer consuming the specialists' distilled findings keeps the integration step within one coherent context and prevents the memo stage from drowning in raw source material.\n\nA: Flooding every specialist with the full corpus destroys the context isolation that justifies multi-agent design in the first place, degrading each specialist's focus and multiplying token cost.\n\nC: Free peer-to-peer messaging creates untracked coordination paths and emergent behavior; reconciliation of overlaps belongs at the synthesis layer, not in ad hoc side channels.\n\nD: Strict sequencing forfeits the parallelism that makes decomposition worthwhile here, since the three dimensions are largely independent until synthesis.\n\nThe principle. Multi-agent systems succeed on two disciplines: workers get narrow scopes with contract-defined outputs, and integration happens in one place that consumes summaries rather than raw inputs. Violating either reintroduces the context overload or coordination chaos the pattern exists to solve.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-7-51",
      "scenario": "",
      "domain": 3,
      "stem": "A locksmith franchise's dispatch system has a scheduling agent that must frequently confirm small facts while building a route — whether a postcode is in a service area, what a standard call-out fee is. Today it hands control back to the coordinator for each check; the coordinator calls a lookup agent and re-invokes scheduling with the result. This adds two to three round trips per route and 35% to latency. Analysis shows 88% of the checks are simple table lookups; the remaining 12% need judgement about coverage exceptions. What should the architect do?",
      "options": [
        "Give the scheduling agent a narrow lookup tool covering the simple checks, and keep the coverage-exception path routed through the coordinator — the common case gets exactly the capability it needs, and the judgement case keeps its mediation.",
        "Give the scheduling agent the lookup agent's full tool set, removing the coordinator from the path entirely.",
        "Have the scheduling agent accumulate every check it needs and submit them to the coordinator in one batch at the end of route construction.",
        "Pre-load the service-area table and fee schedule into the scheduling agent's context at the start of each session."
      ],
      "answer": 0,
      "explanation": "Least privilege applied to the common case: the scheduling agent gets a narrow lookup tool for the 88% that are simple table reads, and the 12% needing judgement about coverage exceptions keeps its coordinator mediation. That removes almost all the round trips without giving the agent capability it should not have or dissolving the separation of responsibilities.\n\nB: full access removes the coordinator from the path for the judgement cases too, which is where mediation was earning its cost.\n\nC: batching every check to the end introduces a blocking dependency: later routing decisions depend on facts resolved earlier, so the route cannot be built before the batch returns.\n\nD: pre-loading the service-area table and fee schedule is speculative caching that pays context cost on every session and still cannot answer the coverage-exception cases.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-7-52",
      "scenario": "",
      "domain": 1,
      "stem": "A gene-sequencing service's coordinator prompt runs to two pages of numbered steps: which subagent to call first, exactly what to pass it, what to call second, how to combine the outputs. When an input does not fit the assumed shape, the coordinator follows the steps anyway and produces a poor result. What should the architect change?",
      "options": [
        "Rewrite the coordinator prompt in terms of the goal and the quality criteria the result must meet, leaving the sequencing to the coordinator — a coordinator given an exact procedure is a workflow in an agent's shape, paying for flexibility and then forbidding it.",
        "Add branches to the numbered steps covering the input shapes that currently fail.",
        "Add a validation step before the sequence that rejects inputs not matching the assumed shape.",
        "Keep the prescriptive prompt and replace the coordinator with a deterministic workflow, since the steps are already fixed."
      ],
      "answer": 0,
      "explanation": "A coordinator handed two pages of numbered steps is a workflow wearing an agent's shape: the architecture pays for flexibility and then forbids it, which is why an input outside the assumed shape produces a poor result rather than an adapted one. Coordinator prompts should express the goal and the quality criteria the result must meet, leaving sequencing to the coordinator — that is the capability being bought.\n\nB: enumerating branches for the failing shapes is the same design extended to today's known exceptions. The next unanticipated shape fails identically.\n\nC: a validation gate that rejects unexpected inputs converts a poor result into a refusal. It is honest and it does not handle the inputs, which is the requirement.\n\nD: replacing the coordinator with a deterministic workflow is the right answer if the steps genuinely are fixed. The evidence says they are not: inputs arrive that the fixed sequence handles badly, which is the argument for restoring the agent's latitude rather than formalising the rigidity.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-7-53",
      "scenario": "",
      "domain": 2,
      "stem": "A veterinary group's instruction reads \"flag any medication interaction in the record.\" Review finds the assistant reliably flags interactions that appear as explicit interaction entries and never flags a pair of drugs recorded separately that interact — following the instruction's letter while missing its purpose. What does the design need?",
      "options": [
        "A higher reasoning effort setting, so the model considers the record more thoroughly.",
        "More few-shot examples showing separately recorded interacting pairs.",
        "A more capable model tier, since this is a reasoning-depth limitation.",
        "Restate the goal alongside the instruction and bound it with an explicit output contract — the model can follow the letter of an instruction while drifting from its intent, and the fix is to make the intent and the required output shape explicit rather than implied."
      ],
      "answer": 3,
      "explanation": "This is a steerability limitation showing up in production: the model followed the letter of the instruction — flag entries labelled as interactions — while drifting from its intent, which was to flag interactions however they are recorded. The mitigation is to restate the goal explicitly alongside the instruction and bound it with an output contract that names what must be produced. Where the prompt is silent about intent, the model supplies its own reading.\n\nA: more effort spent on a literal reading of the instruction produces the same literal reading, more thoroughly.\n\nB: examples can help demonstrate the desired output shape, but they treat the symptom on the cases you happen to show while the instruction still says something narrower than you mean.\n\nC: a larger tier does not resolve an ambiguity in the specification. The instruction is genuinely satisfiable in two ways and the prompt does not say which.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-7-54",
      "scenario": "",
      "domain": 5,
      "stem": "A tool-and-plant hire company's assistant is asked to waive a late-return fee because \"the site was flooded and nobody could get the machine back\". The company's policy covers waivers for equipment faults and for delivery delays it caused. It says nothing about weather or site access. The assistant grants the waiver, reasoning that the circumstances are comparable to a delivery delay. What should the design have done?",
      "options": [
        "Grant the waiver but flag it for retrospective review, so the decision is auditable and policy can be extended.",
        "Escalate — policy is silent on this circumstance, and silence is not authorisation. An assistant that improvises a reasonable-sounding answer where policy does not reach has created an unapproved commitment.",
        "Decline the waiver, since anything not permitted by policy is prohibited.",
        "Ask the customer for evidence of the flooding and grant the waiver if it is provided."
      ],
      "answer": 1,
      "explanation": "Policy covers equipment faults and delays the company caused; it says nothing about weather or site access. Silence is not authorisation, and an assistant that improvises a reasonable-sounding extension has created an unapproved financial commitment — the analogy to a delivery delay is exactly the kind of plausible reasoning that makes this failure mode dangerous. A policy gap is a defined escalation trigger.\n\nA: granting first and reviewing later means the commitment is already made to the customer. Retrospective review can document it, not retract it.\n\nC: declining by default is a decision the policy also does not authorise, and it burns customer goodwill on a case a human might well approve.\n\nD: gathering evidence is sensible procedure for a waiver that policy permits. It does not create authority to grant one that policy does not address.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-7-55",
      "scenario": "",
      "domain": 7,
      "stem": "An engineer at a model-railway retailer needs to find every TypeScript file in a large monorepo that imports a deprecated `legacy-pricing` module. Which use of the built-in tools is correct?",
      "options": [
        "`Bash` to run `find . -name \"*.ts\"`, then `Bash` again to grep each path returned.",
        "`Glob` for every `.ts` file, then `Read` each one and check whether the import is present.",
        "`Read` on the project root to obtain a listing, then recurse into each subdirectory.",
        "`Grep` for the import pattern across the tree, restricted to TypeScript files."
      ],
      "answer": 3,
      "explanation": "`Grep` is the content-search tool: it searches file contents across the tree, takes a file-type or glob restriction, and returns the matches in one call. The task is a content search with a type filter, which is precisely its shape.\n\nA: shells out for something a built-in tool does directly, and then runs one grep per file, which is a per-file round trip over a monorepo.\n\nB: uses `Glob` for enumeration and then reads every file in full to check a one-line condition. It burns context proportional to the codebase to answer a question `Grep` answers in a single call.\n\nC: `Read` reads files. Directory traversal is not a supported use, and recursing by hand rebuilds `Glob` badly.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-7-56",
      "scenario": "",
      "domain": 3,
      "stem": "An air-cargo carrier delegates customs classification for consolidated shipments to an agent operated by a partner customs broker. A single classification can take hours, and the carrier's own agent needs progress visibility while it runs. What does the integration require?",
      "options": [
        "A synchronous tool call with a long timeout, which keeps the interaction simple.",
        "Polling a database that both organisations write to, which avoids a protocol dependency.",
        "Modelling the delegation as a task with a lifecycle — submitted, working, then completed, failed, or cancelled, with an input-required state when the remote agent needs more — and streaming progress or using push notifications for work that outlives a single connection. That lifecycle is exactly what a tool call does not have.",
        "Splitting the classification into many small tool calls so each returns quickly."
      ],
      "answer": 2,
      "explanation": "The distinguishing property of an agent-to-agent delegation is that the unit of work has a lifecycle: submitted, working, then completed, failed, or cancelled, with an input-required state when the remote agent needs more from the caller. Long-running work uses streaming updates or push notifications so progress survives beyond a single connection. That lifecycle is exactly what a stateless, function-scoped tool call does not have, which is why hours-long delegation to an independently operated agent is a task rather than a call. ⚠️ verify current protocol details against the specification before quoting them.\n\nA: a long timeout keeps a connection open for hours and gives the caller no visibility into progress, no cancellation path, and no way to supply missing information mid-run.\n\nB: a shared database between two organisations invents a coordination contract, and a private one, in place of a protocol that already defines the states and the transport.\n\nD: splitting the work into short calls pushes the broker's own orchestration into the carrier's code and assumes the classification decomposes cleanly, which is the broker's business logic to own.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-7-57",
      "scenario": "",
      "domain": 5,
      "stem": "A cold-storage operator's assistant calls a tool that rejects a stock transfer because it would breach a customer's contractual segregation rule. The tool returns the failure marked as a transient error with retry advised. The assistant retries eleven times over ninety seconds, then reports that the transfer service is unavailable. The customer is told to try later; the transfer was never possible. What should change?",
      "options": [
        "Cap retries at two and report the last error to the user, whatever its category.",
        "Classify the failure correctly — a contractual rule breach is a business-rule violation, which is not retryable and must be returned as such with an explanation the assistant can pass to the customer, distinct from transient failures that warrant a retry and permission failures that warrant escalation.",
        "Move the segregation rule into a pre-execution hook so the call is blocked before it reaches the tool.",
        "Have the assistant inspect the error message text and stop retrying when it mentions a contractual term."
      ],
      "answer": 1,
      "explanation": "Error classification drives behaviour, and this failure is classified wrongly. A contractual segregation breach is a business-rule violation: not retryable, and it must be returned as such with an explanation the assistant can pass to the customer. Eleven retries over ninety seconds, ending in \"service unavailable\" for a transfer that was never possible, is precisely what mis-labelling a business error as transient produces — wasted latency and cost, and a customer told to try again at something that cannot succeed. The four categories each imply a different action: transient → retry, validation → fix the input, business → explain and offer an alternative, permission → escalate.\n\nA: a retry cap bounds the waste and still surfaces a policy refusal as an availability problem. The customer is misinformed either way.\n\nC: a pre-execution hook is a good defence-in-depth addition and does not fix the tool's contract. Any other business rule the hook does not know about produces the same loop.\n\nD: parsing error message text for contractual terms is a brittle workaround for a structured field the response should carry. It breaks the first time the wording changes.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-7-58",
      "scenario": "",
      "domain": 4,
      "stem": "Three months after launch, a retail RAG assistant begins returning confident but incorrect answers. Latency is unchanged, the model version is unchanged, and the change coincides with a scheduled refresh of the product catalogue. What is the most likely first place to investigate?",
      "options": [
        "The model weights have silently changed.",
        "The temperature setting has drifted upward.",
        "The context window has been reduced by the provider.",
        "The retrieval and indexing step is returning stale or irrelevant chunks."
      ],
      "answer": 3,
      "explanation": "Confident-but-wrong answers appearing after a corpus refresh, with model and latency unchanged, point at retrieval feeding poor context — a broken re-index, mismatched embeddings, or stale chunks surviving the refresh.\n\nA: model weights do not silently change; a version change would be visible.\n\nB: temperature does not drift on its own, and this failure is content-specific rather than variance-related.\n\nC: a context-window reduction would show up as truncation and errors, not as confidently wrong content correlated with a catalogue refresh.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-7-59",
      "scenario": "",
      "domain": 6,
      "stem": "An NGO's customer outcome document records the use case with its scope boundary, the case-processing time before deployment, the same metric after deployment, and the person who owns ongoing measurement. The sponsor takes it to the board, which asks how they know the after-figure is attributable. What field is missing?",
      "options": [
        "Request volume, which shows the scale the improvement was measured across.",
        "The control in place — what makes the before-and-after comparison auditable rather than asserted.",
        "Median latency, which shows the system performed as designed during the measurement period.",
        "The architecture diagram, which shows the board what was built."
      ],
      "answer": 1,
      "explanation": "The outcome document has six fields, and the one missing here is the control that makes the before-and-after comparison auditable. Without the before number there is no story; without the control, the after number is an assertion. The board is asking exactly the question that field exists to answer.\n\nA: request volume is a technical metric. It shows scale, not attribution.\n\nC: latency shows the system performed as designed. It does not connect the change in case-processing time to the deployment.\n\nD: a diagram documents intention. The board is asking for evidence.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-7-60",
      "scenario": "",
      "domain": 7,
      "stem": "A public aquarium's CI pipeline runs Claude Code non-interactively for code review with project context, and developers find the reviews substantive. Integrating them is the problem: the output is narrative prose that someone copies into pull request comments by hand. The team wants each finding posted as an inline comment, which needs a file path, line number, severity and suggested fix. Which approach is most effective?",
      "options": [
        "Add an output-format section to CLAUDE.md with examples of structured findings, so the format comes from project context.",
        "Have the CLI emit structured output against a declared schema, then parse it and post each finding through the code host's API — making the format a contract enforced at the boundary rather than an instruction the model may drift from.",
        "Put a parseable template in the review prompt, requiring each finding to be written as bracketed fields.",
        "Keep the narrative review and add a second call that converts it into a structured summary of findings."
      ],
      "answer": 1,
      "explanation": "A pipeline that must post inline comments needs guaranteed fields, and the only way to guarantee them is to enforce the shape at the boundary: have the CLI emit structured output against a declared schema, then parse it and post through the code host's API. The format becomes a contract the job can rely on rather than an instruction that holds most of the time.\n\nA: CLAUDE.md guidance shapes output without constraining it. The pipeline breaks on the exception, which is the run where the format drifted.\n\nC: a bracketed template is the same instruction-level approach with a more brittle parser: one reformatted finding and the run posts nothing.\n\nD: adds a call, a cost and a lossy hop, and its output is equally unconstrained unless you enforce a schema there — at which point you have done B with an extra step.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-7-61",
      "scenario": "",
      "domain": 4,
      "stem": "A team wants to compare a new system prompt against the current one. Which approach produces the most defensible decision?",
      "options": [
        "Ship the new prompt and monitor complaint volume for two weeks.",
        "Ask three engineers which output they prefer.",
        "Compare average token usage between the two prompts.",
        "Run both variants against a held-out eval set with the metrics that define acceptance, then A/B in production on a traffic slice."
      ],
      "answer": 3,
      "explanation": "Offline comparison on a held-out set against the defined acceptance metrics, then a production A/B on a traffic slice, gives you both controlled measurement and real-distribution evidence.\n\nA: complaint volume is a lagging, noisy, uncontrolled signal.\n\nB: three engineers' preference is not a measurement.\n\nC: token usage is a cost metric, not a quality metric.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-7-62",
      "scenario": "",
      "domain": 2,
      "stem": "A professional sports league's video-operations agent runs long sessions. It starts from a fixture pack and competition rules, appends tool results as it works, part-way through needs an archive clip description it never loaded, and by late in the session the early exploration is crowding out room for the current task. Which context design fits?",
      "options": [
        "Progressive only — carry forward what the next step needs and drop the rest.",
        "Layer the strategies deliberately: a small stable prefix loaded once at session start, progressive recent state during active work, just-in-time retrieval for material not loaded initially, and compaction once early exploration stops paying for the space it occupies.",
        "Move to the largest available context window and load the fixture pack, rules, and full archive index up front.",
        "Monolithic — put everything the session could need into one prompt so nothing has to be fetched mid-run."
      ],
      "answer": 1,
      "explanation": "No single strategy carries this workload. Monolithic alone hits the window; progressive alone has no way to surface material the session never loaded; retrieval alone loses the thread of what has already been tried; compaction alone has nothing to compact until the others have built up a trajectory. Production systems layer them deliberately by asking four separate questions: what is needed at the start, what is needed from recent steps, what might be fetched on demand, and what earlier material can be compressed without losing decision-relevant detail.\n\nA: progressive is the right default for most workloads and is one of the four layers here, but on its own it cannot surface the archive description the session never loaded.\n\nC: the window is a ceiling, not a target. Designing toward it guarantees hitting it, and it does not solve the mid-session discovery problem either.\n\nD: monolithic works for bounded tasks with predictable input sizes. A long session with accumulating tool results is the case where it fails, and cost scales linearly with input length on every call.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-7-63",
      "scenario": "",
      "domain": 3,
      "stem": "An alpaca fibre mill exposes one tool to its order assistant. Its description reads: \"Handles fibre orders — raw fleece, washed top, or spun yarn, depending on whether the customer has a standing contract and whether the order is for stock or bespoke.\" The assistant frequently calls it with arguments that mismatch the order type. An engineer proposes renaming it to `handle_fibre_order_by_type` and expanding the description with examples. Will that fix it?",
      "options": [
        "Yes — clearer naming and worked examples are the highest-leverage fix for argument errors.",
        "No — the fix is a routing classifier that inspects the order and selects the arguments before the model is called.",
        "No. A description that enumerates alternatives with \"or\" and branches on \"depending on\" is describing several tools wearing one name; no amount of naming or description work makes the runtime choice reliable. Split it into purpose-specific tools with tight contracts, one per order type.",
        "No — the fix is a schema with all fields required, so the model cannot omit the ones that matter."
      ],
      "answer": 2,
      "explanation": "A description that reads \"A, B, or C, depending on X and Y\" is advertising several tools under one name. The model has to resolve the branch at call time from the description alone, and no rewriting makes that reliable — the ambiguity is in the tool's contract, not its wording. Splitting into one tool per order type gives each a tight schema the model can satisfy or not, and turns an argument-shape error into a tool-selection decision, which descriptions can fix. A is the trap: renaming and examples are the right first move for misrouting between tools, and the wrong move for a tool that needs splitting. B moves the same branch into a new component and adds a failure point. D makes every field mandatory on a tool where the applicable fields depend on the branch — a fabrication factory. Source: new teaching point 10.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-7-64",
      "scenario": "",
      "domain": 6,
      "stem": "A mining company's executive sponsor must approve a retrieval-versus-full-context decision and defend it to their board. Which two practices make the tradeoff package land? (Choose TWO)",
      "options": [
        "Presenting only the recommendation, so the decision reads clearly and the meeting stays short.",
        "Leading with the business outcome rather than the architecture, in terms the sponsor already uses.",
        "Naming the limitations plainly and leaving the sponsor with the justification they will need when they defend the choice to their own leadership.",
        "Deferring the compliance implications to the security workstream so the discussion stays on cost and latency.",
        "Quoting the per-request cost precisely and leaving the monthly total for finance to derive."
      ],
      "answer": [
        1,
        2
      ],
      "explanation": "Description applied to the stakeholder side of the work means framing the system's behaviour, its limits, and the oversight around it in the audience's own terms. Two rules do the work here: lead with the business outcome rather than the architecture, because the executive is asking what happens to the business if the choice is wrong; and anticipate the peer-proof demand, naming limitations plainly so the sponsor leaves with the justification they will need when they defend the decision upward.\n\nA: presenting only the conclusion makes the decision look clear and leaves it weak. When the downside appears later, the sponsor feels they approved something they did not understand.\n\nD: in a regulated environment the compliance posture is one of the four questions the decision frame asks. Deferring it to another workstream removes the element most likely to change the answer.\n\nE: a precise per-call figure with the monthly total left implicit is the exact shape of the approval that was not an informed choice.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-7-65",
      "scenario": "",
      "domain": 1,
      "stem": "At a legal e-discovery vendor, releases are slipping because code review is the queue: median time to first review is 31 hours, and reviewers spend most of that time on mechanical issues. The CTO asks for \"AI code review to replace reviewers\". How should the architect translate this into a solution?",
      "options": [
        "Frame the problem as the queue rather than the reviewing: put automated review in the path as soon as a pull request is opened to clear mechanical findings before a human looks, keep human review for design and intent, and measure time to first review and reviewer time per pull request rather than reviewer headcount.",
        "Replace the first-pass human review with automated review and keep humans for final approval, measuring the reduction in reviewer hours.",
        "Run automated review alongside human review for a quarter and compare which findings each catches before changing the process.",
        "Start with the highest-value application — security review of sensitive code paths — since a missed issue there is the most expensive failure."
      ],
      "answer": 0,
      "explanation": "The business problem is release latency caused by a review queue, and the mechanical findings are what the queue is spent on. That translates into a specific placement — automated review on pull request creation, clearing mechanical findings before a human looks — and specific metrics: time to first review and reviewer time per pull request. \"Replace reviewers\" is the sponsor's proposed mechanism, not the outcome they need.\n\nB: accepts the framing and puts the model on the critical path for correctness, where an absence of findings becomes an approval signal.\n\nC: a defensible evaluation that changes nothing about the queue for a quarter, and finding overlap is not the goal: clearing mechanical load is.\n\nD: a legitimate application of the technology that does not address the stated business pain, and security paths are a small share of review volume.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-7-66",
      "scenario": "",
      "domain": 6,
      "stem": "A hotel group's value statement measures the baseline from the operations team's own data, projects the post-deployment state in the same unit, includes the reviewer labour the design requires, subtracts the run cost from the sizing model, and states an 11-month payback. What is missing?",
      "options": [
        "Nothing — all four steps of the mapping are present.",
        "Build cost should be excluded from a payback figure.",
        "How the payback period moves if the volume or gain-per-task assumptions turn out to be wrong.",
        "The figure should be expressed as cost per interaction rather than as a payback period."
      ],
      "answer": 2,
      "explanation": "The mapping is four steps: measured baseline, projection in the same unit, minus the run cost from the sizing model, expressed as a payback period with its sensitivity. The first three are present. Quoting a payback period without stating how it moves if volume or gain-per-task assumptions are wrong invites a decision based on one optimistic scenario — and that is the scenario that most often fails when the business case meets real volumes after launch.\n\nA: three of four steps is not all four, and the missing one is the step that keeps the number honest under scrutiny.\n\nB: the payback period is precisely the figure that accounts for build cost; run cost is what gets subtracted in the value calculation. Excluding build cost would leave nothing for the payback to pay back.\n\nD: cost per interaction is an input to the run-cost figure, not a substitute for the value statement the budget holder has to defend.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-7-67",
      "scenario": "",
      "domain": 5,
      "stem": "A city government pilots an LLM system that screens rental-assistance applications and drafts a recommendation of 'likely eligible' or 'needs review.' An advocacy group finds that applications written in non-standard English are flagged 'needs review' at three times the rate of others, even with identical financial facts. The program director proposes adding a disclaimer to every recommendation stating that a human makes the final decision. Why is this response inadequate?",
      "options": [
        "The disclaimer fails because staff anchored on the model's recommendation will still propagate the disparate treatment the system introduces",
        "The disclaimer should also be shown to applicants, not just staff, so the program satisfies transparency expectations for automated screening",
        "The disparity is acceptable because 'needs review' is not a denial, and human reviewers examining the flagged files can correct any errors downstream",
        "The system should be retrained on a larger corpus of applications until flag rates across language groups equalize"
      ],
      "answer": 0,
      "explanation": "A disclaimer changes no behavior — automation bias means the skewed recommendations still steer outcomes, so the underlying disparate impact on a protected-adjacent characteristic must be measured and remediated, not labeled.\n\nB: Broader disclosure improves transparency but leaves the biased screening behavior fully intact.\n\nC: Routing one group disproportionately into a slower, more burdensome path is itself disparate treatment, and downstream humans anchored on the flag rarely fully correct it.\n\nD: Equalized flag rates are neither necessary nor sufficient — the goal is removing the language-proxy bias, and naive rate-equalizing can introduce new distortions.\n\nThe principle. Disclaimers are not a fairness control; they shift liability language without changing outcomes. Bias in decision-support systems must be addressed by measuring disparate impact, identifying proxy features such as language style, and remediating the model or workflow that produces the skew.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-7-68",
      "scenario": "",
      "domain": 7,
      "stem": "A farriery practice's platform team wants four behaviours in Claude Code across its scheduling monorepo: (1) every session should know the repo's build commands and service map; (2) the API conventions should apply only when working under `services/booking/`; (3) a pre-release checklist should run when someone is actually doing a release; (4) edits to files under `generated/` must be impossible. What is the correct mapping?",
      "options": [
        "All four in the root `CLAUDE.md`, so nothing depends on the agent choosing to load them.",
        "(1) `CLAUDE.md`; (2) and (3) both as `.claude/rules/` files with `paths:` globs; (4) a `CLAUDE.md` instruction stating that files under `generated/` must never be edited.",
        "All four as skills, so each loads only when the task calls for it and none of them costs context on unrelated work.",
        "(1) project `CLAUDE.md`, because it is a fact every session needs; (2) a `.claude/rules/` file with a `paths:` glob, so it enters context only when Claude reads matching files; (3) a skill or slash command, because it is a multi-step procedure invoked deliberately for a particular activity; (4) a `PreToolUse` hook or a deny permission, because memory and rules are context rather than enforcement and only a hook runs deterministically regardless of what the model decides."
      ],
      "answer": 3,
      "explanation": "Each behaviour maps to the mechanism whose loading and enforcement semantics match it. Facts every session needs go in `CLAUDE.md`. Conventions that apply only to part of the codebase go in `.claude/rules/` with a `paths:` glob, so they enter context when Claude reads matching files and cost nothing otherwise. A multi-step procedure invoked deliberately for a particular activity is a skill or a slash command. An absolute prohibition goes in a `PreToolUse` hook or a deny permission, because memory and rules are context that the model reads and tries to follow — there is no compliance guarantee — whereas hooks run as code and cannot be talked around.\n\nA: loading everything every session bloats context on unrelated work and, more seriously, enforces nothing: the `generated/` ban stays soft guidance.\n\nB: the release checklist is task-scoped, not path-scoped. A `paths:` glob approximating \"files in a release\" would fire whenever Claude touches those files outside a release too, which is the specific mis-scoping the guide calls out; and it still leaves (4) unenforced.\n\nC: making the always-needed build commands and service map load on demand hides facts every session needs, and skills provide guidance rather than enforcement.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-7-69",
      "scenario": "",
      "domain": 7,
      "stem": "An aquaculture group added a Claude Code step to its CI pipeline to review feed-model changes. The step invokes `claude \"Review this diff for unit errors\"`. The job never completes; it sits until the runner's timeout kills it. What is the fix?",
      "options": [
        "Invoke it with the `-p` (`--print`) flag, which processes the prompt, writes to stdout and exits rather than waiting for interactive input.",
        "Set a `CLAUDE_HEADLESS=true` environment variable in the job definition.",
        "Redirect stdin from `/dev/null` so the process cannot block on input.",
        "Add a `--batch` flag so the invocation is treated as non-interactive."
      ],
      "answer": 0,
      "explanation": "`-p` (`--print`) is the documented non-interactive mode: process the prompt, write to stdout, exit. Invoked without it, the process waits for input that a CI runner will never supply, which is exactly the observed hang. Pair it with JSON output when a later step needs to parse the result.\n\nB: no such environment variable. Plausible because many tools have one.\n\nC: a Unix workaround for a problem the tool has a flag for. It may stop the block and leaves the invocation in the wrong mode.\n\nD: no such flag, and \"batch\" names an unrelated concept (asynchronous bulk processing), which is what makes it attractive.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-7-70",
      "scenario": "",
      "domain": 4,
      "stem": "A team is designing the pre-production evaluation framework for an assistant that will operate in a regulated domain. Which TWO components are most important to include? (Choose TWO)",
      "options": [
        "A live demonstration to the executive team using hand-picked examples",
        "A golden dataset labelled by domain experts, covering both typical and high-risk scenarios",
        "Adversarial test cases probing safety boundaries, prompt injection, and policy-violating requests",
        "A benchmark comparing the model's general knowledge against competitor models",
        "A user-satisfaction survey administered after the system has launched"
      ],
      "answer": [
        1,
        2
      ],
      "explanation": "Regulated domains demand both sides: expert-labelled golden data proving competence on typical and high-risk cases, and adversarial cases proving the boundaries hold under deliberate pressure. Competence without robustness passes an audit until someone probes it; robustness without competence is a safe system that does not work.\n\nA: this is theatre on curated examples. Hand-picked cases are selected to succeed, which is the opposite of what pre-production evaluation is for.\n\nD: measures the wrong thing. Competitor general-knowledge comparisons say nothing about this task in this regulated domain.\n\nE: arrives after the risk has shipped. A post-launch survey is a useful feedback loop but it is not a pre-production control.",
      "sources": []
    }
  ]
};
