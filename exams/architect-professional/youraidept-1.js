// Claude Certified Architect – Professional · Your AI Department mock 1
// Source: Your AI Department (YAID), https://youraidept.com/network/claude-certification-practice-exam (unofficial practice material)
window.EXAM_DATA = {
  "id": "architect-professional/youraidept-1",
  "name": "Your AI Department mock 1",
  "kind": "mock",
  "title": "Claude Certified Architect – Professional",
  "subtitle": "Your AI Department mock 1 · 70 questions",
  "timeLimitSec": 7200,
  "passScaled": 720,
  "note": "Unofficial CCAR-P practice by Your AI Department (YAID): 70 questions in 120 minutes, like the real exam, weighted by the exam guide's domains.",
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
    "name": "Your AI Department (YAID)",
    "url": "https://youraidept.com/network/claude-certification-practice-exam"
  },
  "questions": [
    {
      "id": "architect-professional-youraidept-1-1",
      "scenario": "",
      "domain": 4,
      "stem": "Prompts are edited by several engineers and quality varies release to release. What fixes the process?",
      "options": [
        "Freeze the prompts for a quarter at a time and batch all edits into a single tested release",
        "Move the variable parts of each prompt into a config service so engineers edit settings rather than prose",
        "Version prompts in source control with review, and run the eval set in CI on every change",
        "Assign one owner per prompt who approves edits by hand and keeps a changelog in the team wiki"
      ],
      "answer": 2,
      "explanation": "Treat prompts like code: versioned, reviewed, and tested automatically. A single human approver adds a bottleneck without measurement, and a config service changes where edits happen without testing their effect.",
      "sources": []
    },
    {
      "id": "architect-professional-youraidept-1-2",
      "scenario": "",
      "domain": 5,
      "stem": "Which artifact should exist before an agent is allowed to act on production systems?",
      "options": [
        "A risk register listing each action, its blast radius, its gate, and its rollback",
        "A load test showing the agent stays within the production API's rate limits",
        "A signed change request from the system owner covering the agent's service account",
        "A passing eval run above the launch threshold on the current golden set"
      ],
      "answer": 0,
      "explanation": "Risks, gates, rollbacks: the register is what makes every production action deliberate. A passing eval says the agent is usually right, not what happens when it is wrong, and a signed change request records approval without defining the controls.",
      "sources": []
    },
    {
      "id": "architect-professional-youraidept-1-3",
      "scenario": "",
      "domain": 3,
      "stem": "An MCP server exposes tools with side effects to several agents. What must the server enforce itself?",
      "options": [
        "Authorization per caller and idempotency on side-effecting operations",
        "Structured logging of every call with the caller's agent id so misuse can be traced after the fact",
        "Rate limits per client and a global concurrency cap so no single agent can exhaust the backend",
        "Tool descriptions that state the side effects clearly so calling agents gate them appropriately"
      ],
      "answer": 0,
      "explanation": "Servers cannot rely on callers: authorization and idempotency have to be enforced where the side effect happens. Logging and rate limits are worth having but detect or throttle misuse rather than prevent it, and descriptions only work if every caller honors them.",
      "sources": []
    },
    {
      "id": "architect-professional-youraidept-1-4",
      "scenario": "",
      "domain": 7,
      "stem": "A CI job runs Claude Code headless to fix lint failures and push a commit to the pull request branch, with nobody watching. The first version used bypassPermissions on a shared runner that has network access and deployment credentials in its environment. Which configuration fits the job?",
      "options": [
        "bypassPermissions as before, plus a system prompt line telling Claude to leave the deployment credentials alone",
        "default mode, so each command that needs approval waits in the job log until a maintainer comes to approve it",
        "dontAsk mode with an allowlist for file edits, the lint and test commands, and commits to that branch only",
        "plan mode, so Claude writes a plan for the fix and a later unattended job applies whatever the plan says"
      ],
      "answer": 2,
      "explanation": "An unattended run needs a closed list: dontAsk denies anything that is not pre-approved, and the allowlist names exactly what the job requires. Bypassing checks is meant for isolated environments, and a shared runner holding credentials is the opposite; a prompt line does not change that. In a headless run nobody answers a prompt, so default mode cannot do the work, and applying an unreviewed plan moves the risk to the next job.",
      "sources": []
    },
    {
      "id": "architect-professional-youraidept-1-5",
      "scenario": "",
      "domain": 4,
      "stem": "A new model version is available. What is the responsible upgrade path for a production agent?",
      "options": [
        "Run the new model in shadow mode on live traffic for a quarter and adopt it only if no user reports a regression",
        "Run the golden eval set on the new model, compare against the current baseline, then roll out gradually with monitoring",
        "Pin the current model until the provider's deprecation date, then switch in one release with a rollback tag ready",
        "Point staging at the new model on release day and promote to production after a week with no complaints from the engineers using it"
      ],
      "answer": 1,
      "explanation": "Upgrades are lifecycle events: evaluate, compare, canary, monitor. A quarter of shadow traffic is slow and relies on user reports rather than measurement; a week of informal staging use has no baseline to compare against.",
      "sources": []
    },
    {
      "id": "architect-professional-youraidept-1-6",
      "scenario": "",
      "domain": 1,
      "stem": "A two-person platform team needs an agent that upgrades a deprecated library across 300 internal repositories, unattended, on existing CI runners. Security allows model inference on file contents but requires working copies, credentials, and command execution to stay on company-run machines. The agent needs file editing, shell, and code search. Which runtime fits?",
      "options": [
        "Claude Managed Agents with a cloud sandbox, since Anthropic then hosts the loop and two engineers have nothing to operate",
        "One long-context Messages API call per repository, with the codebase pasted in and the patch returned as plain text",
        "The Agent SDK or headless Claude Code on the runners, which brings the file, shell, and search tools and the loop",
        "A hand-written Messages API loop with custom file and shell tools, since owning every line is the only way to stay in-house"
      ],
      "answer": 2,
      "explanation": "The constraint is where execution happens, and the Agent SDK or headless Claude Code gives the team the full harness on machines it runs. A cloud sandbox puts the working copy and command execution on Anthropic's side, which security has ruled out. A hand-written loop also keeps execution in-house, but it makes two engineers rebuild tools and context management that already exist.",
      "sources": []
    },
    {
      "id": "architect-professional-youraidept-1-7",
      "scenario": "",
      "domain": 5,
      "stem": "A European insurer must show its auditor three things about a claims assistant: customer data is processed only inside the EU, the model provider keeps no prompts after processing, and every access to a customer record can be traced to a person. Which control set evidences all three obligations?",
      "options": [
        "PII redaction before every model call, since redacted text is no longer personal data and the obligations fall away",
        "A zero-retention arrangement and encryption in transit, since data that is never stored cannot leave the region",
        "An in-region endpoint on the chosen surface, that surface's retention setting confirmed, and a per-access audit log",
        "A US-only inference setting with full audit logging, since a pinned geography is what satisfies a residency clause"
      ],
      "answer": 2,
      "explanation": "Map each obligation to the control that evidences it: residency to where inference runs, retention to the retention configuration of the surface actually in use, and traceability to an audit log the insurer owns. Zero retention says nothing about where processing happens, redaction is never complete enough to dissolve an obligation, and a geography pin only helps if it is the right geography.",
      "sources": []
    },
    {
      "id": "architect-professional-youraidept-1-8",
      "scenario": "",
      "domain": 4,
      "stem": "How should an architect decide between extended thinking and a second verification call?",
      "options": [
        "By task type: extended thinking for reasoning-heavy tasks, verification for extraction and formatting work",
        "Extended thinking by default, since it keeps the workflow to one call and one bill",
        "A verification call by default, since a second independent pass catches more errors",
        "By measuring: run both on the eval set and compare accuracy, cost, and latency for that task"
      ],
      "answer": 3,
      "explanation": "Empirical comparison on the task decides; both techniques have cases where they win. Rules of thumb by task type are a starting hypothesis, not a decision, and either default leaves the cheaper or more accurate option untested.",
      "sources": []
    },
    {
      "id": "architect-professional-youraidept-1-9",
      "scenario": "",
      "domain": 4,
      "stem": "A policy assistant passed its release gate: 96% on an answer-accuracy set graded against reference answers, with latency and cost inside budget. In production it cited a clause that does not exist, for a question the corpus could not answer. Every eval question had an answer in the corpus. Which missing metric would have caught this before release?",
      "options": [
        "A toxicity and policy-violation classifier, run over every response in the eval set before the release gate",
        "Groundedness: each claim checked against the retrieved passages, on a set with unanswerable questions",
        "Accuracy on a larger set, tripled in size with more answerable questions drawn from the same documents",
        "p99 latency under peak load, since retrieval timeouts can leave the model answering from partial context"
      ],
      "answer": 1,
      "explanation": "The suite measured whether answers matched references on answerable questions; it never measured whether claims were supported by what was retrieved, or what the system does when the answer is absent. A groundedness metric on a set with unanswerable questions targets exactly that. A larger accuracy set repeats the blind spot at three times the size.",
      "sources": []
    },
    {
      "id": "architect-professional-youraidept-1-10",
      "scenario": "",
      "domain": 4,
      "stem": "You need a prompt that behaves the same across model upgrades. What practice helps most?",
      "options": [
        "Few-shot examples drawn from the previous model's best outputs so the new model imitates them",
        "A detailed persona and tone section, since style stability is what users notice most across model versions",
        "Explicit, testable instructions plus a golden eval set that runs on every model change",
        "Pin the model version in config and treat any upgrade as a new project with a freshly written prompt"
      ],
      "answer": 2,
      "explanation": "Specificity plus evals: explicit instructions transfer, and the eval set tells you where they did not. Examples from the old model anchor the new one to old behavior including its mistakes, and rewriting from scratch per upgrade guarantees drift.",
      "sources": []
    },
    {
      "id": "architect-professional-youraidept-1-11",
      "scenario": "",
      "domain": 2,
      "stem": "An invoice extraction step pulls nine fields. The values are almost always right, but the output drifts: dates arrive in three formats, some responses wrap the JSON in prose, and a key is occasionally missing, so the downstream parser fails on 6% of documents. The task is simple and cost matters. Which technique addresses this failure pattern?",
      "options": [
        "Higher reasoning effort on the extraction call, so the model checks its own output more carefully before answering",
        "A second model call that reads the first response, repairs any formatting problems, and returns clean JSON",
        "Twenty full example invoices with ideal outputs in the prompt, so the model imitates the expected format each time",
        "Schema-constrained structured output, with the required date format stated in the description of each date field"
      ],
      "answer": 3,
      "explanation": "The failure is in the shape of the output, not in the reasoning, and constraining the response to a schema fixes shape directly: every key present and nothing around the JSON. Naming the date format in the field description handles the remaining drift. More reasoning spends tokens on a problem that is not reasoning, and twenty examples or a repair call add cost on every document to reduce, not remove, the failures.",
      "sources": []
    },
    {
      "id": "architect-professional-youraidept-1-12",
      "scenario": "",
      "domain": 1,
      "stem": "A multi-agent system has a planner, three workers, and a verifier. The verifier rejects 40% of worker output. Where do you look first?",
      "options": [
        "The planner's decomposition, adding a second verifier pass so borderline output gets a tie-breaking judgment",
        "The verifier's rubric, since a strict rubric applied to reasonable output is the more common cause of a high rejection rate in practice",
        "The worker model tier, since a stronger model usually cuts the rejection rate faster than editing prompts does",
        "The worker briefs and acceptance criteria, since a high rejection rate usually means the task or the criteria are unclear"
      ],
      "answer": 3,
      "explanation": "High rejection usually points to unclear briefs or criteria, so read those before changing anything else. Loosening the verifier or adding a tie-breaker treats the symptom, and a bigger worker model spends money before the task is even well defined.",
      "sources": []
    },
    {
      "id": "architect-professional-youraidept-1-13",
      "scenario": "",
      "domain": 2,
      "stem": "A returns assistant runs on this system prompt: 'You are a helpful assistant for our store. Help customers with returns.' In production it sometimes promises refunds outside the 30-day window, answers unrelated shipping questions at length, and switches between paragraphs and bullet lists. Product wants its tone to keep adapting to each customer. Which revision fixes the underspecification?",
      "options": [
        "Replace the prompt with scripted replies for every situation, to be reproduced word for word with no deviation",
        "Keep the prompt as written and move to a larger model tier, which infers the store's unstated intent more reliably",
        "Add 'Be accurate and consistent. NEVER promise anything outside policy.' in capitals at the top and the bottom",
        "State the scope and handoff rule, the return policy and what to do at its edges, and the reply format; leave tone open"
      ],
      "answer": 3,
      "explanation": "The prompt never says what the policy is, where the assistant's scope ends, or what a reply should look like, so the model fills each gap differently on each run. Supplying those three things constrains what must be constant and leaves tone free. Emphasis without content names a policy the prompt still does not contain, and full scripts remove the variation product wants and break on the first unscripted case.",
      "sources": []
    },
    {
      "id": "architect-professional-youraidept-1-14",
      "scenario": "",
      "domain": 5,
      "stem": "A regulator asks how the agent avoids discriminatory outcomes in a decision-support use case. What must exist?",
      "options": [
        "Use of the largest available model tier, which carries the strongest fairness training",
        "A disclaimer in the output stating that the recommendation is advisory only",
        "A system prompt instructing the model to ignore protected attributes when reasoning",
        "Documented bias evaluation, human review on decisions, and monitoring with defined thresholds"
      ],
      "answer": 3,
      "explanation": "Evidence, oversight, monitoring: a regulator wants to see measurement and controls, not intent. A prompt instruction is the strongest distractor, but it is unverifiable on its own and proxies for protected attributes pass straight through it.",
      "sources": []
    },
    {
      "id": "architect-professional-youraidept-1-15",
      "scenario": "",
      "domain": 5,
      "stem": "Which change to an agent requires a fresh risk review?",
      "options": [
        "Changing the model tier used for a read-only summarization step",
        "Rewriting a tool description to improve selection accuracy",
        "Raising the retry count on a read-only search tool from two to three",
        "Adding a tool that can send, delete, or pay"
      ],
      "answer": 3,
      "explanation": "New capabilities with side effects change the risk profile. A model tier change on a read-only step is worth an eval run, but it does not add any action the agent could not already take.",
      "sources": []
    },
    {
      "id": "architect-professional-youraidept-1-16",
      "scenario": "",
      "domain": 1,
      "stem": "An agent's plan step produces good plans but execution drifts. What is the architectural response?",
      "options": [
        "Increase the planning depth so the plan covers more of the edge cases the executor might wander into during long runs",
        "Add a retry at the end of execution that reruns the task when the output fails validation",
        "Drop the separate planning step and let a single stronger model plan and execute in one pass",
        "Make the plan an explicit artifact that execution checks against, with a review step when it deviates"
      ],
      "answer": 3,
      "explanation": "Plans are useful when execution is held to them, so make the plan a checked artifact. A deeper plan does not stop the executor from ignoring it, and an end-of-run retry discovers the drift only after all the cost has been spent.",
      "sources": []
    },
    {
      "id": "architect-professional-youraidept-1-17",
      "scenario": "",
      "domain": 5,
      "stem": "How should an architect treat a model's refusal behavior in a regulated workflow?",
      "options": [
        "As a signal to tune away with the system prompt so the workflow completes reliably",
        "As the primary control, documented in the compliance file as the enforcement mechanism",
        "As one safety layer among several, with policy enforced in code and review regardless",
        "As a reason to route the refused requests to a less restrictive model tier"
      ],
      "answer": 2,
      "explanation": "Model refusals are one layer; policy is enforced in code, gates, and human review regardless of what the model does. Treating refusals as the primary control leaves compliance resting on behavior that changes with every model version.",
      "sources": []
    },
    {
      "id": "architect-professional-youraidept-1-18",
      "scenario": "",
      "domain": 6,
      "stem": "How should success be reported to executives for an agent that handles support tickets?",
      "options": [
        "The number of tickets the agent touched, the average handling time, and the uptime of the service",
        "Resolution rate, customer satisfaction, cost per ticket, escalation rate, and incidents, trended",
        "Tokens per day, cache hit rate, and average latency per response",
        "Prompt versions shipped and the eval pass rate per release"
      ],
      "answer": 1,
      "explanation": "Business outcomes, trended, are what executives can act on. Tickets touched and uptime describe activity rather than results, and eval pass rate is an engineering signal that says nothing about customers.",
      "sources": []
    },
    {
      "id": "architect-professional-youraidept-1-19",
      "scenario": "",
      "domain": 3,
      "stem": "A nightly enrichment job starts 500 concurrent read-only classification requests at 01:00. Traces show a wall of 429 responses in the first minute; the client retries each one immediately, the retries are rejected again, and the job now takes three times as long as it should. Which reliability control addresses this pattern?",
      "options": [
        "A higher retry limit, raised from three immediate attempts to ten, so that every request eventually gets through",
        "A concurrency cap under the limit with a gradual ramp, and backoff with jitter that honors any retry-after value",
        "Idempotency keys on every request, so that the retried classification calls cannot be processed a second time",
        "A larger model tier for the job, since bigger models are served from capacity with more headroom at night"
      ],
      "answer": 1,
      "explanation": "The trace shows a self-inflicted burst: launching everything at once exceeds the limit, and immediate retries re-create the burst. Pacing requests under the limit and spacing retries with backoff and jitter lets the job finish in one pass. More immediate retries make the wall higher. Idempotency keys guard side effects, and these calls have none.",
      "sources": []
    },
    {
      "id": "architect-professional-youraidept-1-20",
      "scenario": "",
      "domain": 1,
      "stem": "A logistics firm has standardized on Amazon Bedrock for IAM-based access and consolidated billing. The design for its market-research agent assumes Anthropic-hosted web search and code execution, because the prototype on the Anthropic API used them. What should the architect do before approving the design?",
      "options": [
        "Move the workload to the Anthropic API, since a prototype that worked there should stay there whatever procurement prefers",
        "Approve it as drawn, since the same model exposes the same tools and API features on whichever surface serves it",
        "Drop search and code execution from scope, since provider-hosted tools are never available outside the provider's own API",
        "Check which server-side tools the chosen surface offers, and plan client-side tools the team runs where one is missing"
      ],
      "answer": 3,
      "explanation": "Feature availability differs by surface, and tools that Anthropic hosts are among the features a cloud provider's surface may not offer, so check before the design depends on them; a tool the team implements and runs itself works on any surface. Assuming parity is the mistake that surfaces late, and moving surfaces throws away a procurement and security decision over a gap that has a design answer.",
      "sources": []
    },
    {
      "id": "architect-professional-youraidept-1-21",
      "scenario": "",
      "domain": 3,
      "stem": "A customer-facing assistant runs on one model through one endpoint. During a 20-minute incident, traces show overload errors from the provider, not rate limits; the client's three retries all failed and users saw error pages. The assistant is read-only except for a create-ticket tool. Which control addresses this failure without creating duplicate tickets?",
      "options": [
        "Bounded retries, then a fallback model or endpoint that has passed the evals, with ticket creation safe to replay",
        "Unlimited retries with no delay, so each conversation resumes at the first moment the provider has capacity again",
        "A request for a higher rate limit, so the organization has more headroom the next time that traffic is heavy",
        "A queue that holds user messages during incidents and answers them by email once the provider has recovered"
      ],
      "answer": 0,
      "explanation": "Retries cannot outlast a 20-minute overload, so the control is fallback routing to an alternative that has already passed the eval set, with the one side-effecting tool guarded so a replayed turn does not open a second ticket. Unlimited retries add load to an overloaded service, and a higher rate limit addresses the organization's quota, which was not the failure.",
      "sources": []
    },
    {
      "id": "architect-professional-youraidept-1-22",
      "scenario": "",
      "domain": 4,
      "stem": "A room-booking agent sometimes tells users no rooms are free on a day when many are. Logs for those sessions show the search tool returning a normal success result whose body reads 'calendar service timeout' with an empty room list. It happens in about 4% of sessions, at the same rate on every model tier tested. What is the root cause and the fix?",
      "options": [
        "Model mismatch; the task needs a larger tier that is able to read error text inside a successful result",
        "Prompt failure; add few-shot examples of users asking for rooms on busy days and receiving alternatives",
        "Tool error reported as success; return an explicit error result so the agent can retry or say the lookup failed",
        "Hallucination; instruct the agent to verify availability a second time before it tells the user anything"
      ],
      "answer": 2,
      "explanation": "The agent reasoned correctly from what the tool told it: success, no rooms. The defect is the tool wrapper disguising a failure as an empty result, and an equal rate across tiers rules out the model. Returning an explicit error lets the agent retry or tell the user the truth. Asking the agent to double-check treats a tool contract bug with prompt text.",
      "sources": []
    },
    {
      "id": "architect-professional-youraidept-1-23",
      "scenario": "",
      "domain": 3,
      "stem": "An internal agent reaches the CRM through an MCP server. In the current design one long-lived admin API key sits in the agent's system prompt so the model can pass it as a tool argument, and requests from all 400 employees run under that key. Which change addresses both risks in this design?",
      "options": [
        "Rotate the admin key every month and add a system prompt rule that the model must never reveal or repeat it",
        "Split the key into a read key and a write key, keep both in the prompt, and tell the model when to use each",
        "Keep the shared key in place and add an audit log that records the employee's name against every CRM call",
        "Hold credentials server-side, out of the model's context, and have the server act with each user's own scoped token"
      ],
      "answer": 3,
      "explanation": "There are two risks: a secret in the context can be extracted by injection or leak through logs, and one admin identity gives every employee admin reach. Moving the credential behind the server removes the exposure, and per-user scoped tokens remove the escalation. Rotation and a do-not-reveal rule leave both in place, and an audit log records the escalation without preventing it.",
      "sources": []
    },
    {
      "id": "architect-professional-youraidept-1-24",
      "scenario": "",
      "domain": 4,
      "stem": "A weekly quality score from an LLM judge jumped six points. That week the team moved the judge to a newer model; the product's own prompts and model did not change, and human spot checks show no difference in quality. Which correction keeps the metric trustworthy?",
      "options": [
        "Hold the judge fixed across comparisons, and check any new judge against human labels before re-baselining",
        "Use the product's own model as the judge from now on, so that both always change together on the same day",
        "Average the old judge's and the new judge's scores, so that the weekly trend line stays smooth across the change",
        "Report the new score as an improvement, since a newer judge model is the more accurate grader of the two"
      ],
      "answer": 0,
      "explanation": "The instrument changed, not the product, so scores before and after are not comparable. A judge is a versioned measuring device: keep it fixed while comparing, check a replacement against human labels, then re-baseline. Averaging two judges blends two scales into one meaningless number, and judging with the product's own model invites self-preference.",
      "sources": []
    },
    {
      "id": "architect-professional-youraidept-1-25",
      "scenario": "",
      "domain": 3,
      "stem": "A scheduling agent has six tools, nearly every task uses most of them, the definitions are small and never change, and the response budget is tight. An engineer proposes deferred tool loading with a search step, as best practice for agents. Which strategy fits this workload?",
      "options": [
        "Deferred loading for half the tools, chosen at random per session, to measure which of the six are really needed",
        "A subagent per tool, so that each definition is loaded only inside the subagent that is responsible for calling it",
        "Deferred loading, since discovering tools on demand always uses less context than loading the definitions up front",
        "All six definitions loaded up front in a stable, cacheable prefix, with no discovery step added to each task"
      ],
      "answer": 3,
      "explanation": "Progressive discovery pays when the catalog is large and each task touches a small part of it. Here the catalog is small, stable, and almost fully used, so discovery would add a round trip and a chance of missing a tool while saving almost nothing; loaded up front, the definitions sit in a cached prefix. Six subagents multiply calls for the same six definitions.",
      "sources": []
    },
    {
      "id": "architect-professional-youraidept-1-26",
      "scenario": "",
      "domain": 4,
      "stem": "A team has budget for 2,000 graded runs to compare two prompts on an agentic task. The same case can pass on one run and fail on the next about one time in five. The current plan runs prompt A once on 1,000 cases and prompt B once on a different 1,000. Which design gives an interpretable comparison within the budget?",
      "options": [
        "The current plan, since 1,000 independent cases per prompt is a large enough sample to average out the noise",
        "Both prompts on the same 200 cases, five trials per case for each, comparing the per-case differences",
        "Both prompts on the same 10 cases, 100 trials per case for each, so that run-to-run variance is fully removed",
        "All 2,000 runs on prompt B, compared against the pass rate that prompt A recorded in last quarter's report"
      ],
      "answer": 1,
      "explanation": "Two sources of noise have to be separated from the prompt effect: case difficulty and run-to-run variance. Using the same cases for both prompts removes the first, and repeated trials per case average out the second. Different cases per prompt confound prompt with case mix, and ten cases cannot represent the task however many times each is run.",
      "sources": []
    },
    {
      "id": "architect-professional-youraidept-1-27",
      "scenario": "",
      "domain": 6,
      "stem": "A stakeholder wants to skip evals to hit a launch date. Your position as the architect?",
      "options": [
        "Ship with production monitoring in place of evals, since live traffic is the more realistic test",
        "Hold the launch until the full eval suite passes, whatever that does to the date",
        "Agree, provided the stakeholder signs a written risk acceptance and the full evals run during the week after launch",
        "Explain the risk concretely, offer a reduced-scope launch that keeps the eval gate, and document the decision"
      ],
      "answer": 3,
      "explanation": "Trade scope, not the safety gate. A signed risk acceptance is the strongest distractor, since it records the decision, but it still puts an untested system in front of users, and monitoring finds failures after they have happened.",
      "sources": []
    },
    {
      "id": "architect-professional-youraidept-1-28",
      "scenario": "",
      "domain": 6,
      "stem": "A stakeholder wants a feature that the evals show is unreliable. Your move?",
      "options": [
        "Ship it behind a feature flag so that it can be turned off quickly if users begin to complain about it",
        "Show the eval results, state the risk, and propose a gated rollout or scope reduction",
        "Raise the eval threshold and ship once a stronger model tier clears it",
        "Decline the request and escalate to the sponsor with the eval numbers attached"
      ],
      "answer": 1,
      "explanation": "Evidence plus options keeps the decision with the stakeholder and the risk visible. A feature flag makes users the detectors of a failure you already know about, and escalating without options turns a design conversation into a standoff.",
      "sources": []
    },
    {
      "id": "architect-professional-youraidept-1-29",
      "scenario": "",
      "domain": 2,
      "stem": "What is the failure mode of caching aggressively in an agent with per-user personalization?",
      "options": [
        "Cached prefixes go stale, so users keep seeing policy text from before the last deployment",
        "The cache lifetime expires in the middle of a conversation, forcing a full uncached re-read of the prefix on the very next turn",
        "Personal content placed before the breakpoint defeats the cache, or a shared prefix built wrong leaks user data",
        "Cache writes cost more than reads, so low-repeat traffic pays a premium for no benefit"
      ],
      "answer": 2,
      "explanation": "Cache boundaries must respect data ownership and stability: personal data before the breakpoint kills the hit rate, and a shared prefix assembled from user data can leak across users. A cache expiring mid-conversation costs money but exposes nothing.",
      "sources": []
    },
    {
      "id": "architect-professional-youraidept-1-30",
      "scenario": "",
      "domain": 3,
      "stem": "An MCP server is shared by several teams' agents and performance degrades under load. First architectural move?",
      "options": [
        "Add a second server instance and split the teams by name across the two",
        "Rate limits and per-client quotas on the server, plus caching of read-heavy resources",
        "Reduce the number of tools exposed so each call carries less schema overhead",
        "Switch transports from HTTP to stdio so that each agent gets its own dedicated server process"
      ],
      "answer": 1,
      "explanation": "Shared services need quotas and caching so one heavy client cannot degrade the rest. A second instance doubles capacity once without addressing the fairness problem, and a per-agent stdio process shifts the load onto whatever backend the server calls.",
      "sources": []
    },
    {
      "id": "architect-professional-youraidept-1-31",
      "scenario": "",
      "domain": 2,
      "stem": "A client wants the agent to remember everything forever. Your design answer?",
      "options": [
        "Append every transcript to a vector index and retrieve the top matches into each prompt",
        "Store durable facts and decisions in a memory store with retention rules; load what a task needs",
        "Decline memory entirely and require the user to restate context at the start of each session",
        "Keep full transcripts in the prompt and rely on a long-context model tier to hold them"
      ],
      "answer": 1,
      "explanation": "Selective, governed memory beats hoarding: facts and decisions with retention rules, loaded on demand. Indexing every transcript keeps everything forever with no governance, which is the request restated rather than a design.",
      "sources": []
    },
    {
      "id": "architect-professional-youraidept-1-32",
      "scenario": "",
      "domain": 7,
      "stem": "After a team adopts AI-assisted development, pull request volume doubles. Reviewers approve AI-written changes quickly because the tests pass, and an incident is traced to a change whose author says only that Claude wrote it. Which control preserves human ownership of the code?",
      "options": [
        "A longer pull request description, generated by Claude, that explains the reasoning behind each change it made",
        "A label on AI-written pull requests that routes them to a second AI reviewer, whose approval allows the merge",
        "A ban on AI-written changes in the critical modules, with no change to how the other modules are reviewed",
        "A rule that whoever opens the pull request owns it and can explain it, with human approval required to merge"
      ],
      "answer": 3,
      "explanation": "Ownership has to sit with a person: the engineer who opens the change is its author whatever tool wrote it, and a human approval stands between it and the main branch. An AI reviewer is a useful extra check, not an owner. A generated explanation describes the change without anyone having understood it, and a ban in some modules leaves the ownership gap everywhere else.",
      "sources": []
    },
    {
      "id": "architect-professional-youraidept-1-33",
      "scenario": "",
      "domain": 5,
      "stem": "What is the purpose of a staged rollout for an agent change?",
      "options": [
        "Meeting the launch date while the remaining tests continue to run in parallel",
        "Collecting user feedback on the interface before committing to the design",
        "Reducing eval cost by testing on live traffic instead of maintaining a golden set",
        "Limiting blast radius while monitoring real behavior before full exposure"
      ],
      "answer": 3,
      "explanation": "Contain and observe: a stage limits who is affected while you watch real behavior. Stages complement evals rather than replace them, and using a rollout to skip tests puts real users in the role of the test set.",
      "sources": []
    },
    {
      "id": "architect-professional-youraidept-1-34",
      "scenario": "",
      "domain": 7,
      "stem": "A team's CLAUDE.md says merged files under migrations/ must never be edited. In long sessions Claude Code still edits one now and then, and a bad edit reached review last week. Which change makes the rule hold?",
      "options": [
        "A reviewer subagent that inspects the diff at the end of each session and reverts any migration changes",
        "Shorter sessions, restarted every hour, so that the instruction is always recent in the model's context",
        "A permission deny rule or PreToolUse hook that blocks edits under that path, whatever the model decides",
        "The same rule repeated in capitals at the top and the bottom of CLAUDE.md, so that it is harder to overlook"
      ],
      "answer": 2,
      "explanation": "CLAUDE.md is context the model weighs, not enforcement, so a rule that must always hold belongs in the harness: a deny rule or a PreToolUse hook stops the edit before it happens. Repetition and shorter sessions raise the odds of compliance without guaranteeing it, and reverting afterwards is detection, not prevention.",
      "sources": []
    },
    {
      "id": "architect-professional-youraidept-1-35",
      "scenario": "",
      "domain": 3,
      "stem": "An orchestrator delegates web research to a subagent that reads arbitrary public pages. The subagent's definition lists no tools, so it inherits everything the orchestrator has, including a tool that posts to the company status page and one with repository write access. Which change best applies least privilege?",
      "options": [
        "Give the subagent an explicit allowlist of search, fetch, and read tools; write tools stay with the orchestrator",
        "Keep the inherited tools and log every subagent tool call so the security team can review them at the end of the week",
        "Keep the inherited tools and move the subagent to a larger model tier, which is harder to steer with injected text",
        "Keep the inherited tools and state in the subagent's brief that it must not post or write while it is researching"
      ],
      "answer": 0,
      "explanation": "A component that reads untrusted content should hold only the tools its task needs, so an explicit read-only allowlist removes the damage an injected instruction could do. A brief is advisory and is exactly what injected text competes with, a larger model lowers the odds without removing the capability, and weekly log review finds the status-page post after customers have seen it.",
      "sources": []
    },
    {
      "id": "architect-professional-youraidept-1-36",
      "scenario": "",
      "domain": 2,
      "stem": "A coordinator agent spends most of its tokens re-reading subagent transcripts. Fix?",
      "options": [
        "A larger context window on the coordinator so that full transcripts fit without truncation or summarization",
        "Prompt caching on each transcript so that repeated reads cost less per token",
        "Subagents return structured summaries; the coordinator keeps a ledger instead of transcripts",
        "Fewer, larger subagents so there are fewer transcripts for the coordinator to read"
      ],
      "answer": 2,
      "explanation": "Structured returns keep the coordinator lean and its decisions grounded in what matters. Caching lowers the price of re-reading but not the context consumed, and fewer subagents just concentrates the same transcript volume.",
      "sources": []
    },
    {
      "id": "architect-professional-youraidept-1-37",
      "scenario": "",
      "domain": 2,
      "stem": "An infrastructure agent runs six-hour patching sessions with hundreds of tool calls, and the work continues the next day in a new session. Large log dumps from early tool calls crowd the context, yet the agent must never patch a host twice, so it needs a reliable record of what it has already done. Which strategy sustains accuracy across the sessions?",
      "options": [
        "Compaction alone, relying on the generated summary to carry the list of patched hosts into the next day's session",
        "Stale tool results cleared as the session grows, and a progress record the agent keeps in persistent memory",
        "The largest context window with nothing removed, so every tool result from the session stays available verbatim",
        "Maximum reasoning effort on every turn, so the agent reasons more carefully about which hosts it has already patched"
      ],
      "answer": 1,
      "explanation": "Two different needs call for two mechanisms: clearing old tool results keeps the working context lean within a session, and a memory record the agent writes and re-reads carries exact state across sessions. Compaction is the strongest distractor, but a summary lives inside one conversation and can lose the precise host list. Reasoning effort changes how hard the model thinks, not what it can remember.",
      "sources": []
    },
    {
      "id": "architect-professional-youraidept-1-38",
      "scenario": "",
      "domain": 1,
      "stem": "When should an architect prefer a deterministic function over a model call inside a workflow?",
      "options": [
        "Only for arithmetic and date math, where model error rates are known to be high",
        "When the step is on the critical path, keeping model calls for background work",
        "Only when latency matters, since a model call on a small tier is comparable in cost",
        "Whenever the logic is fully specifiable; code is cheaper, faster, and testable"
      ],
      "answer": 3,
      "explanation": "Do not spend a model on what code can do: anything fully specifiable belongs in code regardless of where it sits in the workflow. Restricting this to math or to the critical path leaves plenty of deterministic logic paying model cost and variance.",
      "sources": []
    },
    {
      "id": "architect-professional-youraidept-1-39",
      "scenario": "",
      "domain": 1,
      "stem": "An insurer maps its claims process: extract fields from submitted documents, check coverage against policy rules, draft a settlement recommendation, decide the claim, and notify the claimant. The regulator holds a named adjuster accountable for each decision, and a wrongly denied claim is hard to undo. Which delegation is right?",
      "options": [
        "Claude decides whenever its stated confidence is above 95%, and adjusters handle only the claims that fall below that",
        "Claude runs all five steps, and adjusters audit a 5% sample of the decisions each week to catch any systematic errors",
        "Claude extracts and drafts, coded rules check coverage, the adjuster decides each claim, and routine notices are automated",
        "Adjusters keep all five steps, and Claude is limited to proofreading the notification letters before they are sent out"
      ],
      "answer": 2,
      "explanation": "Assign by reversibility, stakes, and accountability: extraction and drafting are checkable and cheap to correct, coverage rules are fully specifiable so they belong in code, and the decision stays with the person the regulator holds accountable. Weekly sampling finds wrong denials after claimants have received them, and a self-reported confidence score does not move accountability off the adjuster.",
      "sources": []
    },
    {
      "id": "architect-professional-youraidept-1-40",
      "scenario": "",
      "domain": 4,
      "stem": "Cost telemetry for a chat assistant shows input tokens at 92% of spend. Every request sends a 14,000-token block of tool definitions and system prompt, then a short user message. Caching is enabled with a breakpoint at the end of the system prompt, yet cache-read tokens are near zero. The system prompt opens with the current timestamp and a request ID. Outputs must not change. Which optimization fits?",
      "options": [
        "Cut the system prompt and tool descriptions by half, so each request pays for 7,000 uncached tokens and not 14,000",
        "Move the assistant to the smallest model tier, where each of the uncached input tokens costs a great deal less",
        "Send requests through asynchronous batch processing, which is billed at a discount to standard requests",
        "Move the timestamp and request ID after the breakpoint, so the cached prefix is identical across requests"
      ],
      "answer": 3,
      "explanation": "Caching matches on an exact prefix, and a timestamp at the top makes every prefix unique, so nothing is ever read back. Moving the volatile values behind the breakpoint restores hits without touching what the model is told. Halving the prompt or dropping a tier risks the output-quality floor, and batch processing does not suit a chat that needs an immediate reply.",
      "sources": []
    },
    {
      "id": "architect-professional-youraidept-1-41",
      "scenario": "",
      "domain": 3,
      "stem": "A support knowledge base holds two million articles, so indexing is unavoidable. Chunks such as 'the limit is 500 per minute' no longer say which product they describe, and queries that quote exact error codes are missed by embedding search. The latency budget allows a reranking step. Which configuration gives the best retrieval quality within those limits?",
      "options": [
        "Embeddings only, with chunk size raised to whole articles so that every chunk carries the full context of its source",
        "Keyword search only, since exact error codes matter most and embeddings are what is missing them at the moment",
        "Context added to each chunk before embedding and keyword indexing, hybrid search, a reranker, and a no-answer fallback",
        "Embeddings only, with top-k raised from 5 to 50 so the right chunk is more likely to be somewhere in the results"
      ],
      "answer": 2,
      "explanation": "Each symptom has a matching fix: a short document-derived context restores what the chunk lost, a keyword index alongside embeddings catches exact codes, and a reranker orders the merged candidates. The fallback matters as much: when nothing clears the relevance bar the system should say so, not answer from weak chunks. Whole-article chunks blur the embedding, and a larger top-k passes more noise without finding codes the embeddings never matched.",
      "sources": []
    },
    {
      "id": "architect-professional-youraidept-1-42",
      "scenario": "",
      "domain": 5,
      "stem": "What belongs in the audit record for an agent action that changed a customer's data?",
      "options": [
        "The final state of the record and the user id of the session owner",
        "Who or what triggered it, the inputs, the tool call and result, the approval if any, and a timestamp",
        "The full conversation transcript, stored against the ticket for that customer",
        "The before and after state of the record plus the model version and prompt version that produced the change"
      ],
      "answer": 1,
      "explanation": "The record has to make the action reconstructable: trigger, inputs, call, result, approval, time. Before and after states show what changed but not why or who allowed it, and a raw transcript is hard to query and often contains data the audit should not.",
      "sources": []
    },
    {
      "id": "architect-professional-youraidept-1-43",
      "scenario": "",
      "domain": 5,
      "stem": "Which incident-response element is specific to agent systems?",
      "options": [
        "The ability to halt autonomous actions immediately and replay decisions from logs",
        "A public status page updated while the incident is in progress",
        "An on-call rotation with paging tied to error rate and latency alerts on the agent service",
        "A blameless postmortem held within a fixed window after resolution"
      ],
      "answer": 0,
      "explanation": "Kill switch plus replay: an agent can keep acting during an incident, and understanding what it decided needs the decision log. Paging, postmortems, and status pages apply to any production system.",
      "sources": []
    },
    {
      "id": "architect-professional-youraidept-1-44",
      "scenario": "",
      "domain": 1,
      "stem": "Which signal tells you a workflow step should become a model call rather than code?",
      "options": [
        "It is slow in code, and a small model tier would return an answer faster",
        "It runs on every request, so a model call's consistency matters more than its cost",
        "Its inputs are unstructured or ambiguous and rules keep failing on edge cases",
        "It is the step users complain about most, regardless of what the complaints say"
      ],
      "answer": 2,
      "explanation": "Ambiguity is where models earn their cost. A step that runs on every request is the last place to add model latency and variance, and user complaints about a deterministic step usually mean a bug rather than a need for judgment.",
      "sources": []
    },
    {
      "id": "architect-professional-youraidept-1-45",
      "scenario": "",
      "domain": 6,
      "stem": "A draft SLA for a claims-summary assistant commits to '100% factual accuracy in every summary' and 'responses in under 2 seconds at all times'. The architecture is retrieval plus a large-tier model, with human review of flagged cases; it measures 97.5% accuracy on the agreed eval set and a p95 latency of 6 seconds. What should the architect do before the SLA is signed?",
      "options": [
        "Keep both figures in the SLA, and add a notice in the product telling users that summaries may contain errors",
        "Accept the accuracy clause, since grounding in retrieved documents removes errors, and renegotiate only the latency",
        "Sign it, and plan a prompt-tuning program after go-live to close the remaining gap to the two commitments",
        "Flag both; propose an eval-set accuracy threshold with a review path, and a percentile latency target"
      ],
      "answer": 3,
      "explanation": "Neither commitment can be met by this architecture: no model-based system delivers 100% accuracy, and 'at all times' is not how latency behaves. The resolution is to restate each as something measurable the design can meet, or to change the design if two seconds is a real requirement. Grounding reduces errors without eliminating them, so accepting the accuracy clause signs up to a breach.",
      "sources": []
    },
    {
      "id": "architect-professional-youraidept-1-46",
      "scenario": "",
      "domain": 1,
      "stem": "A multi-agent system fails in cascades when one worker misbehaves. What architectural controls apply?",
      "options": [
        "Redundant workers per task with majority voting, so a single misbehaving worker is outvoted by the others",
        "Timeouts, bounded retries, circuit breakers per worker, and a coordinator that can stop the run",
        "Stricter output schemas and a shorter system prompt per worker, reducing the chance that any worker misbehaves",
        "A larger context window for the coordinator so it can hold every worker transcript and spot problems itself"
      ],
      "answer": 1,
      "explanation": "Limits and a coordinator that can halt the run are what contain cascading failures. Voting adds workers and cost without a way to stop a run that is going wrong, and prevention through stricter schemas does not contain the failures that still occur.",
      "sources": []
    },
    {
      "id": "architect-professional-youraidept-1-47",
      "scenario": "",
      "domain": 4,
      "stem": "A team must decide whether to change model tier for an invoice-matching agent. The process: match each invoice to a purchase order, flag discrepancies, route exceptions to accounts-payable clerks. What the business cares about is wrong payments and clerk rework. The current eval is 30 hand-picked clean invoices, scored on whether the output parses. Which evaluation supports the decision?",
      "options": [
        "The same check on 300 clean invoices, since ten times the sample gives the parse rate a much tighter estimate",
        "A clerk satisfaction survey taken two weeks after the new tier goes live, compared with the survey before it",
        "A public document-understanding benchmark, since an independent score is more credible to the finance leadership",
        "Real invoices in production proportions, messy ones included, scored on match and flag decisions clerks verified"
      ],
      "answer": 3,
      "explanation": "A valid eval samples the distribution the system actually sees and scores the decision the business cares about: did it match and flag correctly, as verified by the people who own the outcome. Parse rate on clean invoices measures neither, at any sample size. A survey after go-live is evidence about a decision that has already been made.",
      "sources": []
    },
    {
      "id": "architect-professional-youraidept-1-48",
      "scenario": "",
      "domain": 2,
      "stem": "Which practice makes a prompt library maintainable across a large team?",
      "options": [
        "A single senior owner for the whole library who personally approves every change",
        "Ownership per prompt, versioning, an eval per prompt, and a change process",
        "A shared document where any engineer can edit, with a weekly review of the accumulated diff",
        "A freeze on all prompts outside a monthly release window, with edits batched"
      ],
      "answer": 1,
      "explanation": "Prompts are production assets; manage them as such, with an owner, history, and a test per prompt. A single approver becomes the bottleneck and still has no eval to check against, and a freeze slows change without making it safer.",
      "sources": []
    },
    {
      "id": "architect-professional-youraidept-1-49",
      "scenario": "",
      "domain": 3,
      "stem": "How do you keep a 60-tool integration surface manageable for an agent?",
      "options": [
        "Merge related tools into a few generic ones with a mode parameter that selects the behavior",
        "Sort the tool list by usage and drop the bottom 40, since rarely used tools add noise",
        "Give the model all 60 with a routing table in the system prompt that maps each user intent to the right tool",
        "Partition tools by task into specialist subagents or dynamic tool loading, each with a small relevant set"
      ],
      "answer": 3,
      "explanation": "Small, relevant tool sets per context is what keeps selection accurate. Generic tools with a mode parameter move the choice into an argument the model fills in less reliably, and dropping the rare tools removes capability rather than managing it.",
      "sources": []
    },
    {
      "id": "architect-professional-youraidept-1-50",
      "scenario": "",
      "domain": 2,
      "stem": "Which caching strategy suits a system with a large stable policy document and per-user variable content?",
      "options": [
        "Skip caching, since per-user variation means most requests miss and the cache write premium is wasted",
        "Cache the policy document as the prefix and put per-user content after the breakpoint",
        "Cache each user's full conversation as its own prefix so that repeat visits hit the cache",
        "Place the user content first so the model sees it before the policy, then cache the policy block"
      ],
      "answer": 1,
      "explanation": "Stable prefix cached, variable suffix uncached. Putting user content first breaks the shared prefix for every request, and per-user caches only pay off for the rare user who returns within the cache lifetime.",
      "sources": []
    },
    {
      "id": "architect-professional-youraidept-1-51",
      "scenario": "",
      "domain": 1,
      "stem": "A health-benefits client's contract requires that the model provider store no prompts or outputs once each response is returned, and the team holds a zero-retention arrangement on its API organization for that reason. An engineer proposes a hosted, stateful agent runtime so the team no longer has to run the agent loop. What is the right call?",
      "options": [
        "Run the loop on stateless model calls, keep session state in your own stores, and check each feature's eligibility first",
        "Adopt the hosted runtime and encrypt transcripts with your own keys, since encrypted history does not count as retained",
        "Adopt the hosted runtime and delete each session as soon as it finishes, so nothing is left stored for more than a few minutes",
        "Adopt the hosted runtime and pin inference to one geography, since keeping processing in-region satisfies the contract"
      ],
      "answer": 0,
      "explanation": "A stateful hosted runtime works by keeping session history on the provider's side, which is the opposite of a no-storage commitment, so the loop and its state have to live with the team, and each feature should be checked against the arrangement before it is used. Deleting sessions afterwards is the strongest distractor, but stored-then-deleted is not never-stored. A geography setting governs where data is processed, not whether it is kept.",
      "sources": []
    },
    {
      "id": "architect-professional-youraidept-1-52",
      "scenario": "",
      "domain": 4,
      "stem": "A pairwise LLM judge compares outputs from prompt A and prompt B, always showing B second, and prefers B in 64% of pairs. Human reviewers prefer B in 51% of a 100-pair sample. When the team reverses the order, the judge prefers A in 61% of pairs. Which correction addresses the bias responsible?",
      "options": [
        "Judge each pair in both orders and count a win only when the two verdicts agree, treating a split as a tie",
        "Add a line to the judge prompt instructing it to be impartial and to ignore the order of the two answers",
        "Triple the number of pairs, so the judge's preference rate is estimated with a narrower confidence interval",
        "Replace the judge with a larger model tier, since stronger models are less affected by presentation order"
      ],
      "answer": 0,
      "explanation": "The verdict follows the slot, not the content, which is position bias, and the fix is structural: run both orders and keep only consistent verdicts. An impartiality instruction asks the judge to correct a bias it does not perceive. More pairs give a tighter estimate of the same biased number.",
      "sources": []
    },
    {
      "id": "architect-professional-youraidept-1-53",
      "scenario": "",
      "domain": 4,
      "stem": "A user asks about the warranty period for one product. The trace shows the retriever returned five chunks, all about a different product with a similar name, and the model answered with that product's warranty, consistent with the chunks it was given. What is the root cause and the corrective action?",
      "options": [
        "Model mismatch; move generation to a larger tier that can tell two similar product names apart",
        "Hallucination; add an instruction to answer only from the provided context and to decline when it is unsure",
        "Prompt failure; add few-shot examples showing correct warranty answers for several different products",
        "Retrieval failure; filter by product identifier and add keyword matching so the right chunks return"
      ],
      "answer": 3,
      "explanation": "The model was faithful to its context; the context was wrong. That places the fault in retrieval, and the fix belongs there: a metadata filter and exact-term matching for product names. An answer-only-from-context instruction is the strongest distractor, but the model already did exactly that.",
      "sources": []
    },
    {
      "id": "architect-professional-youraidept-1-54",
      "scenario": "",
      "domain": 1,
      "stem": "A system uses one prompt for five customer segments and quality varies by segment. Approach?",
      "options": [
        "Add few-shot examples from the weakest segment until its scores match the others",
        "Raise the model tier for all segments, since the variance reflects a capability limit",
        "Expand the single prompt with a section per segment so the model applies the right guidance",
        "Route by segment to specialized prompts and evaluate each route separately"
      ],
      "answer": 3,
      "explanation": "Routing plus per-route evals lets each segment be tuned and measured on its own. Segment sections in one prompt still compete for attention and are evaluated as a blend, and examples from the weakest segment can shift quality on the others.",
      "sources": []
    },
    {
      "id": "architect-professional-youraidept-1-55",
      "scenario": "",
      "domain": 3,
      "stem": "A CI agent must run the company's deploy CLI, which is already installed on the runner, authenticates with the runner's short-lived credentials, and is always invoked the same way. A developer proposes wrapping it in a new MCP server for standardization. The constraints are low latency, no new long-running service to secure, and a single consumer. Which connection mechanism do the constraints favor?",
      "options": [
        "A direct CLI call through the shell tool, limited by a permission rule that allows only that one command",
        "A REST service in front of the CLI, called over HTTP with a static token stored in the pipeline's configuration",
        "A handoff to a separate deploy agent, which owns the CLI and decides how to carry out each deployment request",
        "The MCP server, since a standard protocol is always the safer and more maintainable way to expose a tool to an agent"
      ],
      "answer": 0,
      "explanation": "With one consumer and one fixed invocation, a scoped direct call is the fastest and smallest surface: no new service, no new credentials. An MCP server earns its cost when several clients share an integration or need discovery, which is not this case. A deploy agent puts a model in the path of a deterministic command, and the REST wrapper adds both a service and a long-lived token.",
      "sources": []
    },
    {
      "id": "architect-professional-youraidept-1-56",
      "scenario": "",
      "domain": 7,
      "stem": "One team has a proven release-notes workflow in Claude Code: a skill, two slash commands, a reviewer subagent, a formatting hook, and an MCP configuration for the issue tracker. Twelve other teams copy the files from a wiki page, and the copies have drifted. How should the workflow be packaged and distributed?",
      "options": [
        "As a setup script on a shared drive that copies the files into each engineer's home directory when it is run",
        "As a fork of the original team's repository settings folder, which each team then maintains for itself",
        "As a plugin bundling all five parts, versioned and published in an internal marketplace that teams install from",
        "As a section in each repository's CLAUDE.md that describes the workflow and links to the wiki page for the files"
      ],
      "answer": 2,
      "explanation": "A plugin is the unit that carries skills, commands, subagents, hooks, and MCP configuration together, and a marketplace gives every team one versioned source to install and update from. CLAUDE.md carries instructions, not hooks or server configuration. A copy script and per-team forks are the current drift with extra steps.",
      "sources": []
    },
    {
      "id": "architect-professional-youraidept-1-57",
      "scenario": "",
      "domain": 1,
      "stem": "A long-running agent must survive process restarts. What is required?",
      "options": [
        "Idempotent tools, so that re-running the task from the first turn after a restart produces the same result",
        "A larger context window so the full history fits when the process reloads the last transcript",
        "Durable state: the plan, progress, and pending tool results persisted outside the process",
        "A supervisor that restarts the process and re-sends the original request with a note to continue where it left off"
      ],
      "answer": 2,
      "explanation": "Durability lives outside the process: persist the plan, progress, and pending results so a restart resumes rather than restarts. Idempotent tools make a full re-run safe but still throw away all the work, and a note to continue gives the new process nothing to continue from.",
      "sources": []
    },
    {
      "id": "architect-professional-youraidept-1-58",
      "scenario": "",
      "domain": 2,
      "stem": "A retailer classifies four million product reviews a day into twelve categories. Per-item latency does not matter; throughput and cost per item do, and the budget is fixed. The quality bar is 93% agreement with human labels. On the eval set the smallest tier scores 94.1%, the middle tier 95.0%, and the largest 95.4%. Which tier should run the workload?",
      "options": [
        "The largest tier for long reviews and the smallest for short ones, since longer text is harder to classify well",
        "The largest tier, since at four million items a day even a one-point accuracy gain prevents thousands of errors",
        "The smallest tier, since it clears the bar at the lowest cost per item and the highest throughput of the three",
        "The middle tier, since it balances the three constraints and leaves a safety margin above the quality bar"
      ],
      "answer": 2,
      "explanation": "Choose the cheapest tier that satisfies every binding constraint. The smallest tier is above the quality bar, and cost and throughput are the constraints that bind; the middle and largest tiers buy accuracy the bar does not ask for with budget the workload does not have. A margin is a reason to monitor agreement over time, not to pay a higher tier's price on four million items a day.",
      "sources": []
    },
    {
      "id": "architect-professional-youraidept-1-59",
      "scenario": "",
      "domain": 3,
      "stem": "An HR assistant answers about 5,000 employee questions a day from a 60-page policy handbook that changes twice a year. Answers often draw on several sections at once. The team's plan is chunking, embeddings, and a vector database. Which retrieval architecture fits this corpus and query pattern?",
      "options": [
        "The planned pipeline, since retrieval keeps prompts short and is the standard design for document question answering",
        "The whole handbook in the prompt as a cached prefix, with each employee's question placed after the breakpoint",
        "Agentic search, giving the model tools to list and open sections and letting it explore the handbook per question",
        "A subagent per handbook section, with a coordinator that sends each question to the sections that seem relevant"
      ],
      "answer": 1,
      "explanation": "A small, stable corpus that fits comfortably in context needs no retrieval step: putting all of it in a cached prefix removes retrieval misses on multi-section questions, and at this volume the prefix stays warm so cost and latency stay low. A pipeline adds infrastructure and a failure mode the corpus does not require, and agentic search spends several tool round trips to find text that could simply be present.",
      "sources": []
    },
    {
      "id": "architect-professional-youraidept-1-60",
      "scenario": "",
      "domain": 1,
      "stem": "A startup with no platform team wants a research assistant whose tasks run for an hour or more, keep files in a workspace between turns, and resume after the user closes the browser. It calls the Anthropic API directly and has no residency or zero-retention obligations. The founder's draft is a Messages API loop inside a serverless function with a 15-minute limit. Which runtime fits best?",
      "options": [
        "Claude Managed Agents, accepting that the loop, the sandbox, and the stored session history then sit with Anthropic",
        "The draft, extended so each invocation passes the full transcript to the next one when the 15-minute limit is reached",
        "The Agent SDK inside the same serverless function, since its built-in tools remove the need for a persistent workspace",
        "A single Messages API call with the largest output limit, so the task finishes in one request and needs no stored state"
      ],
      "answer": 0,
      "explanation": "Long-running, stateful sessions with a persistent workspace are what a hosted agent runtime provides, and this team has no one to operate that itself. The trade-off is custody and control: session history is stored on Anthropic's side and the loop is less customizable, which is acceptable here because no retention or residency obligation applies. Chaining serverless invocations rebuilds durable state badly, and the SDK still needs somewhere durable to run.",
      "sources": []
    },
    {
      "id": "architect-professional-youraidept-1-61",
      "scenario": "",
      "domain": 5,
      "stem": "What should a change-management process require before an agent's tool set expands?",
      "options": [
        "A code review of the tool wrapper and a passing run of the existing eval set",
        "A risk review of the new capabilities, updated gates, tests, and a staged rollout",
        "A load test of the new tool and a rate limit configured on the MCP server",
        "Approval from the tool's system owner and an updated tool description"
      ],
      "answer": 1,
      "explanation": "Capability changes are risk changes. A code review plus the existing evals is the strongest distractor, but the existing evals were written for the old tool set and say nothing about what the new tool can do wrong.",
      "sources": []
    },
    {
      "id": "architect-professional-youraidept-1-62",
      "scenario": "",
      "domain": 3,
      "stem": "A production agent's accuracy dropped after a tool provider changed its response format. What should have caught it?",
      "options": [
        "A larger eval set run before each of your own releases, covering more of the tool paths",
        "Contract tests on tool responses plus a scheduled eval that alerts on drift",
        "Pinning the provider's API version in the client so that format changes could not reach production",
        "Schema validation in the tool wrapper that coerces unexpected fields to safe defaults"
      ],
      "answer": 1,
      "explanation": "External dependencies change on their own schedule; contract tests and scheduled evals detect it before users do. Pre-release evals only run when you ship, so a change on the provider's side slips through, and silent coercion hides the break instead of surfacing it.",
      "sources": []
    },
    {
      "id": "architect-professional-youraidept-1-63",
      "scenario": "",
      "domain": 7,
      "stem": "A Claude Code deployment across a 200-engineer org needs consistent behavior. Which lever scales?",
      "options": [
        "Each engineer's user-level settings and memory, tuned during an onboarding workshop",
        "An internal wiki with recommended prompts and a Slack channel for questions",
        "A central prompt-engineering team that reviews a sample of each engineer's session transcripts weekly",
        "Checked-in CLAUDE.md, shared skills, hooks, and project-scoped MCP config"
      ],
      "answer": 3,
      "explanation": "Configuration in the repo scales: every engineer gets the same instructions, skills, hooks, and MCP servers on checkout. Wikis and workshops depend on people remembering, and per-user settings drift the moment someone edits theirs.",
      "sources": []
    },
    {
      "id": "architect-professional-youraidept-1-64",
      "scenario": "",
      "domain": 5,
      "stem": "A hiring assistant used for decision support shortlists applicants from one group 14 points less often. Its few-shot examples are past 'good hire' decisions from years when that group made up 4% of hires. Replacing them with balanced examples written from the job criteria cuts the gap to 2 points. Swapping names on otherwise identical applications changes nothing, and the eval set is evenly balanced. What is the source of the bias, and the mitigation?",
      "options": [
        "Model capability; move to the largest tier, which has been trained to be more even-handed across groups",
        "Prompt framing; reword the instructions to tell the model to disregard demographic signals when it scores",
        "Data bias in the examples; rebuild them from the job criteria, keep monitoring the gap, and keep human review",
        "Evaluation design; resample the eval set until the measured gap between the groups falls below one point"
      ],
      "answer": 2,
      "explanation": "The evidence isolates the source: changing the examples moves the gap, changing the names does not, and the eval set is balanced, so the bias came in through historical labels used as examples. The mitigation goes to that source, with monitoring and human review kept in place. Rewording instructions addresses a framing problem the name-swap test did not find, and resampling the eval set until the number looks better hides the gap.",
      "sources": []
    },
    {
      "id": "architect-professional-youraidept-1-65",
      "scenario": "",
      "domain": 1,
      "stem": "A support organization's goal this quarter is cost efficiency with its 30-second response SLA intact. Three proposals compete. A multi-agent research step lifts resolution from 71% to 74%, at six times the tokens and 90-second responses. Routing the 60% of tickets that are simple to a small-tier templated workflow keeps resolution flat, cuts cost 45%, and stays within the SLA. A voice interface has no measured effect on resolution. Which should the architect back?",
      "options": [
        "The voice interface, since it is the only proposal that customers will notice and it differentiates the product",
        "The multi-agent proposal, since a three-point gain in resolution is the largest quality improvement on the table",
        "The routing proposal, since it delivers the stated outcome, lower cost at the same resolution rate, inside the SLA",
        "The multi-agent and routing proposals together, since the savings from routing would pay for the extra research tokens"
      ],
      "answer": 2,
      "explanation": "Pick the option that moves the stated business outcome inside the stated ceiling. Routing cuts cost with no loss of resolution and keeps the SLA; the multi-agent step breaks the SLA on every ticket it touches, so it fails the constraint whatever it does for quality. Combining the two is the strongest distractor, but funding an SLA breach with savings still leaves an SLA breach.",
      "sources": []
    },
    {
      "id": "architect-professional-youraidept-1-66",
      "scenario": "",
      "domain": 3,
      "stem": "Your agent's tool surface has grown to 60 tools and accuracy is falling. Best structural fix?",
      "options": [
        "Group tools behind fewer well-scoped interfaces or route to specialist subagents with small tool sets",
        "Rewrite all 60 descriptions with examples and add a tool-selection few-shot block to the system prompt",
        "Move to a larger model tier, since tool selection accuracy scales with capability at this tool count",
        "Order the tool list by call frequency so the most used tools appear first in the model's context"
      ],
      "answer": 0,
      "explanation": "Large flat tool sets degrade selection, so partition them. Better descriptions help at the margin but leave 60 candidates competing for every call, and ordering by frequency does nothing for the rare tools that cause most of the errors.",
      "sources": []
    },
    {
      "id": "architect-professional-youraidept-1-67",
      "scenario": "",
      "domain": 5,
      "stem": "An audit asks why the agent took a specific action last month. What lets you answer?",
      "options": [
        "The agent's memory store, which records the facts it had learned by that date",
        "A replay of the request on today's system with the same inputs to reproduce the decision",
        "Per-call logs of inputs, tool calls, results, and decisions, retained per policy",
        "The prompt version deployed that month and the eval results attached to its release"
      ],
      "answer": 2,
      "explanation": "Auditability is logging plus retention: the record of what actually happened. A replay on today's system produces today's decision, not last month's, and the prompt version explains the rules rather than the specific action.",
      "sources": []
    },
    {
      "id": "architect-professional-youraidept-1-68",
      "scenario": "",
      "domain": 3,
      "stem": "A retrieval-augmented agent returns confident answers from stale documents. Fix?",
      "options": [
        "A system prompt instruction telling the model to hedge when it is unsure whether a source is current",
        "A larger retrieval window so that newer documents are more likely to appear among the results",
        "Freshness metadata in the index, ranking or filtering by recency, and surfacing dates in the answer",
        "A reranker tuned on relevance so the most on-topic chunk wins regardless of its age"
      ],
      "answer": 2,
      "explanation": "Freshness is a retrieval property: index the dates, rank on them, and show them. A relevance reranker will happily pick an on-topic but outdated chunk, and a hedging instruction cannot tell the model which sources are stale.",
      "sources": []
    },
    {
      "id": "architect-professional-youraidept-1-69",
      "scenario": "",
      "domain": 3,
      "stem": "Which metrics tell you a production agent is drifting?",
      "options": [
        "Ticket volume from users, time to first response from the team, and the count of open bugs tagged to the agent",
        "Tool error rate, cost per completed task, latency, and eval scores tracked over time",
        "Token volume per day, API error codes, and the number of prompt versions shipped in the quarter",
        "Uptime of the agent service, p99 latency of the model endpoint, and the provider's status page history"
      ],
      "answer": 1,
      "explanation": "Operational signals tracked over time show drift before users complain. Uptime and endpoint latency describe availability, not quality, and user ticket volume is a lagging signal that arrives after the drift has done damage.",
      "sources": []
    },
    {
      "id": "architect-professional-youraidept-1-70",
      "scenario": "",
      "domain": 6,
      "stem": "A stakeholder wants \"an agent for everything\". What do you establish before building?",
      "options": [
        "Success metrics, the tasks in scope, and which decisions stay with people",
        "A pilot with the widest possible scope so that real usage reveals which tasks are worth keeping",
        "The full tool inventory the agent would need and the MCP servers that expose each system",
        "The model tier, the token budget per task, and the evaluation harness for the first release"
      ],
      "answer": 0,
      "explanation": "Scope and metrics first. Without them there is nothing to evaluate against and no way to say no. A wide pilot defers the scoping decision to usage data that nobody has defined how to judge, and tool inventories follow from scope rather than preceding it.",
      "sources": []
    }
  ]
};
