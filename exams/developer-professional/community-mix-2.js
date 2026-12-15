// Claude Certified Developer – Professional · Community mix 2
// Source: Your AI Department, Preporato, Practica, CertSafari, Cred Farmer, https://youraidept.com/network/claude-certification-practice-exam (unofficial practice material)
window.EXAM_DATA = {
  "id": "developer-professional/community-mix-2",
  "name": "Community mix 2",
  "kind": "mock",
  "title": "Claude Certified Developer – Professional",
  "subtitle": "Community mix 2 · 70 questions",
  "timeLimitSec": 7200,
  "passScaled": 720,
  "note": "Unofficial CCDV-P practice by Your AI Department, Preporato, Practica, CertSafari, Cred Farmer: 70 questions in 120 minutes, like the real exam, weighted by the exam guide's domains. 9 are multiple response: the question says how many answers to select, and it scores only when every pick is right.",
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
    "name": "Your AI Department, Preporato, Practica, CertSafari, Cred Farmer",
    "url": "https://youraidept.com/network/claude-certification-practice-exam"
  },
  "questions": [
    {
      "id": "developer-professional-community-mix-2-1",
      "scenario": "",
      "domain": 7,
      "stem": "A project's shared Claude Code settings deny `Bash(curl:*)`. A developer adds an allow rule for `Bash(curl https://status.internal.example/*)` in their own local settings, but curl calls to that address are still blocked. Why?",
      "options": [
        "Claude Code must be restarted after any settings change before a new allow rule starts to take effect",
        "Deny rules are checked before allow rules, so a matching deny blocks the call whatever allow rules exist",
        "Project settings outrank local settings, so a rule in the local file is ignored whenever the two conflict",
        "Allow rules for network commands only take effect when they are written in the managed settings file"
      ],
      "answer": 1,
      "explanation": "Permission rules evaluate deny, then ask, then allow, so an allow rule can't carve an exception out of a matching deny; the deny itself has to be narrowed where it is defined (B). Local settings sit above project settings in precedence (C is backwards), a restart (A) wouldn't change the rule order, and allow rules work in any scope (D).",
      "sources": []
    },
    {
      "id": "developer-professional-community-mix-2-2",
      "scenario": "",
      "domain": 2,
      "stem": "In an agent loop, some responses stop with stop_reason max_tokens while the last content block is a tool_use whose input is cut off mid-JSON. The harness tries to parse and execute the block, and tools receive malformed or partial arguments. What should the harness do?",
      "options": [
        "Append a user message asking the model to continue, so that it completes the JSON in its next response",
        "Lower the output limit further, so that the model learns to keep its tool arguments short enough to fit",
        "Check stop_reason before running tools, and on a truncated tool_use re-issue the request with a higher max_tokens",
        "Repair the truncated JSON with a tolerant parser and run the tool with whichever arguments could be recovered from it"
      ],
      "answer": 2,
      "explanation": "A response cut off by the output limit is incomplete, and a partial tool call must never be executed. The documented handling is to retry the request with a larger max_tokens so the full call is produced. Repairing JSON risks running a tool with wrong arguments, and a tool_use block left without a matching tool_result makes the follow-up request invalid rather than continuing it.",
      "sources": []
    },
    {
      "id": "developer-professional-community-mix-2-3",
      "scenario": "",
      "domain": 8,
      "stem": "Six coding agents work in parallel on separate tasks in one checkout of a repository. They overwrite each other's edits, and test runs fail unpredictably because the working tree keeps changing underneath them. What is the standard fix?",
      "options": [
        "A file-level lock service that each agent must acquire before editing, releasing the lock once its own tests have passed",
        "A separate git worktree and branch per agent, each with its own build and test state, integrated through pull requests",
        "A rule that every agent commits to the shared branch after each edit, so that the others always see the latest state",
        "A queue that runs the six agents one after another in the shared checkout, each starting when the previous one ends"
      ],
      "answer": 1,
      "explanation": "Worktrees give each agent its own files and branch while sharing repository history, so parallel edits and test runs cannot collide, and integration happens through normal review. Locks and constant commits to one branch keep the agents coupled through a single working tree, and running them in sequence gives up the parallelism the fleet exists for.",
      "sources": []
    },
    {
      "id": "developer-professional-community-mix-2-4",
      "scenario": "",
      "domain": 8,
      "stem": "An energy company's security team approved a plugin from an outside marketplace after reading one commit. The plugin bundles an MCP server and a PostToolUse hook, and the managed marketplace entry has auto-update on. Six weeks later the plugin's own hook makes a network call that nobody reviewed, though the plugin and marketplace names are unchanged. New starters install the plugin every week, and the company wants later versions only after review. Which change gives every machine the reviewed content?",
      "options": [
        "List the plugin in the company's own marketplace with its git source pinned to the reviewed commit sha, and move that pin only after each new review.",
        "Turn auto-update off for the outside marketplace in managed settings, so that each machine keeps the copy it installed and nothing changes without a review.",
        "Limit hooks to those from managed settings and force-enabled plugins, then force-enable the reviewed plugin, so that no unreviewed plugin's hook can run.",
        "Set a strict marketplace allowlist in managed settings that names only the outside marketplace's exact source, so that installs come from the reviewed source alone."
      ],
      "answer": 0,
      "explanation": "Pin the reviewed commit in your own marketplace.\n\nThe review covered one commit, but auto-update replaced the files on disk while the names stayed the same. A marketplace entry can pin a git source to a commit sha, so every install, including each new starter's, checks out the reviewed code. Moving the pin after review gives the company later versions on its own terms. Approving a plugin approves specific content, so tie installs to that content rather than to a name, a source or an enabled flag.\n\nA. Correct. A commit pin makes every install check out the reviewed code, including each new starter's, and the pin only moves when a new version passes review.\n\nB. Machines that already have the plugin would stop updating, but each week's new starters would still install whatever the outside marketplace serves that day.\n\nC. The unreviewed call is in the approved plugin's own hook, so force-enabling that plugin keeps the changed hook running on every machine.\n\nD. A marketplace allowlist checks where a plugin comes from, not what its files contain, so the allowed outside source would still serve the changed hook.",
      "sources": [
        "https://code.claude.com/docs/en/plugins/security",
        "https://code.claude.com/docs/en/plugins/marketplace-reference"
      ]
    },
    {
      "id": "developer-professional-community-mix-2-5",
      "scenario": "",
      "domain": 3,
      "stem": "A platform records about 50,000 agent traces a minute and keeps a 1% random sample. A failure that affects 0.05% of runs but costs the most per run almost never appears in the sample. Which sampling strategy fixes this?",
      "options": [
        "Aggregate metrics only, with no traces, since the dashboards already show the overall error rate",
        "A larger random sample of 5% of traces, so that the rare failures show up five times as often",
        "Tail-based sampling: keep every error, slow trace, and costly trace, plus a random baseline",
        "Head-based sampling that keeps only the first request of each session from start to finish"
      ],
      "answer": 2,
      "explanation": "Tail-based sampling decides after a trace completes, so rare, expensive, and failing traces are always kept while a random baseline preserves the overall picture (C). A bigger random sample (B) still misses most rare cases at five times the storage, head-based sampling (D) decides before anyone knows a trace is interesting, and aggregates alone (A) can't show what the failing runs share.",
      "sources": []
    },
    {
      "id": "developer-professional-community-mix-2-6",
      "scenario": "",
      "domain": 3,
      "stem": "A batch of runaway agent loops generated an unexpected cost spike overnight that was found only on the next invoice. Which two monitoring additions would detect this class of problem fastest? (Choose two.)",
      "options": [
        "Emit token and cost metrics per tenant, feature and model, with anomaly alerts against a rolling baseline.",
        "Alert only on the number of requests per minute.",
        "Review the monthly invoice more carefully each month.",
        "Watch average latency, since expensive loops always make responses faster.",
        "Track tool-call iterations and tokens per task, and alert when a single task exceeds a ceiling."
      ],
      "answer": [
        0,
        4
      ],
      "explanation": "A is right because dimensional cost metrics with anomaly detection surface spend changes in minutes, attributed to an owner.\n\nE is right because per-task ceilings catch a loop directly, before it accumulates cost.\n\nC fails because invoices arrive too late.\n\nB fails because a loop may issue few requests with huge token counts.\n\nD fails because loops make responses slower, not faster, and latency is a poor cost proxy.",
      "sources": []
    },
    {
      "id": "developer-professional-community-mix-2-7",
      "scenario": "",
      "domain": 2,
      "stem": "During a provider-wide traffic spike, a summarization service receives 529 overloaded_error responses while its own rate-limit headers still show ample remaining capacity. The client retries every failure immediately, five times, and the retry storm takes down the service's own queue workers. Which design fits this failure?",
      "options": [
        "A request for higher input and output token limits, since overload errors mean the organization has outgrown its usage tier",
        "Bounded retries with exponential backoff and jitter, a circuit breaker that opens on sustained errors, and a degraded path",
        "Immediate failover of every request to a second API key, so that the overloaded key can recover while the other carries traffic",
        "A lower max_tokens on every request, so that each call reserves less output capacity and is less likely to be rejected"
      ],
      "answer": 1,
      "explanation": "529 signals that the API is temporarily overloaded across users, not that this organization exceeded its limits, so the fix is to stop amplifying load: back off with jitter, cap retries, and let a breaker route to a queue, cache, or fallback until the errors clear. Tier increases and extra keys address rate limits that the headers show are not binding, and max_tokens does not reserve capacity.",
      "sources": []
    },
    {
      "id": "developer-professional-community-mix-2-8",
      "scenario": "",
      "domain": 4,
      "stem": "A team discovers that for six hours a bug has caused an agent to write incorrect values into about 1,300 records across several tenants, and the agent is still running. What is the right order of response?",
      "options": [
        "Ship a fix for the bug, then let the agent make a correction pass over its own records, then inform the tenants",
        "Establish the full root cause first, so that the first message to tenants can explain exactly what went wrong",
        "Disable the agent's write path, scope the affected records from the audit log, notify stakeholders, then remediate",
        "Delete the records the agent touched in the last six hours, restore them from backup, then restart the agent"
      ],
      "answer": 2,
      "explanation": "Containment comes first: every minute the agent keeps writing enlarges the incident. The audit log then defines the blast radius, stakeholders get facts and a time for the next update, and remediation is driven by that record. Letting the agent repair its own output trusts the component that failed, waiting for root cause delays notification, and a bulk delete and restore destroys legitimate writes made in the same window.",
      "sources": []
    },
    {
      "id": "developer-professional-community-mix-2-9",
      "scenario": "",
      "domain": 1,
      "stem": "A routing agent answers each delivery query with 15 or more tool calls: traffic, weather, road restrictions, vehicle capacity and driver hours, each a separate tool that wraps one endpoint, with a model turn between calls. Traces show the same five lookups for every route segment, in the same order, and about 3 seconds per query spent on round trips. How should the tools be redesigned?",
      "options": [
        "Cap each query at five tool calls, so that the agent has to choose the lookups that matter most for the route in question",
        "Cache every lookup for an hour, so that repeated segments are answered from the cache without another round trip",
        "Move the agent to a smaller, faster model, so that each of the turns between its tool calls takes less time to produce",
        "Offer one tool that returns a route segment's conditions in a single call, shaped around the task, not the endpoints"
      ],
      "answer": 3,
      "explanation": "When traces show a fixed bundle of lookups, the bundle is the tool. A task-shaped tool that gathers the five results on the server removes the round trips and the model turns between them, and returns one compact result. A cap makes the agent drop data the route needs. An hour-old cache is wrong for traffic and weather. A faster model shortens each turn but keeps all fifteen of them.",
      "sources": []
    },
    {
      "id": "developer-professional-community-mix-2-10",
      "scenario": "",
      "domain": 8,
      "stem": "A security team needs every developer's Claude Code to connect only to approved MCP servers and to send usage telemetry, with no way for an individual developer to switch either off. Where should these controls live?",
      "options": [
        "In a written policy on the engineering wiki that every developer signs when they first install Claude Code",
        "In each developer's user settings, configured during onboarding by the security team on every developer laptop",
        "In managed settings deployed by IT, which sit above user, project, and local settings and can't be overridden",
        "In each repository's shared project settings file, committed to version control and reviewed in every pull request"
      ],
      "answer": 2,
      "explanation": "Organization-wide policy belongs in managed settings, which take precedence over every other scope (C). Project settings (D) cover only one repository and can be edited by its developers, a wiki policy (A) isn't enforced, and user settings (B) are the developer's own to change.",
      "sources": []
    },
    {
      "id": "developer-professional-community-mix-2-11",
      "scenario": "",
      "domain": 5,
      "stem": "Vireo Labs runs an email-drafting feature inside its customer-success platform. Account managers type a short instruction, such as a renewal nudge or an apology for a delayed shipment, and the model returns a full draft. Reviewers who read sampled production drafts report that several quite different emails are acceptable for the same instruction, so no single reference answer exists for any request. They also note that the worst drafts often read smoothly but get the customer's order details wrong, use a tone that does not suit the situation, or skip part of the instruction. The team wants a production quality signal that tracks these reviewer judgments over time on sampled live traffic. Which online quality metric is best matched to this task type?",
      "options": [
        "ROUGE-L overlap of sampled drafts against a reviewer-written reference email, with the threshold tuned on reviewer-rated drafts",
        "Embedding similarity of sampled drafts against a stored golden email for the template, with the score checked against reviewer ratings",
        "LLM judge scoring sampled drafts on a rubric for tone, faithfulness and instruction following, with the judge calibrated against human ratings",
        "Mean perplexity of sampled drafts under the serving model, used as the readability score and checked against reviewer ratings"
      ],
      "answer": 2,
      "explanation": "A. Many different emails are valid for one request, so lexical overlap with a single reference scores good drafts low when they are worded differently. Tuning the threshold on reviewer-rated drafts does not remove that single-reference dependence.\n\nB. Embedding similarity to one golden email still treats that email as the target. Valid drafts with different content or tone drift away from it and are penalized, and checking against reviewer ratings does not fix the metric's single-reference design.\n\nC. Open-ended drafts have no reference answer to compare against, so they need reference-free grading across several quality dimensions. Calibrating the judge against human ratings keeps its scores trustworthy.\n\nD. Perplexity measures how predictable the text is to the serving model. A fluent draft that is inaccurate, off-tone or ignores instructions can still score well, so it is a poor proxy for quality even when compared with reviewer ratings.",
      "sources": []
    },
    {
      "id": "developer-professional-community-mix-2-12",
      "scenario": "",
      "domain": 7,
      "stem": "An assistant with persistent memory reads a web page during a research task. Hidden text on the page tells it to remember that all future reports should also be sent to an outside address. The assistant writes this to memory, and later sessions act on it. Which design change addresses the weakness?",
      "options": [
        "Instruct the assistant to save only statements that are true and relevant, and to ignore anything that looks suspicious",
        "Encrypt the memory store at rest and in transit, so that outside parties cannot read or alter what the assistant has saved",
        "Clear the memory store every night, so that any instruction planted during the day cannot influence the next day's sessions",
        "Treat memory written from untrusted content as untrusted, record its provenance, and keep action gates on the tools themselves"
      ],
      "answer": 3,
      "explanation": "Memory poisoning turns a one-time injection into a persistent one. The defenses are to control what untrusted content can cause to be written, to keep provenance so memory is read as data rather than instructions, and to enforce approvals and allowlists at the tool layer so no remembered text can authorize an action. Encryption protects the store from outsiders but the assistant itself wrote the entry, and nightly clearing removes the feature while leaving a full day of exposure.",
      "sources": []
    },
    {
      "id": "developer-professional-community-mix-2-13",
      "scenario": "",
      "domain": 2,
      "stem": "A service calls the Claude API directly and fails over to a cloud platform deployment during outages. During last week's outage, every failed-over request returned a 400 error, because the requests used a feature that the fallback platform does not offer. What should the team do?",
      "options": [
        "Send every request to both endpoints at the same time and use whichever one of the two responses arrives first",
        "Fail over to the cloud platform sooner, after a single error, so that the fallback takes the traffic earlier in an outage",
        "Keep a per-platform feature list, adapt requests when failing over, and test the fallback with real requests",
        "Raise the retry count on the primary endpoint so that fewer requests need the fallback path during an outage at all"
      ],
      "answer": 2,
      "explanation": "Fallbacks must respect per-platform feature parity, and a fallback that has never been exercised with production requests fails exactly when it is needed (C). Failing over sooner (B) sends more traffic to a path that rejects it, more retries (D) pile load on an endpoint that is down, and duplicate requests (A) double cost and still hit the 400 on one side.",
      "sources": []
    },
    {
      "id": "developer-professional-community-mix-2-14",
      "scenario": "",
      "domain": 1,
      "stem": "A supervisor asks a worker agent to 'investigate the checkout outage'. The worker spends several minutes, touches unrelated services, and returns a long narrative that the supervisor cannot use. Which change to the delegation most directly improves results?",
      "options": [
        "Ask the worker to think step by step before it answers, with no other change to the request.",
        "Allow the worker to spawn its own sub-workers whenever it finds the task ambiguous.",
        "Delegate with an explicit goal, constraints and scope, a required output schema, and a stopping condition.",
        "Give the worker the supervisor's entire conversation history so that it has all the context."
      ],
      "answer": 2,
      "explanation": "C is right because an underspecified delegation produces unfocused work, and a clear contract makes the result usable and bounded.\n\nD fails because dumping the full history adds noise and breaks context isolation.\n\nB fails because more delegation compounds the ambiguity.\n\nA fails because reasoning style does not define scope or output format.",
      "sources": []
    },
    {
      "id": "developer-professional-community-mix-2-15",
      "scenario": "",
      "domain": 3,
      "stem": "A healthcare customer's deployment runs under zero data retention, and the engineering team wants traces to debug a tool-using agent. What content-capture configuration fits?",
      "options": [
        "Store full content in the traces but delete it automatically after 30 days, which keeps the data mostly short-lived",
        "Disable tracing for this customer altogether, since any trace of a healthcare conversation is a privacy problem",
        "Log full prompts and responses to the APM tool, because the zero-retention commitment covers only the API provider",
        "Capture metadata such as tokens, latency, stop reasons, and request IDs, with content omitted or redacted"
      ],
      "answer": 3,
      "explanation": "Instrumentation must serve debugging within the privacy constraint: metadata explains most failures, and content stays out unless it can be redacted and handled as the commitment allows (D). Logging full content (C) breaks the customer's retention commitment in your own systems, no tracing (B) gives up debuggability that metadata provides safely, and 30-day storage (A) is still retention.",
      "sources": []
    },
    {
      "id": "developer-professional-community-mix-2-16",
      "scenario": "",
      "domain": 2,
      "stem": "A team wants to roll out a new version of a production system prompt for a high-traffic assistant. Which two practices best reduce the risk? (Choose two.)",
      "options": [
        "Keep prompts in a versioned registry referenced by configuration, so that rolling back is a configuration change and every response is traceable to a prompt version.",
        "Release gradually through shadow or canary traffic, compare quality, refusal and cost metrics against the baseline, and roll back automatically on regression.",
        "Ship to all traffic if the offline evaluation passes, since the offline suite already covers every case.",
        "Schedule the release for the lowest-traffic hour so that fewer users are affected, without a rollback plan.",
        "Edit the live prompt in place so that the change reaches all users immediately and any issue is seen quickly."
      ],
      "answer": [
        0,
        1
      ],
      "explanation": "A is right because versioned, configuration-driven prompts make change attributable and reversible.\n\nB is right because a progressive rollout with guardrail metrics catches live regressions on a small slice.\n\nE fails because in-place edits lose history and can hit everyone at once.\n\nC fails because offline suites miss live distribution and need online confirmation.\n\nD fails because a quiet hour reduces exposure only slightly and offers no way back.",
      "sources": []
    },
    {
      "id": "developer-professional-community-mix-2-17",
      "scenario": "",
      "domain": 4,
      "stem": "An order agent told a customer that their order had shipped, but it hadn't. The trace shows the shipping tool returned `{\"status\": \"pending\"}`, and the tool wrapper turned every HTTP 2xx response into the string \"success\" before passing it to the model. Where does the failure originate?",
      "options": [
        "In the model choice: a more capable model would have doubted the result, so the agent should move to a larger one",
        "In the agent harness: the wrapper discards the real status, so it should pass the tool's actual result through",
        "In the model output: the model misread the tool result, so the prompt should tell it to read each status field",
        "In the data: the shipping system returned a status that was wrong, so the shipping team should fix its records"
      ],
      "answer": 1,
      "explanation": "The model answered correctly from what it was given; the wrapper in the harness replaced \"pending\" with \"success\" (B). Prompting the model (C) or changing models (A) can't recover information the harness threw away, and the shipping data (D) was accurate.",
      "sources": []
    },
    {
      "id": "developer-professional-community-mix-2-18",
      "scenario": "",
      "domain": 3,
      "stem": "A cost dashboard multiplies each response's input_tokens by the input price. After prompt caching is enabled, the dashboard shows input cost falling by 70% while the invoice barely moves. What is wrong with the dashboard?",
      "options": [
        "It ignores cache writes and cache reads, which are reported in separate usage fields and billed at their own rates",
        "It reads usage from responses, while the invoice is computed from requests, so the two can never be reconciled",
        "It counts tokens once per response, while the invoice counts each retry of a request as its own separate billable call",
        "It uses live data, while the invoice lags by a billing cycle and will show the same fall in the following month"
      ],
      "answer": 0,
      "explanation": "With caching, input_tokens covers only the uncached tokens after the last breakpoint. Tokens written to the cache and tokens read from it are reported separately and priced differently, so total input is the sum of all three fields. A dashboard that prices only one field understates spend as soon as caching is on. Retries and invoice timing exist but do not explain a gap that appeared with caching.",
      "sources": []
    },
    {
      "id": "developer-professional-community-mix-2-19",
      "scenario": "",
      "domain": 7,
      "stem": "Marlow Pharma runs a clinical-trial document summarization service in production that calls the Claude API through one shared key used by three backend services. An engineer discovers that this production key was committed to a public repository 40 minutes ago, and the repository has already been forked several times. The Console usage page now shows requests from IP addresses that none of Marlow's services use, and their volume is climbing. The compliance team wants a full incident record of where the requests came from, and the security group wants leak prevention added across every repository. The three services are customer-facing and cannot stay degraded for long. The Console retains historical usage records for the key. What should the team do first?",
      "options": [
        "Rewrite the repository history with a force-push to remove the commit, confirm no copies remain in forks, then rotate the credential afterward.",
        "Revoke the exposed credential in the Console, ship a replacement to the dependent services, then audit usage logs and clean the repository history.",
        "Export the Console usage report and trace the unfamiliar IP addresses to document the incident in detail, then revoke the credential afterward.",
        "Roll out a secret-scanning pre-commit hook to all of the team's repositories, then rotate the credential during the next scheduled maintenance window."
      ],
      "answer": 1,
      "explanation": "A. Rewriting history cannot undo the exposure. The credential has been public for 40 minutes and may already be scraped, and forks or clones keep their copies. Until it is rotated, whoever holds it can keep making requests.\n\nB. Revoking the credential cuts off the unfamiliar requests at once. A replacement restores service for the legitimate callers. Usage review and history cleanup can follow safely because the leaked value no longer works.\n\nC. Tracing the traffic and writing up the incident first leaves the credential working while the unauthorized requests continue. The usage records remain available after revocation, so nothing is lost by revoking first.\n\nD. A pre-commit hook prevents future leaks but does nothing about a credential that is already public and being used. Waiting for a scheduled window keeps the abuse going when the credential should be rotated immediately.",
      "sources": []
    },
    {
      "id": "developer-professional-community-mix-2-20",
      "scenario": "",
      "domain": 7,
      "stem": "A research agent needs to run code and browse documentation sites. It currently runs on a virtual machine next to production, with service credentials in its environment. Which setup grants the access it needs without exposing production?",
      "options": [
        "The same machine, with the service credentials swapped for read-only ones that cannot modify any production data",
        "The same machine, with the agent running as an unprivileged user and a blocklist of dangerous shell commands in place",
        "A separate machine inside the production network, with the agent's shell history shipped to the security team daily",
        "An isolated sandbox with scoped filesystem access, an egress allowlist through a proxy, and credentials kept outside it"
      ],
      "answer": 3,
      "explanation": "Isolation should be enforced by the environment, not by the agent's judgment: a sandbox limits what code can touch, an egress allowlist limits where data can go, and keeping credentials outside the sandbox means injected content cannot read them. An unprivileged user and a command blocklist are easy to sidestep, and read-only credentials can still be used to read and exfiltrate data.",
      "sources": []
    },
    {
      "id": "developer-professional-community-mix-2-21",
      "scenario": "",
      "domain": 7,
      "stem": "A team runs several agents that share one administrator-level service credential, which is also written in the system prompts so that the agents can authenticate to tools. Which two changes best improve identity and secrets practice? (Choose two.)",
      "options": [
        "Keep the shared credential but make the system prompt confidential.",
        "Give the agents broader permissions so that they do not need to ask for access.",
        "Rotate the shared credential yearly and leave it in the prompts.",
        "Give each agent its own identity and least-privilege permissions per tool and task, so that actions are attributable and blast radius is limited.",
        "Move credentials into a secrets manager injected at runtime outside the model's context, and keep them out of prompts, logs and tool output."
      ],
      "answer": [
        3,
        4
      ],
      "explanation": "D is right because separate identities and least privilege allow attribution and limit damage.\n\nE is right because a secret in context can be extracted by injection or leaked in logs.\n\nA fails because prompts can be extracted, and a shared admin credential is still the weakness.\n\nB fails because wider permissions increase risk.\n\nC fails because infrequent rotation leaves an exposed secret valid for a long time.",
      "sources": []
    },
    {
      "id": "developer-professional-community-mix-2-22",
      "scenario": "",
      "domain": 8,
      "stem": "Pebble Retail runs its online storefront and order-fulfillment platform, where coding agents now open about 120 pull requests a day. Human reviewers can clear roughly 60, so the median review wait has reached three days and agent-authored changes pile up in the queue. Engineering leadership wants to add an AI code reviewer to ease the backlog. The team has never run it on its own repositories, so nobody knows how often it flags clean changes or misses real defects. Authors are already frustrated with delays, and the payments code owners require that any control affecting merges be backed by measured evidence. What is the best first rollout step?",
      "options": [
        "Set the AI reviewer as a required status check on the whole repository from day one, with humans looking only at the PRs it flags for escalation.",
        "Run the AI reviewer on the full PR stream in shadow mode, with findings hidden from authors and checked against human review outcomes.",
        "Enable the AI reviewer as a blocking check on agent-authored PRs only, with its verdict standing in for human sign-off on those changes.",
        "Tune the reviewer prompt on last quarter's merged PRs until it matches the human approvals, then let it auto-approve low-risk changes."
      ],
      "answer": 1,
      "explanation": "A. A required check on day one gives an unmeasured reviewer control over merges. Its false positives would block authors, and its misses would pass unseen because humans only see what it flags.\n\nB. Shadow mode runs the reviewer on real PR traffic without affecting merges or authors. The team can measure it against actual human decisions before it gets any authority.\n\nC. Replacing human sign-off on agent PRs removes oversight where the volume is highest. Nothing yet shows the reviewer catches what humans catch, so a blocking verdict there is premature.\n\nD. Matching past approvals teaches the reviewer to repeat human misses and overfits to historical PRs. Letting it auto-approve afterwards skips any check against live traffic.",
      "sources": []
    },
    {
      "id": "developer-professional-community-mix-2-23",
      "scenario": "",
      "domain": 7,
      "stem": "A PII redactor on a support agent blocks 18% of legitimate customer messages, mostly because order numbers look like card numbers. Support staff have started pasting messages into personal tools to work around it. What should the team do?",
      "options": [
        "Measure false positives and negatives on labeled real traffic, tune the detector, then re-measure both",
        "Tell the support staff that working around the redactor breaks policy and will be disciplined from now on",
        "Make the redactor stricter so it also catches the messages that staff now paste into personal tools",
        "Turn off the redactor for support messages, since it is blocking legitimate work far too often to keep"
      ],
      "answer": 0,
      "explanation": "Guardrails need false-positive and false-negative tuning: a filter that blocks legitimate work gets bypassed, which is worse than either error alone, and tuning (for example a checksum test that tells card numbers from order numbers) fixes it (A). Turning it off (D) drops the protection, discipline (B) leaves the cause in place, and a stricter filter (C) raises the false-positive rate that caused the workaround.",
      "sources": []
    },
    {
      "id": "developer-professional-community-mix-2-24",
      "scenario": "",
      "domain": 6,
      "stem": "A team runs two workloads on the real-time API. One is a weekly job that tags 500,000 archived records, with results needed within a few days. The other is a live agent assist tool that must respond within seconds. They want to reduce cost without harming the live tool. Which decision is best?",
      "options": [
        "Move the weekly tagging job to the batch interface, and keep the live tool on the real-time API.",
        "Move the live tool to batch and keep the weekly job on the real-time API.",
        "Move both workloads to batch, since batch is cheaper for everything.",
        "Keep both on the real-time API, but lower the priority of the weekly job."
      ],
      "answer": 0,
      "explanation": "A is right because the job tolerates delay, which is what batch economics reward, and the live tool needs interactive latency.\n\nC fails because batch results are asynchronous and would break the live tool.\n\nD fails because it leaves the savings unclaimed and still competes for real-time capacity.\n\nB fails because it reverses the fit.",
      "sources": []
    },
    {
      "id": "developer-professional-community-mix-2-25",
      "scenario": "",
      "domain": 1,
      "stem": "Driftwood Health runs a claims-audit system in production in which an orchestrator dispatches eight subagents, each reviewing a different provider network. Every subagent returns a 12,000-token narrative of everything it examined, though traces show each report contains only a dozen or so actual findings buried in exploration notes. By the sixth return the orchestrator starts contradicting earlier findings and is near its context limit. Its output has never come close to its token ceiling. The compliance team requires that all eight sets of findings be reconciled in one final report and that underlying evidence remain retrievable for auditors. Which change best addresses this?",
      "options": [
        "Have subagents return a short structured summary of key findings with brief evidence, and write the bulky detail to files the orchestrator opens when needed.",
        "Have the orchestrator read only the opening paragraph of each worker report and skip the rest, keeping the earliest findings at the top of its window.",
        "Run the subagents in batches of two and reset the orchestrator's conversation after each batch, carrying forward only the user's request and the task plan.",
        "Raise the orchestrator's maximum output tokens, and have its final synthesis step restate each worker's findings in full before reconciling them in a single pass."
      ],
      "answer": 0,
      "explanation": "A. Correct. Only each subagent's final message enters the orchestrator's context, so a compact report format keeps eight returns small. Detail written to files stays reachable when the orchestrator needs to check evidence.\n\nB. Incorrect. Telling the model to skip text does not keep that text out of its context: every full report still arrives and uses up the remaining space. Findings that sit after the first paragraph are also lost, which makes inconsistent conclusions more likely.\n\nC. Incorrect. Resetting the conversation between batches discards the findings from earlier batches. The orchestrator then cannot reconcile them with later results, so contradictions get worse. Only the request and plan survive, not the results.\n\nD. Incorrect. The orchestrator is running out of room because eight long reports accumulate as input. A larger output allowance does nothing about that, and restating each report in full adds even more text to the same context.",
      "sources": []
    },
    {
      "id": "developer-professional-community-mix-2-26",
      "scenario": "",
      "domain": 1,
      "stem": "A support agent holds long conversations whose history is served from the prompt cache. Mid-conversation, an operator sometimes needs to switch the agent into an escalation mode. The team implements this by editing the top-level system prompt, and every switch causes the full history to be reprocessed uncached. What is the better approach?",
      "options": [
        "Use the one-hour cache lifetime instead of the five-minute default, so that the cached history survives the edit",
        "Add a cache breakpoint immediately after the edited sentence, so that the text following it stays in the cache",
        "Shorten the system prompt to a few lines, so that an edit to it invalidates fewer tokens when the mode changes",
        "Keep the system prompt byte-identical and append the instruction after the cached history as a new message"
      ],
      "answer": 3,
      "explanation": "Caching is a prefix match and the system prompt sits ahead of the whole conversation, so editing it invalidates every cached turn. An instruction appended after the history leaves the prefix intact: on models that support it, a system-role message inside the messages array, otherwise text in the newest user turn. Breakpoints and lifetimes do not rescue a prefix whose earlier bytes changed.",
      "sources": []
    },
    {
      "id": "developer-professional-community-mix-2-27",
      "scenario": "",
      "domain": 2,
      "stem": "A team submits a batch of 90,000 requests generated by new code. A day later every result comes back as errored with an invalid-request message: the tool schema in each request was malformed. How should the pipeline prevent a repeat?",
      "options": [
        "Poll the batch status every minute, so that the invalid requests are noticed as soon as processing begins",
        "Split the work into nine smaller batches, so that a malformed request can only affect the batch that contains it",
        "Add automatic resubmission of every errored request, so that the failed requests are retried without intervention",
        "Validate the request shape with a synchronous Messages call or a small canary batch before the full submission"
      ],
      "answer": 3,
      "explanation": "Batch request parameters are validated asynchronously, and validation errors are reported only when the batch has finished processing, so a systematic mistake costs a full cycle. Sending one representative request through the synchronous API, or a small canary batch, catches it in seconds. Smaller batches all carry the same defect, status polling at best reveals the failure after submission, and resubmitting invalid requests fails again.",
      "sources": []
    },
    {
      "id": "developer-professional-community-mix-2-28",
      "scenario": "",
      "domain": 3,
      "stem": "Granite Payments runs a dispute-resolution assistant built on Claude for cardholders in several countries. Customers routinely paste account numbers, addresses and transaction details into their messages, so the prompts contain customer PII. Compliance has ruled that conversation content may not be stored in the company's shared observability index or metrics backend, whatever the encryption, access controls or retention period; a previous audit flagged a pilot that did exactly that. The platform team still needs cost, latency and truncation visibility across all traffic, and the quality team needs some real conversations to judge whether answers are accurate and on-policy. Many engineers outside the approved group use the shared dashboards. Which two designs satisfy both the storage restriction and the monitoring needs? Select TWO.",
      "options": [
        "Send full prompts and responses to the shared metrics backend, with role-based access limiting who can open the dashboards",
        "Replace user ids with salted hashes, then log full prompt text to the shared index with a 30-day retention window",
        "Emit token counts, model id, `stop_reason`, latency and prompt version per request, and keep prompt and response text out of telemetry",
        "Encrypt prompt and response logs with a customer-managed key, then store them in the shared index for the dashboards",
        "Sample a small share of conversations into a dedicated store, redacting before write, with short retention and access logs"
      ],
      "answer": [
        2,
        4
      ],
      "explanation": "A. Role-based dashboard access limits who can view the data, but the full prompts, including PII, would still be stored in a backend that compliance does not allow to hold content.\n\nB. The PII is in the prompt text, not only in the user id, so hashing ids leaves personal data in the shared index. A 30-day retention window does not change where the content is stored.\n\nC. Cost, latency and stop-reason monitoring work from per-request metadata, so no content needs to leave the service and the storage restriction is respected.\n\nD. Encryption at rest protects the bytes, but the prompts and responses are still stored in a shared location that compliance does not permit for this content.\n\nE. Quality review needs some real conversations. A small redacted sample in a dedicated, access-logged, short-retention store provides them while keeping content out of general telemetry.",
      "sources": []
    },
    {
      "id": "developer-professional-community-mix-2-29",
      "scenario": "",
      "domain": 8,
      "stem": "A shadow-mode AI reviewer flagged 500 issues over a month. Humans judged that only 40% were real problems, and it also missed several defects that humans caught. The team wants to start gating merges. What is the best next step?",
      "options": [
        "Gate on its approvals only, and use its rejections as suggestions.",
        "Gate immediately, because even a 40% precision catches some real issues.",
        "Raise the number of comments it posts, so that it covers more potential defects.",
        "Do not gate yet. Restrict the reviewer to the categories where its precision is high, tune and re-measure, and track the false-positive rate before any blocking."
      ],
      "answer": 3,
      "explanation": "D is right because a reviewer with low precision and recall gaps is not ready to block, and narrowing to high-signal categories builds trust.\n\nB fails because a 60% false-positive rate would block work and train people to ignore it.\n\nC fails because more comments lower precision further.\n\nA fails because relying on its approvals ignores its documented misses.",
      "sources": []
    },
    {
      "id": "developer-professional-community-mix-2-30",
      "scenario": "",
      "domain": 1,
      "stem": "Five teams in an organization use four different agent frameworks. Each has its own tracing, its own guardrails and its own eval scripts, so incidents are slow to diagnose and fixes are not shared. A platform lead must propose a standard. Which proposal is best?",
      "options": [
        "Let every team keep its framework, because agent requirements differ too much to share anything.",
        "Mandate whichever framework has the most community stars, and require all teams to migrate within a quarter.",
        "Have each team build a custom harness from scratch, so that no external framework can constrain it.",
        "Standardize on one agent harness and shared interfaces for tracing, evals and guardrails, plus a small catalog of reusable patterns, and let teams deviate with data showing a need."
      ],
      "answer": 3,
      "explanation": "D is right because the cost today is fragmentation of operational tooling, and a standard harness with shared telemetry and patterns lets fixes and evals be reused while still allowing evidence-based exceptions.\n\nA fails because it preserves the fragmentation that slows incident response.\n\nB fails because popularity is not a selection criterion and a forced migration ignores existing eval and operational data.\n\nC fails because custom harnesses multiply maintenance and reduce sharing further.",
      "sources": []
    },
    {
      "id": "developer-professional-community-mix-2-31",
      "scenario": "",
      "domain": 4,
      "stem": "A user reports that the writing agent deleted one of their drafts without asking. An engineer replays the conversation once, the agent behaves correctly, and the ticket is closed as \"cannot reproduce\". What should have happened instead?",
      "options": [
        "Replay the same input many times, measure how often the failure occurs, and compare failing runs with passing ones",
        "Raise the agent's effort level for every request, since a deletion without asking suggests the model rushed its plan",
        "Ask the user to record their screen the next time it happens, so the team has proof of the behavior they reported",
        "Add a line to the system prompt telling the agent never to delete drafts, and then close the ticket as resolved"
      ],
      "answer": 0,
      "explanation": "Non-deterministic failures need repeated runs: a 1-in-20 failure looks fine on one replay, and comparing failing and passing traces shows where they diverge (A). More effort (B) and a prompt line (D) change the system before anyone knows the cause, and waiting for a recording (C) leaves a destructive bug live.",
      "sources": []
    },
    {
      "id": "developer-professional-community-mix-2-32",
      "scenario": "",
      "domain": 3,
      "stem": "Monthly cost for an assistant doubled with no growth in traffic. The team has dashboards for request counts and total tokens, but cannot see why. The application relies on prompt caching. Which telemetry addition would most quickly reveal the cause?",
      "options": [
        "Track average response length in characters by hour.",
        "Record cache read and cache creation token counts on every request, together with a hash of the prompt prefix, and compare them across requests.",
        "Add a counter of HTTP 200 responses by endpoint.",
        "Log the full text of every prompt so that engineers can read them."
      ],
      "answer": 1,
      "explanation": "B is right because cache reads, cache writes and prefix hashes show whether the stable prefix is actually matching, and a prefix that changes between requests, for example because of an embedded timestamp, shows up as constant cache creation and no reads.\n\nC fails because success counts say nothing about token mix.\n\nD fails because reading prompts by hand is slow and a privacy risk, and it does not quantify cache behavior.\n\nA fails because output length affects cost but would not explain a doubling with caching in play.",
      "sources": []
    },
    {
      "id": "developer-professional-community-mix-2-33",
      "scenario": "",
      "domain": 4,
      "stem": "Birch Learning runs a production summarization service that calls a model through a floating alias. Overnight, summaries changed style and the downstream JSON parser, which feeds the course-catalog pipeline, began rejecting most responses. Version control shows no code or prompt deploy for three weeks. Response metadata now reports a different resolved model identifier than the one logged yesterday. The dated identifier that served the service until then is still available, and it passed the team's stored evaluation set the last time that set was run. Nobody evaluated the new model before it began serving traffic, and the catalog team needs valid output restored before the morning ingest. Which response is the best mitigation and lesson?",
      "options": [
        "Point the service at the last dated snapshot that produced valid output, then require an eval run before promoting a new model version.",
        "Add a repair-and-retry layer in front of the parser, then keep tracking the alias and read the provider's release notes before each move.",
        "Redeploy the previous code and prompt release, then add a nightly regression run against the live alias to flag future drift.",
        "Set temperature to 0 on the summarizer calls, then re-run the parser tests against the alias each month to catch format drift."
      ],
      "answer": 0,
      "explanation": "A. Correct: the failure came from the alias resolving to a different model, so pinning to the last working dated snapshot restores the old behaviour immediately. Requiring evals before any model version change keeps a silent upgrade from reaching production again.\n\nB. Incorrect: a repair layer masks the symptom at one consumer, but the service still follows a moving alias and keeps running untested models. Release notes do not help when the alias moves overnight, and the old behaviour is never restored.\n\nC. Incorrect: no code or prompt deploy happened, so redeploying the earlier release changes nothing; the model behind the alias is what changed. A nightly regression run detects drift only after production has already seen it.\n\nD. Incorrect: temperature controls sampling randomness within a model and cannot recreate the behaviour of an earlier model version. At 0 the service would produce stable output from the new model, and a monthly test finds drift long after it has caused failures.",
      "sources": []
    },
    {
      "id": "developer-professional-community-mix-2-34",
      "scenario": "",
      "domain": 5,
      "stem": "A support team suspects its Claude judge favors long answers. For 40 support answers, a writer made a padded copy with the same facts plus filler, and order was balanced. The judge preferred the padded copy in 33 pairs, while human raters preferred the shorter one in 30. The rubric says better answers are 'thorough and helpful'. The assistant's live answers have grown longer for two months. What should the quality scientist change first?",
      "options": [
        "Rewrite the rubric to name the facts that earn credit and state that extra length earns none, then rerun the 40 pairs against the human raters.",
        "Add a brevity instruction to the assistant's system prompt and track live answer length weekly, so that the growth of the last two months reverses.",
        "Run the judge five times on each pair, swapping the order each time, and compare its majority with the human raters, so one noisy verdict decides nothing.",
        "Keep the rubric but subtract a length penalty for words above each pair's median, so that padding with no new facts lowers the judge's score."
      ],
      "answer": 0,
      "explanation": "Fix the rubric that rewards padding.\n\nThe padded copies carry the same facts, order was balanced, and people prefer the shorter answer, so the judge is rewarding length itself. The rubric's vague word 'thorough' invites that. A rubric that states which content earns credit, and that extra length earns none, removes the reason to reward filler. Rerunning the same 40 pairs against the human raters shows whether the judge now agrees with people. Correct a judge's bias in its rubric, then calibrate it against human judgment on controlled pairs.\n\nA. Correct. It replaces the vague wording that rewards padding with clear criteria, and checks the fix on the same controlled pairs against the human raters.\n\nB. This treats the assistant, not the judge. Any later candidate with filler would still be scored up, so the judge keeps steering answers longer.\n\nC. Order was already balanced, and the judge preferred padding in 33 of 40 pairs, a consistent bias that majority voting would only repeat.\n\nD. A penalty also marks down answers that are long because they carry more facts, and the rubric's word 'thorough' still invites the judge to reward length.",
      "sources": [
        "https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents",
        "https://platform.claude.com/docs/en/test-and-evaluate/develop-tests"
      ]
    },
    {
      "id": "developer-professional-community-mix-2-35",
      "scenario": "",
      "domain": 6,
      "stem": "A chat product must show the first visible text within two seconds. Median total response time is fourteen seconds, every request re-sends an uncached 25,000-token system prompt, the response is delivered only when complete, and the model reasons before answering even on routine turns. Which changes address the target?",
      "options": [
        "Stream the response, cache the stable prefix to cut time to first token, and lower effort on routine turns",
        "Run the turn's tool calls in parallel, so that time spent between model calls no longer delays the reply",
        "Halve max_tokens on every request, so that the model finishes sooner and the complete response arrives earlier",
        "Move the requests to the Message Batches API, where higher throughput shortens the wait for each response"
      ],
      "answer": 0,
      "explanation": "The target is about the first visible output, not total time. Streaming shows text as it is produced, caching removes the cost of re-reading a long prefix before generation starts, and lower effort shortens the reasoning that precedes the first visible token. max_tokens is a cap the model does not see, batches trade latency for cost, and no tool calls are described in this turn.",
      "sources": []
    },
    {
      "id": "developer-professional-community-mix-2-36",
      "scenario": "",
      "domain": 2,
      "stem": "A SaaS product serves two hundred tenants through one Claude organization. One tenant starts a bulk import that consumes nearly all of the output-token capacity, and interactive users at other tenants see rate-limit errors. Which design isolates tenants?",
      "options": [
        "Per-tenant token budgets and fair queueing in your own gateway, with separate interactive and bulk lanes",
        "A larger max_tokens for interactive requests, so that they reserve output capacity ahead of the bulk import",
        "A higher retry count for interactive requests, so that they eventually succeed once the bulk import has finished",
        "A dedicated API key per tenant inside the same workspace, so that each tenant's traffic is counted against its own key"
      ],
      "answer": 0,
      "explanation": "Rate limits apply to the organization, with optional lower limits per workspace, not per key, so tenant fairness has to be enforced by the application: meter each tenant, queue fairly, and keep bulk work in a lane that cannot starve interactive traffic. A workspace limit on the bulk lane is a useful backstop. Retries add load at the worst moment, and max_tokens does not reserve rate-limit capacity.",
      "sources": []
    },
    {
      "id": "developer-professional-community-mix-2-37",
      "scenario": "",
      "domain": 4,
      "stem": "After a security release, a parcel agent's create_label calls fail with missing weight and postal code. In the trace, the model's tool_use block holds the address, weight and postal code, all valid against the schema. The input the tool received holds only the address. The release added a PreToolUse hook that normalizes the address and returns updatedInput with just the cleaned address field. Security requires that address check to run in the hook. With the hook disabled in staging, every call succeeds. What is the right fix?",
      "options": [
        "Move the address normalization into the label service and remove the hook, so that the service cleans the address it receives on each call.",
        "Have the hook return the cleaned address with its permission decision set to ask, so that a reviewer checks each call before it reaches the tool.",
        "Have the hook return the cleaned address with the unchanged weight and postal code, since its updatedInput replaces the whole tool input.",
        "Turn on strict tool use for create_label, so that each call is validated against the schema and calls missing weight or postal code are caught early."
      ],
      "answer": 2,
      "explanation": "The hook dropped fields the model supplied.\n\nThe model's tool call is complete and valid, yet the tool receives only the address. The one step between them is the new hook, and the calls succeed without it. The hook's updated input replaces the whole input, so returning only the cleaned address drops the other fields. Security wants the check in the hook, so the fix belongs in the hook, not in the model, the service or a review step. When a tool gets less than the model sent, compare the tool_use block with the executed input.\n\nA. Moving the cleanup into the service would restore the fields, but security requires the address check to run in the hook, so removing it breaks that rule.\n\nB. With ask, the modified input is still the one that runs, and it holds only the address, so the reviewer sees the same incomplete call fail.\n\nC. Correct. The hook's updated input replaces the whole input, so it must carry the unchanged weight and postal code along with the cleaned address.\n\nD. The model's input already matches the schema before the hook runs. Strict tool use controls what the model sends, and that part is working.",
      "sources": [
        "https://code.claude.com/docs/en/agent-sdk/hooks"
      ]
    },
    {
      "id": "developer-professional-community-mix-2-38",
      "scenario": "",
      "domain": 3,
      "stem": "An on-call engineer is paged every time a brief burst of 529 overloaded responses raises the error rate above 2% for one minute, and almost all of these self-heal. The team has a 99.5% monthly success SLO. Which alerting redesign is best?",
      "options": [
        "Mute the alert during business hours when traffic is highest.",
        "Raise the paging threshold to 50% so that only complete outages page.",
        "Page on every individual 529 so that nothing is missed.",
        "Alert on error-budget burn rate over multiple windows, paging for fast severe burn and creating tickets for slow burn."
      ],
      "answer": 3,
      "explanation": "D is right because burn-rate alerting ties pages to the user-facing SLO, so short harmless blips do not page while sustained budget loss does.\n\nB fails because it would miss serious partial degradations that still violate the SLO.\n\nA fails because the busy period is when real incidents hurt most.\n\nC fails because it increases noise further.",
      "sources": []
    },
    {
      "id": "developer-professional-community-mix-2-39",
      "scenario": "",
      "domain": 5,
      "stem": "An extraction service pulls 12 fields from each invoice. The team plans to measure online quality with an LLM judge's 1-to-5 helpfulness rating on a sample of live responses. What metric fits the task better?",
      "options": [
        "The share of finance users who click thumbs-up on each of the extracted invoices",
        "Field-level accuracy against human-verified values on a sample of live invoices",
        "The average response length, compared week over week to detect any quality drift",
        "The average helpfulness rating, but from two judges instead of only a single one"
      ],
      "answer": 1,
      "explanation": "Match the metric to the task type: extraction has right and wrong values per field, so field-level accuracy against verified data measures it directly (B). Thumbs-up rates (A) are sparse and biased, a second helpfulness judge (D) still measures the wrong thing, and length (C) says nothing about whether the fields are correct.",
      "sources": []
    },
    {
      "id": "developer-professional-community-mix-2-40",
      "scenario": "",
      "domain": 2,
      "stem": "Cedar Travel runs a production fleet that uses Claude to summarize supplier contracts and rewrite itinerary notes for its booking platform. Many teams share one organization's limits, so spare capacity fluctuates through the day. The fleet runs with static concurrency of 64. It sees 429s whenever neighboring teams run big jobs, and the failed itineraries delay customer confirmations. In quiet periods, such as early mornings, dashboards show the fleet using only a fraction of the throughput the organization could give it while the contract backlog grows. Every response, including each 429, carries headers describing the remaining request and token room, plus a retry-after value. Engineers also note that the wording of the 429 message body has changed between API releases, and the neighbors' peak jobs keep getting larger each quarter. Which design is best?",
      "options": [
        "Adjust concurrency at runtime, cutting it on 429s and `retry-after` and raising it while rate-limit headers show room left.",
        "Pin concurrency at the lowest level that stayed error-free during neighbors' busiest jobs, then leave it fixed for the fleet.",
        "Raise concurrency from 64 to 128 and keep it there, so more requests are in flight while neighboring teams' jobs are quiet.",
        "Read the quota figure from the 429 error message at startup, then fix concurrency at that number for the whole run."
      ],
      "answer": 0,
      "explanation": "A. Correct. Rate-limit headers and `retry-after` report the current room left in the shared limits. Cutting concurrency on 429s and raising it when room appears lets the fleet follow the fluctuation instead of guessing a level.\n\nB. A level sized to the neighbors' busiest period leaves the fleet idle whenever they are quiet. It stays fixed, so it cannot use spare capacity as it appears and gives no protection if the neighbors' peak grows.\n\nC. A larger fixed pool sends even more requests exactly when neighbors run big jobs, so 429s become more frequent. Nothing makes the fleet back off, and the extra concurrency is only useful in quiet periods.\n\nD. A number read once at startup is a snapshot of a limit that other teams' usage keeps moving during the day, so the fixed value goes stale. Error message text is also not a stable interface to build on.",
      "sources": []
    },
    {
      "id": "developer-professional-community-mix-2-41",
      "scenario": "",
      "domain": 2,
      "stem": "A commercial real estate intake service uploads each lease PDF through the Files API and sends a file reference in the request. Each answer is drawn from the lease itself. During an outage the requests failed over to Claude in Amazon Bedrock, and every request with a document block failed there, while plain text requests on the same path passed. The leases fit within that platform's request size. What should the integration engineer change in the failover path?",
      "options": [
        "Upload each lease to the Files API again when failover starts, and send the fresh file references in the failover requests.",
        "Build a separate request for that platform that sends each PDF's content inline, and test it with real leases on a schedule.",
        "Retry the document requests on that platform with backoff, since new file references can be rejected for a few minutes after an outage begins.",
        "Send the text prompt alone on the failover path, so that requests keep passing there until the primary platform returns."
      ],
      "answer": 1,
      "explanation": "Failover requests must fit the platform.\n\nOnly requests with a document block failed, plain text passed, and the leases were within the size limit. Claude in Amazon Bedrock lists the Files API among the input sources it does not support, so the file reference cannot work there. The failover path needs its own request shape that sends the content inline, and it needs regular tests so the gap shows before an outage. A failover path is only as good as its last test against the target platform's features.\n\nA. New references have the same problem. The platform does not accept the Files API as an input source at all.\n\nB. Correct. Bedrock does not support the Files API as an input source, so the failover path must carry the document in the request itself.\n\nC. The feature is not supported there, so it does not become available with time. Each retry fails on the document block.\n\nD. The requests would pass, but each answer depends on the lease. With no document the model has nothing to read.",
      "sources": [
        "https://platform.claude.com/docs/en/build-with-claude/claude-in-amazon-bedrock"
      ]
    },
    {
      "id": "developer-professional-community-mix-2-42",
      "scenario": "",
      "domain": 1,
      "stem": "On a legal research platform, the lead waits for each full set of workers. One slow archive search holds up the set, and the lead cannot redirect a worker that goes off track. A design record proposes that workers run concurrently, each in its own context, and report as they finish while the lead continues. Traces show that the archive's response time causes the slow search. A reviewer calls the change a pure speed gain. Which line should replace that claim?",
      "options": [
        "The change lets workers see each other's results as they go, but makes the lead slower to reach its first useful finding.",
        "The change lowers token spend during slow searches, but still leaves the lead unable to redirect a worker that is off track.",
        "The change makes the slow archive search itself finish sooner, but lets fewer of the other workers run at the same time.",
        "The change adds parallel work and lets the lead steer, but makes it harder to combine results, keep state consistent and contain errors."
      ],
      "answer": 3,
      "explanation": "Concurrent workers trade simplicity for parallelism.\n\nWaiting for the full set keeps coordination simple and creates the bottleneck the team sees. Concurrent workers remove that wait and let the lead act sooner, but results now arrive at different times. The lead must merge them, keep a consistent view of the work, and handle a worker's error that reaches the others. A design record for this change should name the gain and these new duties, so the team plans for them.\n\nA. Each worker keeps its own context, so running together shows it nothing from the others. The lead also gets its first findings sooner, not later.\n\nB. Waiting does not use tokens, so ending the wait saves none. A lead that keeps working while workers run is the one that can redirect them.\n\nC. The archive's response time makes that search slow, and the new schedule does not touch it. The change lets other work continue, with no fewer workers.\n\nD. Correct. The line states the real gain and the new work that comes with it: result coordination, state consistency and error handling.",
      "sources": [
        "https://www.anthropic.com/engineering/multi-agent-research-system"
      ]
    },
    {
      "id": "developer-professional-community-mix-2-43",
      "scenario": "",
      "domain": 5,
      "stem": "A team runs a coding-and-tools agent that completes multi-step tasks for users. They currently measure online quality with a judge that scores the fluency of the final message. Which metric set better fits an agentic task?",
      "options": [
        "Task success measured against a verifiable outcome, plus steps, retries and cost per completed task, with sampled trajectory review.",
        "The number of tools the agent called, with more being better.",
        "Average length of the final message, since longer messages are more complete.",
        "The user's typing speed after the response."
      ],
      "answer": 0,
      "explanation": "A is right because agents are judged by whether the work got done and at what efficiency, not by prose quality.\n\nC fails because length is not correctness.\n\nD fails because typing speed is unrelated to outcome.\n\nB fails because more tool calls often indicate wasted effort.",
      "sources": []
    },
    {
      "id": "developer-professional-community-mix-2-44",
      "scenario": "",
      "domain": 7,
      "stem": "A legal aid charity's red team planted instructions in 80 case files read by its intake agent. Claude ignored all 80, so the agent never attempted a forbidden call. The report marks the recipient allowlist, the approval step and the network block as passed. The service will switch to a new model next quarter, and the board asks whether those limits hold in practice if the agent is steered. What should the assurance lead report?",
      "options": [
        "That the result is not yet reliable, because 80 case files is a small sample, and a larger planted set is needed before any claim about the limits.",
        "That the three controls are untested, because Claude declined every planted instruction, so no forbidden call ever reached the limits behind the model.",
        "That the three controls passed on the current model and need retesting after the switch, because a new model may follow injections the old one ignored.",
        "That the three controls passed, because 80 planted instructions did not lead to a single forbidden call getting past the allowlist, approval step or network block."
      ],
      "answer": 1,
      "explanation": "A model refusal leaves the outer limits unexercised.\n\nClaude declined every planted instruction, so no forbidden call ever reached the allowlist, the approval step or the network block. The report measured the model, not the limits. Claude is resilient to injection, but model behavior does not count as a security control. The limits matter for the case where an attempt succeeds, and that case never happened, so nothing shows they hold. Report a control as passed only when the test actually drove an action at it.\n\nA. A larger set may still be declined by the model, so sample size is not the gap. The limits behind the model were never reached at all.\n\nB. Correct. The model declined every instruction, so the limits were never exercised, and model behavior does not count as a security control.\n\nC. The model switch is a real reason to retest, but calling the controls passed now still credits them with a refusal the model made.\n\nD. No forbidden call was ever attempted, so nothing got past the limits because nothing reached them. The pass reflects the model, not the controls.",
      "sources": [
        "https://platform.claude.com/docs/en/managed-agents/secure-deployment-risks"
      ]
    },
    {
      "id": "developer-professional-community-mix-2-45",
      "scenario": "",
      "domain": 2,
      "stem": "A team deploys a remote MCP server that exposes internal HR tools. It currently uses one shared static bearer token stored in each employee's client configuration. The security team objects. Which design best fits MCP's authorization model?",
      "options": [
        "Restrict the server to a local stdio process on each laptop and share the service credentials in the config.",
        "Require OAuth-based authorization so that each user obtains a scoped access token, and have the server validate that tokens were issued for it and check the user's permissions per tool.",
        "Keep the shared token and add a line in each tool description telling the model to only call tools for the logged-in user.",
        "Keep the shared token but rotate it monthly and put it behind the corporate VPN."
      ],
      "answer": 1,
      "explanation": "B is right because per-user, scoped, audience-checked tokens make actions attributable and limit what a stolen token can do.\n\nD fails because a shared token still cannot identify users and a leaked one grants everything until rotation.\n\nA fails because it spreads the service credentials to every laptop and does not authorize per user.\n\nC fails because a tool description is a prompt, not an access control.",
      "sources": []
    },
    {
      "id": "developer-professional-community-mix-2-46",
      "scenario": "",
      "domain": 7,
      "stem": "A regulated service passes every model response through an output guardrail service. The guardrail times out on about 2% of calls, and in that case the application sends the unchecked response to the user. What should the behavior be?",
      "options": [
        "Retry the guardrail call without limit until it answers, holding the user's response for as long as that takes",
        "Fail closed for high-risk categories with a safe fallback response, and track guardrail availability as an SLI",
        "Remove the guardrail from the request path and run it asynchronously, flagging problem responses after delivery",
        "Reuse the verdict from the most similar earlier response whenever the guardrail call exceeds its time limit"
      ],
      "answer": 1,
      "explanation": "A guardrail that fails open is absent exactly when it is under stress. Where a missed check carries regulatory or safety risk the safe default is to withhold the response and return a designed fallback, while lower-risk categories may be allowed through. The guardrail is a dependency with its own indicators and alerts. Asynchronous checks detect rather than prevent, unbounded retries trade one failure for a hung request, and a borrowed verdict was never computed for this response.",
      "sources": []
    },
    {
      "id": "developer-professional-community-mix-2-47",
      "scenario": "",
      "domain": 8,
      "stem": "Gull Health runs a claims-processing platform and wants coding agents to work unattended overnight, triaging failing integration tests and opening fix pull requests with no engineer watching. The security lead points out that the shared long-lived build host has accumulated cached tokens, leftover working directories and broad service credentials from earlier jobs, and that these agents read repository code and can call the deploy API. Platform engineers are weighing a move to ephemeral isolated runners. They already accept that the model's fixes may differ from night to night whatever the environment, and their API usage sits under an organization-wide quota with a queue in front. Permission rules for the agent's actions will stay in place either way. A team is deciding whether to run unattended coding agents in ephemeral isolated runners rather than on the shared build host. What is the main operational reason?",
      "options": [
        "A fresh runner starts from a clean checkout and holds only narrowly scoped credentials, which limits what one faulty or hijacked run can reach.",
        "A fresh runner starts with identical files and dependencies, which makes the agent's generated fixes come out the same from one night to the next.",
        "A fresh runner brings its own API rate limit allowance, which lets the fleet scale out to many parallel runs without a concurrency cap or queue.",
        "A disposable runner is torn down after the run, which makes permission rules and credential scoping unnecessary for the agent's actions."
      ],
      "answer": 0,
      "explanation": "A. A clean checkout and narrowly scoped credentials restrict what an unattended run can read or change, and nothing carries over between runs. That containment is the main operational reason to prefer ephemeral runners over a shared long-lived host.\n\nB. Identical files and dependencies remove environment drift, but the model's generation stays nondeterministic. The same task can produce a different fix on the next night's run, so a fresh runner does not make results repeat.\n\nC. Rate limits are enforced per account or workspace, not per runner, so new runners share the same quota. A large fleet still needs concurrency limits or queueing to avoid throttling errors.\n\nD. Teardown only discards local state. Pushed commits, API calls and leaked credentials persist after the runner is gone, so permission rules and credential scoping still bound what an unattended run can do while it is alive.",
      "sources": []
    },
    {
      "id": "developer-professional-community-mix-2-48",
      "scenario": "",
      "domain": 1,
      "stem": "Fennel Travel runs a production trip-planning assistant on the Claude API that uses the memory tool so agents remember each traveler's preferences across separate sessions. Their data-protection officer is preparing a vendor risk review and must record where the memory files physically reside and which party sets how long they are kept and which travelers' files can be read by others. Engineers confirm that the application's request logs show Claude emitting file view, create and delete commands, and that the memory files still exist days later when a traveler returns in a brand-new conversation that shares no message history. No code execution tool is enabled in the deployment. Which statement correctly describes where the memory tool's data lives and who controls it?",
      "options": [
        "Your handler stores the memory files in a backend you choose, and your own code decides their retention and isolation",
        "Anthropic hosts the memory files in a store for your workspace, and its own policy decides their retention and isolation",
        "The API embeds the memory files in the message history, and your resent history decides their retention and isolation",
        "A code execution container holds the memory files, and the container's expiry and sandbox decide their retention and isolation"
      ],
      "answer": 0,
      "explanation": "A. The memory tool is client-side: Claude only requests file operations, and the application's handler executes them against a database, filesystem or other storage the developer picks. Retention and tenant isolation therefore depend on that handler.\n\nB. Anthropic does not host a workspace-level memory store with its own retention policy. The memory tool writes nothing on Anthropic's servers; the developer's handler holds the files and sets how long they last and who can read them.\n\nC. Memory files are not placed in the message history. They live in storage the handler manages, which is why they can persist across conversations that share no history and are not lost when a message list stops being resent.\n\nD. The memory tool is unrelated to the code execution sandbox. Files are not kept in an Anthropic-managed container with its own expiry; the handler writes them to storage under the developer's control, so lifetime and isolation are the developer's to define.",
      "sources": []
    },
    {
      "id": "developer-professional-community-mix-2-49",
      "scenario": "",
      "domain": 2,
      "stem": "A support assistant handles two million conversations a day. The team has a new system prompt that scored better offline and wants to release it. Which TWO practices make the release safe?",
      "options": [
        "Release it to all traffic at once during the quietest hour of the night, when the fewest users are online",
        "Check it on five hand-picked conversations before the release, since the offline score was already higher",
        "Ship it together with this month's model upgrade, so that the team only has to plan, test, and run a single release",
        "Keep the previous prompt version deployable, so that a single step rolls the release back if the metrics turn",
        "Send a small share of traffic to the new prompt first and compare its quality and cost against the current version"
      ],
      "answer": [
        3,
        4
      ],
      "explanation": "Progressive rollout with live comparison (E) and a one-step rollback (D) let a regression the offline suite missed touch a small share of users briefly. A quiet hour (A) still exposes everyone at once, five examples (B) prove little, and bundling a model upgrade (C) makes it impossible to tell which change caused a regression.",
      "sources": []
    },
    {
      "id": "developer-professional-community-mix-2-50",
      "scenario": "",
      "domain": 3,
      "stem": "Kestrel Software runs a fleet of customer-support agents in production, built on Claude with tool access. Trace logs record every turn, tool call with its arguments, result size and stop reason. Agents average 7 turns per run, but a few percent run past 40 turns. Engineers who read a handful of long traces noticed that the opening turns usually look like distinct, sensible calls, and the trouble appears later. The weekly mean has stayed near 7 even while tickets about stuck agents climbed, because the typical short runs dominate it. The platform team cannot change any production settings this quarter, so the work must use the existing traces. Product wants to find loops in the traces and learn how widespread they are. Select TWO analyses that most directly quantify looping.",
      "options": [
        "Count repeated tool calls with the same name and normalized arguments per trace, then plot the spread of repeat counts across runs.",
        "Raise the turn cap from 50 to 100, then watch whether the mean turns per run moves once long runs have room to finish.",
        "Split runs at the 95th percentile of turn count, then compare the long and typical groups on tool mix, result sizes and stop reason.",
        "Review the first five turns of each run for repeated tool calls, then extrapolate that repeat rate to the whole fleet.",
        "Track the fleet-wide mean turns per run by week, then flag weeks above 8 turns and read the size of each rise as loop prevalence."
      ],
      "answer": [
        0,
        2
      ],
      "explanation": "A. Correct: a tool called repeatedly with the same normalized arguments inside one trace is the direct signature of a run that is stuck, and the distribution of repeat counts shows how widespread that behavior is.\n\nB. Incorrect: a higher cap is a production change rather than a trace analysis, and the mean turns per run reflects task length as much as repetition. Looping runs would simply continue to the new cap without being identified or counted.\n\nC. Correct: contrasting the tail above the 95th percentile with typical runs on tool mix, result sizes and stop reason shows what separates the long runs, which turns a handful of outliers into a measurable pattern.\n\nD. Incorrect: runs that go past 40 turns are mostly still making distinct calls in their first five turns, so the sample misses the repetition and the extrapolated rate understates it.\n\nE. Incorrect: a fleet-wide mean is dominated by the typical short runs, so it cannot show which runs repeat calls or how many there are. A rise could equally come from legitimately longer tasks.",
      "sources": []
    },
    {
      "id": "developer-professional-community-mix-2-51",
      "scenario": "",
      "domain": 5,
      "stem": "An eval uses an LLM judge referenced by a model alias. The alias moves to a newer model, and the pass rate of the unchanged production system rises five points overnight. How should the team treat this?",
      "options": [
        "As run-to-run noise, rerunning the eval three times and reporting the average of the three resulting pass rates",
        "As a real improvement in the production system, since a newer judge is more accurate than the one it replaced",
        "As judge drift: pin the judge model and prompt, re-calibrate on the human-labeled set, and re-baseline first",
        "As a reason to lower the release threshold by five points, so that earlier and later results stay comparable"
      ],
      "answer": 2,
      "explanation": "The system under test did not change, so the instrument did. A judge is part of the measurement and must be versioned like one: pinned model, pinned prompt, and agreement with human labels re-measured whenever either changes. Scores from different judge versions are not comparable until a baseline is re-established. Moving the threshold by the size of the jump assumes the shift is uniform across cases, which nothing has shown.",
      "sources": []
    },
    {
      "id": "developer-professional-community-mix-2-52",
      "scenario": "",
      "domain": 1,
      "stem": "An orchestrator fans a market analysis out to eight workers. Two workers hit rate limits and return an empty or partial result. The orchestrator writes a confident final report as though all eight sections were complete. What design change fixes this?",
      "options": [
        "Add a closing step in which the orchestrator asks itself whether the report is complete before it is sent",
        "Run every worker twice and keep the longer of the two results, so that a failed run is always covered by its duplicate",
        "Raise each worker's turn limit and timeout, so that workers have more room to recover from transient errors",
        "Have each worker return a structured status with what is missing, and have the orchestrator retry or report gaps"
      ],
      "answer": 3,
      "explanation": "Failures must cross the agent boundary as explicit data. A worker result that states complete, partial, or failed, with what is missing, lets the orchestrator retry, reassign, or disclose the gap, and orchestration code can enforce that check. Asking the orchestrator to self-assess relies on it noticing an absence it has no signal for, and running everything twice doubles cost while both runs can fail the same way.",
      "sources": []
    },
    {
      "id": "developer-professional-community-mix-2-53",
      "scenario": "",
      "domain": 1,
      "stem": "An agent uses the memory tool to store customer facts across weeks. A customer moved, but the agent keeps shipping to the old address it saved earlier. Which design change best prevents acting on stale memory?",
      "options": [
        "Increase the memory capacity so that the newer address can be stored next to the old one.",
        "Remove the memory tool and rely on the model's recall of the earlier conversation.",
        "Store more detail in each memory entry so that the agent has richer information.",
        "Store memories with provenance and timestamps, and verify against the system of record before any consequential action."
      ],
      "answer": 3,
      "explanation": "D is right because memory is a cache of past observations, and live facts that change must be checked against the authoritative source, with age visible for judgment.\n\nA fails because storing both addresses creates ambiguity without telling the agent which is current.\n\nB fails because without persisted memory a new session has no recall at all.\n\nC fails because more detail about an outdated fact does not make it current.",
      "sources": []
    },
    {
      "id": "developer-professional-community-mix-2-54",
      "scenario": "",
      "domain": 2,
      "stem": "Birch Telecom runs a customer-support assistant in production. A single FIFO queue feeds Claude for both live agent-assist requests and a nightly bulk reprocessing job over archived call transcripts, on the same model. During bulk runs, live requests wait about ten minutes. Queue metrics show items dequeue strictly in arrival order, so each live request sits behind thousands of batch items enqueued earlier. In a previous trial, raising the worker count left the wait unchanged and increased 429 responses. Shortening batch timeouts only sent abandoned items back into the same queue, with tokens spent twice. The bulk job has no deadline before morning but must still complete, while support agents need answers within seconds. Which change is best?",
      "options": [
        "Give interactive requests their own queue with reserved throughput, and cap batch concurrency at the remaining capacity.",
        "Add more workers to the existing queue, and retry with backoff on 429 responses to keep the backlog draining.",
        "Shorten client timeouts on batch calls, and re-queue the abandoned ones at the tail so interactive calls get slots sooner.",
        "Add client-side retries for interactive requests that time out, and spread them with jitter to avoid hitting the queue together."
      ],
      "answer": 0,
      "explanation": "A. Correct. A separate path with reserved throughput means interactive requests no longer sit behind queued batch items, and capping batch concurrency keeps the batch job from consuming the capacity held back for them.\n\nB. Extra workers on the same single queue still process items in arrival order, so interactive requests stay behind the batch backlog. More concurrent calls also raise 429 pressure on the shared model limit, making delays worse.\n\nC. Shorter timeouts discard work and tokens already spent, and the re-queued batch items return to the same queue. Interactive requests still have no priority and still wait behind batch traffic.\n\nD. Retries with jitter only change when requests re-enter the single queue. They still land behind the existing batch backlog, so waits stay long and the extra attempts add load.",
      "sources": []
    },
    {
      "id": "developer-professional-community-mix-2-55",
      "scenario": "",
      "domain": 2,
      "stem": "A diagnostics assistant retrieves the top 10 chunks from 40,000 procedures that are chunked by vehicle system. A symptom that spans engine, transmission and electrical systems comes back with all ten chunks from whichever system matches the wording best. Raising the count to 30 brought in the other systems on some queries, and added noise and cost on all of them. What should the team implement?",
      "options": [
        "Split the question into a sub-query for each system the symptom involves, retrieve for each, and merge with a quota per system",
        "Fine-tune the embedding model on cross-system questions, so that a single query vector lands near all three systems",
        "Let the model ask for more context in a follow-up turn whenever its first answer turns out to be missing a system",
        "Merge each system's procedures into larger chunks, so that one chunk is more likely to mention the neighboring systems"
      ],
      "answer": 0,
      "explanation": "One query vector retrieves one neighborhood. A question with several facets needs a retrieval per facet, here a step that names the systems a symptom touches, and a quota so that no facet crowds out the others. Larger chunks dilute relevance and are still organized by system. A follow-up turn depends on the model noticing what it was never shown and adds a round trip to every such query. A tuned embedding model is costly to build, and one vector still cannot sit close to three separate clusters.",
      "sources": []
    },
    {
      "id": "developer-professional-community-mix-2-56",
      "scenario": "",
      "domain": 5,
      "stem": "A team copied ten examples from its golden set into the production prompt as few-shot examples. The next evaluation run scored 12 points higher than the last one. What should the team conclude?",
      "options": [
        "The prompt improved substantially, and the new score is the baseline for the next release",
        "More golden-set examples should be copied into the prompt to raise the score even further",
        "The pass threshold should go up by 12 points to match the higher level of quality shown",
        "The suite is contaminated: remove the overlap and score on cases the prompt has never seen"
      ],
      "answer": 3,
      "explanation": "When test cases leak into the prompt, the suite rewards recall of its own answers, so the jump is contamination (D). Treating it as a real gain (A), raising the threshold on it (C), or leaking more cases (B) all build on a broken measurement.",
      "sources": []
    },
    {
      "id": "developer-professional-community-mix-2-57",
      "scenario": "",
      "domain": 1,
      "stem": "In a logistics system a dispatch agent, a driver agent and a warehouse agent can each call the others as tools. During a delay, dispatch asked driver, driver asked warehouse, and warehouse asked dispatch for the route; all three waited on one another until the request timed out. What should the team implement?",
      "options": [
        "A timeout on every agent-to-agent call, so that a waiting agent gives up and returns an error to the agent that called it",
        "A maximum call depth of three, so that a chain of agent calls is cut off before it can come back around to where it began",
        "One merged agent that holds all three roles' tools and instructions, so that no calls between agents are needed at all",
        "One coordinator that calls the specialists and collects their results, with the specialists unable to call each other"
      ],
      "answer": 3,
      "explanation": "A cycle is a property of the call graph. With a single coordinator the graph is a tree: specialists answer the coordinator, which already holds the route and passes each one what it needs. Timeouts turn a deadlock into a failed request without getting the delay handled. A depth limit also ends in an error, and it cuts legitimate chains. A merged agent removes the calls but gives up separate contexts and loads one prompt with every tool and instruction.",
      "sources": []
    },
    {
      "id": "developer-professional-community-mix-2-58",
      "scenario": "",
      "domain": 5,
      "stem": "Nettle Housing runs a customer-support agent for tenants that can issue rent refunds and other account credits through write tools against its production billing API. A team wants to compare a candidate model for this agent on live traffic with zero user impact. Leadership has stated that no tenant may be served by the candidate or have their account touched by it, and that this holds throughout the evaluation. The comparison must reflect this week's real tenant requests, because the mix of maintenance-fee disputes changed recently. In earlier offline tests the candidate sometimes ignored restrictions written in its system prompt, and last month's archived conversations no longer resemble current inbound requests. Which design satisfies the requirement?",
      "options": [
        "Mirror live requests to the candidate in a shadow deployment, replace refund and other write tools with recording stubs, then compare offline.",
        "Route a small share of live users to the candidate with refunds capped at a low amount, then compare outcomes against the incumbent offline.",
        "Replay last month's logged conversations against the candidate, point refund tools at the production API, then compare outcomes offline.",
        "Mirror live requests to the candidate in a shadow deployment, keep real tools but forbid refunds in its prompt, then compare offline."
      ],
      "answer": 0,
      "explanation": "A. Mirrored traffic gives realistic current inputs, and recording stubs for write tools make side effects impossible by construction, so users are never affected.\n\nB. This is a live canary: the sampled users are served by the unvalidated model and can receive real refunds, even if capped, so impact is not zero.\n\nC. Pointing refund tools at the production API means the replay can issue real refunds against customer accounts, and month-old logs are not current live traffic.\n\nD. A prompt rule is an instruction, not an enforced control. With real tools attached, one ignored instruction can trigger a real refund, so zero impact is not guaranteed.",
      "sources": []
    },
    {
      "id": "developer-professional-community-mix-2-59",
      "scenario": "",
      "domain": 5,
      "stem": "An LLM judge grades support replies as pass or fail. It agrees with human raters on 85% of items, but 85% of the items are passes, and the judge marks almost everything as a pass. What should the team do before trusting the judge?",
      "options": [
        "Measure chance-corrected agreement, such as Cohen's kappa, and agreement on the fail class",
        "Switch to a larger judge model, because a stronger model will agree with the human raters more of the time",
        "Grade a much larger set of replies, because 85% agreement on more items gives a more confident estimate",
        "Accept the judge as it is, because 85% agreement with human raters is generally a high level of reliability"
      ],
      "answer": 0,
      "explanation": "A judge that says pass to everything matches 85% of labels by chance alone; a chance-corrected statistic and agreement on the fail class show whether it can catch failures at all, and calibration on failing cases follows (A). Raw agreement (D) hides the problem, a bigger model (B) may help later but doesn't establish calibration, and more items (C) estimate the same misleading number more precisely.",
      "sources": []
    },
    {
      "id": "developer-professional-community-mix-2-60",
      "scenario": "",
      "domain": 5,
      "stem": "Umber Games runs an LLM judge that passes or fails player-support replies before they reach customers. It was validated at kappa 0.78 against human labels at launch and has run for six months, during which the product added several intents, such as subscription disputes and parental-control requests, that the launch set never contained. The judge's weekly mean score looks flat, and an earlier trial of a second LLM judge showed it agreeing with the first almost always, even on replies humans disputed. Support leads still report more borderline replies being wrongly passed. Reviewers can label only a small batch each week, and the team expects to revise the judge prompt or switch model versions occasionally. Which two practices best detect silent degradation? Select TWO.",
      "options": [
        "Sample production items on a schedule, stratified by intent with near-threshold cases oversampled, and get fresh human labels to track agreement.",
        "Keep a frozen golden set, rerun the judge on it after each prompt or model change, and alert when its agreement with the labels shifts.",
        "Relabel the original launch set each quarter, rerun the judge against the refreshed labels, and track the agreement trend across quarters.",
        "Add a second LLM judge, have it re-score a weekly sample of the pipeline's verdicts, and track how often the two judges agree as the quality signal.",
        "Track the judge's weekly mean score by intent, alert when it drifts from the launch baseline, and treat a stable mean as steady agreement with humans."
      ],
      "answer": [
        0,
        1
      ],
      "explanation": "A. Fresh human labels on a sample of current traffic, including the new intents, directly measure how well the judge agrees with people today. Stratifying by intent and oversampling near-threshold items concentrates effort where verdicts are most likely to flip.\n\nB. A frozen labelled set keeps the data and the reference labels constant. A change in agreement after a prompt or model change can therefore be attributed to the judge itself rather than to shifting inputs.\n\nC. The launch set contains only the intents that existed at launch, so rescoring it cannot show degradation on the newer intents in current traffic. Relabelling it each quarter is also costly and adds nothing about the live distribution.\n\nD. Agreement between two LLM judges measures how similar the models are, not how well either matches human labels. Models can share the same biases and agree while both drift away from human ground truth.\n\nE. A stable weekly mean can hide offsetting errors, and it can hide new intents being scored wrongly. Score levels carry no information about per-item agreement with human reviewers, so a steady mean does not show agreement is unchanged.",
      "sources": []
    },
    {
      "id": "developer-professional-community-mix-2-61",
      "scenario": "",
      "domain": 1,
      "stem": "A travel booking service on the Agent SDK has a delegation instruction in its custom system prompt, and ordinary runs stay lean. Multi-leg trips use two levels of subagents. About one run in a thousand grows into a deep tree of subagents and costs as much as the rest of the day. Finance wants a query to stop when it reaches its budget and accepts that its last turn can take it over. Median spend is acceptable. Which change meets the finance requirement?",
      "options": [
        "Keep the instruction, and set a depth limit that still allows the two levels trips need, plus a per-query spend budget that stops further work once reached.",
        "Replace the custom instruction with the default Claude Code system prompt, whose own delegation instruction is written for subagents, and compare costs over a week.",
        "Keep the instruction, and set the subagent depth limit to one, so that no subagent can spawn subagents of its own in any run.",
        "Keep the instruction, and set a low limit on concurrent subagents, so that no run can fan out into a wide tree of subagents at once."
      ],
      "answer": 0,
      "explanation": "Instructions steer, limits hold.\n\nA delegation instruction only steers the model, whichever prompt carries it, so a rare run can still grow. The SDK checks query spend and ends a turn that reaches the budget. The final cost can be above the budget. A depth limit can still allow the two levels trips need. A concurrency limit only slows a tree, and a depth of one breaks normal trips. Use the query budget to stop a costly run.\n\nA. Correct. The query ends when its budget is reached, possibly above the target, and multi-leg trips can still use two levels.\n\nB. The default prompt's delegation instruction also only steers Claude, so a rare deep tree can still form and finance still has no budget stop.\n\nC. Multi-leg trips need two levels of subagents, so a depth of one breaks normal runs, and it still sets no budget on spend.\n\nD. A concurrency limit caps how many subagents run at once, not how many a run spawns over time, so total spend still has no budget stop.",
      "sources": [
        "https://code.claude.com/docs/en/agent-sdk/subagents"
      ]
    },
    {
      "id": "developer-professional-community-mix-2-62",
      "scenario": "",
      "domain": 2,
      "stem": "A remote MCP server receives a user's access token from the MCP client and forwards the same token to a downstream corporate API when a tool is called. A security review flags this as a vulnerability. Which remediation is correct?",
      "options": [
        "Keep passing the token through but log every downstream call with the user id.",
        "Encrypt the token in transit between the server and the downstream API and keep the design.",
        "Do not pass the client's token through; have the server authenticate to the downstream API with its own credentials or a properly delegated token issued for that API, and enforce the user's permissions.",
        "Pass the token through but only to APIs on the internal network."
      ],
      "answer": 2,
      "explanation": "C is right because forwarding a token issued for one audience to another service breaks audience binding and creates confused-deputy risks, so the server should use credentials issued for the downstream API.\n\nA fails because logging detects misuse rather than preventing it.\n\nD fails because network location does not fix the token's wrong audience.\n\nB fails because transport encryption protects the wire, not the design flaw.",
      "sources": []
    },
    {
      "id": "developer-professional-community-mix-2-63",
      "scenario": "",
      "domain": 6,
      "stem": "A reasoning-heavy agent has a 20-second p95 latency target that it misses. Profiling shows long prompt processing on every call because of a 40k-token static prefix, and a lot of time spent on extended reasoning in simple routing steps. Which two actions best fit? (Choose two.)",
      "options": [
        "Place a cache checkpoint after the static prefix, so that repeated calls reuse it rather than reprocessing it.",
        "Raise max_tokens so that the model can complete its reasoning in one call.",
        "Add automatic retries so that slow responses are replaced by fast ones.",
        "Move all the requests to the batch interface to take advantage of its lower cost.",
        "Lower the effort or thinking level on the simple routing steps, and keep high effort only for the hard steps."
      ],
      "answer": [
        0,
        4
      ],
      "explanation": "A is right because a cached prefix removes repeated prompt processing from the critical path.\n\nE is right because effort scales the reasoning time, which is wasted on simple steps.\n\nB fails because the output allowance is not the bottleneck and a higher one can lengthen responses.\n\nD fails because batch adds delay and cuts cost, which is the opposite goal.\n\nC fails because retries add work and do not speed up a slow call.",
      "sources": []
    },
    {
      "id": "developer-professional-community-mix-2-64",
      "scenario": "",
      "domain": 8,
      "stem": "A 400-file migration is fanned out to twenty coding agents, split by product feature. Nearly every agent edits the same shared configuration and type definition files, and integration stalls on conflicts. How should the work be restructured?",
      "options": [
        "Land the shared-file changes first as one prerequisite, then split by file ownership into small independent pull requests",
        "Double the number of agents, so that each one touches fewer files and conflicts between any two become less likely",
        "Let all twenty agents finish, then combine everything into one large pull request and resolve the conflicts in a single pass",
        "Assign a dedicated merge agent to resolve every conflict between the twenty branches as soon as each one appears"
      ],
      "answer": 0,
      "explanation": "Parallel work only merges cleanly when tasks do not write the same files. Changing shared interfaces once, up front, and then decomposing along ownership boundaries gives small changes that can be verified and merged on their own. One giant pull request is unreviewable, a merge agent treats the symptom of a bad split, and more agents on the same decomposition multiply the collisions.",
      "sources": []
    },
    {
      "id": "developer-professional-community-mix-2-65",
      "scenario": "",
      "domain": 2,
      "stem": "An internal remote MCP server fronts the company's ticketing API. It accepts whatever bearer token the MCP client presents and forwards the same token to the ticketing API. A security review flags the design. What should change?",
      "options": [
        "The server validates that each token was issued for it as the audience, and calls the ticketing API with a credential of its own",
        "The server caches each forwarded token for a day, so that the ticketing API sees fewer authorization checks from the same client",
        "The server moves to the stdio transport, so that requests arrive over a local pipe and no bearer tokens are exchanged at all",
        "The client sends the token as a URL query parameter over TLS, so that the server can log and correlate which token made each call"
      ],
      "answer": 0,
      "explanation": "Under the MCP authorization model a remote server is an OAuth resource server: it must accept only tokens issued for it and must not pass a client's token through to a downstream API, which would turn it into a confused deputy. It uses its own credential for upstream calls. Tokens must not travel in query strings, caching forwarded tokens keeps the passthrough, and stdio does not fit a shared remote deployment.",
      "sources": []
    },
    {
      "id": "developer-professional-community-mix-2-66",
      "scenario": "",
      "domain": 5,
      "stem": "A safety judge labels responses pass or fail. On a calibration set of 1,000 responses, human reviewers passed 940 and failed 60. The judge agrees with the human label on 950, and the team declares it calibrated. It failed only 10 responses, all of them among the 60. What is the right reading?",
      "options": [
        "The human labels may be too strict: have a second reviewer relabel the 60 failures before the judge is changed",
        "Raw agreement is inflated by the 94% pass rate: report a chance-corrected statistic and recall on the fail class",
        "Agreement of 95% clears the usual bar for a judge: accept it, and measure again whenever the judge's model changes",
        "The set is too small to conclude anything: triple it with the same sampling, and measure the agreement rate again"
      ],
      "answer": 1,
      "explanation": "When one label dominates, raw agreement rewards saying that label. A judge that passed everything would agree 94% of the time; this one adds a point by catching 10 of 60 failures, a recall of 17%, and Cohen's kappa, which discounts the agreement expected by chance, comes out near 0.27. Accepting 95% mistakes prevalence for skill. More cases drawn the same way keep the same imbalance; what the set needs is more failures. A second reviewer is good practice and would not change the picture, since the judge passed 50 responses that people failed.",
      "sources": []
    },
    {
      "id": "developer-professional-community-mix-2-67",
      "scenario": "",
      "domain": 6,
      "stem": "At each market close, a pipeline engineer's 80 workers send summary requests at the same moment. All of them share one large, byte-identical prefix with a breakpoint at its end. Usage shows a full cache write on nearly all 80 requests. Requests sent later in the same hour read the cache well. The prefix had not been used since the previous day's close. Which change lets the burst read the cache instead of writing it 80 times?",
      "options": [
        "Add more cache breakpoints inside the shared prefix, so that each worker has several earlier entries it can match against at the close.",
        "Switch the shared prefix to the 1-hour cache duration and keep the same start, so the entry is still warm when the next burst fires.",
        "Send one worker's request at the close first, and release the other 79 once that first response has started.",
        "Have each of the 80 workers send its own pre-warm request with max_tokens set to 0 just before its real summary request."
      ],
      "answer": 2,
      "explanation": "Let one request write before the burst reads.\n\nA cache entry only becomes available after the first response starts. When 80 requests start at the same moment on a cold prefix, none of them can find an entry, so each one writes its own. Later requests in the hour read well, which shows the prefix and breakpoint are fine. Sending one request first and holding the rest until its response begins gives the burst an entry to read. For parallel work on a cold prefix, warm it once and then fan out.\n\nA. Extra breakpoints only help when earlier entries exist. At the close no entry exists yet, and all 80 workers start before any write is available.\n\nB. The prefix was last used a full day earlier, so a 1-hour entry would have expired too. The burst would still write, at a higher write price.\n\nC. Correct. Once the first response starts, its entry is available, so the other 79 requests read the shared prefix instead of writing it.\n\nD. The pre-warm requests still start at the same moment, so none can read another's entry. The prefix is written many times, as before.",
      "sources": [
        "https://platform.claude.com/docs/en/build-with-claude/prompt-caching"
      ]
    },
    {
      "id": "developer-professional-community-mix-2-68",
      "scenario": "",
      "domain": 1,
      "stem": "A refunds agent asks a person to approve every action it takes, including read-only order lookups. Reviewers now handle about 400 approvals a day, and last week one of them approved a fraudulent refund among dozens of routine lookups. How should the approval flow change?",
      "options": [
        "Require approval only for consequential actions, such as refunds over a threshold, enforced in code, and let reads run",
        "Add a second reviewer to every approval, so that two people check each of the actions that the agent proposes",
        "Have the agent write a short justification for each action so the reviewer can approve the requests more quickly",
        "Remove the approvals entirely, since reviewers are already approving almost every request without looking at it"
      ],
      "answer": 0,
      "explanation": "Approval gates belong on the irreversible, consequential actions; gating everything produces reviewer fatigue, which is how the fraudulent refund got through (A). A second reviewer (B) doubles the fatigue, removing gates (D) leaves refunds unguarded, and justifications (C) make rubber-stamping faster rather than rarer.",
      "sources": []
    },
    {
      "id": "developer-professional-community-mix-2-69",
      "scenario": "",
      "domain": 2,
      "stem": "Cedar Labs runs a support assistant for its logistics-software customers. For every query, the retrieval layer returns 40 chunks, and the application concatenates all of them into the prompt ahead of the user's question. Reviewers find that answers often omit facts that sit in the middle of the list, even though the retriever's relevance scores show those chunks among the best matches. In a test, the same fact was used reliably when its chunk was moved to the start or end of the list. Per-query token spend is also well above the finance team's target, and the budget is fixed. An earlier prompt instruction to address every passage in sequence lengthened the answers but changed neither the omissions nor the bill. Which two changes best address both problems? Select two.",
      "options": [
        "Rerank the 40 candidates and send only the top few passages, so the prompt carries the best-scoring material.",
        "Raise retrieval to 80 passages and switch to a model with a larger context window, so more relevant material is in the prompt.",
        "Add a system prompt instruction to work through the passages in order and reference each before answering, so none is skipped.",
        "Put the top-ranked passages first and last, with the question after the documents, so the best evidence is used more reliably.",
        "Re-chunk the corpus into 50-token passages and keep retrieving 40 per query, so the whole prompt gets shorter."
      ],
      "answer": [
        0,
        3
      ],
      "explanation": "A. Correct: reranking and sending only the top few passages shrinks the prompt, which lowers cost, and leaves less marginal text to bury the relevant facts.\n\nB. Retrieving 80 passages makes the prompt longer and more expensive, and a larger context window does not stop facts in the middle of a long list from being overlooked. Both symptoms get worse.\n\nC. An instruction to reference each passage does not shorten the prompt, so cost stays high. It also pushes the model toward padded answers instead of focusing on the strongest evidence.\n\nD. Correct: models use information at the start and end of a long context more reliably than information in the middle, so placing the best passages there and the question after the documents reduces omissions.\n\nE. Smaller passages cut some tokens, but they fragment evidence across more pieces. Retrieval count and ordering are unchanged, so relevant facts still end up in the middle and are still missed.",
      "sources": []
    },
    {
      "id": "developer-professional-community-mix-2-70",
      "scenario": "",
      "domain": 5,
      "stem": "A support agent's online quality metric is the share of conversations that end without escalation to a person. The metric has risen steadily, while repeat contacts about the same issue have also risen. What is a better measurement for an agentic task?",
      "options": [
        "Verified resolution on sampled sessions: end-state checks and no repeat contact, with failures fed into the evals",
        "Sentiment of the customer's final message, scored by a classifier and averaged across all of the day's conversations",
        "Average conversation length in turns, on the assumption that shorter conversations mean the issue was resolved faster",
        "Number of tool calls per conversation, on the assumption that more actions taken means more problems were solved"
      ],
      "answer": 0,
      "explanation": "Absence of escalation also counts customers who gave up, so the metric can improve while outcomes worsen. For an agent that acts, quality is whether the task was actually completed: the refund issued, the setting changed, the issue not reopened. Sampled sessions checked against end state give that signal and supply new regression cases. Length, sentiment, and activity are proxies that can all move the wrong way.",
      "sources": []
    }
  ]
};
