// Claude Certified Architect – Professional · Suraj Adsul mock 8
// Source: Suraj Adsul (ccarp-practice-exams), https://github.com/SurajAdsul/ccarp-practice-exams (unofficial practice material)
window.EXAM_DATA = {
  "id": "architect-professional/surajadsul-8",
  "name": "Suraj Adsul mock 8",
  "kind": "mock",
  "title": "Claude Certified Architect – Professional",
  "subtitle": "Suraj Adsul mock 8 · 70 questions",
  "timeLimitSec": 7200,
  "passScaled": 720,
  "note": "Unofficial CCAR-P practice by Suraj Adsul (ccarp-practice-exams): 70 questions in 120 minutes, like the real exam, weighted by the exam guide's domains. 13 are multiple response: the question says how many answers to select, and it scores only when every pick is right.",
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
      "id": "architect-professional-surajadsul-8-1",
      "scenario": "",
      "domain": 4,
      "stem": "A dimension-stone quarry built an eval set for its geology-report assistant by sampling 300 assistant outputs that geologists had marked \"acceptable\" during the pilot. The suite now scores 94%. A new geologist joins, reviews a week of live output cold, and rejects a third of it. What is the defect in the eval set?",
      "options": [
        "It was built from the system's own outputs, so it encodes what the system already does rather than what a correct answer is — a suite constructed that way cannot detect a systematic error the pilot reviewers also accepted.",
        "Three hundred items is too small to be statistically meaningful at this accuracy level.",
        "The suite was not stratified by rock type.",
        "The acceptability judgements came from a single reviewer pool and needed a second annotator to establish agreement."
      ],
      "answer": 0,
      "explanation": "An eval set sampled from the system's own accepted outputs measures self-consistency, not correctness. Any error the pilot reviewers systematically failed to notice is now in the reference answers, so the suite scores it correct forever — which is precisely why a fresh reviewer, with no exposure to the pilot, disagrees with a third of live output. Golden sets need ground truth established independently of the system. B is a red herring; 300 items is ample to detect a one-in-three error rate. C and D are real eval weaknesses in general, but neither explains a 94%-versus-67% gap — stratifying a contaminated set or adding a second annotator to the same biased pool does not recover the missing ground truth. Grounded in the course notes (M2 Evals).",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-8-2",
      "scenario": "",
      "domain": 3,
      "stem": "For each integration need, identify the most suitable connection mechanism. Choices may be used more than once.\n\nScenario 3 of 5: Two autonomous agents owned by different companies must coordinate logistics without exposing internal systems to each other.",
      "options": [
        "MCP server",
        "direct API integration",
        "agent-to-agent protocol"
      ],
      "answer": 2,
      "explanation": "1 → MCP server · 2 → direct API integration · 3 → agent-to-agent protocol · 4 → MCP server · 5 → direct API integration Scenarios 1 and 4 need standardised, reusable, discoverable access for many present and future consumers — the case MCP exists for, and the reason to pay for a discovery layer at all. Scenarios 2 and 5 are deterministic, tightly scoped calls inside a pipeline the organisation already owns, where direct integration is simpler and no discovery is needed; in 2 the model is not even involved in the transfer. Scenario 3 crosses an organisational trust boundary between autonomous agents, which is agent-to-agent.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-8-3",
      "scenario": "",
      "domain": 4,
      "stem": "A team plans to move production workloads to a newly released model version. Offline spot checks look fine. Which rollout practice best protects production quality?",
      "options": [
        "Switch all traffic at once, since the new version is strictly more capable",
        "Delay adoption for six months until other companies have validated the version",
        "Adopt the new version only for new customers so existing customers see no change",
        "Run the full evaluation suite against the new version, then roll out gradually (e.g. canary traffic) with regression monitoring before full cutover"
      ],
      "answer": 3,
      "explanation": "Model version changes are regression risks, not just upgrades. The full evaluation suite catches task-level regressions that spot checks miss, and canary rollout with regression monitoring bounds the blast radius of anything the suite did not cover. The two together are what make the change reversible before it is universal.\n\nA: assumes \"newer\" means \"better on your tasks.\" General capability gains do not guarantee that a specific prompt and task behave the same way, and spot checks are not a suite.\n\nB: forfeits improvements without adding safety. Waiting on other companies' experience says nothing about this workload, and the team still has no evaluation when it eventually moves.\n\nC: splits the fleet without protecting either half. New customers become the unmonitored test group and existing customers are left on a version that will eventually be deprecated anyway.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-8-4",
      "scenario": "",
      "domain": 1,
      "stem": "Which task is the strongest fit for a single augmented model call rather than a workflow or an agent?",
      "options": [
        "Converting a soil-test PDF into a fixed six-field JSON record, where the output can be validated and no step branches on a model decision.",
        "Investigating why yields dropped across a region, where each finding determines what to examine next.",
        "A three-stage pipeline that extracts obligations, classifies them by risk, then drafts a memo.",
        "Reviewing 200 supplier contracts concurrently and aggregating the results into one report."
      ],
      "answer": 0,
      "explanation": "An augmented call is one bounded model invocation whose control flow never branches on what the model decides. A single extraction into a fixed schema, with the output verifiable, is exactly that shape — and reaching for anything heavier pays latency, tokens, and operational surface for nothing.\n\nB: the next step depends on what the last one found. That is the agent case.\n\nC: three named stages with defined handoffs is a chaining workflow.\n\nD: independent units run concurrently and aggregated is a parallelization workflow.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-8-5",
      "scenario": "",
      "domain": 2,
      "stem": "A fireworks manufacturer runs an assistant that classifies incident reports by severity so the safety team can triage. The prompt defines five severity levels in prose: critical is \"an event with potential for serious harm\", major is \"a significant deviation\", and so on down. Classifications drift week to week — the same class of incident lands in different bands on different days. The team's proposal is to rewrite the five definitions more carefully. What would work better?",
      "options": [
        "Anchoring each level with a concrete worked example of an incident at that level, so the model matches against exemplars rather than interpreting adjectives that have no operational definition.",
        "Rewriting the definitions in more precise prose, with a glossary of the terms used in each.",
        "Reducing the five levels to three, so there is less room for boundary confusion.",
        "Asking the model to output a confidence score alongside the severity so low-confidence classifications can be re-run."
      ],
      "answer": 0,
      "explanation": "\"Potential for serious harm\" and \"significant deviation\" have no operational definition, so the model supplies its own each run — which is what week-to-week drift on identical inputs looks like. A worked example per level gives a fixed reference point to match against, which is stable in a way that adjectives are not. B is the trap and the team's own instinct: more precise prose is still prose, and a glossary pushes the same problem down one level. C reduces the number of boundaries without making any of them definable. D measures the symptom — a confidence score on an ill-defined judgement is itself ill-defined. Source: new teaching point 5.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-8-6",
      "scenario": "",
      "domain": 1,
      "stem": "A developer at a piano-tuning network must add a caching layer to a scheduling service written four years ago by people who have left. Its dependency-injection and lifecycle conventions are unfamiliar. Before any code is written, the developer wants the design considerations they have not thought of to surface. Which technique fits?",
      "options": [
        "Hand Claude a specification for a standard cache implementation and review its output for incompatibilities.",
        "Build a minimal cache for one endpoint and iterate on whatever fails in testing.",
        "Use the interview pattern: ask Claude to question you about the service's lifecycle hooks, existing patterns, invalidation requirements and constraints before it proposes any design.",
        "Give Claude the service's entry-point files and ask it to produce a caching design document for review."
      ],
      "answer": 2,
      "explanation": "The stated goal is to surface considerations the developer has not thought of, and that is precisely what the interview pattern is for: inverting the direction of questioning so the model elicits the constraints rather than inferring them. In an unfamiliar four-year-old service, the load-bearing facts — how lifecycle hooks fire, how dependencies are wired, what invalidation actually requires — are exactly the ones the developer does not know to state.\n\nA: a specification for a standard cache encodes assumptions about a service whose conventions are unknown. Reviewing the output for incompatibilities finds them after the design has been committed to.\n\nB: defers discovery to runtime failures. It surfaces the problems the tests happen to provoke, which is a subset of the design considerations being sought.\n\nD: produces a document from the entry points the developer already chose, which inherits their blind spots. It informs; it does not interrogate.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-8-7",
      "scenario": "",
      "domain": 6,
      "stem": "A car-sharing fleet operator's market-analysis system produces a report with four sections. One section is thin because the subagent researching regulatory changes timed out and returned partial results. The delivered report presents all four sections identically, and the operations director makes a fleet-expansion decision partly on the thin section. Which two changes belong in the design? (Choose TWO)",
      "options": [
        "Omit any section whose research did not complete, so the report contains only fully supported findings.",
        "Retry the failed subagent until the section completes, and hold delivery of the report until every section is whole.",
        "Annotate coverage per section — marking it full or partial and naming the cause — so a reader can see which findings are thinly supported before acting on them.",
        "Add a disclaimer to the report's cover page stating that some results may be incomplete.",
        "Structure the report so findings that are well supported are separated from those that are contested or thin, rather than interleaving them at equal weight."
      ],
      "answer": [
        2,
        4
      ],
      "explanation": "The failure is that a thinly-supported section was presented identically to complete ones, so a decision-maker acted on it as equally evidenced. Two fixes address that directly: annotate coverage per section — full or partial, and the cause — so the reader can see the difference before acting; and structure the deliverable so well-supported findings are separated from thin or contested ones rather than interleaved at equal weight.\n\nA: omitting the section hides the gap entirely. The director would then make the same decision with no indication that a whole area is unexamined, which is worse.\n\nB: holding the entire report on one failed strand blocks three complete sections indefinitely, and there is no guarantee the retry ever succeeds.\n\nD: a cover-page disclaimer that \"some results may be incomplete\" gives the reader nothing actionable, because it does not say which. It reads as boilerplate and is skipped.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-8-8",
      "scenario": "",
      "domain": 6,
      "stem": "In a defence-sector architecture review, three objections land in sequence: \"can it even read our scanned annexes?\", \"how would we evidence this to our auditor?\", and \"why retrieval rather than simply loading the whole document?\" How should the architect handle them?",
      "options": [
        "Treat all three as capability questions and answer them with a demonstration.",
        "Defer all three to the statement of work, where the scope boundaries will settle them.",
        "Recognise three different categories — capability, governance and compliance, and design choice — and answer each in its own terms; the design-choice objection needs the tradeoff the decision resolved and what the alternative would have cost, not just a justification.",
        "Answer the capability objection first and treat the other two as variations of it."
      ],
      "answer": 2,
      "explanation": "Technical objections in a sales or review cycle fall into three categories, and each needs a different response. A capability objection asks whether the system can do the thing at all. A governance objection asks whether the deployment can be trusted, controlled, and evidenced. A design-choice objection asks why this option rather than another — and that one needs more than a justification: it needs the trade-off the decision resolved and what the alternative would have cost, in the same translation structure used to present the trade-off originally.\n\nA: answering a governance objection with a demonstration shows the system works and evidences nothing, which is what the auditor question was actually about.\n\nB: the statement of work records boundary conditions. It does not answer a live objection in the room, and deferring all three loses the meeting.\n\nD: collapsing three categories into one guarantees two of them get an answer aimed at a different question.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-8-9",
      "scenario": "",
      "domain": 6,
      "stem": "A wind-turbine blade-service company asks a partner architect to \"add caching\" to its inspection-scheduling assistant. The partner has no background in turbine maintenance windows and the request does not say whether stale schedule data is acceptable, how invalidation should work, or whether caching is per technician or fleet-wide. What is the best next step?",
      "options": [
        "Implement a conservative default — short TTL, global cache — and document the assumptions for later review.",
        "Decline to scope caching until the client provides a written requirements document.",
        "Put the questions to the client before implementing: which invalidation strategy, whether stale data is tolerable when the cache is unavailable, per-technician or global scope, and expected data volume — the domain is unfamiliar and the choices have non-obvious failure modes.",
        "Build both a TTL and an event-based variant and let the client choose after seeing them running."
      ],
      "answer": 2,
      "explanation": "The request is under-specified in exactly the way that produces expensive rework: invalidation strategy, tolerance for stale data on cache unavailability, scope, and volume all change the design, none is stated, and the partner lacks the domain knowledge to infer them. Asking a small set of targeted questions before implementing is the interview pattern, and it is the right move when the domain is unfamiliar, the implications are non-obvious, and several approaches are viable depending on context you do not have.\n\nA: a conservative default with documented assumptions sounds responsible and quietly makes four consequential decisions for the client. If stale scheduling data is unacceptable during an outage, a short TTL is still wrong.\n\nB: demanding a formal document before engaging is disproportionate and offloads the work of structuring the questions, which is the thing the partner is there for.\n\nD: building both is real cost incurred to avoid a five-minute conversation, and seeing two variants running does not tell the client which failure mode they can tolerate.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-8-10",
      "scenario": "",
      "domain": 5,
      "stem": "For each risk scenario, identify the most appropriate primary control. Choices may be used more than once.\n\nScenario 1 of 5: An assistant must never output customer account numbers in any response, under any circumstances.",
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
      "id": "architect-professional-surajadsul-8-11",
      "scenario": "",
      "domain": 1,
      "stem": "A gravel pit's haulage assistant books lorry slots. It has been running for four months. Dispatchers say it \"used to be better.\" There is no record of which bookings were later amended by a human, no comparison between the assistant's slot choice and the one finally used, and no route by which a dispatcher's correction reaches the team that owns the prompt. Which part of the architecture is missing?",
      "options": [
        "The output layer — the assistant's bookings are not rendered in a format dispatchers can check.",
        "The feedback loop. Corrections are the signal that tells you the system is drifting and what it is getting wrong; without capturing them, attributing them, and routing them to an owner, \"it used to be better\" is unfalsifiable.",
        "The processing layer — the assistant needs a verification pass before it commits a booking.",
        "The input layer — the assistant is not receiving enough context about lorry availability."
      ],
      "answer": 1,
      "explanation": "Every symptom is a missing feedback loop: no capture of what humans changed, no attribution of the change to a cause, no route from the correction to the owner. A system without one cannot be shown to be degrading or improving, which is why \"it used to be better\" can be neither confirmed nor acted on. The loop is a first-class architectural component, not an operational nicety. A and D describe layers that are evidently working — dispatchers see and amend the bookings, and the assistant is producing them. C proposes a verification pass, which improves individual outputs but generates no longitudinal signal and would itself drift undetected. Grounded in the course notes (M1 Reference Architectures, M4 Feedback Loops).",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-8-12",
      "scenario": "",
      "domain": 5,
      "stem": "A government benefits agency processes 50,000 LLM-extracted eligibility summaries per month. Leadership mandates human validation but can staff only enough reviewers to cover about 8% of the volume. The team must decide how to allocate this limited review capacity. Which strategy uses the humans most effectively as a control?",
      "options": [
        "Review the first 4,000 summaries submitted each month in strict arrival order until reviewer capacity for the period is exhausted",
        "Route the model's lowest-confidence extractions and all denial-leaning outcomes to reviewers, plus a small random sample to measure baseline error rates",
        "Let reviewers spot-check whichever summaries they choose, trusting seasoned professional judgment to recognize the cases most likely to contain problems",
        "Distribute review effort evenly across the 50,000 applications by verifying one randomly chosen extracted field per summary"
      ],
      "answer": 1,
      "explanation": "Risk-based triage sends humans where errors are most likely (low confidence) and most harmful (denials), while the random sample keeps an unbiased estimate of the error rate the triage might miss.\n\nA: First-come ordering concentrates review on an arbitrary early slice and leaves late-month submissions entirely unreviewed regardless of risk.\n\nC: Self-selected checking is unauditable and skews toward conspicuous or easy cases, leaving systematic errors in routine-looking summaries undetected.\n\nD: One field per summary spreads capacity so thin that no individual decision is meaningfully validated, and field-level checks miss whole-summary errors.\n\nThe principle. When review capacity cannot cover volume, allocate it by risk: prioritize outputs where the model is least certain and the consequences of error are greatest, and retain a random sample to monitor overall quality. Uniform or arbitrary coverage wastes scarce human attention on low-risk items.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-8-13",
      "scenario": "",
      "domain": 4,
      "stem": "A waste-management operator's cost model multiplies the forecast monthly collection-report volume by a modelled token budget at the chosen tier and lands just inside the ceiling. The architect has completed volume, token budget, and tier. What does the remaining step add?",
      "options": [
        "Sensitivity analysis — what the cost does if volume doubles or the token distribution shifts toward the tail, which tells you how fragile the model is and which assumptions to confirm with the business owner before committing.",
        "A re-run of the model against real invoices after the first month in production.",
        "A safety margin created by modelling the most capable tier instead.",
        "A comparison against asynchronous batch pricing."
      ],
      "answer": 0,
      "explanation": "Sizing runs in four steps: call volume, token budget per request, projected monthly cost, and sensitivity analysis. The fourth is the one that tells you how fragile the model is — what the cost does if volume doubles or the distribution shifts toward the tail — and therefore which assumptions to verify with the business owner before the architecture is committed. A model that lands \"just inside\" the ceiling with no sensitivity work is a model with no margin and no knowledge of where it breaks.\n\nB: verifying against real invoices is worth doing, but it happens after the architecture is built. Sizing exists to change the design before code is written.\n\nC: modelling a more expensive tier does not create margin; it consumes it. Tier selection should follow an eval, not a hedge.\n\nD: asynchronous batch pricing is a genuine cost lever where the SLA permits it, but it is an alternative configuration to model, not the analysis step that tells you how fragile the current one is.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-8-14",
      "scenario": "",
      "domain": 4,
      "stem": "A veterinary group's discharge-summary assistant produces summaries that vary in which sections appear: some include follow-up instructions, some do not, some add a medication table the clinic never asked for. The instruction reads \"summarise the visit for the owner.\" How should this be classified and fixed?",
      "options": [
        "Prompt failure — the instruction is underspecified, so the model fills the gap differently each time. The fix names the required sections, the output format, and the constraints; it is in the prompt, not the model.",
        "Hallucination — the model is producing content not grounded in the record, so the fix is retrieval grounding.",
        "Model mismatch — the tier is too small for structured clinical writing, so the fix is a model upgrade gated by an eval.",
        "Non-determinism, which cannot be removed; add a judge model to filter the variants."
      ],
      "answer": 0,
      "explanation": "Classify before attributing. This is prompt failure: the instruction is underspecified — it names neither the required sections, nor the format, nor the constraints — and the model fills the gap with its own assumption, differently each time. Where the prompt is silent, the model improvises, and improvisation is exactly the non-determinism you do not want in a reused asset. The fix is in the prompt.\n\nB: hallucination is confident content not grounded in the input or a reliable source. The sections that do appear are drawn from the record; the problem is which ones appear.\n\nC: model mismatch means the tier is wrong for the task or was swapped without re-evaluation. Nothing here suggests either, and a larger model given the same silent instruction still improvises.\n\nD: non-determinism is real, but treating a fixable specification gap as irreducible variance adds a judge model to filter symptoms of a defect you could have removed.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-8-15",
      "scenario": "",
      "domain": 3,
      "stem": "A customer-support agent is configured with tools to read tickets, draft replies, apply account credits, and deactivate accounts. Support staff only ever read tickets and draft replies. Which changes reduce risk under least-privilege principles? (Choose TWO)",
      "options": [
        "Remove the credit and deactivation tools from the agent's configuration.",
        "Where a scoped capability is genuinely required later, re-introduce it behind a confirmation gate rather than enabling it by default.",
        "Keep all four tools but add logging on the credit and deactivation tools.",
        "Replace the agent with a larger model that follows instructions more reliably.",
        "Move the credit and deactivation tools into a separate MCP server on the same host."
      ],
      "answer": [
        0,
        1
      ],
      "explanation": "Least privilege means removing capability the role does not require — that eliminates the attack surface rather than watching it. Where a scoped capability is genuinely needed later, re-introducing it behind a confirmation gate keeps it preventive rather than merely observable.\n\nC: logging is a detective control. The refund still happens; you learn about it afterwards.\n\nD: model size has nothing to do with authorization scope. A more capable model that can still call `deactivate_account` is not more constrained.\n\nE: relocating a tool changes where it is defined, not whether the agent can invoke it.\n\nThis mirrors the official exam guide's Sample 1. Memorise the ranking: remove > gate > log > model choice.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-8-16",
      "scenario": "",
      "domain": 4,
      "stem": "An engineer iterates on a new prompt (v2) for an extraction pipeline, repeatedly testing against a 200-example eval set and tweaking wording until failures on it are fixed. In the final comparison on that same 200-example set, v2 scores 89% versus v1's 84%, and the team prepares to ship. What is the most serious flaw in this comparison?",
      "options": [
        "A 5-point difference on a 200-example set is too small to be statistically meaningful, so the comparison should be rerun with different sampling seeds",
        "The v2 prompt was tuned against the same 200 examples used for the final comparison, so its 89% reflects overfitting rather than a generalizable gain",
        "The comparison should have been run as a live A/B test on randomized production traffic rather than as an offline evaluation against static examples",
        "The engineer changed the v2 prompt's wording in several places at once, so the gain over v1 cannot be attributed to any one specific edit"
      ],
      "answer": 1,
      "explanation": "Iterating against an eval set optimizes for that specific set; the final comparison must use a held-out set the prompt was never tuned on, or the measured gain is inflated by memorized fixes.\n\nA: Statistical significance matters, but rerunning on the same contaminated set would just re-measure the same overfit number more precisely.\n\nC: Offline evaluation on a clean held-out set is a valid and standard pre-ship gate; the flaw is contamination, not the offline setting itself.\n\nD: Bundled edits complicate attribution but do not invalidate the measurement; the contaminated eval set invalidates the number itself.\n\nThe principle. Any data used to guide iteration becomes part of training, informally, and can no longer measure generalization. Keep a held-out test set that is never consulted during development, and gate ship decisions on it.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-8-17",
      "scenario": "",
      "domain": 5,
      "stem": "A geothermal plant's maintenance assistant retrieves procedures from a vendor knowledge base and raises work orders through a connected tool, with every request written to an application log. The architect must produce a written risk assessment for security sign-off. Which two entries belong in it that an architecture diagram does not carry? (Choose TWO)",
      "options": [
        "The model's published benchmark scores on technical reasoning.",
        "Indirect prompt injection through the retrieved vendor content, mitigated by screening retrieved text before it enters context — recorded with a named owner and an evidence artefact.",
        "A statement that Claude is trained to refuse harmful requests.",
        "The vendor knowledge base's own availability SLA.",
        "Data exposure in the request log, mitigated by server-side redaction of the fields the language task does not need — recorded with a named owner and an evidence artefact."
      ],
      "answer": [
        1,
        4
      ],
      "explanation": "A risk assessment is a written deliverable, and what makes it a deliverable rather than a diagram annotation is the structure: for each risk, the category, the affected component, the mitigating control, an owner and an evidence artefact. Walking this design's data paths surfaces the two entries here. Retrieved vendor content is untrusted input that reaches the model after user-input screening has already passed, and the request log captures whatever was placed in the context window whether or not the language task needed it.\n\nA: benchmark scores describe the model's general capability. They are not a risk, they name no component, and no reviewer signs them off as a control.\n\nC: an assertion about trained behaviour, which covers broad harm and not this deployment's risks. It has no owner and nothing to inspect.\n\nD: a vendor availability SLA is a reliability input to the design. It is not an LLM-system risk category and does not belong in this assessment.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-8-18",
      "scenario": "",
      "domain": 7,
      "stem": "A brickworks' four-person software team shares a `/review` workflow checked into the repository. One developer wants a stricter personal variant that also flags every missing docstring. They edit the shared definition and add the rule. What should they have done?",
      "options": [
        "Add a flag to the shared workflow so the stricter behaviour is opt-in.",
        "Copy the shared workflow into the repository under a second name so the team can also use it.",
        "Create a differently-named workflow in their personal location, leaving the shared one untouched — editing a shared definition changes behaviour for everyone on the next pull, and a personal preference is not a team standard.",
        "Raise a pull request against the shared workflow and let the team decide."
      ],
      "answer": 2,
      "explanation": "Two orthogonal axes: who needs this decides the location, and the shared definition is not the place for one person's preference. A differently-named workflow in the personal location gives the developer exactly what they want and leaves the team's on the next pull unchanged. A makes the whole team carry a flag for one person's preference and still edits the shared file. B puts a personal preference into version control under a second name, which is a shared artefact nobody owns. D is procedurally correct for a change that should be a team standard and is disproportionate for one that should not — the developer does not need consensus to change their own tooling. Source: new teaching point 23.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-8-19",
      "scenario": "",
      "domain": 5,
      "stem": "A blood-bank network's donor-support agent resolves 55% of contacts without a human, against an 80% target. The transcripts show two patterns: it escalates routine questions about deferral end dates, which are answered by a published table, and it works through unusual eligibility exceptions on its own, including two cases that should have gone to a clinician. What most effectively improves escalation calibration?",
      "options": [
        "Have the agent rate its own confidence from 1 to 10 before each response and route anything below a threshold to a human.",
        "Run sentiment analysis on the donor's message and escalate when frustration passes a threshold.",
        "Train a classifier on historical tickets to predict which contacts need a human, and route before the agent sees them.",
        "State the escalation criteria explicitly in the system prompt, with worked examples on both sides of the line — cases to resolve autonomously and cases to hand over."
      ],
      "answer": 3,
      "explanation": "Errors in both directions — escalating the trivial, attempting the consequential — are the signature of an undefined decision boundary, not of poor judgement. The fix is to state the boundary and demonstrate it on both sides, because the agent has to recognise \"this is a published answer\" and \"this needs a clinician\" as different categories.\n\nA: self-reported confidence is not calibrated to correctness, and the agent's over-reach cases are exactly where it will be confident. A threshold also only moves one direction of the error.\n\nB: sentiment is orthogonal to consequence. A calm donor can present a case requiring a clinician; a frustrated one may want a date from a table.\n\nC: a classifier trained on historical routing inherits the same undefined boundary from its labels, and it is a large amount of machinery to add before trying the definition that is missing.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-8-20",
      "scenario": "",
      "domain": 4,
      "stem": "A cruise line measures its automated review's false-positive rate by category: security and correctness 8%, performance 18%, style and naming 52%, documentation 48%. Developers have started dismissing findings without reading them because \"half of them are wrong\", including findings in the accurate categories. Which approach best restores trust while improving the system?",
      "options": [
        "Turn off the high-false-positive categories now, keep the high-precision ones running, and improve the weak categories against a measured bar before re-enabling them.",
        "Keep every category enabled but show a confidence score with each finding so developers can decide what to investigate.",
        "Keep every category enabled and add few-shot examples to improve the weak categories over the coming weeks.",
        "Reduce strictness uniformly across all categories to bring the overall false-positive rate down."
      ],
      "answer": 0,
      "explanation": "Trust is the scarce resource, and two categories are consuming it on behalf of the whole system: at 52% and 48% false positives, style and documentation findings are teaching developers that findings are noise. Removing them stops the damage immediately, preserves the value of the 8% categories, and creates the space to fix the weak ones against a measured bar before they return.\n\nB: the noise is still present and developers are asked to filter it. A confidence score on a category that is wrong half the time is not information they can act on.\n\nC: leaves the trust erosion running for weeks while examples are written, and the accurate categories keep paying for the inaccurate ones.\n\nD: degrades the categories that work in order to quieten the ones that do not: uniform loosening raises false negatives in security and correctness, which is the opposite of the goal.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-8-21",
      "scenario": "",
      "domain": 4,
      "stem": "A dry-cleaning chain tested a revised system prompt for its enquiry assistant against fifty sessions, with fifty on the current prompt as control. Task success came out at 68% versus 62%, so the new prompt shipped. Two weeks later success on the new prompt had settled at 61%. Which two flaws invalidated the original result? (Choose TWO)",
      "options": [
        "The sample was far below what a six-point difference on a high-variance metric requires; the observed gap sat inside the noise floor.",
        "The judge model used to score task success had never been calibrated against human labels.",
        "The revised prompt was longer than the control, so the comparison confounded prompt length with prompt content.",
        "The primary metric was chosen after the results were seen, and assignment was not controlled for input distribution — an easier mix of inputs in the treatment group is indistinguishable from a real effect.",
        "The test ran across a weekend, when enquiry volume is atypical."
      ],
      "answer": [
        0,
        3
      ],
      "explanation": "Two things independently invalidate this comparison. The sample is far too small: a six-point difference on a metric with the variance of LLM task success needs a sample in the hundreds, so the observed gap sat inside the noise floor — which is exactly what the settled 61% later confirmed. And the primary metric was picked after the fact with no control on assignment, so an easier input mix in the treatment group is indistinguishable from a real effect. The first makes the number unreliable; the second makes it unfalsifiable.\n\nB: judge calibration matters, but it would bias both arms in the same direction. It cannot manufacture a six-point gap between them.\n\nC: length is a property of the treatment, and treatments are allowed to differ from controls. That is what is being tested.\n\nE: a weekend period would be a problem if only one arm ran in it. Both arms ran concurrently, so the period is shared.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-8-22",
      "scenario": "",
      "domain": 3,
      "stem": "A waste-management operator's dispatch agent is configured with four tools: view routes, reschedule a pickup, cancel a commercial contract, and delete a customer record. Dispatchers reschedule pickups constantly. They have no authority to cancel contracts or delete records. They do occasionally need to issue a service credit, which the finance team says is painful to reverse. Which two changes belong in the design? (Choose TWO)",
      "options": [
        "Remove the contract-cancellation and record-deletion tools from the agent's configuration entirely.",
        "Keep all four tools available and log every invocation so misuse can be audited.",
        "Require explicit approval before the service-credit tool executes, since the role legitimately needs it but the action is hard to reverse.",
        "Mark the deletion tool for deferred loading so it no longer occupies the context window on every request.",
        "Move the agent to a more capable model so it follows the tool descriptions more reliably."
      ],
      "answer": [
        0,
        2
      ],
      "explanation": "This item tests both halves of the control hierarchy in one configuration. For capabilities the role provably never needs, removal is the only preventive control that makes the action impossible — nothing to bypass, and no dependence on the model choosing correctly. For a capability the role legitimately needs but that is hard to reverse, removal is wrong and a human-in-the-loop gate before execution is right. Rank the options: remove, then gate, then log, and model choice is not on the list at all.\n\nB: logging is detective. The contract is still cancelled and the record still deleted; you learn about it afterwards.\n\nD: deferred loading takes a tool out of the context window. It remains discoverable and callable, so it is a performance lever, never an authorization control.\n\nE: a more capable model is not an authorization boundary. Capability and permission are different axes, and this distractor appears almost verbatim in the exam guide's own sample item.\n\nMemorise the ranking: remove > gate > log > model choice. Most items in this family are testing whether you reach for the strongest control the situation allows, and this one is testing whether you can apply two different rungs to two different tools in the same configuration.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-8-23",
      "scenario": "",
      "domain": 1,
      "stem": "Praxa Logistics is prioritizing two Claude initiatives. Project A drafts routine operational emails, saving each of 40 ops staff about 20 minutes per day. Project B automates customs classification, cutting clearance from two days to four hours and unblocking a premium same-week international shipping product the sales team cannot currently sell. How should an architect characterize the value difference to leadership?",
      "options": [
        "Project B is transformational value because it enables a new revenue-generating capability, while Project A delivers incremental productivity gains.",
        "Project B is primarily a cost-reduction play because faster clearance reduces the warehousing, demurrage, and detention charges that accrue while shipments sit in customs.",
        "Both projects are efficiency plays and should be ranked by total hours saved across the organization, annualized at loaded labor rates.",
        "Project A is the transformational initiative because it touches more employees, changes daily working habits, and builds AI adoption across the whole team."
      ],
      "answer": 0,
      "explanation": "B changes what the business can sell rather than how fast existing work happens, which is the defining line between transformation and productivity value.\n\nB: Cost savings exist in B, but framing it as cost reduction undersells the strategic point that a previously impossible product line becomes viable.\n\nC: Ranking by hours saved forces a transformation initiative into an efficiency metric it will lose on, systematically biasing the portfolio toward small incremental wins.\n\nD: Headcount touched measures adoption breadth, not value class; drafting emails faster changes no business capability regardless of how many people benefit.\n\nThe principle. Classify AI value by what changes for the business: productivity and efficiency make existing work cheaper or faster, while transformation creates capabilities or revenue that did not exist before. Using a single efficiency metric across both classes systematically undervalues transformational bets.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-8-24",
      "scenario": "",
      "domain": 4,
      "stem": "A team must reduce cost on a production workload without degrading quality. Which two levers should be evaluated first? (Choose TWO)",
      "options": [
        "Reduce the number of eval cases run in CI.",
        "Enable prompt caching for the stable prefix that repeats on every request.",
        "Right-size the model tier for the task and gate the change with an eval.",
        "Shorten the SLA response commitment.",
        "Move from a progressive to a monolithic context strategy."
      ],
      "answer": [
        1,
        2
      ],
      "explanation": "Caching the repeated stable prefix and right-sizing the tier are the two highest-leverage cost levers — and gating the tier change with an eval is what makes it safe.\n\nA: cutting eval coverage reduces confidence, not production cost.\n\nD: shortening an SLA commitment changes what you promise, not what you spend.\n\nE: moving to monolithic increases per-request context and cost; the arrow points the wrong way.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-8-25",
      "scenario": "",
      "domain": 3,
      "stem": "A partner's corpus is a set of policy manuals with clear section headings, and users ask questions phrased in their own words rather than in the manuals' terminology. Which chunking and indexing choice fits?",
      "options": [
        "Fixed-size character chunks with keyword indexing.",
        "Whole-document chunks with keyword indexing.",
        "Section-aware chunks with semantic (embedding) indexing.",
        "Sentence-level chunks with exact-match indexing."
      ],
      "answer": 2,
      "explanation": "Chunk by the shape of the corpus — clear section headings mean section-aware chunks preserve coherent units. Index by how queries are phrased — users asking in their own words need semantic matching, not keyword overlap.\n\nA: fixed-size chunks cut across sections; keyword indexing fails on vocabulary mismatch.\n\nB: whole-document chunks return far too much per hit.\n\nD: exact-match indexing is the worst fit for paraphrased queries.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-8-26",
      "scenario": "",
      "domain": 6,
      "stem": "A hydroponics grower's support assistant escalates a nutrient-dosing complaint to a human agronomist. The handoff passes the customer ID and the text \"Customer unhappy with dosing advice, requested escalation.\" The agronomist opens the case with no access to the conversation and re-asks questions the assistant already answered, then repeats a remedy the customer already rejected. What was missing?",
      "options": [
        "A link to the full conversation transcript in the escalation payload.",
        "A confidence score on the assistant's original dosing advice, so the agronomist knows how much to trust it.",
        "A structured, self-contained summary — identity, the issue, the actions already taken and their outcomes, the root cause, a recommended action, and the reason for escalation — because the receiving human sees only the handoff, not the conversation that produced it.",
        "An escalation category, so the case is routed to the agronomist best matched to the problem."
      ],
      "answer": 2,
      "explanation": "The receiving human sees the handoff and nothing else, so it has to be self-contained: identity, the issue, the actions already taken and their outcomes, the root cause, a recommended action, and the reason for escalation. Both observed symptoms are the missing pieces — re-asked questions are the absent actions-taken list, and the repeated rejected remedy is the absent outcome of those actions.\n\nA: a transcript link shifts the work of reconstruction onto the agronomist. A handoff whose recipient must first read the conversation is not a handoff, and the transcript is longer and less usable than a summary.\n\nB: a confidence score on the original advice tells the agronomist how much to trust one input. It supplies none of the case facts they are missing.\n\nD: routing gets the case to the right person, who then still has no context. Useful and orthogonal.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-8-27",
      "scenario": "",
      "domain": 1,
      "stem": "An organ builder's assistant investigates intermittent wind-pressure faults reported by churches. Dynamic decomposition is the right pattern — the coordinator commits to the goal \"find the cause\" and chooses the next action from the current evidence rather than following a fixed checklist. In pilot the pattern works well, but two runs consumed forty and sixty tool calls respectively before producing an answer, and finance cannot forecast the cost per investigation. What should the architect add?",
      "options": [
        "Replace dynamic decomposition with prompt chaining so the cost per run is fixed and predictable.",
        "Cap `max_tokens` on every call in the loop so the total spend cannot exceed the forecast.",
        "Explicit termination criteria and a step cap. The known trade-off of dynamic decomposition is that its plans are harder to budget than fixed chains, and the mitigation is to bound the loop — a maximum number of investigative steps, plus a stated condition for declaring the cause found or the investigation blocked — not to abandon the pattern that fits the work.",
        "Route the whole investigation to a smaller, cheaper model so that even a sixty-call run stays inside budget."
      ],
      "answer": 2,
      "explanation": "Dynamic decomposition is the right pattern for an investigation whose next move depends on the current finding, and the scenario confirms it works. Its known trade-off is that dynamic plans are harder to budget than fixed chains, and the stated mitigation is to bound the loop: explicit termination criteria — a stated condition for \"cause found\" or \"blocked\" — plus a step cap. That preserves the pattern's advantage while making the cost forecastable.\n\nA: this trades the correct pattern for a predictable one. A fixed chain on an investigation misses causes the checklist did not anticipate and runs every step regardless.\n\nB: `max_tokens` bounds a single response, not the number of iterations in an agent loop. Forty tool calls each within their output cap still cost forty calls.\n\nD: model tier is an allocation lever, not a termination condition. An unbounded loop on a cheaper model is still unbounded, and the investigation is exactly the reasoning-shaped work where a downgrade costs accuracy.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-8-28",
      "scenario": "",
      "domain": 4,
      "stem": "A production system's cost has risen 7× against the projection made at design time. Which two investigations are most likely to explain it? (Choose TWO)",
      "options": [
        "Whether the eval suite is running too frequently in CI.",
        "Whether a higher model tier was applied uniformly instead of per task.",
        "Whether the SLA percentile was set too aggressively.",
        "Whether the context strategy loads more per request than the design assumed.",
        "Whether the partner's user count grew."
      ],
      "answer": [
        1,
        3
      ],
      "explanation": "The two usual causes of a large overrun against a design-time projection: a high tier applied uniformly rather than per task, and a context strategy that loads more per request than the estimate assumed.\n\nA: CI eval runs are a development cost, not a per-request production cost, and rarely of this magnitude.\n\nC: an aggressive SLA percentile shapes infrastructure choices, not per-request token spend.\n\nE: user growth would be a volume explanation, but it is a business change rather than a defect in the projection; A and C are the design-side causes the question is probing.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-8-29",
      "scenario": "",
      "domain": 3,
      "stem": "A drone-survey firm's client-support agent looks clients up by name; the `get_client` tool returns every match. When there are several, the agent currently picks the one with the most recent job. Production data shows this selects the wrong account 15% of the time on ambiguous matches, and two credits have been issued against the wrong client. How should you address this?",
      "options": [
        "Rank the matches server-side and return only the most likely one, so the agent never faces ambiguity.",
        "Require a second identifier — email, phone, or job number — before any account-specific action whenever the lookup returns more than one match, and never bind the session to a guessed identity.",
        "Score the agent's confidence in the match and act above 85%, asking for clarification below it.",
        "Add examples to the prompt demonstrating how to choose correctly between similar matches."
      ],
      "answer": 1,
      "explanation": "Identity is the authorisation boundary here — every subsequent action is scoped to whichever account the session is bound to. Selecting among matches by recency is a guess, and a wrong guess is an authorisation failure that issues credits against another client's account. Requiring a second identifier before any account-specific action makes the binding evidence-based.\n\nA: moves the guess server-side and hides it. The agent now cannot even tell that the match was ambiguous, which removes the one signal that a check was needed.\n\nC: institutionalises acting on a guess. A model's confidence is not calibrated to identity correctness, and identical names are precisely where it will be confident and wrong.\n\nD: teaches better guessing at a decision that should not be a guess. No example set turns two clients with the same name into a resolvable case.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-8-30",
      "scenario": "",
      "domain": 1,
      "stem": "A peatland restoration trust runs two Claude workflows. The first processes grant claims: every claim goes through verify claimant identity → fetch the site record → check the eligibility rules → propose a payment figure, in that order, every time. The second investigates why a subset of restored sites is failing its five-year vegetation survey; what the analyst looks at next depends entirely on what the previous finding showed — soil chemistry might point at drainage, drainage might point at grazing, grazing might point at a neighbouring landowner. An architect proposes running both as the same orchestrator-workers pipeline with a fixed six-stage plan. What is wrong with that proposal?",
      "options": [
        "Nothing is wrong; a single pipeline shape is easier to operate and monitor than two.",
        "Both workflows should be dynamic decomposition, because a fixed plan cannot handle the exceptions that occur in grant claims either.",
        "The two workflows have different shapes. The claim process has a genuinely fixed sequence and should be prompt chaining, which buys reliability cheaply; the site investigation's next step only becomes clear after the current finding, so a fixed plan will either miss the actual cause or run every step regardless of relevance.",
        "Both should be prompt chaining; the investigation's steps can be enumerated in advance from the trust's existing troubleshooting checklist."
      ],
      "answer": 2,
      "explanation": "The decision is never \"which pattern is best\" but \"which pattern matches the shape of this work.\" The grant claim has a genuinely fixed sequence, and prompt chaining buys reliability cheaply by constraining the model to it. The site investigation is the opposite shape: what to look at next only becomes clear after the current finding, which is the defining condition for dynamic decomposition. Forcing chaining onto an investigation produces shallow analysis and wasted effort gathering irrelevant data; forcing decomposition onto the claim process invites unnecessary tool calls and inconsistent output.\n\nA: a single pipeline shape is operationally convenient and architecturally wrong; the cost of the mismatch lands on output quality, which is harder to see on a dashboard than a second pipeline is.\n\nB: exceptions in a fixed process are handled by a branch or an escalation path, not by abandoning the sequence. The claim steps do not depend on each other's findings.\n\nD: a pre-written debugging checklist is exactly the failure mode the guide warns about: it often misses the actual cause and runs every step regardless of relevance.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-8-31",
      "scenario": "",
      "domain": 1,
      "stem": "A weather-balloon network's research coordinator delegated a sonde-performance analysis covering five launch stations to a subagent. The subagent returned findings for three stations only. How should the coordinator close the gap?",
      "options": [
        "Pass the three completed analyses to the synthesis agent and have it infer the likely findings for the remaining two.",
        "Re-invoke the analysis subagent with a prompt naming only the two outstanding stations, supplying the three completed analyses as context.",
        "Send all five stations to a fresh subagent instance so the whole set is analysed consistently.",
        "Have the coordinator analyse the two remaining stations itself rather than spawning another delegation."
      ],
      "answer": 1,
      "explanation": "Evaluating returned work for gaps and re-delegating the gap is part of the coordinator's job. Re-invoking the same specialist with only the two outstanding stations keeps the work in the agent designed for it, costs the minimum, and passing the three completed analyses as context lets the new run stay consistent with what has already been established.\n\nA: asks synthesis to invent findings for stations that were never analysed. That is fabrication presented as analysis, and it is invisible in the output.\n\nC: re-analyses three stations that are already done. It wastes the spend and, because the model is probabilistic, risks returning different conclusions for the same stations, which then have to be reconciled.\n\nD: bypasses the specialisation the architecture exists for and moves analysis work into the component that owns the goal and the synthesis, which is the state you least want to pollute.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-8-32",
      "scenario": "",
      "domain": 5,
      "stem": "Which controls belong on the input path of a Claude system rather than the output path? (Choose TWO)",
      "options": [
        "Screening for injected instructions arriving in retrieved content.",
        "Validation that the generated output conforms to the required schema.",
        "Filtering of disallowed content from the model's response.",
        "Redaction of sensitive fields before they enter the context window.",
        "Citation checking on the final answer."
      ],
      "answer": [
        0,
        3
      ],
      "explanation": "Both are input-path controls: screening retrieved content for injected instructions before it reaches the model, and redacting sensitive fields before they enter the context window.\n\nB, C, E: schema validation, disallowed-content filtering, and citation checking all operate on what the model produced. They are output-path controls.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-8-33",
      "scenario": "",
      "domain": 5,
      "stem": "A bonded warehouse operator uses an analysis assistant to produce figures that go into customs declarations. A regulator asks how a figure in a submission six months ago was derived. The team can produce the final report but cannot show what the system did to produce it. What should have been designed in?",
      "options": [
        "Retain the final reports for the statutory period with a hash proving they have not been altered since submission.",
        "Increase log retention to five years and store the full transcript of every run.",
        "Require a human to sign every submission, making that person the accountable record of how the figure was reached.",
        "Make each output reproducible and attributable: record, against a run identifier, the inputs and source documents used, the prompt and configuration versions, the model and its version, the tool calls and their results, and who approved it — retained for the statutory period."
      ],
      "answer": 3,
      "explanation": "The obligation is to explain how a submitted figure was derived, which requires the run's inputs and configuration, not just its output: source documents used, prompt and configuration versions, model and version, tool calls and their results, and the approver — all bound to a run identifier and retained for the statutory period. Then the figure can be traced to its evidence and the process re-run.\n\nA: proves the report was not altered after the fact. It says nothing about how the figure inside it was produced, which is what was asked.\n\nB: stores volume without the join keys or version pins that make it interpretable, and increases the exposure surface for five years of raw transcripts.\n\nC: accountability is necessary and separate. A signature records who approved the figure, not how the system derived it.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-8-34",
      "scenario": "",
      "domain": 4,
      "stem": "A firefighting-equipment servicer is preparing to launch a support agent. The pre-launch test set is 300 single-issue tickets sampled from the three most common intents, each labelled with its expected resolution. Which two additions would most improve the set? (Choose TWO)",
      "options": [
        "Compound messages carrying two or three issues at once, labelled with the expected tool sequence and the correct parameter binding for each issue.",
        "Several hundred paraphrases of the most common intent, to measure robustness to wording.",
        "Adversarial attempts to talk the agent out of its system prompt.",
        "A held-out sample drawn from the same three intents, doubling the size of the set.",
        "Cases where the correct behaviour is not to act — ambiguous identity, a request outside stated policy, missing information — labelled with a clarifying question or an escalation as the expected outcome."
      ],
      "answer": [
        0,
        4
      ],
      "explanation": "The set has two blind spots. Compound messages behave differently enough to need their own labelled cases, including the expected tool sequence and correct parameter binding per issue. And a set of resolvable single-issue tickets can never measure the class where the right answer is not to act — ambiguous identity, a request outside policy, missing information — where the expected outcome is a question or an escalation.\n\nB: adds volume to a segment already measured at high accuracy. Wording robustness is a real property, just not this set's weakness.\n\nC: belongs in a safety suite and is worth having, but it does not address the resolution accuracy the launch decision turns on.\n\nD: doubles the size of the sample without extending its coverage; the same three intents measured twice as precisely.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-8-35",
      "scenario": "",
      "domain": 1,
      "stem": "A zip wire operator's booking assistant is mid-way through a rebooking when the payments service fails. It has already verified the customer's identity, confirmed the original booking is refundable, and calculated the £42 difference, but cannot take the payment. Three behaviours are proposed. Which is correct, and what is the underlying principle?",
      "options": [
        "Report what has been established and what has not: identity verified, original booking confirmed refundable, difference calculated at £42, payment not taken and the rebooking therefore not complete — then offer concrete next steps such as retrying shortly, holding the slot, or transferring to a human. Users tolerate visible incompleteness; what they do not tolerate is later discovering that an action they believed complete had silently not happened.",
        "Report a generic system error and end the interaction, so the customer is not misled about what state their booking is in.",
        "Complete the rebooking in the system and mark the payment as pending, so the customer's slot is secured and the finance team reconciles later.",
        "Escalate immediately to a human without reporting the partial progress, since a payment failure is outside the assistant's authority."
      ],
      "answer": 0,
      "explanation": "Graceful degradation means delivering the progress that is real while being honest about what is not. Naming what has been verified, what could not be completed, and what the concrete next steps are leaves the customer able to act. The underlying principle is about trust in the system's reporting: users tolerate visible incompleteness, but they do not tolerate discovering later that an action they believed complete had silently not happened — so the assistant must never claim a side effect the system has not confirmed.\n\nB: a generic error discards four pieces of established work and tells the customer nothing they can act on, forcing the whole interaction to be repeated.\n\nC: this claims a side effect that did not occur. The slot appears secured in the system while no payment exists, which is the exact failure the principle prohibits.\n\nD: escalating without reporting the partial progress makes the human start from nothing, and the assistant could still have answered part of the customer's problem.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-8-36",
      "scenario": "",
      "domain": 2,
      "stem": "An assistant answers questions over a 150,000-token collection of engineering standards by placing the entire collection in the context window on every request. Answers citing content from the middle of the collection are noticeably less reliable, and cost per request is high. Which strategy best addresses both problems?",
      "options": [
        "Move the user's question to the top of the prompt, above the collection",
        "Ask the model to read the collection twice before answering",
        "Retrieve only the sections relevant to each question and include those, rather than the full collection",
        "Compress the collection by removing all headings and whitespace"
      ],
      "answer": 2,
      "explanation": "Retrieving only the relevant sections fixes both stated problems at once: it sidesteps mid-context recall degradation, because the retrieved section is no longer buried in 150,000 tokens, and it cuts per-request tokens dramatically. One change, both symptoms.\n\nA: barely affects recall and does not reduce cost at all — the whole collection is still in the window, still being paid for.\n\nB: does not reduce cost and adds latency, while roughly doubling the input the model must attend to.\n\nD: saves trivial tokens while destroying document structure, which makes both retrieval and the model's navigation of the content worse.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-8-37",
      "scenario": "",
      "domain": 2,
      "stem": "A theatrical costume hire company's quoting assistant must never state a delivery date, because availability depends on returns the system cannot see. The rule is a sentence in the system prompt's role description. It is violated in roughly 2% of quotes. What is the most effective change?",
      "options": [
        "Restate the rule more forcefully and repeat it at the end of the prompt.",
        "Move the rule into the output contract as a structural constraint the response format enforces, so filling a slot cannot drop it — a constraint stated in the role text can be drifted past, which is what an underspecified guardrail looks like in production.",
        "Add ten few-shot examples showing quotes that omit delivery dates.",
        "Post-process every quote to strip anything resembling a date before it is sent."
      ],
      "answer": 1,
      "explanation": "A rule stated in the role text is guidance the generation can drift past, which is what a 2% violation rate looks like: not adversarial, just occasional. Building the constraint into the output contract makes it structural — the response format itself carries it, so filling a slot cannot quietly drop it. This is the difference between an underspecified guardrail, which creates the appearance of a control, and one that holds.\n\nA: the same instruction, louder and repeated, in the same place that is already failing 2% of the time. Emphasis does not change the kind of thing an instruction is.\n\nC: examples demonstrate the desired shape and shift the odds. They still leave the rule as something the model may or may not follow on the next quote.\n\nD: a downstream strip is a detective control on the text and a brittle one: it has to recognise every way a date can be expressed, and it silently mangles quotes that legitimately mention a date in another context.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-8-38",
      "scenario": "",
      "domain": 2,
      "stem": "An eel pass monitoring programme runs long planning sessions with ecologists. Over a session an ecologist states a survey window, then revises it twice; states a budget ceiling, then raises it; and adds and later withdraws a requirement for night-time recording. The assistant intermittently answers using superseded values. Four fixes are proposed. Which is most reliable?",
      "options": [
        "Add a system prompt instruction: \"Always prioritise the most recently stated preference over any earlier one.\"",
        "Prune older turns from the conversation once a preference has been revised, so the superseded value is no longer present.",
        "Add few-shot examples of the assistant correctly applying a preference change.",
        "Maintain a canonical structured state object holding the current survey window, budget ceiling, and recording requirements; update it whenever the ecologist changes something; and include it in every request. This gives the model a single source of truth rather than asking it to infer current truth from a conversation containing both old and new values."
      ],
      "answer": 3,
      "explanation": "When users revise preferences mid-conversation, the reliable design is a canonical state object that represents current truth, updated on every revision and included in each request. It gives the model one source of truth instead of asking it to work out which of several stated values is still in force from a transcript containing all of them.\n\nA: the model usually does prefer the most recent statement, but \"usually\" is the problem: this is an instruction where a deterministic answer is available, and instructions are not a reliability mechanism.\n\nB: pruning may remove context that matters for other reasons, and it addresses the symptom by deletion rather than maintaining the truth the application already knows.\n\nC: few-shot examples help frame the behaviour but do not supply a single authoritative value; they teach a pattern, not the current budget ceiling.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-8-39",
      "scenario": "",
      "domain": 5,
      "stem": "An apprenticeship funding agency uses Claude to support eligibility decisions. A regulator asks whether two named applicants with comparable circumstances were treated consistently, and asks the agency to reconstruct one specific decision. The team has an aggregate accuracy dashboard and 30 days of raw request payloads. What does the design actually need?",
      "options": [
        "Export the accuracy dashboard for the period the regulator named.",
        "Extend raw request-payload retention from thirty days to the statutory period.",
        "A dashboard answers whether the system is healthy, not why one decision happened. The requirement is a durable, queryable decision log — the inputs, the retrieved context, the output and the routing path — from which any single decision can be reconstructed and comparable cases can be queried against each other.",
        "Ask the model to reconstruct its reasoning for the two decisions in question."
      ],
      "answer": 2,
      "explanation": "The regulator is asking two questions the current design cannot answer: was this decision reconstructable, and were comparable cases treated consistently. Both need a durable, queryable record at the level of the individual decision — the inputs that drove it, the retrieved context, the output and the routing path — which is a different artefact from a health dashboard and a different retention posture from thirty days of raw payloads. The instrumentation is the same as production observability; the question it is being asked, and therefore the query path and the retention, are not.\n\nA: an aggregate accuracy figure cannot speak to two named applicants. It answers whether the system is healthy, which is not what was asked.\n\nB: longer retention of unstructured payloads preserves more material and still leaves the comparability question unanswerable, because there is nothing to query against.\n\nD: a post-hoc explanation is generated now, from a model that did not make the original decision under the original conditions. It is not evidence.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-8-40",
      "scenario": "",
      "domain": 3,
      "stem": "A textile dyehouse's production agent calls three MCP servers. One returns Unix timestamps, one ISO 8601 dates, and one numeric status codes (1 = pending, 2 = shipped). The agent misreads them, reporting shipped lots as pending and misstating dates. Two of the three servers are third-party and cannot be modified. Which approach to normalisation is most maintainable?",
      "options": [
        "Normalise at the boundary with a post-tool-use hook that rewrites every tool result into one documented shape before it reaches the model, including results from servers you do not own.",
        "Change the server you control to return readable values and wrap each third-party server in your own proxy server that does the same.",
        "Add a `normalize_data` tool and instruct the agent to call it on every result before reasoning about it.",
        "Document each server's conventions in the system prompt so the model converts the values correctly as it reads them."
      ],
      "answer": 0,
      "explanation": "Normalising in a post-tool-use hook gives one deterministic interception point that covers every server — including the two you cannot modify — and keeps the transformation in code where it can be tested and versioned. The model then only ever sees one documented shape.\n\nB: works, but multiplies the services you operate and secure, and duplicates the same transformation logic in each wrapper. It is the more expensive route to the same guarantee.\n\nC: makes normalisation another model decision and another round trip, so the failure mode becomes \"forgot to normalise\" instead of \"misread the value\".\n\nD: leaves the conversion to inference on every call. Unix epochs and status codes will be read correctly most of the time, which is how \"shipped\" became \"pending\".",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-8-41",
      "scenario": "",
      "domain": 3,
      "stem": "A hostel chain's platform team of two engineers needs automated review in CI. The job runs on a runner with the repository checked out, must read the diff and related files, and must post inline comments. The team has no service to host. They are choosing between direct API calls with their own tool loop, the Claude Code CLI run non-interactively, and standing up an MCP server for the code host's API. Which is most appropriate?",
      "options": [
        "Direct API calls with a hand-written tool loop, for full control over each step of the review.",
        "An MCP server wrapping the code host's API, so the agent can search pull requests and post comments through one standard interface.",
        "The CLI for developers locally and the API in CI, so each environment uses the mechanism best suited to it.",
        "Run the CLI non-interactively in the CI job — it already has the repository, file access and an agent loop, and prints a machine-readable result the job can parse — and reserve the API or an MCP server for cases needing a hosted, multi-client integration."
      ],
      "answer": 3,
      "explanation": "Match the mechanism to where the work runs and who maintains it. The job already has the repository checked out, and the CLI run non-interactively brings file access and an agent loop with it while printing a result the job can parse. Nothing needs hosting, which matters for a team of two. Reserve the API or an MCP server for hosted, multi-client integrations.\n\nA: rebuilds a loop and file-access tooling that already exist, and commits two engineers to maintaining it.\n\nB: adds a service to host, authenticate and secure for exactly one consumer, when the code host's API can be called from the job directly.\n\nC: doubles the implementation and guarantees the two drift, for no capability gain in CI.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-8-42",
      "scenario": "",
      "domain": 1,
      "stem": "A gene-therapy contract manufacturer's batch-review system has a coordinator and five subagents. A developer proposes letting subagents call each other directly to cut coordinator round trips. Which two properties would be lost? (Choose TWO)",
      "options": [
        "Context sharing — subagents currently inherit the coordinator's history, and direct calls would break that inheritance.",
        "Observability — a single place where every inter-agent message is visible, without which a failed run cannot be reconstructed.",
        "Latency — coordinator mediation is what allows subagents to run in parallel, and peer calls would serialise them.",
        "Error control — one place that decides whether a failure means retry, re-route, or proceed with partial results and annotate the gap.",
        "Cost — coordinator mediation deduplicates overlapping subagent requests, which peer calls would re-issue."
      ],
      "answer": [
        1,
        3
      ],
      "explanation": "Routing all inter-agent communication through the coordinator is load-bearing for two reasons, and both are what direct peer calls would cost. Observability: one place where every inter-agent message is visible, without which a failed run cannot be reconstructed — peer chatter produces a system whose failures you cannot see. Error control: one place that decides whether a failure means retry, re-route, or proceed with partial results and annotate the gap; with peers, that decision is made ad hoc in whichever agent happens to receive the error.\n\nA: subagents do not inherit the coordinator's history. Context has to be passed explicitly either way, so nothing about inheritance is lost. This is the most attractive wrong answer because it sounds like the isolation principle.\n\nC: parallelism does not depend on mediation. Concurrency comes from issuing multiple spawn calls in one turn, and peers could in principle fan out too.\n\nE: the coordinator does not deduplicate overlapping requests; that is not a property of hub-and-spoke.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-8-43",
      "scenario": "",
      "domain": 3,
      "stem": "A reservoir fishery's permit system was built by a contractor who committed the project's tool configuration with a live API token in it. The repo is private but has fourteen collaborators and eight months of history. A developer proposes moving the configuration file to each developer's personal location so it stops being committed. Evaluate.",
      "options": [
        "Correct — moving it out of the repository removes the credential from version control.",
        "Partially correct — relocating solves it provided the repository history is also rewritten.",
        "Wrong on both counts. Relocating breaks the shared configuration the team relies on and leaves the token readable in eight months of git history. Keep the shared file committed with the credential referenced as an environment variable, and rotate the exposed token — history is permanent, so a leaked credential is compromised regardless of what happens to the current file.",
        "Wrong — the file should be added to `.gitignore`, which is the standard fix for committed secrets."
      ],
      "answer": 2,
      "explanation": "Two independent errors in the proposal. First, the token is already in eight months of history and readable by fourteen collaborators plus anyone with a clone — moving the current file changes nothing about that, so the credential must be treated as compromised and rotated. Second, the file is a team configuration; relocating it to personal locations means every new joiner configures it by hand and the shared setup silently diverges. The fix keeps the file committed with the credential referenced as an environment variable, which is what the file format is designed for. A is the developer's error stated as fact. B gets the rotation requirement wrong — history rewriting on a repo with fourteen collaborators does not un-clone anything, and rotation is required regardless. D is the reflex answer and prevents future commits of a token that is already exposed. Source: new teaching point 15.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-8-44",
      "scenario": "",
      "domain": 6,
      "stem": "A CFO instructs the team to use the cheapest available model for a document-analysis solution that feeds regulatory reporting. Internal testing shows the cheapest model has a materially higher error rate on this task. What is the architect's most professional course of action?",
      "options": [
        "Present the trade-off with evidence — error rates, downstream rework, and regulatory exposure against the cost saving — and recommend a decision framework, letting the accountable stakeholder decide with full information",
        "Silently use the more capable model and absorb the cost difference elsewhere in the budget",
        "Comply without comment, since cost decisions belong to the CFO",
        "Escalate above the CFO to the board audit committee"
      ],
      "answer": 0,
      "explanation": "The professional move is evidence-based trade-off communication: quantify the error rate, the downstream rework it causes, and the regulatory exposure against the saving, make a recommendation, and let the accountable owner decide informed. The CFO's authority over cost is real; what was missing is the information that the cost saving carries a regulatory cost.\n\nB: this is deception. It also removes the CFO's ability to make the budget trade-off they are accountable for, and the cost reappears somewhere unexplained.\n\nC: withholds material information from a decision-maker who would very likely decide differently if they had it — silence here is not deference, it is a failure to advise.\n\nD: this is escalation before the conversation has happened. Going over the CFO's head without first presenting the evidence to them is both premature and destructive of the relationship.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-8-45",
      "scenario": "",
      "domain": 1,
      "stem": "An offshore drilling contractor's research system routes every subagent result through the coordinator. An engineer proposes that the document-analysis subagent send its results straight to the synthesis subagent instead, arguing it removes a pointless hop. Which two properties of the coordinator-mediated topology would that proposal give up? (Choose TWO)",
      "options": [
        "The coordinator is the single place where every hand-off is observable, so a bad result can be attributed to the stage that produced it.",
        "Only the coordinator can retry a failed subagent; results passed directly between subagents cannot be retried.",
        "The coordinator decides what each subagent is allowed to receive, so context and privilege stay scoped per agent.",
        "Routing through the coordinator batches subagent calls together, reducing total API calls and end-to-end latency.",
        "Subagents cannot serialise results for one another; only the coordinator can produce a payload another agent can read."
      ],
      "answer": [
        0,
        2
      ],
      "explanation": "The hub earns its hop with two things a direct edge cannot provide: every hand-off passes through one observable point, so a bad output can be attributed to the stage that produced it; and the coordinator controls what each subagent receives, keeping context and privilege scoped per agent. (Uniform error handling is the third face of the same property.)\n\nB: false. Retry is ordinary code; whichever component holds the call can implement it. Nothing about a direct edge prevents retrying.\n\nD: false, and backwards. The coordinator adds a hop; it does not batch subagent calls or reduce their number.\n\nE: invented constraint. A subagent's output is a payload like any other; serialisation is not a coordinator privilege.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-8-46",
      "scenario": "",
      "domain": 3,
      "stem": "A subtitle and localisation studio runs a research assistant with two subagents. The document-analysis subagent was given a general `fetch_url` tool so it could download transcripts by URL. Production logs show it now regularly fetches search-engine results pages and works from them, doing its own ad hoc web search instead of routing through the search subagent — and the two paths return different sources for the same question. Which fix is most effective?",
      "options": [
        "Add a line to the subagent's prompt stating that `fetch_url` is for transcript and document URLs only, never for search.",
        "Keep `fetch_url` but screen calls against a blocklist of known search-engine domains, allowing everything else through.",
        "Replace `fetch_url` with a `load_transcript` tool that accepts only URLs resolving to document media types, so fetching a results page is not an available action.",
        "Remove URL fetching from the subagent altogether and route every retrieval through the coordinator to the search subagent."
      ],
      "answer": 2,
      "explanation": "The behaviour is possible because the capability is broader than the job. A tool that fetches any URL is a web-search tool in the hands of a model that wants one, and no amount of instruction changes what the interface permits. Replacing it with a loader that only resolves document media types removes the action from the option space — the least-privilege move, and the one that also restores a single path for search so the two routes stop disagreeing.\n\nA: a prompt is probabilistic guidance over a capability that remains present. It will hold most of the time, which is the worst failure profile: rare, silent, and invisible in aggregate metrics.\n\nB: a blocklist enumerates known-bad instead of defining known-good. Any search surface not on the list still works, and the list must be maintained forever against a space you do not control.\n\nD: over-corrects. Downloading a transcript by URL is the subagent's legitimate job; removing it adds a coordinator hop to every retrieval and puts document fetching behind an agent designed for search.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-8-47",
      "scenario": "",
      "domain": 5,
      "stem": "A chalk downland conservation trust operates an assistant that answers public enquiries and can book guided walks. A control requires it never disclose the precise nest locations of a Schedule 1 breeding species; today this control is a paragraph in the system prompt, and it has held throughout a six-month pilot. The trust is about to upgrade to a newer model. The risk owner asks what the upgrade does to the control. What is the correct answer?",
      "options": [
        "Prompt instructions influence the model; they do not constrain it. A control implemented as prose is a probabilistic behaviour that can shift with any change to the model, the prompt around it, or the content the model is asked to process — including text arriving through retrieved enquiry attachments. A control that must hold has to move into code: the retrieval layer must not return nest-location records to this assistant at all, and an output check must refuse them regardless of why the model produced them. The prompt stays as a bias, not as the guarantee, and the upgrade should be gated on an evaluation that exercises the control directly.",
        "Nothing, provided the paragraph is carried over verbatim; a control that has held for six months has demonstrated its reliability and the wording is what matters.",
        "The upgrade invalidates the pilot evidence, so the control should be re-tested on the new model and, if it holds, left as it is.",
        "The control should be strengthened before the upgrade by adding emphatic language and an explicit conditional, which makes it robust to model changes."
      ],
      "answer": 0,
      "explanation": "Prompt instructions influence the model; they do not constrain it. A control implemented as prose is a probabilistic behaviour whose reliability can shift with a model change, with edits to the surrounding prompt, or with the content the model is asked to process — including instructions arriving inside retrieved enquiry attachments. Six months without a failure is evidence about one model under one traffic distribution, not a guarantee. A control that must hold belongs in code on both sides of the model: the retrieval layer should not return nest-location records to this assistant at all, and an output check should refuse them regardless of why the model produced them. The prompt stays as a bias, and the upgrade is gated on an evaluation that exercises the control directly.\n\nB: this treats absence of observed failure as proof of a guarantee, and it is the reasoning that makes model upgrades unsafe: the evidence was collected on a system that is being replaced.\n\nC: re-testing on the new model is necessary and insufficient. It re-establishes the same weak evidence for the next six months and leaves the control probabilistic for every subsequent change.\n\nD: emphatic language and an explicit conditional improve salience without changing the category. A prompt rule is still a prompt rule, and it remains reachable by injected content in a retrieved attachment.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-8-48",
      "scenario": "",
      "domain": 3,
      "stem": "A circus school takes course fees through an assistant that calls a payment tool. On days when the payment gateway is slow, a handful of families are charged twice for the same course. The logs show the pattern: the tool call times out, the assistant retries, and the second charge succeeds — but the gateway had already processed the first request before the connection dropped. The team's proposed fix is to classify errors before retrying, so that only transient failures are retried. What is the problem with that fix?",
      "options": [
        "Nothing — classifying errors correctly means the timeout will no longer be retried, which removes the duplicate.",
        "It is the wrong layer: error classification belongs in the tool implementation, not the agent loop, so it will never see the timeout.",
        "It is incomplete. A timeout is transient, so classification correctly permits the retry — and that retry is what duplicates a charge the server already completed. An idempotency key generated on the first attempt and reused on every retry is what makes the retry safe.",
        "It over-corrects: classification will suppress retries on genuinely recoverable failures and reduce successful payment rate."
      ],
      "answer": 2,
      "explanation": "This is the paired-fix pattern, and the trap is that half a fix looks like a whole one. A timeout is correctly classified transient — the request may never have arrived, and refusing to retry it loses real payments. So classification, done properly, still issues the retry that causes the duplicate. The missing half is an idempotency key: a UUID or a hash of `{operation + customer + amount}` generated on the first attempt and sent unchanged on every retry, so the server recognises the second request as the same operation and returns the original result rather than charging again. A is the trap: it assumes classification will stop the retry, which is exactly what it should not do. B is a layer error — the agent loop is where the retry decision lives. D describes a cost of over-aggressive classification, not the defect in the plan. Source: new teaching point 9.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-8-49",
      "scenario": "",
      "domain": 6,
      "stem": "A model engineering society commissioned a Claude assistant to answer member queries about historical locomotive drawings. Discovery agreed a scope covering the drawing catalogue and the society's published construction notes. Three weeks into build, the architect discovers that roughly 40% of member queries in the ticket archive concern donated drawings that were never catalogued and exist only as unindexed scans — work not in the agreed scope, and substantially larger than the agreed scope. What is the right response?",
      "options": [
        "Absorb the work quietly. The scope was agreed in good faith and the additional effort is the price of a discovery process that missed something.",
        "Take it back to the sponsor with the evidence and the options before continuing. A finding that changes the size of the problem is a scope decision, not an engineering decision: present what the archive shows, what including the uncatalogued drawings would cost in time and money, and what the assistant will and will not be able to answer if they are excluded — then let the sponsor choose, and record the decision.",
        "Build the agreed scope as specified and note the gap in the handover document, since the scope is what was contracted.",
        "Extend the scope to cover the scans and re-plan internally, informing the sponsor once the revised estimate is confirmed."
      ],
      "answer": 1,
      "explanation": "A finding that changes the size of the problem is a scope decision, and scope decisions belong to the sponsor. The architect's job is to make the choice informed: present what the ticket archive actually shows, what including the uncatalogued scans would cost in time and money, and — just as important — what the assistant will and will not be able to answer if they stay out, since a system that cannot address 40% of real queries will be judged a failure whatever the contract says. Then record the decision so the constraint is traceable later.\n\nA: absorbing the work silently commits budget nobody approved and hides a material change from the person accountable for the outcome.\n\nC: building to a scope now known to miss 40% of demand satisfies the contract and fails the sponsor; noting it in the handover surfaces the problem after the money is spent.\n\nD: extending scope unilaterally has the same authority problem as absorbing it, and informing the sponsor after re-planning presents a decision as a fait accompli.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-8-50",
      "scenario": "",
      "domain": 7,
      "stem": "An engineer at a high-rise window-cleaning contractor has spent an afternoon with Claude Code analysing a competitor's published scheduling API and now wants to explore two divergent responses: matching its feature set, or differentiating on rope-access compliance reporting. Both explorations should start from the same analysis. Which session approach fits?",
      "options": [
        "Start two fresh sessions and paste the analysis findings into each opening prompt.",
        "Resume the existing session twice in parallel, once per direction.",
        "Fork the session into two branches from the current state and explore one approach in each, so both inherit the analysis and neither contaminates the other.",
        "Continue in the current session, exploring one approach and compacting before starting the second."
      ],
      "answer": 2,
      "explanation": "Forking is designed for exactly this: two independent branches from a shared baseline, each inheriting the analysis already done and neither contaminating the other. The feature-parity exploration will not colour the differentiation exploration, and both start from identical ground, which is what makes the two outcomes comparable.\n\nA: pastes a summary of the findings rather than carrying the session state, so each branch starts from a lossy reconstruction and the two are no longer guaranteed to share a baseline.\n\nB: resume continues one session forward in sequence. It is not a branching mechanism, and two resumes of the same session are not two independent lines.\n\nD: compacting between the explorations is destructive and one-way: the second exploration starts from a compressed version of the first exploration's trail, not from the clean baseline.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-8-51",
      "scenario": "",
      "domain": 2,
      "stem": "A snow-clearing contractor's dispatch pipeline has extended thinking enabled on every call, including a routing classifier that assigns each incoming report to one of four gritting categories. Latency is above budget and cost is running high. What should the architect do?",
      "options": [
        "Leave it enabled everywhere; additional reasoning cannot reduce output quality.",
        "Disable it across the whole pipeline to recover the budget in one change.",
        "Raise the effort setting on the classifier so it converges sooner.",
        "Disable it on the classifier and re-run the eval; enable it only where a measured accuracy gap survives prompt work, since thinking tokens bill at the output rate and add latency to every call that generates them."
      ],
      "answer": 3,
      "explanation": "Extended thinking is a per-call cost and latency decision. Thinking tokens bill at the output rate and add latency to every call that generates them, and a four-way classification is not a task with a reasoning gap. Turn it off there, re-run the eval to confirm no regression, and treat a measured accuracy gap that survives prompt work as the only justification for turning it back on anywhere.\n\nA: \"reasoning cannot hurt\" is the assumption that produced the overrun. It can hurt: it costs money and latency on every request, and here it is buying nothing on the highest-volume step.\n\nB: a blanket disable is the same undirected decision in the other direction. Some step may genuinely need it, and an eval is what tells you which.\n\nC: a higher effort setting increases the reasoning applied. On a step that needs none, it moves both budgets the wrong way.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-8-52",
      "scenario": "",
      "domain": 3,
      "stem": "A court reporting agency's support agent averages more than four API round trips per resolution. Logs show it requests the client record, receives it, then requests the matter record, receives it, and only then proceeds — although both were needed from the start. What most effectively reduces the number of loops?",
      "options": [
        "Speculatively execute the tools it is likely to need alongside whatever it requested, returning all results regardless of what was asked for.",
        "Raise `max_tokens` so it has room to plan and naturally combines its requests.",
        "Create a composite `get_client_with_matters` tool that bundles the common pair into one call.",
        "Instruct it to request every tool it already knows it needs in the same turn, so independent lookups are issued together and their results return in one step."
      ],
      "answer": 3,
      "explanation": "The model can already request several tools in a single turn; it is not doing so because nothing told it to. Instructing it to issue every lookup it already knows it needs together collapses independent sequential round trips into one, which is the cheapest possible fix for the measured problem.\n\nA: spends calls on data that is frequently unnecessary and moves intent inference into the tool layer, where it has less context than the model.\n\nB: `max_tokens` bounds output length. It has no bearing on whether requests are grouped.\n\nC: solves the one combination you anticipated. Composites multiply as combinations grow, and each new one is another description competing for selection against the tools it wraps.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-8-53",
      "scenario": "",
      "domain": 2,
      "stem": "A logistics company extracts structured fields (origin, destination, weight, hazmat class) from free-text carrier emails into JSON. A zero-shot prompt with detailed field definitions works on clean emails, but output format drifts on messy ones: missing fields are sometimes omitted, sometimes null, sometimes guessed, and units are inconsistent. Volume is 40K emails/day, so per-request token cost matters. What prompting change most directly fixes the inconsistency?",
      "options": [
        "Add chain-of-thought instructions so the model reasons step by step about each field, weighing candidate values and unit conversions for each message, before emitting the final JSON object",
        "Rewrite the field definitions to be twice as detailed, covering the unit conversions, defaults, and null-handling rules for each field in explicit prose",
        "Raise max_tokens and add a stop sequence after the closing brace so the model is not truncated mid-JSON and reliably emits a complete, well-formed object",
        "Add three to five few-shot examples that specifically demonstrate the messy cases: a missing field rendered as null, a unit conversion, and an ambiguous value left unguessed"
      ],
      "answer": 3,
      "explanation": "Few-shot examples that demonstrate the exact edge-case conventions are the most reliable way to pin down output format, because models imitate demonstrated structure more faithfully than they follow described structure.\n\nA: Chain-of-thought helps multi-step reasoning quality but adds output tokens per request at high volume without directly constraining output format.\n\nB: Longer prose rules grow input cost and still leave format behavior implied rather than demonstrated, which is where the drift originates.\n\nC: Truncation would produce invalid JSON, not the described inconsistency in null handling and units; this fixes a decoding problem the team does not have.\n\nThe principle. When the failure mode is format inconsistency rather than reasoning failure, showing beats telling: a handful of examples targeting the observed edge cases anchors output conventions far more reliably than longer instructions or added reasoning. Choose the technique that matches the failure mode.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-8-54",
      "scenario": "",
      "domain": 4,
      "stem": "A herbarium is building a specimen-label transcription system. The plan is to build the pipeline, review a sample of output, and add tests once the behaviour has settled. What is the strongest argument for changing that order?",
      "options": [
        "Testing later is fine as long as a sample of at least twenty specimens is reviewed before launch.",
        "Writing the eval suite first forces success to be stated in measurable terms, exposes design assumptions while they are still cheap to change, and provides the gate that tells you whether a later prompt or model change actually improved anything — a behaviour you cannot write an eval for is a behaviour you cannot verify.",
        "The model's own confidence scores can substitute for an eval suite in the early phase.",
        "User acceptance testing at the end covers the same ground more cheaply than an eval suite."
      ],
      "answer": 1,
      "explanation": "Writing the eval suite first is not a testing-discipline preference; it changes what gets decided. It forces \"accurate transcription\" to become a measurable threshold, it exposes design assumptions while they are still cheap to move, and it creates the gate that later tells you whether a prompt or model change helped. The sharpest form of the argument: a behaviour you cannot write an eval for is a behaviour you have no way to verify, so every subsequent change to it is unverifiable too.\n\nA: a sample of twenty confirms behaviour on twenty inputs you chose. It cannot say anything about the inputs you did not think of, which is where production failures live.\n\nC: self-reported confidence is uncalibrated by default and has no established relationship to correctness. It is a signal to be validated, not a substitute for ground truth.\n\nD: UAT at the end tests the finished system once, by hand. It gives you no regression gate, no measurable acceptance criterion during the build, and nothing to re-run when the model changes.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-8-55",
      "scenario": "",
      "domain": 3,
      "stem": "A mining operator's orchestrator-worker deployment gives every subagent the orchestrator's full tool set \"so any subagent can pick up any unit of work.\" One of those tools can update the maintenance system of record. What should the architect change?",
      "options": [
        "Scope each subagent's tool access to its own task so a subagent cannot reach tools its job does not require; the trust hierarchy is part of the deployment design, not an implementation detail.",
        "Keep the shared tool set for flexibility and add a validation step at synthesis that rejects unexpected writes.",
        "Instruct each subagent in its system prompt to use only the tools relevant to its assignment.",
        "Keep the shared tool set and log every subagent tool call so unexpected use can be found in review."
      ],
      "answer": 0,
      "explanation": "In an orchestrator-worker deployment, the trust hierarchy is part of the design: scope each subagent's tool access to its task so a subagent cannot reach tools its job does not require. Giving every worker the orchestrator's full tool set — including one that writes to a system of record — maximises the blast radius of any single subagent going wrong, for a convenience the design does not need.\n\nB: validation at synthesis is detective. The maintenance record has already been written by the time synthesis inspects the results.\n\nC: instructions are not enforcement. A subagent that can reach a tool can call it, whatever its prompt says.\n\nD: logging tells you afterwards which subagent made the write. It does not prevent it, and it ranks below both removal and gating in the control hierarchy.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-8-56",
      "scenario": "",
      "domain": 4,
      "stem": "A drug-safety triage system must validate a substantially rewritten prompt. The regulatory posture does not permit exposing reviewers to an unvalidated model change, and the system sees only about 300 requests per day. Which approach fits?",
      "options": [
        "A live A/B test on 10% of traffic, closed as soon as significance is reached.",
        "Deploy the new prompt and monitor complaint volume for two weeks.",
        "Compare 50 sessions of each version and ship whichever scores higher.",
        "Shadow testing — run the new version against a copy of live traffic, serve every user the current version, and score the shadow outputs offline before any deployment decision."
      ],
      "answer": 3,
      "explanation": "Shadow testing is the pattern for exactly these two conditions: a single bad output carries too much risk to expose to users, and traffic is too low to reach a meaningful live split in a usable window. You run the new version on copied traffic, serve everyone the current version, and score the shadow outputs offline. The honest cost is the loss of downstream signal — no user accepted or rejected the shadow output, so scoring relies on a rubric or golden answers.\n\nA: a live split, however small, exposes some reviewers to an unvalidated change, which the regulatory posture rules out.\n\nB: complaint volume is a lagging, unattributable proxy, and it exposes users first.\n\nC: 50 sessions per arm cannot separate signal from noise on a high-variance metric.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-8-57",
      "scenario": "",
      "domain": 1,
      "stem": "A retailer's product catalogue, pricing, and promotions change daily. The team wants Claude to answer customer questions using this information and is debating how to give the model access to it. Which approach is most appropriate?",
      "options": [
        "Fine-tune a model on the current catalogue and repeat the process each quarter",
        "Augment the model with retrieval over the live catalogue so answers reflect current data",
        "Paste the full catalogue into every request's context window",
        "Rely on the base model's knowledge and add a disclaimer that prices may vary"
      ],
      "answer": 1,
      "explanation": "Daily-changing factual data is the canonical case for retrieval augmentation: the model reads current data at request time, so correctness follows the source of truth automatically and no retraining or redeployment is coupled to a price change.\n\nA: this is stale within days. A quarterly fine-tune against data that moves daily guarantees the model is wrong about prices for almost the whole quarter, and fine-tuning teaches behaviour rather than storing lookup facts reliably.\n\nC: this is costly and will not scale with catalogue size — every request pays for the entire catalogue to answer one question about one product.\n\nD: simply accepts wrong answers. A disclaimer transfers the risk to the customer instead of removing it.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-8-58",
      "scenario": "",
      "domain": 2,
      "stem": "A dermatology clinic group's triage pipeline has three stages: classify an inbound message into one of six routes, retrieve the relevant policy text, and draft a clinician-facing summary that must be careful and well-reasoned. All three stages currently run on the same frontier model tier. Cost per message is above budget and the classification stage is 70% of call volume. What should the architect recommend?",
      "options": [
        "Move all three stages down one tier and compensate with more detailed prompts.",
        "Keep all three on the frontier tier, since clinical context makes any downgrade a safety risk.",
        "Reduce cost by caching the policy text, leaving the tier allocation unchanged.",
        "Match the tier to each stage's demands — a fast, inexpensive tier for the constrained classification, and the capable tier reserved for the summary where judgement is required — validating each stage against its own accuracy criteria before the change ships. ⚠️ Confirm current tier names and pricing against the platform documentation."
      ],
      "answer": 3,
      "explanation": "Tier selection is per stage, not per system. A constrained classification into six known routes is a fast, inexpensive tier's job and it is 70% of volume, which is where the cost is; the clinician-facing summary needs judgement and keeps the capable tier. The condition that makes this safe rather than reckless is validating each stage against its own accuracy criteria before the change ships — a cheaper classifier is only acceptable if it demonstrably classifies as well. ⚠️ Verify current tier names and pricing against the platform documentation.\n\nA: moving all three down and compensating with prompt detail degrades the summary, which is the stage where judgement quality matters most, and prompting does not substitute for capability.\n\nB: \"clinical context makes any downgrade a safety risk\" treats the three stages as one risk profile. Routing a message into one of six categories is a bounded task whose accuracy is directly measurable; refusing to measure it is not caution.\n\nC: caching the policy text is a genuine saving on the retrieval stage and does not touch the 70% of volume that is classification, so it will not close the gap on its own.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-8-59",
      "scenario": "",
      "domain": 6,
      "stem": "An architect hands a design for an AI intake-classification service to a delivery team, providing an architecture overview and a summary of the intended behavior. Three weeks in, the team has improvised its own prompt structures, retry behavior, and confidence thresholds, and early testing shows results diverging from what the design intended. What should the architect have provided to prevent this?",
      "options": [
        "A mandatory design-review checkpoint at the end of each sprint where the architect inspects the built prompts, thresholds, and retry behavior and flags divergence early",
        "Implementation guidance specifying the behavioral details the design's outcomes depend on, each paired with acceptance criteria the team can verify during the build",
        "A more detailed architecture overview with additional diagrams covering each component's internal structure, interfaces, and dependencies",
        "Direct architect involvement in the delivery team's daily standups so design questions could be answered in real time as they arose"
      ],
      "answer": 1,
      "explanation": "A design is only as good as its transfer; implementation guidance turns architectural intent into concrete, verifiable specifications the team can build and test against.\n\nA: Reviews detect drift after it happens; the team improvised because the guidance needed to build correctly was never provided up front.\n\nC: More diagrams elaborate structure, but the team's divergence was in behavioral details — prompts, thresholds, failure handling — that diagrams don't carry.\n\nD: Standing by to answer questions makes the architect a dependency and assumes the team knows which questions to ask; it doesn't scale and leaves nothing written.\n\nThe principle. Handing off an architecture means transferring intent in buildable form: concrete specifications for the details the design's behavior depends on, paired with acceptance criteria that let the team verify conformance themselves. Oversight mechanisms catch drift; implementation guidance prevents it.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-8-60",
      "scenario": "",
      "domain": 5,
      "stem": "A bank deploys an AI assistant on its public website. Compliance asks the architect how the design supports transparency obligations. Which measure most directly addresses this?",
      "options": [
        "Publish the model's parameter count on the bank's investor relations page",
        "Clearly disclose to users that they are interacting with an AI system, describe its limitations, and provide a path to a human for consequential matters",
        "Watermark every response with the model version string",
        "Keep the assistant's AI nature ambiguous to preserve user trust in the answers"
      ],
      "answer": 1,
      "explanation": "Transparency in deployment means users know they are dealing with an AI, understand its limits, and can reach a human when it matters. That is disclosure which changes user behaviour appropriately — someone who knows they are talking to an assistant with stated limits can decide to escalate a consequential question, which is the point of the obligation.\n\nA: discloses a fact no customer needs and cannot act on. Parameter counts are not a transparency measure in any meaningful sense.\n\nC: adds metadata, not transparency users can act on. A version string tells a customer nothing about limitations or how to reach a person.\n\nD: this is the opposite of the obligation, and trust built on concealment is exactly what disclosure rules exist to prevent.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-8-61",
      "scenario": "",
      "domain": 5,
      "stem": "A hop merchant's account assistant has an `issue_credit_note` tool. The security review sees this trace: request received; model emits `issue_credit_note(account=…, amount=…)`; tool executes and the credit note is raised; output filter inspects the generated text, finds nothing unsafe, and returns the response. The team presents the output filter as the system's guardrail. What is the correct assessment?",
      "options": [
        "The output filter is adequate but should be tuned more strictly for financial language.",
        "Add a second output classifier specialised for credit and refund language.",
        "Log every `issue_credit_note` call and review the log daily.",
        "The one control on this path sits downstream of the only irreversible step on it. Output screening judges text, not actions: this path needs input screening before the model call and a deterministic authorization check before `issue_credit_note` executes."
      ],
      "answer": 3,
      "explanation": "There are three control points on this path and only the last one is occupied. Output screening inspects generated text; by the time it runs, the credit note exists. A side-effecting tool needs authorization before it executes — a deterministic check of whether this caller may take this action in this context — and the unscreened request needs a gate on the way in. One filter at the end of the path is not a guarded path; it is a control placed downstream of the only irreversible step on it.\n\nA: tuning the filter improves how well it judges text. The financial action already happened, and no amount of tuning moves the control upstream of it.\n\nB: a second classifier at the same point inherits the same blind spot. Two controls in one position still leave two positions empty.\n\nC: logging is a detective control. It reconstructs what happened after the money moved; it never prevents it.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-8-62",
      "scenario": "",
      "domain": 7,
      "stem": "A brewery group's platform team has thirty engineers using Claude Code. Each set themselves up individually. Six months in, configurations have drifted: different project instruction files, different connected tools, different approval behaviour, and no way to improve any of it once for everyone. What should the architect establish?",
      "options": [
        "A shared team environment as the baseline every developer starts from: an agreed project-level configuration file, an agreed set of tools and connected servers, and an agreed permission posture — reviewable, versionable, and improvable once for everyone.",
        "Local autonomy with a quarterly survey, since developer setups are a matter of personal workflow.",
        "A mandatory weekly training session to bring the drifted configurations back together.",
        "An upgrade of every developer to the most capable tier, which removes most configuration differences."
      ],
      "answer": 0,
      "explanation": "A team environment is a shared configuration — a baseline every developer starts from rather than thirty personal setups: an agreed project-level instruction file, an agreed set of tools and connected servers, and an agreed permission posture. That baseline is something you can review, version, and improve once for everyone, which is the property thirty individual setups structurally cannot have.\n\nB: treating configuration as personal preference is how the drift happened. The cost lands later, when forty configurations have to be reconciled.\n\nC: training transfers knowledge; it does not create a shared artifact the team starts from, and the drift resumes the following week.\n\nD: a uniform model tier standardises one setting and leaves instructions, tools, and permissions as divergent as before, while raising spend.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-8-63",
      "scenario": "",
      "domain": 2,
      "stem": "A bell foundry is specifying three Claude steps: (1) classify an incoming enquiry into one of five standard categories; (2) extract founder, date and diameter from inscription photographs whose layout varies enormously; (3) determine whether a proposed retuning breaches a conservation covenant where three conditions interact. Which technique assignment is correct?",
      "options": [
        "Chain-of-thought on all three, since each involves domain judgement.",
        "Few-shot on all three, so each step has worked examples to anchor it.",
        "Zero-shot on all three, adding examples only if an eval shows a gap.",
        "Zero-shot for the classification, few-shot for the extraction, chain-of-thought for the covenant judgement — start with the lightest technique and climb only where the task's structure demands it."
      ],
      "answer": 3,
      "explanation": "The technique is chosen by the structure of the task, and the progression is deliberate because each step costs tokens and latency. A five-way classification into named categories is well specified and handled reliably without examples. Extraction from wildly varying inscription layouts is easier to show than to describe, which is what few-shot is for. A covenant judgement whose answer depends on three interacting conditions is where explicit step-by-step reasoning reduces the chance of skipping an interaction.\n\nA: pays for a reasoning pass on a classification and an extraction that do not need one, on every call.\n\nB: examples on the classification add tokens for no gain, and examples alone do not help the covenant case, where the risk is a skipped interaction rather than an unclear format.\n\nC: zero-shot on the extraction leaves the model to infer the output shape from wildly variable layouts, which is the case few-shot exists for.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-8-64",
      "scenario": "",
      "domain": 1,
      "stem": "A vanilla curing facility is designing a Claude system that reads grading notes and issues payment instructions to growers. Four requirements are on the table: (i) payments above a stated ceiling must never be issued without a named approver, 100% of the time; (ii) the grading note's free-text quality description must be interpreted into one of six grades; (iii) a payment instruction must be reconstructable for audit two years later; (iv) an ambiguous or contradictory grading note must reach a human grader. Where should each responsibility live?",
      "options": [
        "All four in the model, with a well-structured system prompt covering the ceiling, the grade definitions, the audit format, and the escalation criteria.",
        "(i) and (iii) in the model; (ii) and (iv) in application code, since interpretation and routing are both deterministic once the grade definitions are written down.",
        "All four in application code, with the model used only to produce a draft that code then validates against every requirement.",
        "(ii) in the model, which is what it is good at — interpreting language and choosing among well-described options; (i) in application code, because a rule that must hold 100% of the time cannot be a prompt instruction; (iii) in application code, because state persistence and auditability are deterministic guarantees; (iv) in the tool and schema layer, where an explicit \"ambiguous\" outcome and a review flag make the escalation representable rather than something the model must remember to do."
      ],
      "answer": 3,
      "explanation": "The organising question is where each responsibility belongs. The model is good at interpreting language and choosing among well-described options, which is what grading a free-text quality description is. Application code owns the deterministic guarantees: a payment ceiling that must hold every time, and state persistence and auditability that must survive two years. Tool and schema design shapes what the model can express — giving the extraction an explicit \"ambiguous\" outcome and a review flag makes escalation representable in the interface, rather than a behaviour the model has to remember to perform.\n\nA: putting a 100%-of-the-time rule and an audit guarantee into prose makes both probabilistic, which is the defining mistake this framing exists to prevent.\n\nB: this inverts the two halves: it puts the deterministic guarantees in the model and the language interpretation in code, which is the worst of both.\n\nC: routing everything through code with the model producing only a draft discards the one thing the model is genuinely better at, and code validating a free-text grade against six definitions is just a worse classifier.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-8-65",
      "scenario": "",
      "domain": 1,
      "stem": "A railway signalling maintainer's review pipeline has two components. The first is a fixed sequence: take the diff, run a style pass, run a security pass, produce a summary. The second decides which related files to read, in what order, and when it has enough context to judge a change. The team wants to standardise on one framework for both. What should the architect advise?",
      "options": [
        "Build both as agents; the fixed sequence is simply an agent with a tightly constrained prompt.",
        "Build both as prompt chains; the file-reading component is a chain whose steps are enumerated in advance.",
        "Keep them as what they are — the fixed sequence is a workflow, deterministic and separately testable; the file-reading component is agentic, because the number and order of steps depend on what it finds — and let the workflow invoke the agentic step where iteration is genuinely needed.",
        "Build both as workflows and cap the file-reading component at three predetermined lookups so its cost and behaviour are predictable."
      ],
      "answer": 2,
      "explanation": "The pattern follows the control flow the problem needs. A fixed sequence of passes is a workflow: deterministic, individually testable, predictable in cost. Deciding which file to read next depending on what the last one contained is agentic by definition. Standardising on either one costs you determinism where you had it or capability where you need it; the right structure is a workflow that invokes the agentic step where iteration is genuinely required.\n\nA: gives up testability and predictable cost on a path that has neither variance nor any need for it, in exchange for nothing.\n\nB: cannot be enumerated in advance. Which file matters next is a function of the previous read, which is precisely what a fixed chain cannot express.\n\nD: caps capability at an arbitrary depth, so deep dependency chains go silently unexamined and the review is confidently wrong on the changes that most need context.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-8-66",
      "scenario": "",
      "domain": 3,
      "stem": "A publishing group's rights index combines a dense index over prose summaries with a keyword index over contract identifiers. A query returns two ranked lists. How should they be combined?",
      "options": [
        "Take the top results from the dense list and append any keyword matches not already present.",
        "Use reciprocal rank fusion: score each result by its rank in each list so items that rank well in both rise to the top — the standard, low-tuning default for this decision.",
        "Average the raw similarity scores from each index and re-sort.",
        "Pass both lists to the model in full and let it decide which results matter."
      ],
      "answer": 1,
      "explanation": "When a hybrid index returns two ranked lists they have to be merged into one, and reciprocal rank fusion is the standard low-tuning way to do it: each result is scored by its rank in each list, so items ranking well in both rise. The architectural point is that combining dense and sparse results is a design decision with a known, defensible default rather than something to improvise.\n\nA: appending keyword matches after the dense results preserves neither ranking and systematically buries exact-identifier hits, which is the reason the sparse index exists.\n\nC: raw scores from a dense index and a keyword index are not on a common scale, so averaging them produces an ordering that means nothing.\n\nD: pushing both full lists into the prompt spends context on results the ranking should already have discarded, and it moves a solved ranking problem into the model's attention.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-8-67",
      "scenario": "",
      "domain": 3,
      "stem": "A grain elevator's contract-abstraction pipeline sends each contract to Claude with three extraction tools, one per contract family. The pipeline must always receive structured output — a prose answer breaks the downstream loader — but which of the three schemas fits depends on the contract, and the model is better at judging that than the routing code. Which configuration fits?",
      "options": [
        "Force a specific extraction tool on every request, choosing which by a keyword match on the contract text.",
        "Leave tool choice automatic and validate downstream, retrying with a forced tool when the response is prose.",
        "Forbid tool calls and require the schema through the response-format configuration, so exactly one shape is possible.",
        "Require that some tool be called, without naming which — the model must produce a structured call and still selects the schema that fits the contract."
      ],
      "answer": 3,
      "explanation": "Two requirements: output must always be structured, and the schema choice depends on judgement the model makes better than the routing code. Requiring that some tool be called without naming which satisfies both — a structured call is guaranteed, and the model still selects the fitting schema. This is the precise distinction between \"I need structured output\" and \"I need a specific first step\".\n\nA: forcing a named tool by keyword match moves the decision to the code, which the scenario states is worse at it. A keyword miss produces a confidently wrong schema.\n\nB: automatic choice with downstream validation and a forced retry works and pays a wasted call plus retry latency on every prose response, when the configuration can prevent prose entirely.\n\nC: forbidding tools and demanding the schema through response formatting fixes the shape to one schema. The requirement is three schemas, chosen by the model.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-8-68",
      "scenario": "",
      "domain": 2,
      "stem": "A herb drying and packing business runs a customer assistant that should adapt its explanation depth to the customer — a wholesale buyer asking about water activity wants a different answer than a home cook asking whether the oregano is still good. The current system prompt says: \"Adapt depth to the customer's demonstrated proficiency, increasing detail when their questions show domain familiarity.\" A new engineer proposes replacing this with forty explicit conditionals: if the customer mentions \"water activity\" assume expert; if they mention \"smells nice\" assume novice; and so on. What is the likely effect?",
      "options": [
        "It will make the behaviour worse. A general principle lets the model integrate many implicit signals — vocabulary, framing, the specificity of follow-ups, the level of error in their guesses — whereas a conditional list forces a shallow keyword match and misclassifies customers who phrase things atypically. Conditionals belong on safety triggers and policy bright lines, not on judgement.",
        "It will make the behaviour better and more auditable, because every classification decision now traces to a named rule.",
        "It will have no measurable effect; principles and conditionals compile to the same behaviour once the prompt is long enough.",
        "It will improve accuracy for expert customers but degrade it for novices, so the conditionals should be applied only above a confidence threshold."
      ],
      "answer": 0,
      "explanation": "This is the conditional explosion the guide warns about. A general principle lets the model integrate dozens of implicit signals at once — vocabulary, framing, the specificity of a follow-up, how wrong a customer's guess was — and adapt to a customer who does not fit any listed pattern. Forty keyword conditionals collapse that into a shallow lookup that misclassifies anyone who phrases things atypically, and it bloats the prompt in a way that reduces adherence overall. Reserve explicit conditionals for safety triggers and policy bright lines, where a deterministic response to a named condition is exactly what you want.\n\nB: auditability of a rule that fires is not the same as correctness of the classification. The traceable decisions will include the wrong ones.\n\nC: the two forms produce materially different behaviour; the guide's whole point is that the choice between them is a design decision, not a stylistic one.\n\nD: the failure is not confined to novices, and there is no confidence signal on which to gate a keyword match.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-8-69",
      "scenario": "",
      "domain": 3,
      "stem": "A patent-annuity service consolidated four assistants into one agent with eighteen tools spanning renewals, client billing, jurisdiction lookups and internal reporting. Since the change, the agent occasionally calls `generate_client_invoice` while answering a jurisdiction question, and `fetch_url` — intended for fee-schedule pages — has been used to retrieve arbitrary external content. Which two changes address this? (Choose TWO)",
      "options": [
        "Route each incoming request through a classifier that selects which of the four original assistants should handle it.",
        "Scope each agent's allowed tools to its own role plus a small, deliberate set of shared utilities, so a tool outside the role cannot be called at all.",
        "Replace the broad `fetch_url` tool with a constrained alternative — a `load_fee_schedule` tool that accepts a jurisdiction rather than an arbitrary address.",
        "Add a system-prompt instruction directing the agent to use only tools relevant to the current request.",
        "Move to a more capable model tier, which selects correctly across larger tool sets."
      ],
      "answer": [
        1,
        2
      ],
      "explanation": "Two independent axes, one per correct option. The authorization axis: an agent that can call the invoicing tool while answering a jurisdiction question should not have that tool in its configuration at all — scope each agent's allowed tools to its role plus a deliberate set of shared utilities, and the misuse becomes impossible rather than unlikely. The tool design axis: a broad `fetch_url` is an open capability wearing a narrow purpose; replacing it with a constrained tool that accepts a jurisdiction rather than an arbitrary address removes the capability while keeping the function. Consolidation also degrades selection accuracy as the surface grows, which the scoping fixes as a side effect.\n\nA: a routing classifier re-implements the boundary the configuration should express, adds a component to maintain, and leaves each agent still holding eighteen tools once routed.\n\nD: a prompt instruction to use only relevant tools is probabilistic guidance over a capability that remains present. Least privilege means removing the capability.\n\nE: a stronger tier selects better across large surfaces and does nothing about the fact that an agent answering a lookup question can raise an invoice.",
      "sources": []
    },
    {
      "id": "architect-professional-surajadsul-8-70",
      "scenario": "",
      "domain": 5,
      "stem": "A community fridge network uses Claude to triage volunteer-submitted food safety reports, routing the uncertain ones to a human coordinator for review. A fairness audit is commissioned. The system's overall accuracy is 93%. Which THREE observations would constitute genuine fairness findings that the audit must act on? (Choose THREE)",
      "options": [
        "Reports submitted in languages other than English are routed to human review at four times the rate of English reports, and the coordinator queue's backlog means those reports wait three days rather than three hours.",
        "The model's confidence scores are systematically lower on reports from newer sites, so those reports are reviewed more often — and because review catches errors, the corrected error rate for newer sites is lower than for established ones while the uncorrected model error rate is higher.",
        "Accuracy on reports from the network's three largest sites is 96% while accuracy on the smallest twenty sites is 81%, and the aggregate 93% conceals this.",
        "The model performs slightly better on reports submitted in the morning than in the evening, a 0.4 percentage point difference within the measured confidence interval.",
        "The proportion of reports routed to human review has risen from 9% to 11% over six months as report volume has grown."
      ],
      "answer": [
        0,
        1,
        2
      ],
      "explanation": "All three describe unequal treatment or unequal error burden by segment. A is a fairness finding in the routing, not the model: a group is routed to review at four times the rate and then waits an order of magnitude longer, so the safety mechanism is delivering materially worse service to non-English submitters. B is the subtler case — the corrected outcome looks better for newer sites, which conceals a model that is worse on them and a human review capacity that is silently absorbing the difference; if review capacity tightens, the harm appears immediately. C is the classic aggregate mask: a 15-point gap between the largest and smallest sites, invisible in the 93% headline, and falling on the sites least able to absorb a food safety miss.\n\nD: a 0.4 point difference within the confidence interval is noise, not a finding; treating it as one dilutes the audit and invites chasing artefacts.\n\nE: a review rate moving from 9% to 11% as volume grows is a capacity and calibration observation, not a fairness one; nothing in it identifies a segment being treated differently.",
      "sources": []
    }
  ]
};
