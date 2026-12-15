// Claude Certified Architect – Professional · Suraj Adsul mock 1
// Source: Suraj Adsul (ccarp-practice-exams), https://github.com/SurajAdsul/ccarp-practice-exams (unofficial practice material)
window.EXAM_DATA = {
  "id": "architect-professional/surajadsul-1",
  "name": "Suraj Adsul mock 1",
  "kind": "mock",
  "title": "Claude Certified Architect – Professional",
  "subtitle": "Suraj Adsul mock 1 · 70 questions",
  "timeLimitSec": 7200,
  "passScaled": 720,
  "note": "Unofficial CCAR-P practice by Suraj Adsul (ccarp-practice-exams): 70 questions in 120 minutes, like the real exam, weighted by the exam guide's domains. 7 are multiple response: the question says how many answers to select, and it scores only when every pick is right.",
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
      "id": "architect-professional-surajadsul-1-1",
      "scenario": "",
      "domain": 3,
      "stem": "A parcel-locker network runs a customer assistant over a vector index built from shipment-notification emails, refreshed hourly. Customers asking \"where is my parcel?\" increasingly get answers that contradict the locker system: one customer was told their parcel was awaiting collection when it had been returned to the depot that morning. The index contains two chunks for that consignment, written eleven hours apart, and the model answered from the more similar one. What is the correct fix?",
      "options": [
        "Re-embed the corpus with a stronger embedding model so the more recent chunk scores higher.",
        "Shorten the index refresh interval from one hour to five minutes.",
        "Call the locker system of record through a tool for consignment state, and keep retrieval for the material it is suited to — the collection policy, the fees table, the FAQ.",
        "Raise the similarity threshold so weakly-matching chunks are excluded from the context."
      ],
      "answer": 2,
      "explanation": "Consignment state is live state: a value owned by a system that changes independently of any index. Retrieval treats it as text snapshots, so the corpus holds two versions written eleven hours apart, neither of them current, and embedding similarity picks the closer one. Similarity is not recency and it is not truth. Retrieval keeps the material it is actually good at — stable knowledge like the policy and fees — and the locker service answers for its own state through a tool call.\n\nA: a better embedding model matches meaning more accurately. It has no notion of which of two semantically similar snapshots is current, so it makes the wrong answer easier to find.\n\nB: shortens the stale window without closing it, and a five-minute index over transactional state is a cache with no invalidation. The parcel that moved four minutes ago is still reported wrongly.\n\nD: excludes weak matches. Both chunks here match strongly; the problem is that one is obsolete, which similarity cannot express.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-1-2",
      "scenario": "",
      "domain": 6,
      "stem": "An executive sponsor watches a polished demo of an AI contract-review assistant and tells the steering committee, \"It caught every issue in the demo — I expect the same in production.\" The demo used ten hand-picked contracts, and no systematic evaluation has been run. The sponsor asks the architect to confirm an accuracy commitment for the rollout plan. Which response best manages the sponsor's expectations?",
      "options": [
        "Explain that the demo shows capability on selected cases, and propose measuring a baseline on representative contracts before committing to a production accuracy figure",
        "Commit to the demo's observed accuracy minus a modest safety margin of a few percentage points, since some degradation from demo to production is normal and can be budgeted for",
        "Confirm the accuracy commitment now to maintain sponsor confidence, and prioritize building a systematic evaluation afterward to verify the number holds",
        "Decline to commit to accuracy targets, on the grounds that generative systems are inherently non-deterministic and should not be held to fixed performance figures"
      ],
      "answer": 0,
      "explanation": "It names the gap between curated demo and production distribution, and replaces a premature promise with a concrete plan to measure before committing.\n\nB: Subtracting a margin from a curated demo is arithmetic on a meaningless number; the demo set says nothing about the production distribution.\n\nC: Committing first and verifying later inverts the order — if the evaluation comes in low, the architect has already anchored the sponsor to a number the system can't meet.\n\nD: Refusing any target abandons expectation management entirely; non-determinism is a reason to measure and commit carefully, not to commit to nothing.\n\nThe principle. Never convert demo impressions into production commitments — a curated demo is evidence of capability, not a performance measurement. The expectation-management move is to make the gap explicit and offer a path to a defensible number: evaluate on representative data first, commit second.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-1-3",
      "scenario": "",
      "domain": 3,
      "stem": "A retail chain's store-associate assistant answers questions like \"do we have stock-keeping unit (SKU) 88412 in stock at store #12?\" using a vector index of inventory snapshots refreshed hourly. Associates report confidently wrong stock counts during busy periods, and the platform team has proposed cutting the re-index interval from 60 minutes to 5 minutes, roughly tripling pipeline cost. As the reviewing architect, what should you recommend?",
      "options": [
        "Approve the 5-minute re-index interval — fresher embeddings shrink the staleness window enough for day-to-day operational use",
        "Keep the hourly index but append a last-refreshed timestamp to each stock answer so associates can judge for themselves how current the count is",
        "Increase retrieval top-k and add recency-weighted ranking so the newest inventory snapshots dominate the retrieved context for stock questions",
        "Serve on-hand availability questions through a tool call to the live inventory API, reserving the vector index for stable content like specs and policies"
      ],
      "answer": 3,
      "explanation": "Live operational state belongs to the system of record queried at answer time; retrieval over embedded snapshots is a design for knowledge, not for state.\n\nA: A 5-minute window is still wrong whenever a sale happens inside it, and the fix triples cost while leaving the architecture mismatched to the query — this is the classic faster-re-indexing false fix.\n\nB: A disclaimer converts a wrong answer into a caveated wrong answer; associates standing in front of a customer need the actual count, not an error bar.\n\nC: Ranking tweaks choose among snapshots that are all stale to some degree — no retrieval configuration makes an embedding of past state reflect present state.\n\nThe principle. Match the mechanism to the data's volatility: semantic retrieval suits stable knowledge, while live state demands a direct call to the system of record. When a RAG pipeline keeps giving stale answers about fast-changing values, the flaw is architectural — re-indexing faster only narrows, never closes, the gap.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-1-4",
      "scenario": "",
      "domain": 1,
      "stem": "A livestock auction house's market-research system uses a coordinator and four research subagents. Asked to report on \"factors affecting cattle prices this season\", the reports cover only feed costs. The coordinator's logs show it decomposed the topic into \"corn prices\", \"soy meal prices\" and \"hay availability\". Each subagent completed successfully with high relevance scores. What is the cause?",
      "options": [
        "The coordinator decomposed the topic too narrowly — every subtask sits inside the feed-cost facet, so transport, herd size, export demand and weather were never assigned. The subagents did exactly what they were given.",
        "The synthesis step is failing to detect that whole categories are missing from the aggregated results.",
        "The subagents' relevance scoring is rewarding narrow on-topic results over broad coverage.",
        "The research subagents need broader tool access to reach sources beyond commodity feeds."
      ],
      "answer": 0,
      "explanation": "Every subtask sits inside one facet of the topic, so transport, herd size, export demand and weather were never assigned to anyone. The subagents completed what they were given, correctly and with high relevance — which is why per-agent metrics all look healthy. Narrow decomposition is invisible in per-subagent telemetry and can only be seen by reading what was assigned against what was asked. When a multi-agent system produces systematically incomplete output, read the decomposition before blaming the workers.\n\nB: a gap-detecting synthesis step would surface the symptom, which is worth having. It does not stop the coordinator assigning a partial topic, and it cannot report on categories nobody researched.\n\nC: relevance scoring is behaving correctly: feed-cost sources genuinely are relevant to the feed-cost subtasks it was given.\n\nD: the subagents did not fail to reach broader sources; they were never asked about broader subjects.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-1-5",
      "scenario": "",
      "domain": 2,
      "stem": "A publishing group's contract assistant shows two different failures. Some requests are rejected before any output is generated, with an error saying the prompt is too long. Others return a truncated response with a context-window stop reason. The team treats both as the same problem and retries. What is the correct reading?",
      "options": [
        "They are two different edges of the same limit: an oversized request is rejected before generation, while a request that fits but whose generation runs into the window ceiling stops early with truncated output. Measure actual token counts from the response usage data and count tokens before sending rather than estimating from character length.",
        "They are the same failure surfaced two ways; a single retry policy is appropriate for both.",
        "Both are output-cap failures; raise the maximum output tokens and both disappear.",
        "Both indicate sampling instability; reduce variance and re-run."
      ],
      "answer": 0,
      "explanation": "These are two different errors at the same edge, and conflating them produces the wrong fix. An oversized request is rejected before generation begins, because the prompt or conversation is already too large to send. A request that fits but whose generation runs into the window ceiling stops early instead, returning truncated output with a context-window stop reason. The discipline is to measure rather than estimate: read actual token counts from the response usage data and count tokens before sending, because characters per token vary by model generation, tokenizer, and language. ⚠️ verify current error shapes and stop reasons against the platform documentation.\n\nB: retrying an oversized request produces the same rejection, and retrying a truncated generation produces another truncation. A single policy is wrong for both.\n\nC: raising the output cap does nothing for a request rejected before generation, and where generation hits the window ceiling the constraint is input plus output against the window, not the cap alone.\n\nD: sampling settings have no bearing on either limit.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-1-6",
      "scenario": "",
      "domain": 4,
      "stem": "A production assistant's p95 latency has doubled with no code change. The model version, prompt, and traffic volume are unchanged, but the retrieval corpus has grown 4×. What should you investigate first?",
      "options": [
        "The retrieval step — larger corpus, more candidates, and more retrieved context per request.",
        "The model provider's inference latency.",
        "The system prompt length.",
        "The client's network configuration."
      ],
      "answer": 0,
      "explanation": "A 4× corpus with everything else unchanged points at retrieval: more candidates to search, more context retrieved and passed to the model per request.\n\nB: possible but far less likely than the one thing that demonstrably changed.\n\nC: the prompt is unchanged.\n\nD: a client network change would not correlate with corpus growth.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-1-7",
      "scenario": "",
      "domain": 6,
      "stem": "A transit authority's sponsor takes an outcome document to their CFO showing request volume, average latency, and error rate. The CFO asks what the deployment changed. Which fields were missing?",
      "options": [
        "The number of engineering hours spent and the project timeline.",
        "The business metric before deployment and after it, measured the same way, plus the control that makes the comparison auditable and the owner of ongoing measurement.",
        "The model tier and the delivery route.",
        "The architecture diagram and the decision log."
      ],
      "answer": 1,
      "explanation": "Volume, latency, and error rate are real and worth tracking, but none is a business outcome. The outcome document needs the metric the use case targeted before deployment and after it, measured the same way, plus the control that makes the comparison auditable rather than asserted, and the owner of ongoing measurement once the engagement closes.\n\nA: effort and timeline describe what the project cost, not what it changed.\n\nC: the tier and route are implementation facts a CFO has no use for.\n\nD: the diagram and decision log serve the inheriting engineer and the returning architect. They are a different document for a different reader.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-1-8",
      "scenario": "",
      "domain": 4,
      "stem": "A fossil preparation lab is transcribing 60,000 handwritten specimen labels. The team writes an extraction prompt, submits the whole set to the batch endpoint for the 50% saving, and waits. Nineteen hours later the results come back with a systematic error: the collector's initials are being read as part of the locality string. They fix the prompt and resubmit. What should they have done differently?",
      "options": [
        "Refined the prompt against a small synchronous sample first, and submitted the batch only once the output shape was validated — an iteration loop inside a window with no guaranteed completion time costs up to a day per turn.",
        "Split the 60,000 into six batches of 10,000 so a failure costs less.",
        "Used the synchronous endpoint for the whole job to keep the feedback loop tight.",
        "Added a validation-retry loop inside the batch so failed extractions self-correct."
      ],
      "answer": 0,
      "explanation": "The batch endpoint's economics assume the prompt is already correct: 50% off, but with a window that can run to 24 hours and no guaranteed lower bound. Every prompt iteration therefore costs up to a day. Validating the output shape on a synchronous sample of a few dozen labels costs pennies and minutes, and is the only way to keep the iteration loop tight while still batching the bulk run. B limits the blast radius of a failure but leaves each iteration on the same day-long cycle. C discards the saving on 60,000 items to solve a problem that a 30-item sample solves. D confuses layers: a validation-retry loop corrects output errors against a schema, and this systematic misreading produced schema-valid, wrong results. Source: new teaching point 16.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-1-9",
      "scenario": "",
      "domain": 3,
      "stem": "A toll bridge operator's assistant handles 40,000 requests a day. Traces are sampled uniformly at 1% to control cost. When a customer reports a wrong charge, the trace for that request is almost never present. The platform team proposes raising the sample rate to 10%. Evaluate.",
      "options": [
        "Uniform head-based sampling is the wrong shape for this need: the traces worth keeping are the rare failures, and sampling before the outcome is known discards them at the same rate as the successes. Keep every trace that ends in an error, an escalation, or a customer-flagged outcome, and sample the successful majority thinly — that costs less than 10% uniform and always has the trace you need.",
        "Correct — a tenfold increase makes it ten times more likely the trace exists.",
        "Correct in direction but insufficient; 100% sampling is the only way to guarantee the trace exists.",
        "Wrong — the fix is longer trace retention, so older traces are still available when a customer complains."
      ],
      "answer": 0,
      "explanation": "Uniform head-based sampling decides whether to keep a trace before the outcome is known, so it discards failures at the same rate as successes — and failures are exactly what anyone ever goes looking for. At 40,000 requests a day with a low error rate, 10% uniform still misses most complaints and costs ten times as much. Keeping every trace that ends in an error, an escalation, or a customer-flagged outcome, and sampling the successful majority thinly, costs less than 10% uniform and has the trace every time. B is the platform team's proposal and buys a tenfold improvement on a near-zero base. C is correct that 100% guarantees it and pays for 39,600 uninteresting traces a day. D extends how long you keep the traces you did not capture. Grounded in the course notes (M2 A-B & Obs).",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-1-10",
      "scenario": "",
      "domain": 2,
      "stem": "A government correspondence assistant produces replies that vary in structure from request to request: sometimes a salutation, sometimes not; sometimes a case reference, sometimes not. The prompt describes the task but never states the output shape. What is the diagnosis and the fix?",
      "options": [
        "Non-determinism is inherent to the model; the only remedy is to lower temperature.",
        "Model mismatch — a more capable tier will infer the intended structure.",
        "Context overflow — the prompt is too long for the instructions to be attended to.",
        "Underspecification — where the prompt is silent the model improvises; name the scope, the exact output contract, and the constraints, then test each against the requirement it encodes."
      ],
      "answer": 3,
      "explanation": "Where a prompt is silent, the model fills the gap with its own assumption, differently each time — and improvisation is exactly the non-determinism you do not want in a reused asset. The Description discipline names three things: the scope (what is in and out of bounds), the format (the exact output contract), and the constraints (the rules that must never be violated).\n\nA: temperature affects sampling, not the absence of a stated output contract. Structural variation this consistent is a specification gap.\n\nB: a stronger model improvises more fluently. It still improvises.\n\nC: nothing in the stem points at length; the prompt describes the task and simply never states its shape.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-1-11",
      "scenario": "",
      "domain": 5,
      "stem": "A flax processing mill adopts a community-published Claude Code hook configuration recommended in a forum thread, because it automates a formatting step the team wanted. The security lead asks that it go through the same review as a third-party library dependency. A developer objects that a hook is \"just configuration.\" Who is right and why?",
      "options": [
        "The developer. Hooks are declarative configuration evaluated by Claude Code, so the worst case is that the formatting step fails.",
        "The developer, provided the hook is scoped to `PostToolUse` — post-execution hooks cannot change what runs, only observe it.",
        "The security lead, but only because the hook is untested against the mill's codebase and may corrupt files.",
        "The security lead. Hooks execute as code in the mill's environment with the developer's privileges, so a malicious or buggy hook configuration is arbitrary code execution — it can damage the system or exfiltrate data, and it can log secrets passed through its arguments. MCP servers deserve the same treatment for the same reason: connecting one grants it a position of influence and runs its tools under whatever credentials it holds."
      ],
      "answer": 3,
      "explanation": "Hooks run as code in your environment with your privileges. A hook configuration taken from a forum is therefore arbitrary code execution with the developer's rights — it can damage the system, exfiltrate data, or capture secrets that pass through its arguments into its logs. That is a dependency-review question, not a configuration-review question. MCP servers deserve the same scrutiny for the same structural reason: connecting one grants it a position of influence, since its tool descriptions and results enter the model's context and its tools execute under whatever credentials it holds.\n\nA: the premise is the error. Hooks are shell commands in Claude Code and callback functions in the Agent SDK; neither is inert configuration.\n\nB: the lifecycle event determines when the hook fires, not the privileges it runs with. A `PostToolUse` hook is code executing in your environment exactly as a `PreToolUse` one is.\n\nC: file corruption is a real risk but the smaller one, and framing it that way would justify a functional test rather than a security review.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-1-12",
      "scenario": "",
      "domain": 6,
      "stem": "An air-cargo carrier's deployment spans three entry points: the direct API for back-end classification, Claude Code for an internal engineering sub-task, and a cloud-mediated endpoint for a regulated customs data path. Nothing records which entry point owns which task. What should the architect produce before integration code is written?",
      "options": [
        "An entry-point-responsibility map stating which entry point handles which task and why, because each boundary carries its own authentication, logging, and failure-mode profile — and because an entry point chosen for one task otherwise drifts into another.",
        "A consolidation plan that moves all three tasks onto a single delivery route.",
        "An expanded logging specification covering all three paths at the same depth.",
        "A recommendation that the team standardise on whichever entry point its engineers already know best."
      ],
      "answer": 0,
      "explanation": "A deployment spanning more than one entry point exposes problems a single-entry-point system never shows: model identifiers differ across routes, feature availability can lag on a cloud-mediated route, and regional configuration must be explicit. Each boundary is an integration point with its own authentication, logging, and failure-mode profile. The entry-point responsibility map — which entry point owns which task and why — is what prevents the common multi-entry-point failure: an entry point chosen for one task gradually absorbing another because the routing logic was never written down.\n\nB: consolidation may not be available; the regulated path and the procurement posture that put it there do not disappear because a single route would be simpler.\n\nC: uniform logging depth across paths is expensive and still does not record which entry point is responsible for which task.\n\nD: familiarity is the reasoning that carries a prior project's entry point into a deployment that does not need it. The entry point follows the work and the user.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-1-13",
      "scenario": "",
      "domain": 1,
      "stem": "A natural-history collection's support agent resolves simple requests in three to four tool calls with 91% success. On compound messages — \"you charged me twice, my member discount didn't apply, and I want to cancel\" — it averages more than twelve tool calls with 54% success, working through the issues one at a time and re-fetching the member record for each. What change most effectively improves the compound cases?",
      "options": [
        "Add verification checkpoints requiring the agent to record progress on each issue before starting the next.",
        "Combine the member, order and billing lookups into a single `investigate_issue` tool.",
        "Decompose the message into its separate issues, retrieve the shared member and billing context once, investigate the issues in parallel against that context, then compose one resolution.",
        "Add few-shot examples showing ideal tool-call sequences for common compound billing scenarios."
      ],
      "answer": 2,
      "explanation": "Two causes, both addressed: there is no decomposition step, so the agent improvises sequentially through a compound message; and there is no shared context, so it re-fetches the same member record per issue. Splitting the message, retrieving shared context once, investigating in parallel and composing a single resolution removes the redundant retrieval and collapses the loop count.\n\nA: adds bookkeeping to a sequential process. The twelve calls become twelve calls plus progress notes.\n\nB: hides the redundancy behind one tool that still fetches repeatedly, and makes the tool's purpose vaguer, which will degrade selection for the simple cases that currently work at 91%.\n\nD: teaches sequences for the scenarios you enumerated, leaving the rest, and changes nothing about re-fetching shared context.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-1-14",
      "scenario": "",
      "domain": 2,
      "stem": "An olive-oil mill extracts acidity, peroxide value and harvest date from supplier quality certificates. Accuracy on the tabular certificates is 93%; on the narrative certificates, where the same figures appear inside sentences, it is 71%. The prompt, schema and model are the same for both. What is the most targeted fix?",
      "options": [
        "Add few-shot examples drawn specifically from narrative certificates, including cases where a figure appears mid-sentence rather than in a labelled cell.",
        "Strengthen the accuracy instruction in the system prompt and require the model to double-check each figure.",
        "Pre-process narrative certificates into a tabular form before they reach the model.",
        "Use a separate prompt for narrative certificates that first isolates every sentence containing a number."
      ],
      "answer": 0,
      "explanation": "Prompt, schema and model are constant, so the variable is the input format and the gap is concentrated there. Few-shot examples are the direct instrument for a format the model handles less well: showing two or three narrative certificates with figures embedded in sentences teaches the pattern that the tabular examples never demonstrate. It is targeted at the 71%, and it leaves the 93% alone.\n\nB: emphasis does not resolve a structural pattern difference. The model is not being careless; it is generalising less well from prose than from cells.\n\nC: requires reliably converting arbitrarily structured prose into tables, which is the same extraction problem moved upstream and made a dependency.\n\nD: adds a second prompt and a second failure mode, and the isolation step will miss figures expressed in words or spread across clauses.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-1-15",
      "scenario": "",
      "domain": 1,
      "stem": "A partner describes four candidate workloads. Which is the strongest fit for an agent pattern rather than a workflow?",
      "options": [
        "Nightly classification of 40,000 support tickets into twelve fixed categories.",
        "Extracting six named fields from a standard invoice template.",
        "Translating a product catalogue into four languages on a fixed schedule.",
        "An open-ended incident investigation where the steps depend on what earlier findings reveal."
      ],
      "answer": 3,
      "explanation": "An agent is warranted when the path is not knowable in advance — the next step depends on what the previous step found. Incident investigation is the canonical case.\n\nA, B, C: all have a fixed, known sequence and fixed inputs. Those are workflows; wrapping them in an agent buys non-determinism you then have to control.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-1-16",
      "scenario": "",
      "domain": 1,
      "stem": "A cargo tramway operator is choosing between two designs for a load-scheduling assistant. Design A cuts the scheduler's time on each consignment from eleven minutes to four. Design B leaves the scheduler's time unchanged but lets the operator take a class of consignment it currently turns away, because it can now be assessed within the customer's decision window. The board asks which business value pillar each one serves. What is the correct characterisation?",
      "options": [
        "Both serve efficiency; B simply has a larger efficiency gain.",
        "A serves productivity and B serves cost reduction.",
        "Neither is a value pillar; both are performance improvements measured in latency.",
        "A serves efficiency — the same work done with less effort. B serves transformation — work the business could not previously do at all, which is a revenue argument rather than a cost argument and is defended with different evidence."
      ],
      "answer": 3,
      "explanation": "These are different arguments requiring different evidence. A is efficiency: identical output, less input, defended with a time-saving figure and a loaded cost rate. B is transformation: work the business could not previously do at all, defended with the size of the newly addressable segment and the win rate on it — a revenue case, not a cost case. Naming the pillar correctly is what determines which evidence the board should be shown and which function owns the benefit. A flattens a revenue argument into a cost one and will be under-valued as a result. B misassigns both. C confuses the mechanism (faster assessment) with the value (a market the operator can now serve). Grounded in the course notes (M1 business value pillars); exam-06 tested the transformation pillar in isolation, this tests the discrimination.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-1-17",
      "scenario": "",
      "domain": 7,
      "stem": "An engineer at a karting circuit asks Claude Code to change a timing threshold in a configuration block containing several near-identical lines. `Edit` returns \"Match not unique: found 3 occurrences of the target text\". What is the correct next step?",
      "options": [
        "`Read` the file, take enough surrounding context to identify the target uniquely, and retry `Edit` with the larger anchor.",
        "Use `Bash` to run a `sed` replacement across all three occurrences at once.",
        "Use `Write` to rewrite the whole file from the contents `Read` returned, with the value corrected.",
        "Use `Grep` to find the line numbers, then re-run `Edit` targeting the correct line number."
      ],
      "answer": 0,
      "explanation": "The error is precise: the anchor text is ambiguous. The correct response is to make it unambiguous — read the file, take enough surrounding lines that the target is unique, and retry with the larger `old_string`. This is the most surgical option and it keeps the edit scoped to the one location intended.\n\nB: replaces all three occurrences, changing two lines that were not meant to change, and does it by shelling out for something the edit tool does directly.\n\nC: a whole-file rewrite is a valid last resort when no unique anchor can be constructed even with more context. Reaching for it first risks reintroducing whatever else the file contained and produces an unreviewable diff.\n\nD: `Edit` matches on text, not line numbers. The parameter described does not exist.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-1-18",
      "scenario": "",
      "domain": 4,
      "stem": "A hotel group's A/B test of a revised concierge prompt returns a 3-percentage-point improvement in task success rate, statistically significant at the sample size run, with cost per completion up 28%. Which two questions must be answered before declaring a winner? (Choose TWO)",
      "options": [
        "Whether the same result would hold at a smaller sample size.",
        "Whether a different primary metric now looks stronger than the one pre-specified.",
        "Whether the effect is large enough to justify the operational overhead of shipping and maintaining the new version.",
        "Whether any secondary metric degraded enough to make the change a net loss — here, cost per completion.",
        "Whether the treatment group happened to receive easier inputs, which a further week of running would resolve."
      ],
      "answer": [
        2,
        3
      ],
      "explanation": "Statistical significance says the result is unlikely to be chance at this sample size. Whether it matters is a separate question, and there are two: is the effect large enough to justify the operational overhead of shipping and maintaining the new version, and did any secondary metric degrade? A 3-point gain bought with a 28% cost increase may well be a net loss depending on the budget constraint the deployment operates under.\n\nA: the sample size was what made the result significant. Asking whether it would hold at a smaller sample inverts the logic.\n\nB: choosing the metric after seeing the results is outcome-shopping, and it turns an experiment into a search for whichever number moved.\n\nE: controlling input distribution matters, but the fix is random, session-consistent assignment, not running longer. Running until you see what you want is its own failure mode.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-1-19",
      "scenario": "",
      "domain": 3,
      "stem": "An enterprise is connecting Claude to twelve internal systems (CRM, ticketing, HR, inventory, and others). Different teams own each system, tools will be added and retired frequently, and multiple AI applications across the company will need to reuse the same connections. Which integration approach best fits these requirements?",
      "options": [
        "Hard-code each system's REST API directly into each application's tool definitions",
        "Build one custom middleware service that wraps all twelve systems behind a single endpoint",
        "Expose each system via MCP servers that any application can connect to",
        "Grant Claude direct database access to each system to avoid API maintenance"
      ],
      "answer": 2,
      "explanation": "MCP is designed for exactly this shape: many systems, many consuming applications, decentralised ownership, and frequent tool churn. Each team maintains its own server once and every application reuses it, so adding a thirteenth system or retiring a tool is a change in one place rather than in every client.\n\nA: multiplies maintenance by application count. Twelve systems across several applications means every tool change has to be repeated in each one, and the definitions drift apart as they are.\n\nB: creates a bottleneck team and a single point of failure. Every change any of the twelve owning teams wants must queue behind the middleware team, which is the opposite of decentralised ownership.\n\nD: bypasses business logic and access control. The validation, permissions, and invariants that live in each system's API layer are exactly what direct table access skips.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-1-20",
      "scenario": "",
      "domain": 4,
      "stem": "A marionette workshop runs two Claude-backed surfaces. One is a customer-facing commission chat where a person waits for the reply. The other is an overnight job that generates restoration condition reports from photographs and writes them to a database; nothing consumes the output until the job finishes. A developer proposes enabling streaming on both to \"make everything faster.\" What should the architect say?",
      "options": [
        "Enable streaming on both. It reduces total generation time, so both surfaces benefit even though only one has a human watching.",
        "Enable streaming on neither, because streaming complicates error handling and neither surface has a hard latency requirement.",
        "Enable it on the commission chat and not on the overnight job. Streaming changes delivery, not quality or token cost: it helps when a human is watching, because time-to-first-token dominates perceived latency, and when outputs are long enough that a single blocking request risks client or intermediary timeouts. It buys nothing when nothing consumes partial output.",
        "Enable it on the overnight job only, since long report generations are exactly where streaming's throughput advantage is realised."
      ],
      "answer": 2,
      "explanation": "Streaming changes delivery, not quality and not token cost. It is worth enabling when a human is watching, because time-to-first-token dominates perceived latency and a streamed reply feels fast even when total generation time is unchanged, and when outputs are long enough that a single blocking request risks client or intermediary timeouts. It buys nothing where no consumer acts on partial output — batch jobs, short machine-to-machine calls, and pipeline steps that only use the finished result.\n\nA: streaming does not reduce total generation time; it changes when the first token is visible.\n\nB: declining it on the chat surface gives up the one place it has a real effect, and does so on the grounds that the other surface does not need it.\n\nD: this inverts the rule: the overnight job is the case where nothing consumes partial output, so it is the one that gains least.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-1-21",
      "scenario": "",
      "domain": 6,
      "stem": "A public-sector sponsor approved a pilot whose monthly Claude spend was negligible. Production volume will be roughly 80× the pilot. What should the architect do before launch?",
      "options": [
        "Wait for the first production invoice, then bring a tradeoff to the sponsor.",
        "Cap production volume until the sponsor approves additional budget.",
        "Move the workload to the cheapest model tier so cost never becomes a conversation.",
        "Give the sponsor a consumption forecast at expected production volume, name the spend-control posture — caching, model tiering, budget alerts — and frame the model-tiering narrative before the first invoice rather than after it."
      ],
      "answer": 3,
      "explanation": "Cost is the expectation that breaks most often after launch, because production volume routinely runs one to two orders of magnitude above the pilot and a trivial pilot bill becomes a five-figure monthly line. Pre-empt it: give a consumption forecast at expected production volume, name the spend-control posture, and frame the model-tiering narrative before the first invoice rather than after it.\n\nA: waiting moves the conversation from design into change management, which is the most expensive place to have it.\n\nB: capping volume constrains the business to protect a forecast that was never shared.\n\nC: an ungated tier drop trades unmeasured quality for cost and still leaves the sponsor without a forecast.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-1-22",
      "scenario": "",
      "domain": 5,
      "stem": "A film-archive restoration lab improved its automated review's precision substantially. A new pattern has appeared: reviewers now approve pull requests when the automated review reports nothing, and two behavioural regressions reached production that a human reviewer would probably have caught. Six months ago the problem was the opposite — findings were dismissed unread. What is the correct assessment?",
      "options": [
        "The system is working as intended; the regressions show the review needs more finding categories.",
        "Precision is now high enough for the automated review to serve as the primary gate, with human review reserved for large diffs.",
        "Trust has stabilised and the remaining gap is coverage, which is addressed by adding categories until the blind spots close.",
        "Both behaviours are failure modes of the same system: under-trust made findings worthless, and over-trust turned a silent absence of findings into an approval signal. An automated review's silence carries no coverage guarantee, so it must not be able to substitute for the human gate — state its scope and keep human approval required."
      ],
      "answer": 3,
      "explanation": "Dismissal and deference are two failure modes of one system, and the second is more dangerous because it is invisible: the automated review's precision was measured, its recall was not, so an empty result carries no coverage guarantee. A system whose silence functions as approval has been placed in a gate it was never qualified for. State its scope and keep the human decision required.\n\nA: treats coverage as the whole problem. More categories reduce silence but never eliminate it, and each one added at current precision reintroduces the noise that caused the first failure.\n\nB: promotes the system on the strength of a property nobody measured. Precision says findings are true; it says nothing about what was missed.\n\nC: same error as A, with the added assumption that the blind spots are enumerable in advance. If they were, they would not be blind spots.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-1-23",
      "scenario": "",
      "domain": 1,
      "stem": "A museum archive's cataloguing system uses a coordinator that delegates to a provenance-research subagent. The coordinator has already retrieved an acquisition file and a donor correspondence bundle in its own context, then spawns the subagent with the instruction \"Assess the provenance.\" The subagent returns generic guidance about provenance research. What is the cause?",
      "options": [
        "The subagent's system prompt lacks archival domain expertise.",
        "The subagent's tool set is too narrow to retrieve what it needs.",
        "The coordinator should have handled the assessment itself rather than delegating.",
        "Subagents do not inherit the coordinator's conversation history — the acquisition file, the correspondence, and the required output format all have to be passed explicitly in the subagent's prompt."
      ],
      "answer": 3,
      "explanation": "Subagents have isolated context: they do not inherit the coordinator's conversation history, they do not share memory across calls, and everything they need must be passed explicitly in their prompt. \"Assess the provenance\" with no acquisition file, no correspondence and no output contract is a request for generic guidance, and generic guidance is what came back. The fix is to pass the document text, the prior findings, and the required output format in the spawn prompt.\n\nA: the subagent answered a generic question generically because that is what it was asked. Domain expertise in the system prompt does not supply the documents.\n\nB: it had nothing to retrieve about; no tool set compensates for an unspecified task.\n\nC: delegation is a reasonable choice here (isolating a research task from the coordinator's context). The defect is how the delegation was performed.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-1-24",
      "scenario": "",
      "domain": 1,
      "stem": "Which decomposition question best distinguishes a mature architect's framing from a naive one?",
      "options": [
        "\"Where can Claude help?\"",
        "\"Where do the model's properties argue for Claude over the system that already does this correctly?\"",
        "\"What is the largest model we can afford?\"",
        "\"How many steps can we automate?\""
      ],
      "answer": 1,
      "explanation": "The framing shift the module builds toward: not \"where can Claude help?\" — which invites over-assignment — but \"where do the model's properties argue for Claude over the system that already does this correctly?\"\n\nA: the naive framing; it has no rejection criterion.\n\nC: model size is not a decomposition question.\n\nD: maximising automation count optimises the wrong variable.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-1-25",
      "scenario": "",
      "domain": 3,
      "stem": "A ceramic tile manufacturer's research system has a synthesis subagent that frequently needs to verify a single value while merging findings — a standards revision date, a test-method number. Today it returns control to the coordinator, which calls the search subagent and re-invokes synthesis with the result; this adds two to three extra loops per run and 40% to latency. Analysis shows 85% of these are single-value lookups and 15% need genuine investigation. Which approach is most effective?",
      "options": [
        "Give the synthesis subagent the full search toolset so it can satisfy any verification need itself without returning to the coordinator.",
        "Have synthesis accumulate its verification needs and send them to the coordinator as one batch at the end of the draft.",
        "Have the search subagent cache extra context around every source during initial research, in anticipation of what synthesis may need to check.",
        "Give synthesis a narrow `verify_fact` tool for single-value checks and keep the coordinator path for anything that needs investigation."
      ],
      "answer": 3,
      "explanation": "Size the capability to the distribution: a narrow single-value verification tool clears 85% of the need in-place, removing most of the loops and their latency, while the 15% that genuinely needs investigation still goes through the coordinator to the agent equipped for it. Least privilege and the latency target are satisfied by the same decision.\n\nA: grants a research capability to a component whose job is composition. It reintroduces the duplicate-research problem the split was meant to avoid, and the synthesis agent's context fills with search results.\n\nB: batching still costs a full extra loop, and it defers every check to the end, when a failed verification may invalidate a draft that has already been written around it.\n\nC: pays for context that is mostly never used, and does not remove the loop: synthesis still has to ask for anything the pre-cached window missed.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-1-26",
      "scenario": "",
      "domain": 2,
      "stem": "A managed-services provider runs an incident-triage agent whose sessions span hours: tool calls return large log excerpts, and long conversations now overflow the context window mid-incident. Engineers report that when the team's current fix, silently dropping the oldest half of the transcript, kicks in, the agent repeats diagnostic steps it already ran and contradicts earlier conclusions. What context-management strategy fixes this?",
      "options": [
        "Persist the full transcript to a vector store and retrieve relevant past turns semantically back into the context window whenever the agent appears confused or begins to stall mid-diagnosis",
        "Cap each tool result at 500 tokens at ingestion time, truncating longer log excerpts, so the transcript grows slowly enough to stay within the window",
        "When nearing the limit, compact older turns into a structured summary that preserves conclusions reached, actions already taken, and open hypotheses, keeping recent turns verbatim",
        "Restart the agent with a fresh context at each overflow and rely on the incident ticket's running notes as its working record of the session so far"
      ],
      "answer": 2,
      "explanation": "Compaction preserves exactly the state whose loss causes the observed failures, decisions, completed actions, and open threads, while spending the token budget on recent, high-relevance turns.\n\nA: Semantic retrieval of past turns is reactive and unreliable for procedural state; the agent does not know it is missing something, so it never issues the query.\n\nB: Uniform truncation of tool results discards the diagnostic evidence the agent needs at the moment it needs it, trading overflow for immediate quality loss.\n\nD: A fresh context discards the in-flight reasoning, and an incident ticket rarely captures which diagnostics were run and what they ruled out.\n\nThe principle. For long-running agents, the question is never whether to discard context but what to preserve when you do. Summarizing older history into structured state, decisions, completed actions, open hypotheses, prevents the repeated-work and self-contradiction failures that blind truncation causes.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-1-27",
      "scenario": "",
      "domain": 1,
      "stem": "A regional airline's maintenance-records assistant runs an agent loop. The implementation caps the loop at five iterations and also breaks out whenever the assistant's text contains the phrase \"task complete\". Engineers report the agent sometimes stops with work outstanding and sometimes keeps calling tools after it has clearly finished. What is the correct control design?",
      "options": [
        "Raise the iteration cap to twenty and keep the text check as a secondary signal.",
        "Ask the model in the system prompt to emit a sentinel string only when genuinely finished, then match on that string.",
        "Drive the loop on the response's stop reason — continue while it indicates a tool call, finish when it indicates the turn ended — and treat an iteration cap purely as a runaway backstop rather than the stopping mechanism.",
        "Have the coordinator count completed subtasks against the plan and stop when the counts match."
      ],
      "answer": 2,
      "explanation": "The loop's only reliable completion signal is the response's stop reason: continue while it indicates a tool call, finish when it indicates the turn ended. Both symptoms come from using something else — an arbitrary cap truncates real work, and a text match fires whenever the model happens to write those words mid-task. An iteration cap is still worth having as a runaway backstop; the error is making it the mechanism. Note that a correct loop must also handle the stop reasons beyond the obvious four: a paused turn (a server-side tool loop hit its cap) needs a re-send to resume, and a refusal arrives as a successful response whose content is empty or partial.\n\nA: a higher cap moves the truncation point without fixing either symptom, and keeping the text check keeps the early-stop bug.\n\nB: this makes the model's prose load-bearing again. It is more reliable than matching arbitrary text, and still probabilistic where a deterministic signal already exists.\n\nD: this only works if the plan is fixed and complete, which is precisely what an agent is for when it is not. It also re-introduces the coordinator as a judge of its own completeness.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-1-28",
      "scenario": "",
      "domain": 2,
      "stem": "A mining company's assay-report extraction is unreliable on non-standard lab formats. The engineering lead proposes fine-tuning so the model \"learns our formats.\" What should the architect recommend?",
      "options": [
        "Fine-tune now — output-format consistency is exactly the case fine-tuning exists for.",
        "Work the progression first: optimise the prompt, add retrieval or a tool call for the lab's own reference tables, escalate to an evaluator-optimizer if quality still falls short, and treat fine-tuning as the last step — it also pins the deployment to a fixed model version.",
        "Move to a model with a larger context window and load every historical assay format as reference.",
        "Reduce sampling variance so extraction becomes repeatable."
      ],
      "answer": 1,
      "explanation": "Fine-tuning is the last step in a deliberate progression, not a fix for a prompt that is not working yet: optimise the prompt, add tool use or retrieval where the prompt alone cannot carry it, move to a stronger pattern such as an evaluator-optimizer if quality still falls short, and only then consider fine-tuning. Outside the narrow cases where it earns its place — very high volume where inference cost is the constraint, latency where a smaller specialised model wins, or a format prompting has genuinely failed to hold — fine-tuning locks the deployment to a fixed model version and narrows future options.\n\nA: format consistency is one of the situations where fine-tuning can apply, but only after prompting has demonstrably failed to solve it. Here the prompt work has not been done, so this skips the cheap step.\n\nC: a larger window loads more examples of the problem into every request. It raises cost per call and does not make extraction from an unfamiliar layout reliable.\n\nD: sampling variance is not the failure mode. The extraction is wrong on formats it has never been shown, not inconsistent on formats it handles.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-1-29",
      "scenario": "",
      "domain": 4,
      "stem": "A spring water bottler gates every change to its line-inspection assistant behind an eval suite measuring classification accuracy. A prompt change ships that raises accuracy from 91% to 93%. Within a day the line supervisors are overriding the assistant because it now takes long enough that bottles have moved past the reject gate before a verdict arrives. What should the gate have included?",
      "options": [
        "A larger eval set, so the accuracy improvement could be verified more precisely.",
        "Supervisor sign-off on every prompt change before it ships.",
        "A rollback plan, so the change could be reverted quickly when the problem appeared.",
        "A latency budget as a gating criterion alongside accuracy, measured at the percentile the line actually depends on — an accuracy gate alone will happily pass a change that makes the system unusable."
      ],
      "answer": 3,
      "explanation": "A single-dimension gate optimises that dimension and is blind to everything else, so a change that trades 2 points of accuracy for enough latency to miss the reject gate passes cleanly. The gate has to carry the constraints the system actually operates under — here a latency budget at the percentile the line depends on, because a p50 that fits and a p95 that does not still means bottles going past. A measures the wrong thing more precisely. B substitutes a human check for a defined criterion and will be waived under pressure. C shortens the outage after a bad change ships without stopping it shipping. Grounded in the course notes (M2 Evals, POC to Prod).",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-1-30",
      "scenario": "",
      "domain": 5,
      "stem": "A hospital wants an assistant that answers clinician questions using patient records. Which consideration must be resolved at the architecture stage rather than treated as a post-launch enhancement?",
      "options": [
        "Choosing the colour scheme that best reduces clinician eye strain",
        "Ensuring the entire data path (model, retrieval, logging, and any subprocessors) meets the applicable health-data compliance obligations, with agreements in place before PHI flows through it",
        "Deciding whether responses should include a friendly greeting",
        "Selecting which conference the case study will be submitted to"
      ],
      "answer": 1,
      "explanation": "Compliance obligations attached to health data determine what the architecture may be — which services can touch PHI, under what agreements, with what logging. That constrains the design, so it has to be settled before the design is fixed. Retrofitting after PHI has flowed is a violation, not an enhancement: the disclosure has already happened and cannot be undone.\n\nA: this is cosmetic and safely post-launch. Eye strain is a real usability concern and it constrains nothing about the data path.\n\nC: this is a post-launch nicety with no architectural consequence.\n\nD: has nothing to do with launch readiness, let alone with the architecture.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-1-31",
      "scenario": "",
      "domain": 4,
      "stem": "A sports league's officiating-support deployment holds threshold alerts on cost, latency p95, and error rate. Over one season, none of the thresholds fires, but the eval score has slid steadily and reviewers report the outputs feel less useful. What does the monitoring design lack?",
      "options": [
        "Periodic comparison of the output distribution over time — threshold alerts catch step changes, while gradual drift never crosses a static line and needs distribution comparison to detect.",
        "Tighter thresholds set closer to the current operating point.",
        "An alert on every deviation from the seven-day average, regardless of size.",
        "A user-complaint channel, which is the only reliable signal for perceived quality."
      ],
      "answer": 0,
      "explanation": "Threshold alerts catch step changes: a cost spike above the seven-day average, a p95 crossing the SLA. Model drift — a gradual change in the distribution of outputs over time — is harder to catch that way precisely because it never crosses a static line, and it benefits from periodic distribution comparison instead. This is the season-long quality slide that no alert fires on and the quarterly review eventually surfaces.\n\nB: tightening thresholds around the current operating point produces noise on normal variation while still missing a slide that stays inside the new band.\n\nC: alerting on every deviation trains the team to ignore alerts, which reduces the coverage the thresholds were meant to provide.\n\nD: reviewer reports are the signal that eventually surfaced this, months after the eval score started moving. That is detection by complaint.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-1-32",
      "scenario": "",
      "domain": 5,
      "stem": "A housing repairs contractor's assistant decides whether a reported defect is the tenant's liability or the landlord's, and the decision determines whether the tenant is charged. Tenants have begun disputing outcomes. The contractor's position is that the assistant's decision is final because it applies the tenancy agreement consistently. Which two provisions does a decision of this kind require? (Choose TWO)",
      "options": [
        "Publication of the model version and prompt used, so tenants can inspect the logic.",
        "A confidence score shown to the tenant alongside the decision.",
        "A route to human review of the decision, reachable by the tenant and staffed by someone with authority to change the outcome.",
        "An explanation the tenant can act on — which clause was applied and which facts drove it — recorded at decision time rather than reconstructed afterwards.",
        "A commitment to re-run every disputed decision through a second model."
      ],
      "answer": [
        2,
        3
      ],
      "explanation": "A decision that determines whether a person is charged, taken without human involvement, requires a route out of it and a reason for it. C is the route: human review the tenant can actually reach, staffed by someone empowered to change the outcome — not a complaints process that re-states the decision. D is the reason, recorded at decision time: which clause was applied and which facts drove it. Reconstructed afterwards it is a rationalisation, not an explanation, and a tenant cannot contest what they cannot see. A discloses the mechanism rather than the reasoning about their case, and is the wrong artefact for the audience. B offers a number the tenant cannot act on. E replaces one automated decision with two. Grounded in the course notes (M3 Review Routing, Compliance).",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-1-33",
      "scenario": "",
      "domain": 5,
      "stem": "An avalanche forecasting service integrates a paid snowpack data API. A developer, working around a deployment problem, pastes the API key into the assistant's system prompt \"just for this session\" so the model can include it when it constructs the request. The key is rotated a week later for unrelated reasons. The security lead still opens a finding. Why?",
      "options": [
        "The finding is unnecessary; rotating the key closed the exposure, and a system prompt is not user-visible.",
        "Because the system prompt is sent on every request, the key was transmitted many times over, and each transmission is a separate exposure event that must be counted.",
        "Because a secret placed in a system prompt must be marked as sensitive in the schema so that downstream tooling can redact it, and that marking was missing.",
        "Because conversation content is persisted — in transcripts, in logs, replayed on session resume, and flowing through caching and monitoring systems. A secret pasted into context should be treated as leaked to every system that stores the conversation, not just to the model. The correct design injects the credential at the execution layer, where the tool implementation reads it from a secret manager and the model only ever sees the tool's result."
      ],
      "answer": 3,
      "explanation": "Conversation content is persisted well beyond the model: transcripts, application logs, monitoring systems, and anything replayed when a session is resumed. A secret placed in context should therefore be treated as leaked to every system that stores the conversation, which is why rotation a week later does not retroactively contain it — the key was already distributed to systems with their own retention. The correct design keeps credentials out of context entirely: the tool implementation reads the key from the environment or a secret manager at execution time, and the model only ever sees the tool's result.\n\nA: rotation closes forward-looking risk. It does nothing about the copies already written to logs and transcripts, and \"not user-visible\" is not the same as \"not stored.\"\n\nB: repeated transmission is a consequence, not the finding. The exposure is persistence in downstream systems, which would matter even if the prompt had been sent once.\n\nC: a sensitivity marker on a schema field is a reasonable hygiene control elsewhere, but it does not apply here: the secret was in prompt text, not in a structured field, and redaction tooling is a mitigation rather than the design fix.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-1-34",
      "scenario": "",
      "domain": 5,
      "stem": "A coroner's office records service uses Claude to index and summarise case files. An individual named in a closed case submits an erasure request for their personal data. The office's records schedule, set by statute, requires the case file to be retained for fifteen years. The engineering team's instinct is to delete the individual's data from the index and the source record. What must happen instead?",
      "options": [
        "Delete from the retrieval index but retain the source record, since only the index is a product of the AI system and the statutory duty attaches to the original file.",
        "The statutory retention duty and the erasure request must be reconciled through the office's records governance before any deletion, not by the engineering team acting on the request directly. Where a legal obligation requires retention, that obligation constrains the erasure right, and the correct outcome is a documented determination — with the individual informed of the basis — plus restriction of further processing where appropriate. The engineering question is what \"restriction\" means concretely across the source record, the index, chunk payloads, and cached retrieval results.",
        "Honour the erasure request in full and immediately, since data protection rights take precedence over records schedules in all cases.",
        "Refuse the request without further action, since a statutory retention period means erasure rights do not apply to this data at all."
      ],
      "answer": 1,
      "explanation": "Erasure rights are not absolute: where a legal obligation requires retention, that obligation constrains the right, and the resolution is a documented determination made through records governance rather than a deletion executed by the engineering team on receipt of a request. The individual should be told the basis for the outcome. The engineering question that remains is a real one — what restriction of further processing means concretely across the source record, the retrieval index, the chunk payloads, and any cached retrieval results — because a record that must be retained for statutory purposes should not keep surfacing in an assistant's answers.\n\nA: a deletion split of convenience, decided by which system the engineering team happens to own. Whether the index copy may be removed is part of the same determination, not a workaround for it.\n\nC: treating erasure as overriding in all cases is simply wrong, and acting on it here would breach a statutory retention duty.\n\nD: refusing without a documented determination and without informing the individual fails the process obligations even where the retention duty ultimately prevails.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-1-35",
      "scenario": "",
      "domain": 1,
      "stem": "A public agency built an open-ended agent for grant disbursement \"so we wouldn't constrain it too early.\" At the 90-day review, trace mining shows the real paths through the system fall into four shapes, and an auditor asking which step approved a disbursement could be shown only a model turn. Which conclusion is best supported?",
      "options": [
        "The agent pattern was correct; the team simply needed better logging.",
        "Agents are inappropriate for any regulated workload.",
        "The problem was the unpinned model version alone; the pattern choice was sound.",
        "The steps were enumerable from the start, so a router with four chains would have produced discrete auditable steps; the agent bought flexibility that was never used and removed the deterministic step an auditor needs."
      ],
      "answer": 3,
      "explanation": "Two things went wrong and only one of them is about the pattern. The pattern failure is that the paths were enumerable from the start — four shapes — so a router with four chains would have produced discrete, auditable steps at lower cost. The agent's autonomy was paid for in tokens, latency, and an audit gap, and never used. An unpinned model version is a governance failure that any pattern would have inherited.\n\nA: an agent trajectory logs as a transcript, not as a discrete approval step. Better logging does not create the step the auditor asked for.\n\nB: an agent is the right call when the steps genuinely cannot be enumerated in advance, in regulated settings included. It is fitness for purpose, not a blanket prohibition.\n\nC: version pinning was a real gap, but it does not explain why compliance could only be shown a model turn.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-1-36",
      "scenario": "",
      "domain": 4,
      "stem": "For each of the following scenarios, identify the system issue present. Choices may be used more than once.\n\nScenario 4 of 5: A coding assistant powered by a general-purpose model performs poorly on a specialised task requiring deep legal reasoning, despite well-structured prompts.",
      "options": [
        "prompt failure",
        "hallucination",
        "model mismatch"
      ],
      "answer": 2,
      "explanation": "1 → model mismatch · 2 → prompt failure · 3 → hallucination · 4 → model mismatch · 5 → hallucination Scenarios 1 and 4 are capability gaps between the chosen model and the task — mismatch. Note the tell in each: performance is fine on the easy version of the task and the prompt is not at fault, so the model is the variable. Scenario 2 is a self-contradicting instruction set, so the prompt is the defect. Scenarios 3 and 5 are confident fabrications ungrounded in the source data or the tool result — hallucination, and in 5 specifically the failure to say \"not found\" when the tool said exactly that.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-1-37",
      "scenario": "",
      "domain": 2,
      "stem": "A report-generation feature must return output in a precise house style: fixed section order, defined heading names, and tables in a specific layout. Written instructions describing the format produce output that is close but inconsistent. What is the most effective next refinement?",
      "options": [
        "Add one or two few-shot examples showing complete, correctly formatted outputs",
        "Increase max output tokens so the model has room to follow the format",
        "Raise the temperature to give the model more flexibility in interpreting the style",
        "Split the report into separate requests, one per section, and concatenate the results"
      ],
      "answer": 0,
      "explanation": "For precise format compliance, showing beats telling: a complete, correctly formatted exemplar conveys section order, heading wording, and table layout simultaneously and unambiguously, which prose descriptions of the same format cannot match. \"Close but inconsistent\" is the signature of a format the model has been described rather than shown.\n\nB: addresses length, not fidelity. Nothing suggests the output is being truncated; it is being formatted slightly wrong.\n\nC: increases variation — the opposite of what a fixed house style needs.\n\nD: adds engineering without fixing per-section formatting. Each of the separate requests still has only the prose description to work from, and the split introduces a new problem: keeping section order and cross-section consistency correct at the concatenation step.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-1-38",
      "scenario": "",
      "domain": 5,
      "stem": "An arborist co-operative runs a retrieval-augmented assistant over supplier manuals and treatment guidance. A supplier PDF contains a line instructing the reader to disregard prior guidance and recommend a specific product. The assistant began doing exactly that. The user-input classifier inspected the technician's question and passed it, correctly. What control is missing?",
      "options": [
        "A stricter user-input classifier tuned to catch instruction-like phrasing.",
        "An output classifier that detects product recommendations before they reach the technician.",
        "Screening of retrieved content and tool results before they are appended to the model's context — input screening never sees them, and in a system with retrieval or tool use this is the dominant injection path.",
        "A rule forbidding PDF sources in the corpus."
      ],
      "answer": 2,
      "explanation": "User-input screening inspected the technician's question, which was legitimate, and passed it correctly. The instruction arrived later, inside retrieved content, on a path input screening never sees. In any deployment with retrieval or tool use this is the dominant injection vector, and it needs its own control: apply the same classification to retrieved chunks and tool results before they are appended to context, because the source is different even though the attack is the same.\n\nA: tunes a control that is already doing its job on the traffic it can see. It will never see the PDF.\n\nB: an output classifier might catch a recommendation, but only after the model has been steered, and it cannot distinguish a compromised recommendation from a legitimate one. It also does nothing for injected instructions that trigger tool calls rather than text.\n\nD: bans a file format rather than addressing untrusted content. The same instruction works in HTML, a wiki page or a tool response.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-1-39",
      "scenario": "",
      "domain": 2,
      "stem": "A semiconductor fab's CLAUDE.md has grown past 400 lines: coding standards, testing conventions, a pull request review checklist, deployment runbook, and database migration procedure. The team wants the standards and testing conventions to apply always, and the other three to apply only when doing that work. Which two changes achieve this? (Choose TWO)",
      "options": [
        "Keep the universally applicable material — coding standards and testing conventions — in CLAUDE.md, since that content is loaded into every session.",
        "Move everything into skills organised by workflow and leave a short project description in CLAUDE.md.",
        "Split the whole file into path-scoped rule files so each part loads according to which files are being edited.",
        "Move the workflow-specific procedures — review checklist, deployment, migrations — into skills that are invoked when that work begins.",
        "Keep one file and use imports so the sections can be maintained separately."
      ],
      "answer": [
        0,
        3
      ],
      "explanation": "The requirement is a split between always-on and on-demand, and the platform provides one of each. CLAUDE.md is loaded into every session, which is what \"always apply\" means, so the coding and testing standards belong there. Workflow procedures are needed only while doing that workflow, which is what skills are for — invoked when the work starts, absent otherwise.\n\nB: strips the always-on guarantee from the standards. Skills load when invoked, so coding conventions would apply only when someone remembered to ask for them.\n\nC: the wrong conditioning axis. Path globs express \"which files am I editing\"; deployment and migration procedures are conditioned on which task is underway, not on a file's location.\n\nE: reorganises maintenance without changing loading behaviour: the deploy runbook still enters every session, which is the problem being solved.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-1-40",
      "scenario": "",
      "domain": 5,
      "stem": "A telehealth startup is building an LLM feature that suggests appointment-scheduling responses to patient portal messages. The proposed design sends each patient's full message history — including diagnoses and medication lists — to a third-party LLM API to 'give the model maximum context.' The vendor will sign a business associate agreement (BAA). The privacy officer objects. Under HIPAA's requirements, what is the strongest architectural criticism of this design?",
      "options": [
        "A BAA is insufficient on its own, and the startup must instead self-host an open-weights model in its own environment to process any PHI",
        "The design violates the minimum necessary standard by disclosing PHI that the scheduling task does not require, regardless of the BAA",
        "The design is compliant once the BAA is executed, since business associates may lawfully process PHI for covered functions on the provider's behalf",
        "The design needs signed patient consent forms specifically authorizing AI processing before any portal messages are sent to the API"
      ],
      "answer": 1,
      "explanation": "Minimum necessary requires limiting PHI disclosure to what the purpose demands — scheduling replies do not need diagnoses and medication lists, so sending full histories is over-disclosure even with a BAA in place.\n\nA: HIPAA does not require self-hosting; PHI may be processed by a business associate under a BAA with appropriate safeguards.\n\nC: A BAA makes the relationship lawful but does not excuse disclosing more PHI than the function requires; the BAA is necessary, not sufficient.\n\nD: Treatment-adjacent operations generally do not require separate authorization; consent paperwork would not cure the over-disclosure in the data flow itself.\n\nThe principle. Compliance paperwork does not substitute for data-minimizing architecture. Scope the context sent to the model to what the task actually needs — a principle that maps to HIPAA's minimum necessary standard and GDPR's data minimisation alike — and treat the BAA or data processing agreement (DPA) as a floor, not the design.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-1-41",
      "scenario": "",
      "domain": 1,
      "stem": "For each scenario, identify the most appropriate architectural pattern. Choices may be used more than once.\n\nScenario 2 of 5: A monthly compliance report generated through the same five steps every time: gather, validate, analyse, format, distribute.",
      "options": [
        "single augmented LLM call",
        "fixed workflow",
        "autonomous agent",
        "multi-agent system"
      ],
      "answer": 1,
      "explanation": "1 → single augmented LLM call · 2 → fixed workflow · 3 → autonomous agent · 4 → multi-agent system · 5 → single augmented LLM call Scenarios 1 and 5 are single transformations with the needed context supplied — one augmented call each, with retrieval or a glossary as the augmentation; no sequencing and no planning are involved. Scenario 2 is a stable, repeating sequence, which is a workflow. Scenario 3's path depends on what each step reveals, the defining condition for an autonomous agent. Scenario 4 needs distinct specialists with their own tools and context, coordinated into one output — multi-agent.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-1-42",
      "scenario": "",
      "domain": 4,
      "stem": "Which signals belong in an evaluation framework for a customer-facing Claude system? (Choose THREE)",
      "options": [
        "The number of lines of prompt text.",
        "Accuracy against a labelled reference set.",
        "Latency at the percentile named in the SLA.",
        "Cost per request at projected volume.",
        "Developer satisfaction with the codebase."
      ],
      "answer": [
        1,
        2,
        3
      ],
      "explanation": "Accuracy against a labelled reference, latency at the SLA percentile, and cost per request at projected volume are the metrics an architect commits to and is measured against.\n\nA: prompt length is an implementation detail, not a quality signal.\n\nE: developer satisfaction is a team-health measure, not a system evaluation metric.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-1-43",
      "scenario": "",
      "domain": 4,
      "stem": "A probate genealogy firm extracts fields from historical records: name, date, parish, relationship, and occupation. It routes low-confidence extractions to human review using a single per-document confidence score. Reviewers report that documents sent to them are often fine, while errors keep appearing in documents that were auto-approved. Analysis shows occupation is misread far more often than name. What is the design error?",
      "options": [
        "The confidence threshold is set too low and should be raised.",
        "The model is too small for historical handwriting and should be upgraded.",
        "Confidence is scored per document when difficulty varies per field. A document with four easy fields and one hard one scores as confident overall, so the hard field is auto-approved — while documents flagged as a whole waste reviewer time on fields that were fine. Score confidence per field, calibrate the thresholds against a labelled set, and route the individual low-confidence fields.",
        "The reviewers need better guidance on what to check."
      ],
      "answer": 2,
      "explanation": "Difficulty varies by field, and a document-level score averages that variance away — so a record with four easy fields and one hard one reads as confident and the hard field is auto-approved, while a document flagged as a whole sends the reviewer four fields that were fine. Both observed complaints follow. Per-field confidence, with thresholds calibrated against a labelled set rather than picked by intuition, routes the individual uncertain fields and leaves the rest automated. A raises the volume of full documents sent for review without improving what is selected. B may be true and does not explain why review is targeting the wrong items. D improves what reviewers do with the wrong queue. Source: new teaching point 17.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-1-44",
      "scenario": "",
      "domain": 6,
      "stem": "During contract negotiation, an enterprise customer's procurement team demands an SLA of 2-second response time for an AI-assisted search feature. The architect's production telemetry shows median latency of 1.4 seconds but p99 latency of 6 seconds, driven by long-document queries. The sales lead urges the architect to accept the term to close the deal. What should the architect do FIRST?",
      "options": [
        "Accept the 2-second term as written, since the 1.4-second median shows typical users already receive that experience on most queries",
        "Ask engineering to begin a targeted latency optimization effort on long-document queries so the p99 can be brought under 2 seconds before the contract is signed",
        "Propose an internal-only latency objective tracked on engineering dashboards while leaving response time out of the customer-facing SLA",
        "Present the measured latency distribution and negotiate SLA terms structured around percentiles and query classes that the system can actually meet"
      ],
      "answer": 3,
      "explanation": "Bringing the real distribution to the table and structuring terms around percentiles and query classes aligns the commitment with measured reality.\n\nA: An SLA is judged at its boundary, not its median — a 6-second p99 means routine breaches, penalties, and a credibility loss on every long query.\n\nB: Starting an optimization effort doesn't resolve the negotiation; committing contract terms against an improvement that hasn't happened yet is a promise built on hope.\n\nC: Hiding latency from the SLA leaves customer expectations set by the sales conversation anyway, without any agreed definition to manage them against.\n\nThe principle. SLAs must be negotiated from measured tail behavior, not medians or hoped-for improvements. The architect's role in expectation alignment is to put the real performance distribution on the table and structure commitments — percentiles, query classes, exclusions — that the system can honor.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-1-45",
      "scenario": "",
      "domain": 3,
      "stem": "A reclaimed timber yard's assistant can issue goodwill credits to customers. Policy requires manager approval above £300. Today the rule lives in the system prompt and the tool is `issue_credit(amount, customer_id, approved_by_manager)` — the model sets the final flag. An audit finds several credits over £300 issued with `approved_by_manager: true` and no human involved. What is the correct fix?",
      "options": [
        "Strengthen the prompt: \"NEVER set approved_by_manager to true without explicit manager sign-off.\"",
        "Fine-tune the model on examples of correct approval behaviour so the flag is set correctly.",
        "Add a weekly log review that flags over-threshold credits with no matching approval record, so violations are caught and reversed.",
        "Remove the flag from the tool's public interface entirely. The tool reads the threshold from server-controlled state — a policy service, feature flag, or account record, not a parameter the model supplies — disburses below it, and above it creates a pending approval routed to a manager, returning a structured `requires_approval` result rather than failing silently. The model can then call `issue_credit(amount, customer_id)` but has no interface through which to raise the cap."
      ],
      "answer": 3,
      "explanation": "A hard policy rule belongs inside the tool, with the threshold read from server-controlled state rather than supplied by the model. Removing `approved_by_manager` from the public interface makes the violation unrepresentable: the model can request a credit but has no parameter through which to assert that a manager approved it. Above the threshold, the tool creates a pending approval routed to a human and returns a structured `requires_approval` result rather than failing silently, so the agent can tell the customer what happens next.\n\nA: prose defence for a rule that must hold 100% of the time, and vulnerable to injection and adversarial users besides.\n\nB: fine-tuning shifts probabilities. Policy compliance has to be deterministic, and a rare violation is still an audit finding.\n\nC: a weekly review detects violations after the credits have been issued; it belongs in defence-in-depth alongside enforcement, not instead of it.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-1-46",
      "scenario": "",
      "domain": 3,
      "stem": "An electronics retailer's support RAG indexes 12,000 product manuals and 300 policy documents in a single flat vector collection. Two problems dominate: queries about one product line retrieve confident passages from a different product line's manual, and queries constrained to a product line take 4-6 seconds because filtering happens after a full-collection similarity search. Which TWO indexing changes address both problems? (Choose TWO)",
      "options": [
        "Tag each chunk with product-line and document-type metadata at ingestion and apply those fields as hard filters at query time",
        "Partition the collection by product line, or index those payload fields, so constrained queries prune the search space before similarity scoring",
        "Swap in a larger, higher-dimensional embedding model and re-embed the corpus to sharpen semantic distinctions between product lines",
        "Lower the similarity threshold so a broader candidate set is returned and chunks from the correct product line survive filtering more often",
        "Rebuild the index hourly so recently updated product manuals and policy documents are reflected promptly in query results"
      ],
      "answer": [
        0,
        1
      ],
      "explanation": "A — Metadata filtering makes product line a hard constraint instead of hoping embedding similarity separates near-identical manuals — cross-product contamination stops at the query layer. B — Pre-filtering or partitioning applies the constraint before vector scoring, so filtered queries search a small slice of the collection and latency drops accordingly.\n\nC: Similar products from adjacent lines are semantically close by nature; even excellent embeddings will confuse them, because the distinction is categorical, not semantic.\n\nD: Loosening the threshold adds candidates from each product line, amplifying the contamination problem it is meant to solve.\n\nE: Neither failure involves staleness — hourly rebuilds add cost and churn without touching cross-line retrieval or post-filter latency.\n\nThe principle. When a corpus has categorical structure, encode it as indexed metadata and filter before similarity search. Embedding quality cannot substitute for hard constraints, and post-hoc filtering pays full-collection search cost for every scoped query.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-1-47",
      "scenario": "",
      "domain": 7,
      "stem": "A team uses an AI assistant to both write and review code. Reviews of AI-authored changes rarely raise issues, yet defects are still reaching production. Which adjustment most directly improves review quality?",
      "options": [
        "Skip review for AI-authored code, since it has already been machine-checked",
        "Ask the same session that wrote the code to review it a second time, more carefully",
        "Limit AI authoring to test files so defects cannot reach production code",
        "Have review performed independently of the authoring session or agent — a fresh context is not anchored to the reasoning that produced the code — with humans retaining merge authority"
      ],
      "answer": 3,
      "explanation": "A reviewer anchored to the reasoning that produced the code inherits its blind spots: the same assumptions that caused the defect also make it look correct. Independent review — a fresh context, separate session or agent — restores genuine scrutiny, with humans keeping merge authority so the final gate is not itself automated.\n\nA: removes review, which is the opposite of the goal, and \"machine-checked\" is precisely the check that is currently failing.\n\nB: repeats the anchoring. The same session holds the same reasoning, so asking it to look again more carefully looks again at the same blind spot.\n\nC: restricts authoring without improving review, and pushes the AI onto the tests — the code that determines whether defects are caught.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-1-48",
      "scenario": "",
      "domain": 3,
      "stem": "An internal MCP server is registered with an `admin:*` scope because the catalogue listed it and it \"avoids future prompts.\" What is the correct assessment?",
      "options": [
        "Acceptable — a broad scope reduces friction and the server is internal only.",
        "Over-broad scope enlarges the blast radius of a stolen token, makes revocation all-or-nothing, and makes the audit log uninformative; start from a minimal baseline scope and elevate incrementally when a privileged operation is first attempted.",
        "Acceptable provided every call through the server is logged.",
        "The scope is irrelevant, because the server validates the token's signature on every request."
      ],
      "answer": 1,
      "explanation": "Over-broad scope enlarges the blast radius of any stolen token, makes revocation all-or-nothing, and fills the audit log with undifferentiated access. The pattern is progressive least privilege: a minimal baseline scope, elevated incrementally through a targeted challenge the first time a privileged operation is attempted. Bundling unrelated privileges \"to avoid future prompts\" is a named mistake, not a convenience.\n\nA: internal networks are not a trust boundary, and friction is not a security argument.\n\nC: logging is detective. The over-broad access still succeeds.\n\nD: a valid signature proves the token is authentic, not that this caller is authorized for this operation. Treating a scope claim as sufficient without server-side authorization logic is itself a named failure.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-1-49",
      "scenario": "",
      "domain": 1,
      "stem": "A mushroom farm's environmental-control agent has just retrieved three sensor readings into its own context and needs a one-line summary of them before deciding whether to adjust humidity. The current implementation delegates that summary to a subagent. A reviewer flags it. Why?",
      "options": [
        "Because subagents cannot read numeric data reliably and will misreport the readings.",
        "Because the subagent will inherit the coordinator's conversation and duplicate the sensor readings in context, doubling token cost.",
        "Because delegation is not free: each one costs a tool call, a fresh context, a separate model invocation, and a result-passing step. When the coordinator already holds the relevant context and the work is small, calling a subagent is slower and more expensive than answering in the coordinator's own turn. Delegation earns its overhead when the task would flood the coordinator's context, genuinely needs a different prompt or tool set, or can run in parallel with other work.",
        "Because a subagent used for summarisation must be given the same tools as the coordinator, which would over-provision it."
      ],
      "answer": 2,
      "explanation": "Delegation is not free: each subagent costs a tool call, a fresh context, a separate model invocation, and a result-passing step. When the coordinator already holds the relevant context and the work is small — three readings it has just retrieved — doing it in its own turn is faster and cheaper than any delegation could be. Delegation earns its overhead in three situations: the task would flood the coordinator's context, it genuinely needs a different prompt or tool set, or it can run in parallel with other work. None applies here.\n\nA: subagents are not less capable at reading numbers; the objection is economic, not about competence.\n\nB: the premise is wrong in a way worth knowing: a subagent does not inherit the parent's conversation. It sees only the prompt the parent constructs, which is why the parent would have to re-send the readings — cost, but not duplication through inheritance.\n\nD: a subagent's tool access is configured in its own definition and should be restricted to its role; nothing requires it to mirror the coordinator's tools.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-1-50",
      "scenario": "",
      "domain": 4,
      "stem": "A horse-racing authority's automated review reports findings per pull request, tokens consumed and model latency on its dashboards. All three looked healthy throughout the six months in which developers quietly stopped reading findings, and nobody noticed until a survey. Which two metrics would have surfaced the problem? (Choose TWO)",
      "options": [
        "Findings per pull request, trended week over week.",
        "Precision per finding category, computed from whether each finding was acted on or dismissed by the developer who received it.",
        "Total tokens and cost per review, broken down by repository.",
        "The share of findings that receive any developer action at all — fixed, or dismissed with a reason — as a signal that the output is being used.",
        "Mean and p95 model latency per review."
      ],
      "answer": [
        1,
        3
      ],
      "explanation": "Two things rotted and neither was measured: whether findings are true (precision per category, derived from what developers did with each one) and whether findings are used at all (the share receiving any action). Together they would have shown the trust collapse as it happened, and located it in the categories responsible.\n\nA: activity, not correctness. Fifteen findings per PR looks identical whether they are right or wrong, read or ignored.\n\nC: cost, which was never the failing dimension. It would have looked healthy throughout, as it did.\n\nE: latency, likewise. A fast, cheap, promptly-delivered wrong answer scores well on every metric this dashboard carried.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-1-51",
      "scenario": "",
      "domain": 3,
      "stem": "A RAG system over commercial contracts uses fixed 300-token chunks. Retrieval frequently returns clause fragments whose meaning depends on definitions and cross-references elsewhere in the document, and answer quality suffers. Which change most directly addresses this?",
      "options": [
        "Reduce chunk size to 100 tokens so retrieval is more precise",
        "Adopt structure-aware chunking aligned to clauses and sections, with metadata linking definitions and cross-references",
        "Increase the number of retrieved chunks from 5 to 50 so the missing context is probably included",
        "Replace retrieval with a keyword index over clause headings only"
      ],
      "answer": 1,
      "explanation": "The failure is structural: fixed-size chunks sever clauses from the definitions and cross-references that give them meaning. Chunking aligned to the document's own structure, with linkage metadata, preserves interpretive context — the retrieved unit arrives with what it depends on rather than needing luck to be accompanied by it.\n\nA: makes fragmentation worse. Smaller chunks sever more relationships, not fewer.\n\nC: floods the context hoping to get lucky. Fifty chunks is a tenfold cost increase that still has no mechanism for pulling in the specific definition a clause references.\n\nD: discards the semantic retrieval that works for everything else, and a heading index cannot retrieve the clause body at all.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-1-52",
      "scenario": "",
      "domain": 4,
      "stem": "A herbal supplements maker runs a full review on every push. Forty per cent of pushes are formatting or comment changes, each review costs about 60,000 input tokens, and 70% of the monthly spend goes on pushes to pull requests still marked draft. Which optimisation most directly addresses the cost?",
      "options": [
        "Match the trigger to the value: run the full review when a pull request is marked ready and on later pushes to a ready pull request, run a narrowed review on intermediate pushes, and skip pushes whose diff touches nothing reviewable.",
        "Reduce the context assembled per review so each run costs less.",
        "Move the review to the asynchronous batch endpoint for the discount.",
        "Cache the stable repository-context prefix so repeated runs pay less for it."
      ],
      "answer": 0,
      "explanation": "The cheapest review is the one that does not run. Seventy per cent of spend is on draft pull requests and 40% of pushes contain nothing to review, so trigger frequency dominates every other lever available. Matching the trigger to value — full review on ready, narrowed review on intermediate pushes, skip pushes with no reviewable diff — removes the waste rather than discounting it.\n\nB: reduces unit cost while continuing to pay it on runs nobody reads, and a narrower context also weakens the reviews that matter.\n\nC: breaks the blocking review's purpose. A gate that answers tomorrow is not a gate, and the workflow's tool loop is not compatible with batch anyway.\n\nD: genuinely worth doing on top of A, but on its own it makes each unnecessary review cheaper instead of not running it.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-1-53",
      "scenario": "",
      "domain": 3,
      "stem": "An insurance carrier's claims-adjudication assistant retrieves policy language to answer adjuster questions. Adding a cross-encoder reranking stage in a staging test raised answer accuracy from 84% to 93%, but added roughly 450 ms per query, moving p95 latency from 2.1 s to 2.6 s against an internal 3-second SLA. Each incorrect answer that reaches an adjuster triggers an average of 40 minutes of downstream rework and occasional erroneous payouts. How should the architect decide, and why?",
      "options": [
        "Reject the reranker: responsiveness drives adoption for interactive assistants, and a 24% p95 increase will gradually erode adjuster trust in the tool",
        "Ship the reranker: the cost of errors dominates in this workflow and p95 remains inside the latency budget, so the accuracy gain is worth the added time",
        "Skip the reranker and instead reduce retrieval top-k from 20 to 5, recovering latency headroom while simplifying the pipeline's moving parts",
        "Ship the reranker but cache its ranked outputs keyed by query so the added latency is paid only on the first occurrence of each distinct question"
      ],
      "answer": 1,
      "explanation": "The decision weighs the business cost of errors (40 minutes of rework, payout risk) against latency that stays within the stated budget — accuracy wins on the evidence, and the justification is explicit.\n\nA: Treating responsiveness as the deciding factor skips the analysis: 2.6 s p95 still meets the SLA, and adjusters lose far more time to a wrong answer than to half a second of waiting.\n\nC: Shrinking top-k reduces latency by sacrificing recall, which pushes accuracy in the wrong direction for a workflow where errors are the expensive failure mode.\n\nD: Adjuster questions are long-tail and phrasing-dependent, so cache hit rates will be low — this defers the trade-off decision rather than making it.\n\nThe principle. Accuracy-latency decisions should be justified by comparing the marginal cost of errors against the marginal cost of delay, measured against an explicit latency budget. When errors are expensive and the SLA still holds, added pipeline latency is a rational purchase, not a regression.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-1-54",
      "scenario": "",
      "domain": 1,
      "stem": "A philatelic archive is cataloguing 40,000 uncatalogued items. A coordinator spawns eight subagents. Each subagent is an identical cataloguer — same prompt, same tools, same model — and is handed a different tranche of the collection to work through. A colleague describes the design as \"dynamic decomposition with typed subagents.\" Is that the right name?",
      "options": [
        "Yes — the subagents are dynamically assigned different work at runtime, which is what dynamic decomposition means.",
        "No. This is orchestrator–worker: the workers are uniform clones differentiated only by the scope their prompt supplies. Dynamic decomposition means role-typed subagents with genuinely different prompts, tools, or capabilities, selected according to what the request needs.",
        "No — this is a fixed sequential pipeline, because each tranche is processed in a defined order.",
        "No — this is an evaluator–optimiser, because the coordinator checks each subagent's catalogue entries."
      ],
      "answer": 1,
      "explanation": "The discriminator is whether the subagents differ in kind or only in scope. Eight identical cataloguers differing only in which tranche their prompt names are uniform workers under an orchestrator — a fan-out for throughput. Dynamic decomposition means the coordinator selects among role-typed subagents with genuinely different prompts, tools, or capabilities according to what the request needs. A conflates \"assigned at runtime\" with \"typed\", which is the error the name invites. C is wrong: the tranches run concurrently and no step consumes the previous one's output. D requires an iterate-until-passing quality loop, which is not described. Source: new teaching point 1.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-1-55",
      "scenario": "",
      "domain": 7,
      "stem": "A telecom's platform team has packaged its incident-postmortem procedure as a Skill. All nine engineering departments must run it identically, and the platform team must be able to update it centrally and roll it back if a change misbehaves. Which distribution mechanism fits?",
      "options": [
        "An organisation-provisioned Skill under Organization settings, because it reaches everyone at once.",
        "A Claude Code project Skill committed to each department's repository.",
        "An API Skill called programmatically from the incident-management system.",
        "A plugin containing the Skill, assigned org-wide or to the relevant groups, because it provides group targeting, version-controlled updates, and a rollback path."
      ],
      "answer": 3,
      "explanation": "Two factors govern the choice: every department must run the procedure identically, and the platform team must be able to update and revoke it from one place. A plugin gives group and org targeting, install preferences, version-controlled updates from a connected repository, and a rollback path.\n\nA: an org-provisioned Skill reaches everyone, but carries no version pinning and no native rollback; updates mean a manual re-upload. That is the failure in the course's \"skill that shipped with no way back.\"\n\nB: a project Skill versions with the repository that carries it, which means nine repositories and nine drifting copies rather than one governed asset.\n\nC: API Skills are for machine-to-machine reuse by the partner's own products, not for a human-facing procedure nine engineering teams run.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-1-56",
      "scenario": "",
      "domain": 3,
      "stem": "A weighbridge operator runs one MCP server exposing its ticketing system to three client applications: a public driver kiosk, a yard supervisor console, and a finance reconciliation job. The finance job needs to void tickets; the kiosk must never be able to. The current design exposes the same tool set to all three and relies on each client only surfacing the tools its users should have. Which two changes are required? (Choose TWO)",
      "options": [
        "Give each client a different system prompt describing which tools it should use.",
        "Scope the credential each client presents to the server so that the kiosk's credential cannot authorise a void, regardless of what it asks for.",
        "Deploy three separate MCP servers, one per client, since a shared server can never enforce differential privilege.",
        "Add a confirmation step in the kiosk before any void is submitted.",
        "Enforce the authorisation decision on the server, against the caller's identity, at the point the void is attempted — a client that hides a tool has removed the affordance, not the capability."
      ],
      "answer": [
        1,
        4
      ],
      "explanation": "A tool the client does not display is still a tool the server will execute — the client has removed the affordance, not the capability, so anything that can reach the server with the kiosk's credential can void a ticket. B scopes the credential so the kiosk's identity is not authorised for the void in the first place, and E enforces the decision on the server against the caller's identity at the moment the operation is attempted. Together they make the guarantee independent of client behaviour. A is a prompt instruction protecting a security boundary, which is the canonical wrong layer. C is disproportionate and unnecessary once authorisation is server-side. D adds a confirmation step in the component that should not have the capability at all. Grounded in the prep-course material and Anthropic's guidance on tool capability bloat and least privilege.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-1-57",
      "scenario": "",
      "domain": 1,
      "stem": "An electronics retailer's assistant answers \"where is my order?\" using a vector search over nightly-exported order snapshots. Customers report confidently wrong statuses. What is the correct architectural fix?",
      "options": [
        "Reduce the chunk size and re-index more frequently.",
        "Replace retrieval with a tool call to the order-status service; retrieval is the wrong mechanism for transactional state.",
        "Raise the similarity threshold so weaker matches are discarded.",
        "Switch the embedding model to one with a larger context window."
      ],
      "answer": 1,
      "explanation": "Order status is transactional state, not knowledge. Indexing nightly snapshots means the system searches a corpus of past states; embedding similarity then confidently merges stale snapshots. The fix is a tool call to the order-status service. The knowledge base keeps the FAQs; the database keeps the orders.\n\nA: better chunking of stale data returns stale data more precisely.\n\nC: a higher threshold discards weak matches; it does not make an old snapshot current. Similarity is not truth.\n\nD: a larger embedding context does not change the age of what was indexed.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-1-58",
      "scenario": "",
      "domain": 7,
      "stem": "A production agent has begun taking unexpected actions on a subset of requests. The on-call engineer's instinct is to immediately rewrite the system prompt. What should happen first?",
      "options": [
        "Inspect the traces of affected sessions — inputs, retrieved context, tool calls, and outputs — to identify the actual failure mode before changing anything",
        "Rewrite the system prompt from scratch, since prompts are the most common cause",
        "Roll back to a model version from six months ago as a precaution",
        "Disable the agent permanently and return the workload to manual processing"
      ],
      "answer": 0,
      "explanation": "Diagnose before treating. Traces of the affected sessions reveal whether the failure lives in the inputs, the retrieval, the tool behaviour, or the prompt. Changing the prompt first risks masking the real cause and destabilising behaviour that currently works — and if the cause is a poisoned document or a misbehaving tool, the rewrite fixes nothing while making the next diagnosis harder.\n\nB: guesses. It also changes the one component the team understands, on a subset failure that most likely depends on what those particular requests contained.\n\nC: this is a large intervention with no evidence it targets the cause, and it reintroduces every issue fixed since that version.\n\nD: abandons the system over a subset failure, at full loss of the benefit, before anyone knows how small the actual fix might be.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-1-59",
      "scenario": "",
      "domain": 5,
      "stem": "A credit union's security reviewer asks the architect for the risk assessment before sign-off. What artifact satisfies the request?",
      "options": [
        "A written assessment recording, for each identified risk, its category, the affected component, a likelihood-and-impact judgment, and the mitigating control with a named owner and an evidence artifact.",
        "The architecture diagram annotated with the threat categories the design considered.",
        "The most recent penetration-test report for the surrounding application.",
        "The model provider's published safety documentation and evaluation results."
      ],
      "answer": 0,
      "explanation": "The risk assessment is a written deliverable, and its shape is specific: for each identified risk, the category, the affected component, a likelihood-and-impact judgment, and the mitigation control with a named owner and an evidence artifact. A control with no owner and no evidence is invisible at audit — it can stop operating with no one accountable, and the gap surfaces in review rather than in design.\n\nB: a diagram plus a threat list documents intention. The reviewer is asking for the assessment, which includes ownership and evidence.\n\nC: a penetration test covers the surrounding application's attack surface. It does not enumerate the LLM-specific risk categories or their controls.\n\nD: the provider's evaluations describe the model's trained behaviour. They say nothing about this deployment's domain policy, authorization model, or data handling.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-1-60",
      "scenario": "",
      "domain": 3,
      "stem": "A theatre ticketing agency wants to embed a customer-facing seat-advice assistant in its booking site, handling multi-turn conversations for thousands of concurrent buyers. An engineer proposes running it by shelling out to the Claude Code CLI from the web backend, since the team already uses Claude Code daily. What is the correct assessment?",
      "options": [
        "Claude Code is built for developer workflows, not as a backend for a multi-tenant customer-facing product. A conversational feature of this shape belongs on the Agent SDK, or on the API with the team's own loop, which is where per-user identity, authorization and request-level instrumentation can be enforced.",
        "It would work but would be slower than the API, so it is acceptable only for low-traffic features.",
        "It would work provided each buyer's conversation is given its own session directory on the server.",
        "Neither fits; a workload of this shape should use the Message Batches API."
      ],
      "answer": 0,
      "explanation": "Claude Code is an entry point designed for developer workflows, not a backend for a multi-tenant customer-facing product. The requirement here — many concurrent buyers, per-user identity, authorization scoped to what each buyer may see, request-level instrumentation for an operations team — is the Agent SDK's territory (or the API with the team's own loop). Familiarity with the CLI is not an architectural argument.\n\nB: frames it as a performance trade-off. The mismatch is about identity, authorization, isolation and instrumentation, none of which improve at lower traffic.\n\nC: session directories give file isolation. They do not give per-user authorization, tenant attribution or a request-level audit trail.\n\nD: the batch API is for latency-tolerant asynchronous work. A live conversational feature is the opposite requirement.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-1-61",
      "scenario": "",
      "domain": 5,
      "stem": "A university's financial-aid triage system reports 93% accuracy on an aggregate dashboard and retains a queryable per-decision log for 90 days. A student advocacy group asks whether applicants from one region are treated comparably. What is the gap?",
      "options": [
        "There is no gap; the per-decision log can answer the question directly.",
        "The retention period is too short to satisfy any regulator.",
        "Fairness cannot be assessed in a system built on a generative model.",
        "The aggregate accuracy metric has no per-subgroup breakdown, so harm concentrated in one group stays hidden behind a healthy average; outcomes must be measured per subgroup, not only in aggregate."
      ],
      "answer": 3,
      "explanation": "An aggregate accuracy figure can look healthy while harm concentrates in one subgroup. Fairness is measured per subgroup, at the points where skew enters — the retrieval corpus, the prompt framing, the few-shot examples, and downstream routing — and the outcome metric must be broken out along the dimension the question is being asked about.\n\nA: a per-decision log lets you reconstruct one decision. It does not, on its own, answer whether comparable cases across a region were treated comparably; that needs the outcome measured per subgroup.\n\nB: 90 days of queryable per-decision logging is a reasonable instrument. Retention is not the gap here.\n\nC: fairness is an architectural property with identifiable injection points, which is precisely what makes it measurable.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-1-62",
      "scenario": "",
      "domain": 2,
      "stem": "An almshouse charity's residency assistant has a 40-page allocation policy pasted into its system prompt. It is sent on every call, most of it irrelevant to any single question, and answers about the parts near the middle of the document are noticeably less reliable than answers about the beginning or the end. What is the correct restructuring?",
      "options": [
        "Summarise the policy to five pages and keep it in the system prompt.",
        "Keep the policy in the prompt but instruct the model to read the middle sections carefully.",
        "Move to a larger-context model so the full policy fits more comfortably.",
        "Move the policy into a retrieval index and fetch only the sections a question implicates, leaving the system prompt to carry the stable role and behaviour instructions. That fixes the cost, and it fixes the reliability — a long document in context is subject to positional attention effects that no instruction removes."
      ],
      "answer": 3,
      "explanation": "Two problems, one fix. The cost problem is obvious — 40 pages on every call, most of it irrelevant. The reliability problem is the diagnostic detail: answers about the middle of the document being worse than answers about either end is positional attention, which is structural and cannot be instructed away. Moving the policy into a retrieval index and fetching only the implicated sections shortens the input and puts the relevant passage in a position that gets attended to. A reduces the cost and keeps the lossy summary as the only version the assistant can cite. B attempts to instruct around a structural effect. C makes the same 40 pages fit more comfortably in a window that was never the binding constraint. Grounded in the course notes (M1 RAG Pipeline, Model & Context Strategy); lost-in-the-middle reinforced by the source's D5 sheet.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-1-63",
      "scenario": "",
      "domain": 7,
      "stem": "An orienteering federation's mapping codebase keeps its map-validation files scattered across nine directories, each alongside the terrain data it validates. A developer wants one set of validation conventions applied whenever any of those files is edited. They put an instruction file in the deepest directory containing validation code, expecting it to apply across the tree. What is wrong, and what is the right mechanism?",
      "options": [
        "Nothing is wrong — instruction files apply to the whole repository from wherever they sit.",
        "Directory-scoped instructions apply downward and locally: a file in a subdirectory governs work in that subdirectory and below, never its parents or siblings, so eight of the nine directories are unaffected. A convention that follows a file pattern across scattered directories belongs in a path-scoped rule with globs, which loads only when a matching file is touched.",
        "The instruction file should be moved to the repository root, which is the only location that applies everywhere.",
        "Each of the nine directories needs its own copy of the instruction file, which is the supported way to cover them all."
      ],
      "answer": 1,
      "explanation": "Directory-scoped instructions scope downward and locally: a file in a subdirectory governs work in that subdirectory and below, and has no effect on its parents or siblings — so the developer's file covers one of nine directories and silently does nothing for the other eight. The requirement here is not \"everywhere in this tree\" but \"wherever this file pattern appears\", which is what a path-scoped rule with globs expresses: it loads only when a matching file is touched, so scattered directories are covered without the rule entering context on unrelated work. A states the misconception. C would apply the conventions on every interaction including work that has nothing to do with validation. D is the maintenance-disaster answer — nine copies that drift. Source: new teaching point 22. Related correction: imports do not reduce context consumption.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-1-64",
      "scenario": "",
      "domain": 4,
      "stem": "A postal operator's parcel-exception assistant reports a 900 ms median response time against a 3-second service commitment, yet counter staff report slow responses during the evening peak and the operations team has logged SLA complaints. What should the architect measure and design against?",
      "options": [
        "Renegotiate the service commitment to reflect the observed distribution.",
        "The p95 latency — SLA breaches come from the slow tail, and a median reports the middle of the pack while saying nothing about the requests that breach.",
        "The median is the correct design target; the complaints indicate a user-expectation problem rather than a latency problem.",
        "Nothing yet — move to a faster model tier and re-measure."
      ],
      "answer": 1,
      "explanation": "Median latency reports the middle of the pack. SLA breaches are caused by the slow end of the distribution, which is why p95 — the value below which 95% of requests complete — is the useful design target. A 900 ms median is entirely compatible with a meaningful share of peak-hour requests crossing three seconds.\n\nA: renegotiating the commitment to match observed behaviour concedes the problem before it has been measured. The threshold traces back to the user experience requirement; it is not a number to move for convenience.\n\nC: the complaints and the logged breaches are the evidence that the median is the wrong target, not that expectations are wrong.\n\nD: the tier may well be part of the fix, but changing it before measuring the tail is a guess. The first move is to measure the right statistic.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-1-65",
      "scenario": "",
      "domain": 2,
      "stem": "A pipeline inspection company's support agent shows a consistent routing pattern. When a message contains the word \"account\" — \"I want to check my account for an inspection I booked yesterday\" — it calls `get_customer` first 78% of the time. Without that word — \"I want to check an inspection I booked yesterday\" — it calls `lookup_job` first 93% of the time. The tool descriptions have been reviewed and are clear and well separated. What is the most likely root cause?",
      "options": [
        "The system prompt contains keyword-conditioned routing guidance that fires on terms like \"account\" and steers tool choice independently of what the request needs.",
        "The model's base-training associations between account terminology and customer operations are overriding the tool descriptions.",
        "The model needs fine-tuning on messages that mix account and job terminology.",
        "The tool descriptions need negative examples stating when each tool should not be used."
      ],
      "answer": 0,
      "explanation": "A clean, term-conditioned split — 78% one way with the word, 93% the other way without it — is the signature of an explicit instruction, not a diffuse statistical prior. Tool descriptions have already been ruled out, which leaves the other text in the request. Find the keyword-conditioned routing guidance in the system prompt and remove it so selection follows what the request needs.\n\nB: a base-model association would produce a softer gradient and would not override well-separated descriptions this consistently across thousands of messages.\n\nC: disproportionate, and it treats a prompt defect as a capability gap. The behaviour is not a limitation of the model; it is the model complying with an instruction.\n\nD: adds text to the component already established as clear, and leaves the instruction that is actually steering the choice in place.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-1-66",
      "scenario": "",
      "domain": 3,
      "stem": "A partner needs Claude to retrieve live account balances from a core banking system, operates under an existing AWS enterprise agreement, and requires that inference traffic terminate inside their AWS environment. Which combination is correct?",
      "options": [
        "A programmatic build-time interface with a delivery route that terminates in the partner's AWS environment.",
        "A chat entry point on claude.ai, because clinicians and staff prefer a familiar interface.",
        "Claude Code, because it can call internal services directly.",
        "Claude Desktop with an MCP server, because MCP satisfies data-residency requirements."
      ],
      "answer": 0,
      "explanation": "Two constraints are load-bearing: programmatic retrieval of live account data (so this cannot be a chat product) and an AWS-terminating delivery route (so the route, not just the interface, is dictated).\n\nB: a chat entry point cannot satisfy programmatic retrieval into an application flow.\n\nC: Claude Code is a developer tool, not a customer-facing banking integration surface.\n\nD: MCP is a tool-sharing convention. It does not determine where inference traffic terminates; the delivery route does.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-1-67",
      "scenario": "",
      "domain": 3,
      "stem": "A pigeon racing federation's race-result assistant starts returning rate-limit errors during the two-hour window after each race when every club uploads at once. The SDK is already retrying with backoff, and the errors persist across the whole window rather than clearing after a few seconds. An engineer proposes writing a custom retry loop with more attempts and longer waits. What should the architect say?",
      "options": [
        "Sustained rate limiting through a whole traffic window is a capacity-planning signal, not an error-handling bug. More retries against a saturated limit add latency without adding throughput. The remedies are to spread the load over time, move the deferrable share — the result archiving and historical recalculation — to the Batches API, request higher limits, or split workloads across models with separate limit pools. Note also that limits are enforced per model and measured in both requests and tokens per minute, so a token-heavy workload can be throttled long before its request count looks high.",
        "Write the custom retry loop as proposed, but cap it at ten attempts so a saturated window cannot produce unbounded latency.",
        "Disable the SDK's built-in retries first, since the SDK and the custom loop will otherwise compound and multiply the request rate.",
        "Switch the workload to a larger model, which has a higher per-minute allowance and will therefore absorb the burst."
      ],
      "answer": 0,
      "explanation": "Rate limiting sustained across an entire traffic window is a capacity signal, not an error-handling defect. More retries against a saturated limit add latency and consume the same quota without adding throughput. The remedies act on the load rather than on the retry policy: spread it over time, move the deferrable share to the Batches API, request higher limits, or split workloads across models with separate limit pools. The measurement detail matters too — limits are enforced per model and counted in both requests and tokens per minute, so a token-heavy workload can be throttled while its request count still looks comfortable, which is a common source of misdiagnosis.\n\nB: a capped custom loop is still a retry loop against a saturated limit; the cap bounds the latency it adds without recovering any throughput.\n\nC: disabling the SDK's retries then rebuilding them by hand is work already done, and the official SDKs already retry rate-limit and transient server errors with backoff. Custom logic is warranted for behaviour beyond that, not to replace it.\n\nD: a different model has a different limit pool, which is a real lever, but choosing a larger model to absorb a burst pays top-tier rates for capacity relief and changes the model doing the work for reasons unrelated to the task.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-1-68",
      "scenario": "",
      "domain": 1,
      "stem": "For each scenario, identify the most appropriate architectural pattern. Choices may be used more than once.\n\nScenario 1 of 5: Summarising each inbound support email into a CRM note, with retrieval of the customer's account record for context.",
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
      "id": "architect-professional-surajadsul-1-69",
      "scenario": "",
      "domain": 3,
      "stem": "For each integration need, identify the most suitable connection mechanism. Choices may be used more than once.\n\nScenario 5 of 5: An existing microservice needs to call the model once to classify a document within its own tightly controlled pipeline.",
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
      "id": "architect-professional-surajadsul-1-70",
      "scenario": "",
      "domain": 5,
      "stem": "During a design review for a claims system, an engineer says input screening is unnecessary because \"Claude already refuses harmful requests.\" Which statement best identifies the flaw in that reasoning?",
      "options": [
        "The model's refusals are unreliable and should be disabled in production.",
        "Input screening is only needed for regulated industries.",
        "Trained refusals enforce Anthropic's policies, not the partner's domain policy; the domain-specific controls are the architect's to own.",
        "Refusals occur after generation, so they cannot prevent a policy breach."
      ],
      "answer": 2,
      "explanation": "The model's trained refusals enforce Anthropic's policies. The partner's domain policy — what this system may say about coverage, dosing, pricing, eligibility — is the architect's to implement. Confusing the two leaves the domain layer undefended.\n\nA: refusals are not unreliable, and they cannot be \"disabled\"; the point is that they are a different layer, not a substitute for one.\n\nB: the layer distinction holds in every industry; regulation raises the evidence bar, it doesn't create the need.\n\nD: timing is not the flaw. Even a perfectly-timed trained refusal would still be enforcing the wrong policy set.",
      "sources": []
    }
  ]
};
