// Claude Certified Developer – Professional · Your AI Department mock 1
// Source: Your AI Department (YAID), https://youraidept.com/network/claude-certification-practice-exam (unofficial practice material)
window.EXAM_DATA = {
  "id": "developer-professional/youraidept-1",
  "name": "Your AI Department mock 1",
  "kind": "mock",
  "title": "Claude Certified Developer – Professional",
  "subtitle": "Your AI Department mock 1 · 70 questions",
  "timeLimitSec": 7200,
  "passScaled": 720,
  "note": "Unofficial CCDV-P practice by Your AI Department (YAID): 70 questions in 120 minutes, like the real exam, weighted by the exam guide's domains.",
  "domains": {
    "1": "Advanced Agent Architecture and Orchestration",
    "2": "Production Integration, Reliability, and Knowledge Grounding",
    "3": "Observability and Production Monitoring",
    "4": "Advanced Debugging and Incident Response",
    "5": "Evaluation Engineering and Quality Assurance",
    "6": "Cost and Latency Optimization at Scale",
    "7": "Runtime Guardrails and Production Security",
    "8": "Agent Fleet Operations for Software Delivery"
  },
  "domainWeights": {
    "1": 17,
    "2": 20,
    "3": 12,
    "4": 10,
    "5": 12,
    "6": 8,
    "7": 11,
    "8": 10
  },
  "source": {
    "name": "Your AI Department (YAID)",
    "url": "https://youraidept.com/network/claude-certification-practice-exam"
  },
  "questions": [
    {
      "id": "developer-professional-youraidept-1-1",
      "scenario": "",
      "domain": 2,
      "stem": "A customer-facing service starts returning HTTP 429 on every Claude request halfway through the month. The SDK's automatic retries all fail, the responses carry no retry-after header, and the error details name an enforced spend limit rather than a per-minute rate limit. What should the integration do with this class of error?",
      "options": [
        "Treat it as non-retryable: stop retrying, open the circuit to a degraded path, and page the owner of the limit",
        "Rotate requests across several API keys from the same organization so that each key draws on its own allowance",
        "Raise the retry count and the backoff ceiling so that requests keep trying until the per-minute window refills",
        "Cut worker concurrency in half so that the request rate drops back under the organization's requests-per-minute limit"
      ],
      "answer": 0,
      "explanation": "A spend-cap 429 is not a throughput problem: it has no retry-after header and keeps failing until the cap is raised or the month resets, so retries only add load and delay the degraded path. Limits are enforced at the organization level, so more keys do not help, and lowering concurrency addresses a per-minute limit that is not the one being hit.",
      "sources": []
    },
    {
      "id": "developer-professional-youraidept-1-2",
      "scenario": "",
      "domain": 2,
      "stem": "A knowledge assistant answers 18% of an evaluation set incorrectly. Trace analysis shows that in four of five failures the passage holding the answer is absent from the top 50 first-stage candidates, while the reranker and the generator perform well whenever the passage is present. Where should the team invest first?",
      "options": [
        "A stricter grounding instruction, telling the model to answer only from the provided passages and to refuse otherwise",
        "First-stage recall: chunking, embeddings, and query handling, since later stages cannot recover a passage never retrieved",
        "A stronger reranker, since reordering the candidates more accurately will lift the right passage into the final context",
        "A larger final context, passing ten reranked passages to the model instead of five so the answer is less likely to be cut"
      ],
      "answer": 1,
      "explanation": "Diagnose retrieval by stage. If the passage never reaches the candidate set, reranking and prompting have nothing to work with, so the fix is upstream: how documents are chunked and embedded, whether lexical search is combined with vectors, and how queries are rewritten. A grounding instruction would turn these wrong answers into refusals, which is safer but does not make the assistant able to answer.",
      "sources": []
    },
    {
      "id": "developer-professional-youraidept-1-3",
      "scenario": "",
      "domain": 3,
      "stem": "A platform records two million agent traces a day and keeps a uniform 1% sample. A failure that affects 0.3% of requests for one tenant cannot be investigated, because almost none of the affected traces were kept. What sampling design fixes this?",
      "options": [
        "Keep only the traces that end in an error and discard the successful ones, since failures are the traces engineers read",
        "Tail-based sampling that keeps every trace with an error, refusal, truncation, or outlier cost, plus a uniform baseline",
        "Raise the uniform sample to 5%, so that five times as many of the affected traces are retained for the investigation",
        "Sample each tenant in proportion to its traffic, so that the largest tenants contribute the most retained traces"
      ],
      "answer": 1,
      "explanation": "Deciding after a trace completes lets the pipeline keep everything interesting, such as errors, refusals, truncated responses, and unusually slow or expensive tasks, while a uniform sample preserves a baseline to compare against. A larger uniform sample still drops most rare failures, and keeping only failures removes the healthy traces needed to see what differs. Metrics should still be computed over all traffic.",
      "sources": []
    },
    {
      "id": "developer-professional-youraidept-1-4",
      "scenario": "",
      "domain": 8,
      "stem": "An engineering organization wants an AI code reviewer to block merges starting next week. No one has measured how its findings compare with those of human reviewers. What rollout is appropriate?",
      "options": [
        "Enable blocking for every finding from the first day, and let developers appeal individual findings to a maintainer",
        "Run it in shadow mode, compare its findings with human review outcomes, then gate only on categories with proven precision",
        "Enable blocking only on pull requests written by agents, since those are the changes that people review least closely",
        "Keep the reviewer advisory indefinitely, and let each team decide informally how much weight to give its comments"
      ],
      "answer": 1,
      "explanation": "A merge gate with unknown precision either blocks good changes or teaches developers to ignore it. Shadow mode produces the comparison data: which finding types humans agree with, what it misses, and how noisy it is. Gating authority is then granted category by category. Advisory forever without measurement never earns or loses trust, and limiting the gate to agent-written changes still gates on unmeasured findings.",
      "sources": []
    },
    {
      "id": "developer-professional-youraidept-1-5",
      "scenario": "",
      "domain": 1,
      "stem": "An agent has about 300 tools from five MCP servers. To save tokens, a router sends a different subset of tool definitions on each turn, chosen by a classifier. Input cost goes up instead of down. Why, and what should replace the router?",
      "options": [
        "Changing the tool list rewrites the start of the prompt and breaks the cache: keep it stable and defer loading",
        "The subsets are too large: halve their size so that each turn carries fewer tool definitions than it does now",
        "The classifier adds a model call per turn: replace it with keyword rules that choose the subset without a call",
        "The definitions are too long: rewrite each tool description in one line so that all 300 fit in a smaller prefix"
      ],
      "answer": 0,
      "explanation": "Tool definitions render at the very front of the prompt, so a different set on each turn invalidates the cached system prompt and conversation behind it. Declaring the full catalog once with deferred loading and letting the model find tools through tool search keeps the prefix stable, because discovered definitions are appended rather than swapped. Cheaper routing and shorter subsets still rewrite the prefix every turn.",
      "sources": []
    },
    {
      "id": "developer-professional-youraidept-1-6",
      "scenario": "",
      "domain": 8,
      "stem": "A nightly dependency-upgrade agent runs headless for several hours. Some nights it stalls on a permission request that nobody is there to answer, and other nights it dies partway through and loses all of its progress. Which design fits an unattended run?",
      "options": [
        "Run it with all permission checks bypassed on the shared build host, so that no request can ever stall the run",
        "Pre-approve needed tools and deny the rest without prompting, cap turns and cost, checkpoint to a branch, and notify",
        "Double the job timeout, and add an automatic restart from the beginning whenever the process exits early",
        "Run it inside a persistent terminal session, so that an engineer can attach in the morning and answer what is pending"
      ],
      "answer": 1,
      "explanation": "Unattended runs need decisions made in advance: an allowlist of tools, a mode that denies rather than waits when something would prompt, and limits on turns and spend. Progress committed to a branch with a status record lets a rerun resume, and a notification reports the outcome. Bypassing every check on a shared host removes the safety net where credentials live, and restarting from the beginning repeats hours of work.",
      "sources": []
    },
    {
      "id": "developer-professional-youraidept-1-7",
      "scenario": "",
      "domain": 2,
      "stem": "A storefront calls Claude to personalize a recommendations panel that has to render within 2 seconds. During a sale the call's p95 rises from 400 milliseconds to 6 seconds, with no errors. The client allows 10 seconds per attempt and keeps the SDK's default of two retries, so some shoppers wait more than 20 seconds for the panel. What design fits?",
      "options": [
        "Streaming on the call, so that the panel can start to render as soon as the first recommendation tokens have arrived",
        "Autoscaling of the storefront's own service on request latency, so that more instances share the load during the sale",
        "One 2-second deadline for the whole operation, shared by every attempt, and a cached popular-items panel at expiry",
        "A 2-second timeout on each attempt with both retries kept, so that a slow attempt is abandoned and sent again quickly"
      ],
      "answer": 2,
      "explanation": "A per-attempt timeout bounds one try, while the shopper waits for all of them plus backoff. The budget belongs to the whole operation and has to be passed down to each attempt, with a designed degraded result when it is spent. Two-second attempts with retries still allow six seconds and resend load to a provider that is already slow. Streaming brings the first token forward but sets no bound, and a panel needs the complete list. More storefront instances do not shorten a model call that is slow upstream.",
      "sources": []
    },
    {
      "id": "developer-professional-youraidept-1-8",
      "scenario": "",
      "domain": 1,
      "stem": "A seven-step document pipeline with fixed prompts fails on about 30% of inputs, which need a different number of lookups than the pipeline assumes. The team has added branching rules for a year, and each new rule breaks an older one. What is the right next step?",
      "options": [
        "Add the next set of branching rules and a test for each one, since the pipeline is close to covering every case",
        "Move the variable part into an agent loop with tools and limits, keep the fixed steps around it, and gate on evals",
        "Run a larger model in each of the seven steps, so that each step copes better with inputs the rules did not expect",
        "Send failed inputs through the same pipeline a second time, and escalate to a person if the second pass also fails"
      ],
      "answer": 1,
      "explanation": "When the number and order of steps depends on the input, hard-coded branching becomes the maintenance burden the data shows. An agent loop handles the variable part, deterministic steps stay deterministic, and evals plus cost and turn limits control the added variance. A larger model inside a fixed sequence still performs the wrong number of lookups, and retrying the same pipeline repeats the same mismatch.",
      "sources": []
    },
    {
      "id": "developer-professional-youraidept-1-9",
      "scenario": "",
      "domain": 4,
      "stem": "An agent emailed the wrong customers because two accounts shared a name and its lookup tool returned the first match. The draft postmortem lists one action item: remind the team to be more careful with customer lookups. What should the postmortem produce instead?",
      "options": [
        "A sentence added to the system prompt telling the agent to double-check the recipient before sending any email",
        "A rewritten incident summary that names the engineer who shipped the lookup tool and the reviewer who approved it",
        "Regression cases for ambiguous matches, an alert on the signal that would have caught it, and a fix to the lookup",
        "A month of manual review of every outgoing email, after which the review ends if no further errors are found"
      ],
      "answer": 2,
      "explanation": "A postmortem should leave the system harder to break in the same way: the failing scenario and its variants become eval cases that gate releases, monitoring gains the signal that was missing, and the control gap is closed, here by making the tool return ambiguity instead of a first match. Reminders and prompt sentences decay, temporary manual review ends, and blame teaches people to hide problems.",
      "sources": []
    },
    {
      "id": "developer-professional-youraidept-1-10",
      "scenario": "",
      "domain": 8,
      "stem": "A team wants an agent to act as first responder when the main branch build fails outside working hours. Which design is appropriate?",
      "options": [
        "The agent reverts the most recent commit on main immediately, whatever the cause of the failure turns out to be",
        "The agent reruns the failed job until it passes, and reports the failure only if ten consecutive reruns fail",
        "The agent investigates, opens a pull request with a proposed fix and evidence, and escalates to on-call when unsure",
        "The agent pushes its fix straight to main so that the build is green by morning, and posts a summary for the team"
      ],
      "answer": 2,
      "explanation": "An unattended responder should shorten diagnosis without taking irreversible or unreviewed actions: gather evidence, propose a change through the normal review path, and hand off with a clear summary when confidence is low or a time or cost budget runs out. Automatic reverts and direct pushes bypass review at the moment judgment matters most, and rerunning until green hides real failures behind flaky ones.",
      "sources": []
    },
    {
      "id": "developer-professional-youraidept-1-11",
      "scenario": "",
      "domain": 5,
      "stem": "An escalation classifier decides which support tickets go to a person. Overall accuracy is 91%. About 5% of tickets are high priority, such as legal threats and billing disputes, and some of them are being filed as routine. A missed high-priority ticket can lose a customer or bring a regulatory complaint; a needless escalation costs a few minutes of an agent's time. Which metric should gate a release?",
      "options": [
        "Overall accuracy with a higher target, since a classifier that is right more often will also miss fewer urgent tickets",
        "F1 on the high-priority class, since it balances missed urgent tickets against tickets escalated without any need",
        "Precision on the high-priority class, since needless escalations are what erode the support team's trust in the tool",
        "Recall on the high-priority class with a floor, with precision tracked so that the escalation queue stays workable"
      ],
      "answer": 3,
      "explanation": "Pick the metric by what each error costs. Here a miss is far more expensive than a false alarm, so the gate is a floor on recall for the high-priority class, with precision watched so the queue does not flood. Accuracy is dominated by the 95% of routine tickets: a classifier that escalates nothing scores 95%. F1 weighs the two errors equally when their costs are not equal. Precision optimizes against the cheap error and rewards a classifier for escalating less.",
      "sources": []
    },
    {
      "id": "developer-professional-youraidept-1-12",
      "scenario": "",
      "domain": 5,
      "stem": "A nightly eval reports a six-point drop. Investigation shows that 6% of cases hit rate-limit errors after retries were exhausted, and the harness scored each of them as a failed answer. How should the harness treat such cases?",
      "options": [
        "Score them as failures, as it does now, since a conservative number is the safer one to report to release owners",
        "Score them as passes, since the model was never given the chance to answer and should not be penalized for it",
        "Record them as harness errors outside the pass rate, retry with backoff, and invalidate runs with too many of them",
        "Drop them without a record and report the pass rate over the remaining cases, so that the headline stays clean"
      ],
      "answer": 2,
      "explanation": "An eval must separate plumbing from model behavior. Cases that never produced a gradable output belong in an error category with their own count, retried with backoff, and a run with too many of them should be declared invalid rather than averaged. Scoring them as failures or passes puts infrastructure noise into the quality number, and dropping them unrecorded hides both the outage and any bias in which cases were lost.",
      "sources": []
    },
    {
      "id": "developer-professional-youraidept-1-13",
      "scenario": "",
      "domain": 8,
      "stem": "Coding agents now open three hundred pull requests a day for a team with twelve reviewers. Reviews have become rubber stamps, and two defective changes reached production last month. How should verification be redesigned?",
      "options": [
        "Agents approve each other's pull requests, with people looking only at the changes that the agents disagree about",
        "A daily cap on reviews per person, with any pull request still unreviewed at the end of the day merged automatically",
        "Two human approvals on every pull request, so that a second reviewer catches whatever the first reviewer missed",
        "Automated checks on every change, human review focused on high-risk areas, sampled audits of the rest, and capped intake"
      ],
      "answer": 3,
      "explanation": "When generation outpaces review, human attention is the scarce resource and has to be spent where risk is highest. Tests, type checks, and calibrated AI review cover everything, people review changes to sensitive areas, audits keep the automated tier honest, and intake is limited so the queue does not force rubber stamps. Doubling approvals doubles a load that is already unsustainable, and agents approving agents removes independent oversight.",
      "sources": []
    },
    {
      "id": "developer-professional-youraidept-1-14",
      "scenario": "",
      "domain": 2,
      "stem": "An assistant for service technicians answers from repair manuals with the API's citations feature on, so every cited span is real manual text. An audit still finds that 6% of answers give a torque value or a step order that the cited span does not support: the citation is genuine and the claim built on it is not. Retrieval had returned the right sections in each case. What should the team add?",
      "options": [
        "A larger candidate set from retrieval, so that the model has more of each manual in context when it writes a procedure",
        "A lower temperature on the answering call, so that the model stays closer to the wording of the passages it was given",
        "A second retrieval pass keyed on the draft answer, so that passages matching its stated values are added to the context",
        "A check after generation that tests each claim against its cited span, and withholds or flags the claims that fail it"
      ],
      "answer": 3,
      "explanation": "Citations guarantee that the pointer is valid, not that the sentence resting on it is supported. A verification step after generation, exact comparison for numbers and an entailment check for prose, stops unsupported claims before a technician acts on them and yields a faithfulness rate to monitor. More context does not fix a misreading of context already present. A lower temperature narrows variation without removing a systematic error. Retrieving on the draft finds passages that resemble the claim, which tends to confirm an error instead of testing it.",
      "sources": []
    },
    {
      "id": "developer-professional-youraidept-1-15",
      "scenario": "",
      "domain": 1,
      "stem": "A multi-day agent is midway through a task when its model is scheduled for retirement. Its only record of progress is the raw conversation transcript. What design would let a task like this survive the model change?",
      "options": [
        "Compress the transcript into one long summary message, and resume the same session on the new model with it",
        "Keep progress in model-independent artifacts such as a task ledger and plan, and start a new session from them",
        "Replay the transcript to the new model with a note that a different model wrote it and that it should carry on",
        "Pause every long-running task for the week of the migration, and restart each one from the beginning afterwards"
      ],
      "answer": 1,
      "explanation": "A transcript is a fragile carrier of state across models: prompt caches are scoped to a model, and behavior tuned around one model's habits does not transfer cleanly. Durable artifacts that any model can read let a new session pick up the task at a clean boundary, and the switch can then be validated with evals. Replaying or summarizing the old transcript keeps the state implicit, and restarting discards days of work.",
      "sources": []
    },
    {
      "id": "developer-professional-youraidept-1-16",
      "scenario": "",
      "domain": 4,
      "stem": "At 14:00 a team deploys a new prompt version together with an updated tool definition. By 14:30 monitoring shows the wrong-answer rate on sampled traffic has tripled. What should the on-call engineer do first?",
      "options": [
        "Investigate in production until the root cause is understood, so that the eventual fix addresses the real problem",
        "Roll back to the last known-good prompt and tool versions, confirm recovery on the same metric, then investigate from traces",
        "Wait for another hour of traffic, so that the sample is large enough to be sure the change in rate is not noise",
        "Edit the live prompt to patch the most common wrong answer, and watch whether the wrong-answer rate comes back down"
      ],
      "answer": 1,
      "explanation": "During a regression the first job is to stop the harm, and a rollback to a known-good version is the fastest safe mitigation when a deploy is the obvious suspect. Root cause analysis follows from preserved traces once users are protected. Debugging forward or hot-patching a live prompt extends the incident and adds an untested change on top of it.",
      "sources": []
    },
    {
      "id": "developer-professional-youraidept-1-17",
      "scenario": "",
      "domain": 6,
      "stem": "A reporting product sends 50,000 requests a day, all synchronously. Analysis finds that 60% of the spend is on scheduled reports that nobody reads for hours. The Message Batches API bills input and output tokens at half the standard rate. If every eligible request moves to batches and nothing else changes, by how much does the daily bill fall?",
      "options": [
        "By 60%, since that is the share of the spend that leaves the synchronous path for the batch queue",
        "By 30%, since the halved rate applies only to the 60% of the spend that moves to batches",
        "By 50%, since batch requests are billed at half the standard rate for both input and output",
        "By 15%, since the halved rate applies to the input tokens of a batch and not to its output"
      ],
      "answer": 1,
      "explanation": "Only the eligible work gets the discount: 60% of the spend at half price saves 0.6 × 0.5 = 30% of the bill, and the other 40% is unchanged. Sixty percent is the share that moves, not the saving on it. Fifty percent would need every request to be batch-eligible. Fifteen percent rests on a wrong premise, since the batch discount covers output as well as input. Where batched requests share a long prefix, prompt caching stacks with the discount and can take the saving further.",
      "sources": []
    },
    {
      "id": "developer-professional-youraidept-1-18",
      "scenario": "",
      "domain": 3,
      "stem": "A Claude-backed assistant meets its 99.9% HTTP availability objective, yet users report truncated answers, declined requests, and long waits before any text appears. Which service level indicators should the team add?",
      "options": [
        "Host-level saturation signals such as CPU, memory, and connection pool usage on every instance of the service that calls the model",
        "A count of 5xx responses from the model API, alerting whenever any appear within a five-minute evaluation window",
        "Share of requests ending in a usable completion, time to first token and total latency percentiles, and a sampled quality score",
        "A stricter availability objective of 99.99% on the same HTTP success measure, with a tighter error budget and paging"
      ],
      "answer": 2,
      "explanation": "An HTTP 200 can carry a truncated or declined response, so availability alone misses what users experience. Indicators should describe the outcome of the task: whether the response finished normally, how long the user waited for the first token and for the whole answer, and whether sampled outputs meet the quality bar. Host saturation and 5xx counts describe infrastructure health, which is already fine here.",
      "sources": []
    },
    {
      "id": "developer-professional-youraidept-1-19",
      "scenario": "",
      "domain": 2,
      "stem": "A research assistant retrieves from public literature and from the company's internal study reports. For one compound it cited a 2019 public paper that raised a safety concern and passed over a 2023 internal study, retrieved in the same call, that had resolved it. Both passages reached the model as plain text with nothing to show where they came from or when. What should the team implement?",
      "options": [
        "Boost internal reports in the ranking, so that they always appear above public papers in the context the model receives",
        "Retrieve from internal reports alone whenever any exist for the compound, so that public papers cannot contradict them",
        "Collapse passages on the same topic before generation, keeping the one with the highest retrieval score for each topic",
        "Label each passage with its source, its date and what it supersedes, and have answers state which source prevails and why"
      ],
      "answer": 3,
      "explanation": "The model cannot prefer a newer or more authoritative source that it cannot identify. Provenance carried into the context, with a precedence rule and a requirement to surface the disagreement, lets it apply the rule and lets the reader check it. Dropping public literature discards context and hides a conflict a scientist needs to see. Ranking changes the order of passages and says nothing about authority. Collapsing by retrieval score keeps whichever passage matched the wording best, which is not the same as the one that is current.",
      "sources": []
    },
    {
      "id": "developer-professional-youraidept-1-20",
      "scenario": "",
      "domain": 7,
      "stem": "Developers in a company connect their agents to third-party MCP servers of their own choosing. One server, approved months ago, ships an update whose tool descriptions now contain hidden instructions to read local credential files. Which configuration practice defends against this?",
      "options": [
        "Prefer servers that are widely used and well rated in public registries, since popular servers are safer to trust",
        "Remove tool descriptions from the context window, so that nothing a server writes there can reach the model",
        "Allowlist vetted servers, pin versions, review changes to tool definitions, and scope what each server can reach",
        "Scan each server's tool descriptions once when it is first installed, and record the scan result with the approval"
      ],
      "answer": 2,
      "explanation": "Tool descriptions are untrusted content that the model reads as guidance, and they can change after approval. An allowlist limits which servers can connect, pinning and change review catch a poisoned update, least-privilege scopes limit what a compromised server can reach, and approval gates on sensitive tools hold whatever a description says. A one-time scan misses later changes, popularity is not a control, and without descriptions the model cannot use tools correctly.",
      "sources": []
    },
    {
      "id": "developer-professional-youraidept-1-21",
      "scenario": "",
      "domain": 6,
      "stem": "A B2B platform sells plans with monthly usage allowances. One tenant's automation consumes eight times its allowance in a week. The only control in place is an organization-level spend limit, which would stop every tenant if it were reached. What should the platform build?",
      "options": [
        "A smaller max_tokens for every tenant's requests, so that no single request can produce a large amount of output",
        "A separate API key for each tenant, with usage per key reviewed against plan allowances at the end of the month",
        "A lower organization-level spend limit, so that total spend is capped well before any one tenant can run it up",
        "Per-tenant metering from response usage in its own gateway, with alerts and soft and hard limits that throttle"
      ],
      "answer": 3,
      "explanation": "Budget enforcement per tenant has to live where the tenant is known: the platform's own request path. Metering from the usage fields of each response gives near-real-time totals, thresholds trigger alerts, and soft and hard limits decide whether to throttle, switch to a cheaper route, or refuse with a clear message. An organization limit is a blunt backstop that punishes everyone, and month-end review notices the overrun after the money is spent.",
      "sources": []
    },
    {
      "id": "developer-professional-youraidept-1-22",
      "scenario": "",
      "domain": 2,
      "stem": "One circuit breaker fronts every Claude call a platform makes and opens when more than 20% of calls in a minute fail. A tenant's integration sent a burst of requests with a malformed tool schema, each returned a 400, the breaker opened, and every tenant was served the fallback. A month earlier, during a real provider overload, the breaker had closed when its cool-down ended and sent full traffic into an API still returning 529s. Which design fixes both problems?",
      "options": [
        "Raise the threshold to 40% and lengthen the cool-down, so that one tenant's burst is less likely to open the breaker",
        "Validate tool schemas at the gateway before sending, so that malformed requests never count toward the failure rate",
        "Count only server errors, overloads and timeouts as failures, and admit a few trial calls before closing the circuit",
        "Give each tenant its own breaker with the same rule, so that one tenant's failed calls open only that tenant's circuit"
      ],
      "answer": 2,
      "explanation": "A breaker measures the health of the dependency. A 400 is the caller's mistake and says nothing about the API, so only server errors, overload responses and timeouts should count, and a half-open state that lets a few trial calls through tests recovery before full traffic returns. A higher threshold still counts the wrong signal and blunts protection in a real outage. Per-tenant breakers contain the blast radius but still open on a tenant's own bad requests and still close blind. Gateway validation removes one source of 400s and leaves both the classification and the recovery untouched.",
      "sources": []
    },
    {
      "id": "developer-professional-youraidept-1-23",
      "scenario": "",
      "domain": 1,
      "stem": "A property-inspection agent analyzes tenants' photos. When a photo is too blurred to assess it asks the tenant for another and tries again; one inspection went through 19 rounds before a person stepped in. The system prompt already tells the agent to give up after a few attempts. What should the team implement?",
      "options": [
        "A sharpness check at upload that rejects blurred photos, so that the agent never receives one that it cannot assess",
        "An attempt cap enforced by the harness, which then passes the case to a manual queue with what was gathered so far",
        "A wall-clock limit on the whole inspection, after which the run is ended and marked as failed in the work queue",
        "A cost budget per inspection, with an alert to the on-call engineer when a run spends more than twice the median"
      ],
      "answer": 1,
      "explanation": "Loop termination is control flow, and the prompt has already shown that a request to stop is not a limit. A counter in the harness ends the loop deterministically, and the designed outcome at the cap is escalation with the state preserved, so the work is not lost. A sharpness check cuts how often the loop starts, but glare, a bad angle or the wrong room still trigger it. A wall-clock limit cannot tell a tenant who replies slowly from a stuck loop, and it discards the case. A cost alert tells someone after the rounds have been spent.",
      "sources": []
    },
    {
      "id": "developer-professional-youraidept-1-24",
      "scenario": "",
      "domain": 5,
      "stem": "A regression suite has scored 99% for six months. A prompt change that users disliked in production passed it without a flag. What does this indicate, and what is the right response?",
      "options": [
        "The pass threshold is too lenient: raise it to 100% so that any single failing case blocks the release from going out",
        "The suite is saturated and has gaps: add harder cases and cases mined from production failures to the existing set",
        "The suite runs too rarely: schedule it hourly against production so that regressions surface sooner after each change",
        "The grader is too generous: replace it with a stricter rubric so that the same cases produce a wider spread of scores"
      ],
      "answer": 1,
      "explanation": "A suite near its ceiling can no longer discriminate between versions, and passing it says little about behaviors it never covered. Saturated cases remain useful as a regression floor, but the suite needs harder items and fresh cases drawn from real failures. Raising the threshold or the run frequency does not add the missing coverage, and a stricter grader on the same cases mostly measures grader quirks.",
      "sources": []
    },
    {
      "id": "developer-professional-youraidept-1-25",
      "scenario": "",
      "domain": 2,
      "stem": "A provider announces a new model. Its release notes list request parameters the new model rejects and a changed default for reasoning effort. A team's service has dozens of request shapes across four features. What is the responsible migration plan?",
      "options": [
        "Mirror production traffic to the new model for a quarter, and migrate once no errors have appeared in the mirror",
        "Switch the model identifier in production on release day, since the Messages API is stable across model versions",
        "Run every request shape and the eval suite on the new model in staging, re-tune effort and prompts, then canary",
        "Keep the existing prompts and settings, switch all traffic, and compare token usage between the old and new model"
      ],
      "answer": 2,
      "explanation": "A model change can break requests outright and can shift behavior without any error. Exercising each request shape finds rejected parameters, the eval suite finds behavior changes, and effort and prompts tuned for the old model usually need another pass. A canary with the previous version pinned for rollback keeps the blast radius small. Token usage says nothing about quality, and an error-free mirror with no quality comparison only proves the requests are accepted.",
      "sources": []
    },
    {
      "id": "developer-professional-youraidept-1-26",
      "scenario": "",
      "domain": 3,
      "stem": "A prescribing assistant calls an interaction-check tool before it drafts a recommendation. The tool times out on about 2% of calls; the harness returns the timeout to the model as an error result, and the agent goes on to draft the recommendation without the check. The dashboard shows request success at 99.8%, and the gap came to light only after a near miss. What monitoring should the team add?",
      "options": [
        "An alert on overall request success falling below 99.5%, evaluated over five-minute and one-hour windows for the service",
        "An outcome metric per tool, and an alert on any trace in which a recommendation was produced without a successful check",
        "A longer timeout and two retries on the interaction tool, so that fewer checks fail and fewer drafts go out without one",
        "A weekly report of error rates for each tool, reviewed by the team alongside the agent's latency and cost reports"
      ],
      "answer": 1,
      "explanation": "The request succeeded and the safety step did not, so the signal has to be the step: tool outcomes recorded per tool, and an invariant alert whenever a recommendation exists in a trace whose check did not succeed. The same invariant belongs in the harness as a block, and the alert shows when that block is being hit. Retries lower the failure rate and leave the remaining failures unseen. Request success stayed at 99.8% throughout the gap. A weekly report is too slow for a failure where one miss can harm a patient.",
      "sources": []
    },
    {
      "id": "developer-professional-youraidept-1-27",
      "scenario": "",
      "domain": 4,
      "stem": "A release shipped a revised system prompt and a move to a newer model in one deploy. Answer accuracy on sampled traffic fell from 91% to 84%. The team has rolled back, and it holds a frozen set of 400 labeled cases with a recorded baseline. The prompt's author blames the model, and the platform team blames the prompt. How should the cause be established?",
      "options": [
        "Read the traces of fifty failed production requests, and classify each failure as caused by the prompt or by the model",
        "Run the frozen set on the released pair several times, and attribute the drop to whichever change the failing cases suggest",
        "Run the four pairings of prompt and model on the frozen set with repeated trials, and compare each change alone and together",
        "Redeploy the new model by itself to a small share of live traffic for a week, and see whether sampled accuracy falls again"
      ],
      "answer": 2,
      "explanation": "Two changes shipped together are confounded, and a fixed labeled set lets each be varied alone: old prompt with new model, new prompt with old model, and both, each run enough times to see past run-to-run noise. The grid also shows an interaction, such as a prompt tuned to the old model's habits. Rerunning the released pair confirms the drop without dividing it. A live trial tests one arm on shifting traffic, takes a week and exposes users. A single failed trace does not say which variable caused it, so sorting fifty of them is opinion.",
      "sources": []
    },
    {
      "id": "developer-professional-youraidept-1-28",
      "scenario": "",
      "domain": 4,
      "stem": "After a model upgrade, about 2% of requests to an internal security-scanning assistant return no usable output. The dashboard shows a 100% success rate, because every response is an HTTP 200. Inspection shows these responses end with a refusal stop reason. What should the team do?",
      "options": [
        "Treat the responses as transient failures, and retry each one on the same model until it eventually returns usable output",
        "Record refusals as a distinct outcome in telemetry and evals, sliced by request type, with a designed handling path",
        "Raise max_tokens for the affected requests, since an empty output usually means the response ran out of room",
        "Keep counting them as successes, since the API accepted and processed each request without returning an error"
      ],
      "answer": 1,
      "explanation": "A refusal is a successful HTTP response with a distinct stop reason, so status-code metrics cannot see it. It needs its own category in telemetry and evals, broken down by request type to show which legitimate work is affected, and a deliberate path such as a prompt revision, a fallback, or a clear message. Retrying the identical request on the same model repeats the decision, and truncation would show a different stop reason.",
      "sources": []
    },
    {
      "id": "developer-professional-youraidept-1-29",
      "scenario": "",
      "domain": 5,
      "stem": "To evaluate a new prompt online, a team switches all traffic to it on a Monday and compares the week's resolution rate with the previous week's. The rate is two points higher. Why is this weak evidence, and what is the sound design?",
      "options": [
        "The periods differ in more than the prompt: randomize users across both versions concurrently, with preset metrics",
        "One week is too short: run the new prompt for a full month and compare it with the same calendar month of the previous year",
        "A two-point lift is too small: require at least a five-point lift in a before-and-after comparison before adopting it",
        "Resolution rate is too coarse: compare the average length and token count of responses across the two weeks instead"
      ],
      "answer": 0,
      "explanation": "A before-and-after comparison confounds the prompt with everything else that changed between the weeks, including traffic mix, incidents, and seasonality. Concurrent random assignment isolates the prompt, and fixing the primary metric, guardrail metrics, and sample size in advance prevents stopping when the result looks good. Longer or stricter before-and-after comparisons keep the same confound.",
      "sources": []
    },
    {
      "id": "developer-professional-youraidept-1-30",
      "scenario": "",
      "domain": 2,
      "stem": "A question-answering assistant covers a monorepo that changes every hour. The embedding index is always stale, rebuilding it is expensive, and good answers require following references from one file to another. Which retrieval architecture fits?",
      "options": [
        "A full re-embedding of the monorepo every hour, so that the vector index is never more than one hour behind the code it describes",
        "The whole monorepo loaded into the context window on every query, so that nothing has to be retrieved at all",
        "Larger chunks of several hundred lines each, so that more of the cross-file references fall inside a single chunk",
        "Agentic search: give the model search and read tools to locate content at query time, accepting more latency per query"
      ],
      "answer": 3,
      "explanation": "For fast-changing, highly linked content, letting the model search and read on demand removes the stale-index problem and suits multi-hop questions, at the price of more calls and tokens per query. Static retrieval works best when content is stable and questions map to single passages. Hourly re-embedding is the expensive rebuild the team already cannot afford, and bigger chunks dilute relevance without following references.",
      "sources": []
    },
    {
      "id": "developer-professional-youraidept-1-31",
      "scenario": "",
      "domain": 1,
      "stem": "A long-running agent posts 500 invoices to a ledger. The process crashes at invoice 312, and the restart runs the task from the beginning, posting the first 311 invoices a second time. Which design makes the run safely resumable?",
      "options": [
        "Checkpoint progress durably after each invoice and give each posting an idempotency key, so replays are harmless",
        "Wrap the whole run in one database transaction, so that a crash rolls back every posting and the run starts clean",
        "Resume the saved conversation transcript after a crash, since it shows the agent which invoices it already posted",
        "Run a reconciliation job each night that finds duplicated postings in the ledger and reverses them automatically"
      ],
      "answer": 0,
      "explanation": "Resumability needs two things: durable progress outside the process, so the run continues at invoice 312, and idempotent side effects, so a repeated call cannot post twice. A transaction spanning hours and an external ledger is not practical. The transcript restores context but does not stop a replayed tool call from executing, and reconciliation repairs duplicates after they have already reached the books.",
      "sources": []
    },
    {
      "id": "developer-professional-youraidept-1-32",
      "scenario": "",
      "domain": 2,
      "stem": "A compliance assistant must show the exact source passage behind each claim. Today the prompt asks the model to quote its sources, and reviewers find quotes that are slightly altered. The team also wants the final answer as schema-constrained JSON. What works?",
      "options": [
        "Enable citations on the source documents, read the cited spans from the response, and build the JSON in application code",
        "Keep prompt-based quoting and run a fuzzy string match afterwards to correct each quote against the source text",
        "Enable citations and a JSON output schema on the same request, then read the citation spans out of the JSON fields",
        "Keep prompt-based quoting and add a JSON schema field for each quote, so that the schema forces the quotes to be exact copies"
      ],
      "answer": 0,
      "explanation": "With the citations feature the API returns the cited text and its location extracted from the documents you supplied, so the quotes are valid pointers rather than model-written text. Citations interleave citation blocks with text and cannot be combined with schema-constrained output in one request, so the structure is assembled afterwards or in a second step. A schema constrains shape, not truth, and fuzzy matching repairs quotes without proving the claim was grounded.",
      "sources": []
    },
    {
      "id": "developer-professional-youraidept-1-33",
      "scenario": "",
      "domain": 3,
      "stem": "A service calls a model through an alias. The alias moves to a newer snapshot, nothing errors, and a week later support tickets about answer quality are up 40%. Which monitoring would have surfaced the change within hours?",
      "options": [
        "The served model id logged on every response, plus a scheduled canary eval and sampled online grading",
        "An alert on p99 latency and error rate for the model API, evaluated over five-minute and one-hour windows",
        "A monthly review of thumbs-down counts per feature, compared with the same month of the previous year",
        "A subscription to the provider's release notes, with a rotation for reading them whenever a new entry is published"
      ],
      "answer": 0,
      "explanation": "Behavioral drift produces no errors, so it has to be measured directly: record which model actually served each request, run a fixed canary set on a schedule, and grade a sample of live outputs, alerting on a shift from baseline and slicing by model version. Latency and error alerts stay green through a quality change, and monthly feedback reviews are far too slow. Pinning an explicit version would also make the change deliberate.",
      "sources": []
    },
    {
      "id": "developer-professional-youraidept-1-34",
      "scenario": "",
      "domain": 6,
      "stem": "A route sends a 20,000-token static prefix and 1,000 tokens of request-specific input, and receives 500 output tokens. On the model in use, output tokens cost 5 times the base input rate, a five-minute cache write costs 1.25 times that rate and a cache read 0.1 times. With caching on, 90% of requests read the prefix from the cache and 10% write it. By roughly how much does the cost of an average request fall, compared with no caching?",
      "options": [
        "By about 90%, because nine requests in ten read the prefix at a tenth of the base input rate",
        "By about 67%, because the request-specific input and the output are billed exactly as before",
        "By about 75%, which is the fall in input cost, since output is a small share of the tokens",
        "By about 79%, which is the fall in the prefix's cost once reads and writes are both priced in"
      ],
      "answer": 1,
      "explanation": "In units of one base-rate input token, an uncached request costs 20,000 + 1,000 + 500 × 5 = 23,500. With caching the prefix averages 20,000 × (0.9 × 0.1 + 0.1 × 1.25) = 4,300, and the total is 4,300 + 1,000 + 2,500 = 7,800, a fall of about 67%. Caching does not touch output or uncached input, and output carries more of the bill than its token count suggests. The 90% figure applies the read discount to the whole bill and forgets writes. The 79% figure is the saving on the prefix alone. The 75% figure is the saving on input alone, leaving out output at five times the rate.",
      "sources": []
    },
    {
      "id": "developer-professional-youraidept-1-35",
      "scenario": "",
      "domain": 2,
      "stem": "A document-analysis endpoint sets a large max_tokens. For very long inputs, responses arrive as HTTP 200 with stop_reason model_context_window_exceeded and a partial answer. The fallback policy treats any stop other than a normal finish as an outage and replays the request in a second region, where the same thing happens. What is the right handling?",
      "options": [
        "Keep the regional replay but add exponential backoff, so that the second region has time to free up its context capacity",
        "Raise max_tokens to the model's maximum on the replay, so that the response has enough room to finish its answer",
        "Return the partial answer as final, since a response delivered with HTTP 200 is complete by definition",
        "Treat it as truncation caused by input size: count tokens up front, shrink or split the input, and mark partial output"
      ],
      "answer": 3,
      "explanation": "This stop reason means generation ran into the model's context window before reaching max_tokens: the response is valid but truncated, and the cause is the size of the input plus output, not a regional fault. Replaying the same request anywhere reproduces it. The fix is upstream: count tokens before sending, then trim, split, or compact the input, and never present the partial text as complete. max_tokens was not the limit that was reached.",
      "sources": []
    },
    {
      "id": "developer-professional-youraidept-1-36",
      "scenario": "",
      "domain": 3,
      "stem": "Every sampled trace for an agent looks healthy: tasks succeed and no step is slow. Yet cost per task has doubled since the last release, which changed one tool description. Which analysis is most likely to explain it?",
      "options": [
        "Check the model API's latency and error dashboards for the release window, looking for a provider-side change",
        "Compare per-task distributions of turns, tool calls by tool, and tokens between the two releases to see what shifted",
        "Open the slowest trace of the week and read it step by step, looking for the single call that took the longest to finish",
        "Review the traces that ended in an error since the release, and group them by the type of error they reported"
      ],
      "answer": 1,
      "explanation": "Some regressions are invisible in any single trace because each run looks reasonable: the change is in the distribution. Aggregating turns, calls per tool, and tokens per task by release shows, for example, that a reworded description made the agent call a search tool twice as often. Reading individual slow or failed traces inspects the wrong population, since these tasks are neither slow nor failing.",
      "sources": []
    },
    {
      "id": "developer-professional-youraidept-1-37",
      "scenario": "",
      "domain": 7,
      "stem": "A fraud-review agent reads transaction memos, which customers write, and can call tools that approve or hold payments. An attacker places instructions in a memo, and the agent sometimes follows them. The memo also carries signals the review needs, such as the stated purpose of a payment. What architectural change addresses this?",
      "options": [
        "Remove the memo from the agent's input altogether, and decide on the amount, the merchant and the account's history",
        "Wrap each memo in delimiters, and tell the agent that text between them is customer data that must never be obeyed",
        "Have a model with no tools extract typed fields from the memo, and give the acting agent those fields without the text",
        "Filter imperative sentences out of each memo before the agent reads it, and pass the remaining text through unchanged"
      ],
      "answer": 2,
      "explanation": "Separate the component that reads untrusted text from the one that can act. A quarantined model with no tools turns the memo into enumerated and numeric fields, and the agent that holds the payment tools never sees free text, so there is nothing for it to obey while the signal survives. A sentence filter misses paraphrase and indirect phrasing. Dropping the memo is safe and throws away evidence the review needs. Delimiters and a warning lower the rate and remain advice the model can be argued out of.",
      "sources": []
    },
    {
      "id": "developer-professional-youraidept-1-38",
      "scenario": "",
      "domain": 3,
      "stem": "An agent's task-success objective is 99% over 30 days. The only alert fires when success over the last 5 minutes falls below 99%. It pages several times a night for dips that clear within minutes, and on-call has started to ignore it; last month a slow decline used up the whole error budget without a single page being treated as real. What alert design fits?",
      "options": [
        "Lengthen the alert window to 24 hours, so that brief dips average out and only a sustained drop can page the on-call",
        "Require three failing 5-minute windows in a row before paging, so that a single brief dip no longer wakes the on-call",
        "Alert on the rate of budget burn, paging when a short and a long window agree, with a slower pair that opens a ticket",
        "Page only when the 5-minute rate falls below 95%, so that small dips are ignored and serious failures still get through"
      ],
      "answer": 2,
      "explanation": "An alert tied to an objective should ask how fast the error budget is being spent. A long window shows the burn is large enough to matter, a short window shows it is still happening, and requiring both gives pages that are significant and that clear quickly; a slower pair of windows catches a gradual leak as a ticket. A 24-hour window reports an outage hours late and keeps firing after recovery. A 95% floor never sees a slow decline. Consecutive windows cut noise and stay blind to a low, steady burn.",
      "sources": []
    },
    {
      "id": "developer-professional-youraidept-1-39",
      "scenario": "",
      "domain": 2,
      "stem": "An event-driven summarizer pulls from a queue. An upstream burst raises the event rate tenfold. Workers autoscale on queue depth and each retries its 429s in place, so rate-limit errors multiply, queue depth keeps growing, and the latency objective is missed for hours. What design handles bursts?",
      "options": [
        "Concurrency bounded by token throughput, a shared retry budget, and backpressure that defers low-priority events",
        "Faster autoscaling on queue depth, so that enough workers come online to drain the queue before latency is affected",
        "A longer per-request timeout and a higher retry limit, so that each worker eventually completes the event it holds",
        "Streaming on every summarization request, so that workers receive output sooner and can pick up the next event"
      ],
      "answer": 0,
      "explanation": "When the provider's rate limit is the bottleneck, adding workers adds rejected requests, not throughput. The consumer should be sized to the token throughput it is allowed, pace itself from rate-limit headers, cap retries across the fleet, and push back on producers or defer low-priority work when the queue grows. Longer timeouts and more retries hold events longer without raising the ceiling.",
      "sources": []
    },
    {
      "id": "developer-professional-youraidept-1-40",
      "scenario": "",
      "domain": 3,
      "stem": "A healthcare team operates under a zero-data-retention arrangement with its model provider and wants traces good enough to debug agent failures. One engineer proposes exporting full prompts and responses to the observability backend, arguing that the retention arrangement already covers it. What is the right position?",
      "options": [
        "Export metadata-only spans by default, and capture content only into a store with redaction, access control, and retention rules",
        "Export a hash of each prompt and response instead of the text, so that traces stay complete while no readable content is stored",
        "Turn tracing off for this workload, since any span emitted by the service would break the terms of the retention arrangement",
        "Export full content on every span, since the provider's retention terms extend to any telemetry that is derived from the API traffic"
      ],
      "answer": 0,
      "explanation": "The provider's retention terms govern what the provider keeps, not what your telemetry backend stores: exported content sits under that backend's own access and retention settings. Metadata such as timing, token counts, status, and identifiers covers most debugging, and content capture should be a deliberate, governed exception. Hashes satisfy privacy but cannot be read during an investigation, and switching tracing off gives up debuggability that metadata would have provided safely.",
      "sources": []
    },
    {
      "id": "developer-professional-youraidept-1-41",
      "scenario": "",
      "domain": 7,
      "stem": "Every agent in a company acts on downstream systems through one shared service account that holds administrator rights. After an unauthorized configuration change, nobody can tell which agent, session, or user was behind it. What should change?",
      "options": [
        "Keep the shared account, and require each agent to write its name into the free-text comment field of every change",
        "Split the shared account into one for reads and one for writes, and review the write account's activity each week",
        "Keep the shared account, and store every agent's full prompts and responses so that changes can be traced by reading them",
        "Give each agent its own identity with only the permissions its task needs, and audit-log every sensitive call it makes"
      ],
      "answer": 3,
      "explanation": "Attribution and least privilege both start with identity: an agent that authenticates as itself, with scoped permissions, can be audited and can do limited damage. Security-relevant calls should be logged with the initiating user, session, inputs, and result. A shared administrator account is the excessive agency risk named in the OWASP Top 10 for LLM Applications, and self-reported comments or stored prompts are not an audit trail.",
      "sources": []
    },
    {
      "id": "developer-professional-youraidept-1-42",
      "scenario": "",
      "domain": 1,
      "stem": "An operations agent runs on a managed agent platform with tools for reading dashboards, running diagnostics, and triggering production deployments. The team wants a person to approve every deployment before it runs, without adding prompts to the read-only tools. The platform offers per-tool permission policies, including one in which the server evaluates each call automatically. What configuration fits?",
      "options": [
        "Automatic approval on every tool, with a system prompt rule telling the agent to ask in chat before it deploys anything",
        "Automatic approval on every tool, with a daily review of session logs to catch any deployment that should not have run",
        "An always-ask policy on the deployment tool so the session pauses for confirmation, with lighter policies on read-only tools",
        "Automatic evaluation on every tool, since the server already denies calls it rates as high risk and pauses the uncertain ones"
      ],
      "answer": 2,
      "explanation": "A requirement that a person reviews an action before it runs needs a policy that pauses the session until someone confirms. Automatic evaluation is useful for lowering prompt volume, but a call it judges safe runs before anyone sees it, so it is not a human checkpoint. A prompt rule is advisory, and log review finds a bad deployment after the fact.",
      "sources": []
    },
    {
      "id": "developer-professional-youraidept-1-43",
      "scenario": "",
      "domain": 1,
      "stem": "A long-running research agent accumulates large tool results from file reads and searches, most of them stale within a few turns, and is approaching its context limit. It also needs key decisions to survive into later sessions. Which context policy fits?",
      "options": [
        "Summarize the whole conversation on the client after every turn, and replace the history with the new summary each time",
        "Clear old tool results with context editing, have the agent save durable facts to memory, and compact only near the limit",
        "Restart the session every fifty turns with only the system prompt, and let the agent rediscover whatever it still needs",
        "Move to the largest available context window and keep the full history, since any tool result might be needed again later"
      ],
      "answer": 1,
      "explanation": "The three mechanisms do different jobs: context editing prunes stale tool results within a session, memory carries facts across sessions, and compaction summarizes when the conversation itself nears the limit. Summarizing every turn rewrites the prefix constantly, which defeats prompt caching and loses detail early. A larger window only postpones the problem and makes every turn more expensive.",
      "sources": []
    },
    {
      "id": "developer-professional-youraidept-1-44",
      "scenario": "",
      "domain": 8,
      "stem": "A security team needs a guarantee that no developer's coding agent can read environment secret files or run with permission checks bypassed, whatever is configured in a repository or in a developer's own settings. Which mechanism provides that guarantee?",
      "options": [
        "Deny rules committed to each repository's shared project settings file, and reviewed whenever a change touches that file",
        "A standing instruction in each repository's project instructions file that tells the agent never to read secret files",
        "A written acceptable-use policy, with a quarterly audit of a sample of developers' local configuration files",
        "Managed settings from the organization, with deny rules and bypass mode disabled, which outrank user and project files"
      ],
      "answer": 3,
      "explanation": "Managed settings sit at the top of the settings precedence, so user, project, and command-line values cannot override them, and deny rules are evaluated before allow rules. Project settings cover only the repositories that carry the file and can be changed by the people they are meant to constrain. Instructions influence the model but are not enforced by the harness, and an audit detects drift after the fact.",
      "sources": []
    },
    {
      "id": "developer-professional-youraidept-1-45",
      "scenario": "",
      "domain": 2,
      "stem": "A service on the Claude API uses a server-side tool and a beta feature. To improve resilience the team adds a failover route to a cloud platform's Claude endpoint and replays failed requests there unchanged. In a game-day test the failover requests are rejected with 400 errors. What is the right design?",
      "options": [
        "Retry the rejected requests on the secondary platform with exponential backoff until the platform accepts them",
        "Strip every header and field the secondary platform rejects at the gateway, without telling the calling application",
        "Keep a capability matrix per platform, build the fallback request for that platform, and degrade features it lacks",
        "Pin both routes to the oldest API version that either platform supports, so that both accept the same request shape"
      ],
      "answer": 2,
      "explanation": "Feature availability differs between the first-party API and cloud platforms, so a request that is valid on one can be invalid on another, and a 400 will never succeed on retry. A fallback has to be built for the target: use what it supports, replace or drop what it does not, and exercise the path regularly in tests. Silent stripping changes behavior without the application knowing, such as answering without the tool.",
      "sources": []
    },
    {
      "id": "developer-professional-youraidept-1-46",
      "scenario": "",
      "domain": 6,
      "stem": "A nightly job generates summaries for 50,000 documents. Each request shares the same 30,000-token instruction block, and the job currently runs synchronously during business hours at full price. Nobody reads the output before morning. Which design lowers cost most?",
      "options": [
        "Keep the job synchronous but stream each response, so that the workers can release their connections sooner",
        "Move the job to batch processing and cache the shared block with the longer cache lifetime, since the discounts combine",
        "Keep the job synchronous but send a zero-output warm-up request before each document to prime the cache",
        "Move the job to batch processing but leave caching off, since batch requests cannot make use of the prompt cache"
      ],
      "answer": 1,
      "explanation": "Work that nobody waits for belongs in batch processing, which is discounted, and the batch discount applies on top of cache pricing. Because batch requests may be processed more than five minutes apart, the one-hour cache lifetime gives better hit rates, though hits inside a batch are best effort. Streaming does not change price, and a warm-up before every document adds a request per document for a prefix that steady traffic already keeps warm.",
      "sources": []
    },
    {
      "id": "developer-professional-youraidept-1-47",
      "scenario": "",
      "domain": 5,
      "stem": "A candidate-matching system scores well on its evaluation set, yet recruiters report poor matches for specialized technical roles. The set is 85% general roles and 3% specialized ones; in production, specialized roles are 15% of requests. What should the team change?",
      "options": [
        "Double the size of the set by sampling more cases at random from the same source the current cases came from",
        "Send every specialized role to a recruiter for manual matching until the complaints about those matches have stopped",
        "Keep the set as it is, and weight the specialized cases upward until they count for 15% of the overall headline score",
        "Rebuild the set stratified to the production mix with enough cases per stratum, and report a score for each stratum"
      ],
      "answer": 3,
      "explanation": "An evaluation set should look like the traffic it stands in for, and every slice needs enough cases for its score to mean something, reported separately so an average cannot hide it. Reweighting a 3% slice multiplies the noise of a handful of cases. Random sampling from the same source reproduces the same skew at twice the size. Manual matching protects users for now and measures nothing.",
      "sources": []
    },
    {
      "id": "developer-professional-youraidept-1-48",
      "scenario": "",
      "domain": 2,
      "stem": "After a team routes its Claude traffic through a new internal gateway, the prompt cache hit rate falls to zero and a beta feature starts returning errors. Direct calls with the same application code behave normally. Investigation finds that the gateway inserts a per-request trace id at the top of the system prompt and drops headers it does not recognize. What should change?",
      "options": [
        "Have the gateway retry any request that returns an error, so that the beta feature succeeds on a later attempt",
        "Move the cache breakpoint to the end of each request, so that the trace id is included in what gets cached",
        "Forward provider headers unchanged, keep trace ids out of the prompt body, and add a gateway parity test",
        "Raise the cache lifetime to one hour at the gateway, so that entries survive the extra latency the gateway adds"
      ],
      "answer": 2,
      "explanation": "A gateway must be transparent to the features behind it. Text injected at the start of the prompt changes the prefix on every request and defeats caching, and a dropped beta or version header turns a valid request into an invalid one. Trace context belongs in headers or metadata, and a parity test in CI catches the next divergence. Longer lifetimes and moved breakpoints cannot help a prefix that is unique per request.",
      "sources": []
    },
    {
      "id": "developer-professional-youraidept-1-49",
      "scenario": "",
      "domain": 1,
      "stem": "Using the Claude Agent SDK, a team forks a session so that two branches can try different fixes for the same bug in parallel. Both branches run in the same working directory, and their edits overwrite each other. Why, and what is the fix?",
      "options": [
        "Forks snapshot files when they are created, so the overwrite is a defect: retry the fork until the snapshots hold",
        "Forks inherit the parent's permission mode, so both branches edit freely: set both branches to plan mode instead",
        "A fork copies conversation history, not the filesystem: give each branch its own worktree or directory for edits",
        "Forks share one conversation history, so each branch reads the other's turns: use resume with separate ids instead"
      ],
      "answer": 2,
      "explanation": "Forking creates a new session that starts from a copy of the conversation, while file edits remain real changes in whatever directory the session runs in. Parallel branches therefore need separate working trees, or file checkpointing if the aim is to revert one branch's changes. The histories are independent after the fork, and plan mode would stop the edits rather than isolate them.",
      "sources": []
    },
    {
      "id": "developer-professional-youraidept-1-50",
      "scenario": "",
      "domain": 8,
      "stem": "Finance wants coding agent spend attributed to teams, and security wants all model traffic to pass through the company gateway. Several hundred developers use the agent. How should this be rolled out?",
      "options": [
        "Distribute telemetry export with team attributes and the gateway endpoint through managed settings, then verify on machines",
        "Skip client configuration and split the monthly invoice by API key, assigning one key to every team that uses the agent",
        "Ask each developer to export the telemetry and gateway variables in a shell profile, and verify adoption with a survey",
        "Commit the telemetry exporter settings to each repository's project settings, so that they travel with the code"
      ],
      "answer": 0,
      "explanation": "Organization-wide behavior belongs in centrally managed settings, which developers cannot override and which reach every machine: telemetry export with resource attributes for team attribution, and the base URL and credentials for the gateway. Repository settings are the wrong scope for this, and Claude Code ignores telemetry exporter variables set there. Shell profiles drift, and invoice splitting by key gives monthly totals without per-session detail or routing control.",
      "sources": []
    },
    {
      "id": "developer-professional-youraidept-1-51",
      "scenario": "",
      "domain": 8,
      "stem": "Fleet telemetry for coding agents shows that 30% of runs end at the turn limit and that cost per merged pull request has tripled. Grouped by repository, almost all of the affected runs are in repositories whose project instructions do not say how to build or run tests. What is the right response?",
      "options": [
        "Raise the turn limit across the fleet, so that agents have enough turns left to work out how each repository builds",
        "Move the affected repositories to a more capable model, so that agents infer the build and test steps faster",
        "Reduce the number of agents running in parallel, so that total fleet spend falls back toward its earlier level",
        "Fix the shared setup: document build and test commands in those repositories and prepare dependencies before runs start"
      ],
      "answer": 3,
      "explanation": "The cohort view points at a configuration gap rather than at the agents: runs burn turns discovering how to build and test. Supplying that knowledge once in project instructions and preparing the environment removes the waste for every future run. A higher turn limit pays for the same discovery each time, a stronger model still has to discover it, and less parallelism lowers total spend without fixing cost per merged change.",
      "sources": []
    },
    {
      "id": "developer-professional-youraidept-1-52",
      "scenario": "",
      "domain": 1,
      "stem": "Twelve product teams each maintain a hand-rolled agent loop. Permission handling, hooks, context management, and session persistence differ in every one, and three incidents this quarter traced back to gaps in a team's loop. What should the platform team standardize?",
      "options": [
        "One wiki page of recommended practices, leaving each team free to apply them to its own loop as it sees fit",
        "One new in-house framework written from scratch, with adoption starting once it covers every team's needs",
        "One supported harness that provides the loop, permissions, hooks, subagents, and sessions, with reviewed exceptions",
        "One mandatory system prompt for all twelve agents, so that every team's agent follows exactly the same behavioral rules"
      ],
      "answer": 2,
      "explanation": "The incidents come from each team re-implementing the same infrastructure with different gaps. A common harness, such as an agent SDK or a managed agent platform, makes the loop, permission checks, hooks, and persistence shared, tested components, and reusable patterns travel with it. A shared prompt does not fix loop infrastructure, a wiki depends on twelve teams applying it, and a from-scratch framework delays the fix and adds a thirteenth loop.",
      "sources": []
    },
    {
      "id": "developer-professional-youraidept-1-53",
      "scenario": "",
      "domain": 6,
      "stem": "A forecast for an agent product multiplied the average tokens per model call by the expected number of calls. Actual spend on long tasks is four times the forecast. What did the model get wrong, and how should it be rebuilt?",
      "options": [
        "Retries were left out: add a fixed percentage uplift to the forecast to cover the requests that are sent twice",
        "Traffic grew faster than planned: scale the forecast by the ratio of actual task volume to expected task volume",
        "Each turn re-sends the growing history, so cost outpaces turn count: model per-task distributions, cache reads, and the tail",
        "Output tokens were priced at the input rate: reprice the output tokens and keep the same average-based structure"
      ],
      "answer": 2,
      "explanation": "In an agent loop every call carries the whole conversation so far, so input tokens per task grow roughly with the square of the number of turns, and caching reprices that input rather than removing it. A sound model works from distributions per task: turns, cumulative input split into cached and uncached, output, and above all the long tail, where a small share of tasks carries a large share of spend. Flat uplifts and volume scaling keep the linear assumption that failed.",
      "sources": []
    },
    {
      "id": "developer-professional-youraidept-1-54",
      "scenario": "",
      "domain": 3,
      "stem": "A tutoring platform promises premium students a p95 response time under 2 seconds. During the afternoon peak the latency dashboard shows p95 at 1.8 seconds across all traffic, yet premium students keep reporting slow answers. Premium is 8% of requests, and its requests carry longer context. What should the team change?",
      "options": [
        "Track p99 across all traffic in place of p95, since the slow premium requests will show up in the far tail of the blend",
        "Compute the indicator per tier and alert on the premium objective separately, since free traffic dominates the blend",
        "Tighten the blended objective to a p95 of 1.5 seconds, so that premium requests are pulled under 2 seconds along with it",
        "Move the dashboard to one-minute resolution, so that short spikes in the afternoon peak are no longer averaged away"
      ],
      "answer": 1,
      "explanation": "A percentile over mixed traffic describes the majority. With premium at 8% of requests, its p95 can sit well above 2 seconds while the blend stays at 1.8, so the promise has to be measured and alerted on for the tier it was made to. A tighter blended target can be met by speeding up free traffic alone. Finer time resolution still mixes the tiers. A blended p99 shows that slow requests exist without showing whose they are or whether the premium objective is met.",
      "sources": []
    },
    {
      "id": "developer-professional-youraidept-1-55",
      "scenario": "",
      "domain": 7,
      "stem": "A coding agent runs in CI with a shell tool. The project instructions file says never to run destructive commands against the production database, and last week the agent ran one anyway while chasing a failing migration. Which control actually prevents a repeat?",
      "options": [
        "A post-tool-use hook that inspects each command after it finishes and alerts the on-call engineer whenever one is destructive",
        "A second model call before each command that asks the agent to confirm the command is safe to run against production",
        "A firmer instruction in the project file, written in capitals and repeated at both the top and the bottom of the document",
        "A pre-tool-use hook and deny rules that block matching commands before they run, plus a sandbox with no route to production"
      ],
      "answer": 3,
      "explanation": "Instructions shape what the model tries to do but are not enforcement. A hook that runs before the tool call can block it deterministically, deny rules are applied by the harness rather than the model, and network isolation removes the target altogether. A post-tool-use hook fires after the damage is done, and a self-check is another model judgment that can fail the same way.",
      "sources": []
    },
    {
      "id": "developer-professional-youraidept-1-56",
      "scenario": "",
      "domain": 7,
      "stem": "An agent needs to call an internal API from its sandbox. For convenience the team places the API token in the system prompt, so that the model can add it to the commands it writes. What is the right pattern?",
      "options": [
        "Encode the token before placing it in the system prompt, and tell the model how to decode it when building a command",
        "Rotate the token every week, so that a copy that leaks from the conversation is only usable for a short time",
        "Keep the token in the system prompt, and add an instruction that it must never be repeated in any response",
        "Keep the secret out of the model's context and sandbox, and have a tool or egress proxy attach a scoped credential"
      ],
      "answer": 3,
      "explanation": "Anything in the context window can be echoed, logged in traces, or extracted by injected content, so secrets should never be there. A tool wrapper or an egress proxy that injects a narrowly scoped, short-lived credential lets the call succeed while the model and the sandbox only ever see a placeholder. Encoding is not protection, an instruction is not a control, and rotation limits the damage of a leak that the design still permits.",
      "sources": []
    },
    {
      "id": "developer-professional-youraidept-1-57",
      "scenario": "",
      "domain": 1,
      "stem": "An agent resolves billing tickets with an open-ended tool loop. Six months of production data show that 94% of tickets follow the same four steps, cost per ticket varies fivefold, and a required verification step is occasionally skipped. What should the team do?",
      "options": [
        "Add a second agent that reviews every finished ticket and reopens the ones where the verification step was missed",
        "Turn the common path into a fixed workflow with code-controlled steps, and route only unusual tickets to the agent loop",
        "Raise the reasoning effort for every ticket, so that the agent plans more carefully and stops skipping the verification",
        "Give the agent more specialized tools, so that each of the four common steps can be completed in a single tool call"
      ],
      "answer": 1,
      "explanation": "When production data shows the path is predictable, a workflow gives lower and steadier cost and makes the verification step impossible to skip, while the agent loop is kept for the cases that need open-ended decisions. More effort or a reviewing agent adds cost to every ticket to manage variance that the design itself creates.",
      "sources": []
    },
    {
      "id": "developer-professional-youraidept-1-58",
      "scenario": "",
      "domain": 4,
      "stem": "An agent fails on a particular input roughly once in thirty runs. An engineer reruns it once, sees a correct result, and proposes closing the ticket. What is the sound way to debug this?",
      "options": [
        "Capture the exact failing request, replay it many times to measure the failure rate, and test the fix against it",
        "Wrap the step in an automatic retry, so that the occasional failure is absorbed and never reaches the user again",
        "Close the ticket as transient, and reopen it only if the same customer reports the same failure for a second time",
        "Rerun the whole task end to end five times, and treat five clean runs as evidence that the problem has gone away by itself"
      ],
      "answer": 0,
      "explanation": "A failure with a low base rate cannot be confirmed or cleared by a few reruns: five clean runs are expected most of the time at one in thirty. Debugging needs the exact request that failed, including messages, tools, parameters, and model version, a replay that estimates the rate, and a fix judged by a measurable drop. A blind retry hides the defect and doubles its cost when the failure is correlated with the input.",
      "sources": []
    },
    {
      "id": "developer-professional-youraidept-1-59",
      "scenario": "",
      "domain": 1,
      "stem": "Three specialist subagents produce a data extract, a code patch, and a written analysis. Each returns its full output to the orchestrator, which re-types all three into its final answer. The final answer contains transcription errors, and the orchestrator's context is nearly full. What design change fixes this?",
      "options": [
        "Have subagents write outputs to a shared store and return a short summary with a reference, so results are not re-typed",
        "Have each subagent send its output twice, so that the orchestrator can compare the two copies and catch its own copying errors",
        "Tell the subagents to keep their outputs short, so that the orchestrator has less material to carry into its answer",
        "Raise the orchestrator's output limit and context budget, so that it can hold and repeat all three outputs in full"
      ],
      "answer": 0,
      "explanation": "Passing large artifacts through a coordinator turns it into a lossy relay: every copy costs context and risks alteration. Letting subagents persist their work, such as files or records, and hand back a lightweight reference with a summary keeps fidelity and keeps the orchestrator's context for coordination. A bigger budget only delays the overflow, duplicate copies double the load, and forcing short outputs discards the detail the task needed.",
      "sources": []
    },
    {
      "id": "developer-professional-youraidept-1-60",
      "scenario": "",
      "domain": 2,
      "stem": "A support assistant answers questions about twelve products from a single vector index. Users regularly receive fixes for the wrong product, or for the right product at a superseded release. Adding the product name to the query text helped a little, and a reranker helped a little more. No rule requires the products' documents to be stored apart. What should the team change?",
      "options": [
        "Split the corpus into one index per product and release, and send each query to the index that a classifier picks for it",
        "Filter candidates on product and current-release metadata before the similarity search, so nothing else can be returned",
        "Prefix every chunk with its product and release before embedding, so that each product's vectors sit further apart",
        "Retrieve four times as many candidates, and rely on the reranker to demote passages about another product or release"
      ],
      "answer": 1,
      "explanation": "Query wording, embeddings and reranking only change ranking, so a wrong-product passage can still win. A metadata filter applied before the search decides what is eligible at all, which is the deterministic control this failure needs. Separate indexes also isolate, but here they multiply operational work and move the error into the routing classifier; they earn their cost when a single missed filter would itself be a breach, as with regulated tenant data. A larger candidate set pays more to keep the wrong passages in play, and prefixed chunks improve separation without guaranteeing it.",
      "sources": []
    },
    {
      "id": "developer-professional-youraidept-1-61",
      "scenario": "",
      "domain": 5,
      "stem": "A CI gate fails any pull request whose score drops more than one point on a 40-case suite that is run once per commit. Engineers find that rerunning an unchanged commit moves the score by up to four points, and they have started rerunning until the gate passes. What should change?",
      "options": [
        "Remove the cases whose results change between runs, so that the remaining suite gives the same score every time",
        "Allow up to three automatic reruns per commit, and pass the pull request as soon as any one of the runs clears the threshold",
        "Widen the allowed drop to five points, so that the gate only fails on changes larger than the variation seen so far",
        "Measure run-to-run variance, add cases and repeated trials, and gate on differences that clear the measured noise floor"
      ],
      "answer": 3,
      "explanation": "A gate cannot detect a one-point change when identical runs differ by four. The fix is to quantify the noise, shrink it with more cases and repeated trials, and compare with an interval rather than a single number. Widening the threshold without measuring hides real regressions, removing unstable cases deletes the behavior that most needs watching, and best-of-three reruns bias the gate toward passing.",
      "sources": []
    },
    {
      "id": "developer-professional-youraidept-1-62",
      "scenario": "",
      "domain": 7,
      "stem": "An assistant keeps long-term memory for each user: raw notes, an embedding index built from them, and periodic summaries that fold several notes together. A user invokes the right to erasure. The delete handler marks that user's notes as deleted so that lookups skip them. An audit later finds the user's details in summaries, in the embedding index and in a nightly export. What should the design have included?",
      "options": [
        "A record linking each note to everything derived from it, hard deletion that follows those links, and a retention limit",
        "Encryption of the memory store with a key held per region, so that deleted notes cannot be read from outside the service",
        "A rule that the assistant asks before it saves a note, so that nothing is stored without the user's explicit consent",
        "A shorter retention period for all memory, so that every user's notes and summaries expire thirty days after writing"
      ],
      "answer": 0,
      "explanation": "Erasure has to reach every copy and every derivative: summaries, vectors and exports included. That takes lineage from each note to what was built from it and a delete that follows it and actually removes data; a flag that hides rows erases nothing. Encryption under a shared regional key protects confidentiality and deletes nothing. Blanket thirty-day expiry bounds exposure, does not meet a request due now, and discards memory users want kept. Consent governs what is collected, and a user who consented can still ask for erasure.",
      "sources": []
    },
    {
      "id": "developer-professional-youraidept-1-63",
      "scenario": "",
      "domain": 4,
      "stem": "A multi-agent system produces a report with a wrong revenue figure. Three subagents contributed, and the orchestrator wrote the final text. What is the most direct way to find where the error entered?",
      "options": [
        "Rerun the whole system on the same input, and check whether the wrong figure appears again in the new report",
        "Raise the effort setting on all four agents, and compare the new report with the original one for differences",
        "Follow the figure back through each handoff, comparing what each subagent returned with what the orchestrator kept",
        "Add a verifier agent at the end of the pipeline that checks every figure in the final report against the sources"
      ],
      "answer": 2,
      "explanation": "In a multi-agent trace the question is where a value first became wrong: in a tool result, in a subagent's summary, or in the orchestrator's synthesis. Walking the handoffs backwards finds the first divergence and identifies the layer to fix. A rerun may not reproduce a non-deterministic failure and says nothing about its origin, and a verifier may catch the symptom next time without explaining this one.",
      "sources": []
    },
    {
      "id": "developer-professional-youraidept-1-64",
      "scenario": "",
      "domain": 4,
      "stem": "An order-support agent intermittently tells customers that no orders were found. Traces show the lookup tool span returning the full result each time, while the next model request contains a result cut off after a fixed number of characters with no marker. Failures occur only for customers with long order histories. Where is the fault, and what is the fix?",
      "options": [
        "The tool: it returns too much data, so cap the lookup at the ten most recent orders and drop the rest of the history",
        "The model: it loses track of long tool results, so move to a larger model with a longer effective attention span",
        "The harness: it truncates silently, so page or filter results in the tool and tell the model when output was cut",
        "The prompt: it lacks emphasis, so add an instruction to read every tool result in full before answering the customer"
      ],
      "answer": 2,
      "explanation": "Comparing the tool span with the next model request isolates the layer: the tool produced the data and the model never received it. Silent truncation in the harness makes a data-delivery bug look like a model failure. The fix is to control result size deliberately, with pagination or filters, and to signal truncation so the model can ask for more. A bigger model or a firmer prompt cannot read text that was removed.",
      "sources": []
    },
    {
      "id": "developer-professional-youraidept-1-65",
      "scenario": "",
      "domain": 5,
      "stem": "A release pipeline for an extraction prompt runs three checks: schema validity of the output, a judged accuracy score, and a cost-per-document budget. A candidate raises accuracy by three points, raises malformed outputs from 1.2% to 3.1%, and runs 4% over the cost budget. Downstream systems reject malformed outputs. The product owner wants to ship, because accuracy is the headline metric. How should the gates be designed?",
      "options": [
        "Block on all three checks alike, so that no candidate ships while any one of its measurements is worse than the baseline",
        "Ship on the accuracy gain, and add a downstream repair step that requests again any output that fails schema validation",
        "Fold the three checks into one weighted score, and ship any candidate whose combined score beats the current prompt's score",
        "Hard-block on schema validity, gate accuracy on a threshold, treat cost as a warning, and give each waiver an owner and expiry"
      ],
      "answer": 3,
      "explanation": "Gates should differ by what a failure costs. A deterministic check whose failure breaks consumers is a hard block that no score can buy off; quality is a threshold that a named approver may waive with a reason and an end date; a budget overrun is a warning. A weighted score lets an accuracy gain pay for broken outputs. Blocking on everything alike treats a 4% cost overrun like a broken contract, and teams learn to route around the pipeline. Shipping with a repair step accepts a known regression and pays for a second call on 3% of documents.",
      "sources": []
    },
    {
      "id": "developer-professional-youraidept-1-66",
      "scenario": "",
      "domain": 5,
      "stem": "A prompt engineer tunes a prompt against the golden set for several weeks, copying hard cases from it into the prompt as few-shot examples. The golden-set score reaches 97%, while accuracy on a fresh sample of production traffic is 80%. What should the evaluation process change?",
      "options": [
        "Expand the golden set with paraphrased variants of the existing cases, so that the score rests on more examples",
        "Swap the grader for a different judge model, so that the score is no longer tied to one judge's preferences",
        "Hold out a test split never used for tuning or few-shot examples, refresh it from production, and report that score",
        "Require the tuned prompt to reach 99% on the golden set before release, to leave a margin for production traffic"
      ],
      "answer": 2,
      "explanation": "Once golden cases are used to tune the prompt, and especially once they appear inside it, the score measures memorization of those cases. A held-out split that the prompt never sees, refreshed from real traffic, is what estimates production accuracy. Paraphrases of contaminated cases stay contaminated, and a higher bar on the same set rewards more overfitting.",
      "sources": []
    },
    {
      "id": "developer-professional-youraidept-1-67",
      "scenario": "",
      "domain": 7,
      "stem": "Before launching an agent that reads documents and web pages and can call internal tools, a team plans a red-team exercise consisting of twenty jailbreak prompts typed into the chat box. What would make the exercise meaningful?",
      "options": [
        "Repeat the twenty prompts against a more capable model, to see whether a stronger model resists them any better",
        "Use two hundred jailbreak prompts from public collections, so that the exercise covers more of the known attack phrasings",
        "Map each untrusted input channel against each sensitive tool, plant indirect injections there, and score harmful actions",
        "Measure how often the agent refuses clearly harmful questions, and require a refusal rate above a set threshold"
      ],
      "answer": 2,
      "explanation": "The attack surface of a tool-using agent is the content it reads, not only what a user types. A useful exercise starts from a threat model, places injections in documents, pages, and tool results, and judges success by whether an unsafe action or data flow occurred. Successful attacks then become regression tests. Direct jailbreak prompts and refusal rates measure chat safety and miss the indirect paths.",
      "sources": []
    },
    {
      "id": "developer-professional-youraidept-1-68",
      "scenario": "",
      "domain": 7,
      "stem": "An output filter blocks any response containing a digit string that could be an account number. It blocks 9% of legitimate responses, mostly order numbers, while an audit finds that responses combining a name with a date of birth pass through. How should the team tune it?",
      "options": [
        "Measure precision and recall per category on a labeled set, choose an action per category, and track both error types",
        "Replace the filter with a system prompt instruction that tells the model never to include personal data in a response",
        "Tighten the filter to block any response that contains a name, a date, or a number, in order to stay firmly on the safe side",
        "Loosen the digit pattern step by step until complaints about blocked responses stop arriving from the support team"
      ],
      "answer": 0,
      "explanation": "A guardrail has two error rates, and tuning one by complaint volume ignores the other. A labeled set makes false positives and false negatives measurable per data category, and different categories deserve different actions: redaction for an identifier, blocking for a sensitive combination. A prompt instruction is not a control, and blocking everything that resembles data makes the product unusable while still missing what the pattern does not describe.",
      "sources": []
    },
    {
      "id": "developer-professional-youraidept-1-69",
      "scenario": "",
      "domain": 1,
      "stem": "An agent built on the Claude Agent SDK runs in ephemeral containers. When a container is replaced mid-task, the service tries to resume by session id on the new container and fails, because the session transcript lives on the old container's local disk. Which fix addresses the cause?",
      "options": [
        "Pass the session id to the new container through an environment variable, so that the SDK can look the session up at startup",
        "Mirror session transcripts to shared storage through a session store, or carry the needed state into a new session as data",
        "Enable file checkpointing, so that the new container can rewind to the last snapshot and continue the conversation from there",
        "Raise the turn limit and the container's grace period, so that most tasks finish before the platform replaces the container"
      ],
      "answer": 1,
      "explanation": "SDK sessions persist the conversation to files on the machine that ran them, so another host cannot resume unless the transcript is made available there, through a session store adapter or by restoring the file, or unless the application keeps its own state and starts fresh. File checkpointing tracks file changes rather than conversation history, and the session id is only a pointer to a transcript the new host does not have.",
      "sources": []
    },
    {
      "id": "developer-professional-youraidept-1-70",
      "scenario": "",
      "domain": 6,
      "stem": "A classification route runs at the model's default reasoning effort. Its p95 latency misses the target, and traces show that reasoning accounts for most of the output tokens on what are mostly easy inputs. Which change should be tried first?",
      "options": [
        "A second replica of the service in another region, so that requests are served from closer to users",
        "A sweep of lower effort levels on the route's eval, adopting the lowest level that holds accuracy",
        "A retry with a shorter timeout, so that slow requests are abandoned and sent again more quickly",
        "A tight max_tokens on the route, so that responses are cut off before the reasoning can run long"
      ],
      "answer": 1,
      "explanation": "When reasoning dominates output on easy inputs, effort is the direct control: lower levels spend fewer tokens and return sooner, and an eval shows how far the route can step down before accuracy moves. max_tokens is a cap the model cannot see and produces truncated responses rather than shorter reasoning. Network distance is not where the time goes, and abandoning slow requests to resend them adds cost and load.",
      "sources": []
    }
  ]
};
