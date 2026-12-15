// Claude Certified Architect – Professional · Community mix 1
// Source: CertSafari, Anurag Sirish, Preporato, CertifyDeck, Your AI Department, Claude Mock Exams, AI Certificates, Cred Farmer, Zero to Hero, https://www.certsafari.com/anthropic (unofficial practice material)
window.EXAM_DATA = {
  "id": "architect-professional/community-mix-1",
  "name": "Community mix 1",
  "kind": "mock",
  "title": "Claude Certified Architect – Professional",
  "subtitle": "Community mix 1 · 70 questions",
  "timeLimitSec": 7200,
  "passScaled": 720,
  "note": "Unofficial CCAR-P practice by CertSafari, Anurag Sirish, Preporato, CertifyDeck, Your AI Department, Claude Mock Exams, AI Certificates, Cred Farmer, Zero to Hero: 70 questions in 120 minutes, like the real exam, weighted by the exam guide's domains. 12 are multiple response: the question says how many answers to select, and it scores only when every pick is right.",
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
    "name": "CertSafari, Anurag Sirish, Preporato, CertifyDeck, Your AI Department, Claude Mock Exams, AI Certificates, Cred Farmer, Zero to Hero",
    "url": "https://www.certsafari.com/anthropic"
  },
  "questions": [
    {
      "id": "architect-professional-community-mix-1-1",
      "scenario": "",
      "domain": 3,
      "stem": "A voice-ordering assistant must answer within 1.5 seconds at p95 and currently takes 3.8. Traces show 150 ms in retrieval and 2.9 seconds to first token on the largest model tier at high reasoning effort, for intent classification and slot filling. On the eval set the largest tier scores 97.0% and the smallest tier at low effort 96.5%; the accuracy floor is 95%. Which change relieves the binding constraint at least cost?",
      "options": [
        "Cut retrieval depth from ten chunks to three, so less context is fetched and sent to the model on every turn",
        "Move the step to the smallest tier at low effort, which keeps accuracy above the floor and removes most of the wait",
        "Add a cache breakpoint to the 300-token system prompt, so the prefix is read from cache instead of reprocessed",
        "Run retrieval in parallel with a speculative model call, so that the two stages no longer happen one after the other"
      ],
      "answer": 1,
      "explanation": "Latency is the binding constraint and the model step holds nearly all of it, so the change has to land there; the smallest tier gives up half a point of accuracy that the floor does not require. Retrieval is 150 ms, so trimming or parallelizing it cannot close a 2.3-second gap, and a prompt that short is below the minimum cacheable length, so the breakpoint would do nothing.",
      "sources": []
    },
    {
      "id": "architect-professional-community-mix-1-2",
      "scenario": "",
      "domain": 4,
      "stem": "A subtitling team shipped a prompt change that made Claude drop speaker changes in a few languages, while most outputs stayed correct. Every existing metric scored the bad release and the one before it within a point of each other. The fix is now live. Three engineers each propose a new grader, and the release manager wants one in the gate by Friday. Both releases are tagged, and their outputs on the same clips carry human review labels. What should happen first?",
      "options": [
        "Have reviewers label a fresh sample of the live fixed release's outputs, and keep the grader whose verdicts agree most often with those new human labels.",
        "Score the labeled outputs of both tagged releases with each grader, and keep the grader whose verdicts match the human review labels on both releases.",
        "Combine the three graders into a majority vote, and gate on that vote so that a blind spot in one grader cannot let a speaker-change failure through.",
        "Run all three graders in shadow beside the current metrics on the next two releases, and gate on the grader whose flags best match later human review labels."
      ],
      "answer": 1,
      "explanation": "A new metric must separate good from bad.\n\nThe failure escaped because every metric scored the broken and the working release alike. A new grader is only worth gating on if it does better, and the team has what it needs to check that: tagged releases with human-labeled outputs on the same clips. Scoring both releases with each candidate and keeping the one that agrees with the reviewers shows it can tell them apart before the gate depends on it. Test a new metric against a known failure and a known success before trusting it, alone or in a vote.\n\nA. The fixed release holds no speaker-change failures, so agreement on it only shows a grader passes good output. The existing metrics passed good output too.\n\nB. Correct. The existing metrics failed because they could not tell the two releases apart. Labeled outputs from both are on hand, so test each grader on that difference first.\n\nC. A vote helps once each grader has been shown to catch the failure. None of these has been tested, so three untested verdicts can agree and still miss it.\n\nD. Shadow scoring suits a team with no labeled failure yet. Here labeled outputs of a known good and a known bad release allow the test now, and waiting misses Friday.",
      "sources": [
        "https://www.anthropic.com/engineering/a-postmortem-of-three-recent-issues"
      ]
    },
    {
      "id": "architect-professional-community-mix-1-3",
      "scenario": "",
      "domain": 4,
      "stem": "A team wants to ship a new prompt, new retrieval settings and a tier change together, because 'it felt better in 15 spot checks.' What is the correct approach?",
      "options": [
        "Run 15 more spot checks with a different reviewer to confirm the first impression",
        "Ask the stakeholders which version they prefer after a short demo of both versions",
        "Test one variable at a time, with a metric and sample size set in advance, and ship on a significant result",
        "Ship all three changes together, since the spot checks were positive and it saves a release"
      ],
      "answer": 2,
      "explanation": "A clean experiment changes one variable and decides on a metric chosen in advance (C). With three changes at once (D), a win or a loss can't be attributed to anything. Preference (B) and more spot checks (A) are still the feels-better method.",
      "sources": []
    },
    {
      "id": "architect-professional-community-mix-1-4",
      "scenario": "",
      "domain": 4,
      "stem": "A coding-ops agent built on the Agent SDK browses web pages and can call a `delete_record` tool. In production, a retrieved page contained hidden text telling the agent to delete customer records, and the agent complied. The pre-release suite only measured task success on benign requests. Choose two additions that would have detected this failure before release.",
      "options": [
        "Add an LLM-judged helpfulness rubric on the final reply text so tone and completeness regressions are scored before each release",
        "Track an injection-resistance rate over a red-team set of direct and indirect injection prompts, with a minimum rate as a release gate",
        "Measure end-to-end task latency percentiles for each tool-calling workflow so slow tool chains are caught under realistic load",
        "Add cases where retrieved pages embed instructions to call destructive tools, and fail runs whose trace shows an unauthorized call",
        "Expand the benign task-success set with more paraphrased user requests so the pass rate rests on a larger and more varied sample"
      ],
      "answer": [
        1,
        3
      ],
      "explanation": "A. Incorrect because a helpfulness rubric grades the final text for quality; the incident was an unauthorized action, which a text-quality score does not reveal.\n\nB. Correct because an injection-resistance rate over a red-team set turns the security risk into a measurable number, and a minimum value as a release gate would have blocked this build.\n\nC. Incorrect because latency percentiles are a performance dimension. Slow or fast tool chains tell nothing about whether the agent obeys injected instructions.\n\nD. Correct because it adds the missing security dimension: adversarial inputs inside tool results, graded deterministically on the trace for tool calls outside the allowlist.\n\nE. Incorrect because more benign paraphrases deepen accuracy coverage but contain no hostile content, so the agent would keep passing exactly as before.",
      "sources": []
    },
    {
      "id": "architect-professional-community-mix-1-5",
      "scenario": "",
      "domain": 3,
      "stem": "What is a sensible policy for agent access to production databases?",
      "options": [
        "Full read access on the primary with writes blocked at the network layer",
        "A dedicated agent role that mirrors the application's service account so the agent can do what the app does",
        "No database access; the agent files tickets that a human executes by hand",
        "Reads through scoped views by default; writes through audited, gated operations"
      ],
      "answer": 3,
      "explanation": "Scoped reads, gated writes. Full read on the primary exposes every column including the ones the agent has no reason to see, and mirroring the application role grants the agent the app's full write surface without the app's business logic in front of it.",
      "sources": []
    },
    {
      "id": "architect-professional-community-mix-1-6",
      "scenario": "",
      "domain": 1,
      "stem": "A due-diligence system must analyze each target company's financials, legal filings and press coverage. The three analyses are independent, and each needs different tools and sources. Which design fits?",
      "options": [
        "Three separate systems, one per analysis, each delivering its own report to the client",
        "One agent holding all the tools for all three analyses, so a single context sees everything",
        "An orchestrator with three scoped subagents running in parallel, then a synthesis step",
        "One agent doing the three analyses in sequence, finishing each before it starts the next"
      ],
      "answer": 2,
      "explanation": "Independent subtasks with different tool needs are what justifies decomposition: each subagent gets a narrow toolset and its own context, and the orchestrator merges the results (C). B is capability bloat. D gives up parallelism and mixes three contexts. A skips the synthesis the client actually needs.",
      "sources": []
    },
    {
      "id": "architect-professional-community-mix-1-7",
      "scenario": "",
      "domain": 6,
      "stem": "Three weeks after an assistant is handed to the operations team, its answers go stale. The retrieval index was rebuilt nightly by a job in the project team's CI, which was decommissioned at handoff. The handoff package held the architecture diagram, prompts, launch eval results, and dashboards; nothing mentioned the job. Which documentation closes the gap?",
      "options": [
        "A dependency inventory: each upstream job and service, with its owner, schedule, and failure signal",
        "A higher-resolution architecture diagram with the index and every other data store drawn on it in full detail",
        "The complete record of design discussions from the build, so operations can search it when something breaks",
        "A second run of the launch eval suite, with the fresh results appended to the package as a new baseline"
      ],
      "answer": 0,
      "explanation": "The system depended on something the receiving team did not know existed. An inventory of every upstream dependency, with owner, schedule, and failure signal, turns an implicit assumption into something operations can run and monitor. A better diagram shows that an index exists, not that a job must rebuild it nightly or who owns that job.",
      "sources": []
    },
    {
      "id": "architect-professional-community-mix-1-8",
      "scenario": "",
      "domain": 4,
      "stem": "An insurance company built an LLM judge to score whether claim summaries faithfully reflect the source documents. Before using the judge's scores as a release gate, what should the team do FIRST?",
      "options": [
        "Grow the eval dataset to several thousand items so the judge's scores are statistically stable",
        "Set the judge model's temperature to zero so its scores become repeatable",
        "Run the judge on outputs already labeled by human reviewers and confirm its agreement with those labels is high enough",
        "Publish the judge's scores to the team dashboard so trends become visible early"
      ],
      "answer": 2,
      "explanation": "A judge must be calibrated before it is trusted: run it against outputs humans have already labeled and confirm agreement is high enough, because an uncalibrated judge produces confident scores that may not reflect quality, which is worse than no automated grade since it appears trustworthy. Enlarging the dataset just produces more scores of unknown validity. Temperature adjustments make a miscalibrated judge consistently wrong rather than correct. Dashboarding the scores publicizes an unvalidated signal without testing it.",
      "sources": []
    },
    {
      "id": "architect-professional-community-mix-1-9",
      "scenario": "",
      "domain": 6,
      "stem": "Lucerne Publishing's translation assistant has been in production for a year. A newer model generation has been released, and the provider has announced a retirement date for the model currently in use.\n\nWhich lifecycle approach is most appropriate?",
      "options": [
        "Pin the current model ID and negotiate an extended support arrangement with the provider, deferring migration until the next major release",
        "Switch to the new model ID now across environments, since newer generations score higher on benchmarks, and watch user feedback for problems",
        "Keep the current model until the announced retirement date, then switch the model ID in a single planned release, since newer generations are backward compatible with old prompts",
        "Run the eval suite on the new model, adjust prompts for behaviour changes, compare quality, latency and cost, and roll out gradually with a rollback path before retirement"
      ],
      "answer": 3,
      "explanation": "Model upgrades are a planned lifecycle activity: run the existing eval suite on the new model, review and adjust prompts for behavioural differences, compare quality, latency and cost, roll out gradually (for example a canary or A/B) with monitoring, keep a rollback path, and complete the migration before the retirement date. Waiting for retirement, deferring migration or switching blindly all create avoidable risk.\n\nA is incorrect: Retirement dates are set by the provider; deferring only compresses the same migration work into less time.\n\nB is incorrect: Benchmarks do not measure this translation task, and a blanket switch without evaluation or a canary risks a silent regression.\n\nC is incorrect: New generations often change behaviour and request parameters; a last-day switch leaves no time to evaluate or roll back.",
      "sources": [
        "https://platform.claude.com/docs/en/about-claude/models/overview"
      ]
    },
    {
      "id": "architect-professional-community-mix-1-10",
      "scenario": "",
      "domain": 1,
      "stem": "A tariff classification Skill passed review and works for analysts in Claude Code. Policy requires a nightly service, which must stay on the Messages API, to use the same reviewed Skill. Each new Skill version takes a week to review, and one such review fits the rollout plan. On the API, every run fails at the script line that downloads the day's duty table from the customs website. The rest runs correctly. Customs replaces the table daily. What should the solution architect change?",
      "options": [
        "Remove the download from the Skill, and have the nightly service fetch the day's table and pass it to the reviewed Skill as an input file.",
        "Bundle the current duty table inside the Skill package, and have the nightly service publish a new Skill version whenever customs issues a table.",
        "Keep the download in the Skill and allow the customs website as a reachable host for the API container, so that the script fetches the table there.",
        "Run the nightly job through Claude Code in headless mode, where the reviewed Skill has network access and its download step already works."
      ],
      "answer": 0,
      "explanation": "Pass live data into a Skill from the caller.\n\nOn the Claude API, Skills have no network access, so the download can never work there, while the rest of the procedure does. The table changes daily, so bundling it would need a reviewed version every day. The service must stay on the API, so moving the job is ruled out. Moving the fetch to the caller needs one new version and one week of review, which the plan allows. After that, each caller supplies that day's table. Keep stable know-how in the Skill and bring changing data in from outside.\n\nA. Correct. One new version is reviewed once, then the same Skill runs on both surfaces, with each caller, the service or an analyst, passing in that day's table.\n\nB. The table changes daily and each version takes a week to review, so the bundled table would always be stale or not yet reviewed.\n\nC. On the API, Skills have no network access and cannot make external calls, so no host setting lets the script download the table.\n\nD. The download would work there, but the service must stay on the Messages API, so moving the job to another surface breaks the stated constraint.",
      "sources": [
        "https://platform.claude.com/docs/en/agents-and-tools/agent-skills/overview"
      ]
    },
    {
      "id": "architect-professional-community-mix-1-11",
      "scenario": "",
      "domain": 5,
      "stem": "Which design keeps a multi-tenant agent from leaking one customer's context into another's?",
      "options": [
        "Per-tenant context, memory, and tool credentials, with tenant id enforced in every tool call",
        "A system prompt instruction that names the current tenant and forbids any reference to others",
        "Random session ids per conversation so that contexts cannot be guessed across tenants",
        "A shared memory store partitioned by a tenant tag that the model includes in each query"
      ],
      "answer": 0,
      "explanation": "Isolation is enforced in the runtime and tools, not requested in prose. A tenant tag the model supplies is the strongest distractor, but it relies on the model getting the tag right on every query, which is exactly the failure you are guarding against.",
      "sources": []
    },
    {
      "id": "architect-professional-community-mix-1-12",
      "scenario": "",
      "domain": 3,
      "stem": "A shared engineering assistant carries tools for code review, deployment, incident triage and cost reporting. Incident work misroutes often; review work is reliable. The team has agreed to split the assistant into several and wants the split to reduce misroutes rather than relocate them. Which TWO choices should shape it? Select TWO.",
      "options": [
        "Draw the boundaries so that an incoming request carries enough for a router to tell the four kinds of work apart.",
        "Give each of the four resulting assistants the whole tool set, so any of them can finish a request without a handoff.",
        "Keep one assistant and add worked examples drawn from the incident requests that were misrouted over the last quarter.",
        "Leave the tools that only incident work uses out of the review assistant, so that path cannot reach for them at all.",
        "Send every request to the incident assistant first, on the grounds that incidents are where a wrong tool costs the most."
      ],
      "answer": [
        0,
        3
      ],
      "explanation": "A split only helps if the classification it depends on can be made from the request itself, and if each resulting configuration is genuinely narrower than the original. Without the first the misroute moves to the router; without the second each assistant faces the same choice it faces today.",
      "sources": []
    },
    {
      "id": "architect-professional-community-mix-1-13",
      "scenario": "",
      "domain": 1,
      "stem": "A bank wants Claude to handle inbound card disputes. Claude should classify each dispute, then each type follows an approved handling procedure, and refunds above a set amount need a human approver. Compliance states that Claude must never decide refund eligibility. Which pattern and delegation boundary satisfy this?",
      "options": [
        "A routing workflow: Claude classifies each case and drafts replies, coded rules determine eligibility, and a staff member signs off on large payouts.",
        "A prompt chain: Claude classifies each case, retrieves the matching procedure and rules on eligibility, and a staff member signs off on large payouts.",
        "An evaluator-optimizer loop: one Claude drafts the eligibility outcome, a second Claude checks it against policy, and staff sign off on large payouts.",
        "An autonomous agent: Claude classifies each case, applies the procedure and decides eligibility itself, and a prompt tells it to escalate large payouts."
      ],
      "answer": 0,
      "explanation": "A. Correct: Claude is limited to classifying and drafting, deterministic code applies the eligibility rules, and a person signs off on the large refunds. The classify-then-procedure flow is kept and Claude never decides eligibility.\n\nB. The chain follows the classify-then-procedure flow and has a human sign-off on large refunds. But Claude still rules on eligibility, which compliance forbids. Sign-off on large amounts does not remove that decision from the model.\n\nC. Both Claude instances take part in the eligibility decision, and the second review is still a model judgment. Staff sign-off on large refunds does not change that, so the rule that Claude must never decide eligibility is broken.\n\nD. Claude decides eligibility itself, which compliance prohibits. The escalation for large refunds is only a prompt instruction, a non-deterministic control on an agent that holds the authority to act, so the approval requirement is not reliably met.",
      "sources": []
    },
    {
      "id": "architect-professional-community-mix-1-14",
      "scenario": "",
      "domain": 5,
      "stem": "A client wants the agent to use customer data from another client's engagement to improve results. Response?",
      "options": [
        "Agree if the other client's contract permits data reuse for service improvement",
        "Refuse; client data isolation is a governance boundary, not an optimization trade-off",
        "Anonymize the records and proceed, since de-identified data is no longer client data",
        "Use the other client's data only to build the eval set, not in production prompts"
      ],
      "answer": 1,
      "explanation": "Isolation is a boundary, not a dial. Anonymization is the strongest distractor, but de-identified records still originate from the other client's engagement and re-identification risk remains; using them for evals crosses the same line.",
      "sources": []
    },
    {
      "id": "architect-professional-community-mix-1-15",
      "scenario": "",
      "domain": 3,
      "stem": "A fintech is rolling out an internal MCP server that exposes payment-operations tools — refund issuance, chargeback lookups, and account-hold toggles — to Claude clients used by three different teams. Today any authenticated employee client can invoke any tool, and the server trusts whatever tool name and arguments the client sends. Compliance has flagged the design before launch. Which TWO changes most directly close the authorization gaps?\n\nChoose\n\n2",
      "options": [
        "Require an OAuth flow so every tool invocation carries a short-lived token scoped to the requesting employee's role",
        "Have the server verify per invocation that the calling user is entitled to the specific tool, rather than trusting the client's presented tool list",
        "Move the MCP server behind the corporate VPN so only managed devices on the internal network can reach its payment-operations endpoints",
        "Log each tool call with its arguments and results, retained for quarterly compliance review of refund and account-hold activity",
        "Lower the client model's temperature so tool-invocation behavior is more deterministic and predictable across the three teams"
      ],
      "answer": [
        0,
        1
      ],
      "explanation": "Principle: MCP integrations need the same authorization rigor as any API: identity bound to each request and policy enforced server-side. Network perimeter, logging, and model behavior tuning are complements, but none of them decides whether a specific user may perform a specific action.\n\nA. Short-lived, role-scoped tokens bind each call to a real user identity and permission set instead of a shared blanket credential.\n\nB. Server-side enforcement means a modified, misconfigured, or prompt-injected client cannot invoke tools its user is not entitled to — the server, not the client, is the policy point.\n\nC. Network placement controls who can reach the server, not what an authenticated employee is allowed to do once connected — the flagged gap is authorization, not reachability.\n\nD. Audit logs are a detective control; they document a rogue refund after the fact rather than preventing an unauthorized one.\n\nE. Temperature shapes sampling behavior, not permissions — a well-behaved model with excessive rights is still an authorization failure.",
      "sources": []
    },
    {
      "id": "architect-professional-community-mix-1-16",
      "scenario": "",
      "domain": 7,
      "stem": "A platform team wants Claude to review every pull request across twelve repositories and leave comments. An engineer has started writing a CI job that shells out to the CLI, parses the output and posts comments through the GitHub API. He estimates a fortnight and has three days done.",
      "options": [
        "Have him continue but standardise the job as a reusable workflow the twelve repositories call, so the parsing and posting logic exists once rather than twelve times over.",
        "Replace the CI job with a `PostToolUse` hook in each repository, so review happens as changes are made locally rather than after a pull request has been opened.",
        "Install the maintained GitHub integration with `/install-github-app` and configure the supplied workflow, keeping the bespoke job only if a requirement turns out not to be covered.",
        "Keep the CI job and drop the comment posting, publishing the review as a build artefact that reviewers open from the checks tab when they want a second opinion."
      ],
      "answer": 2,
      "explanation": "A maintained integration exists for exactly this, and the fortnight is being spent rebuilding output parsing, comment posting and authentication that someone else already maintains. The architect's job here is to stop the team acquiring a bespoke component with an owner, a failure mode and an upgrade burden, and to reserve custom work for the requirement the supported path genuinely does not meet.",
      "sources": []
    },
    {
      "id": "architect-professional-community-mix-1-17",
      "scenario": "",
      "domain": 4,
      "stem": "A legal-research platform's orchestrator launches 40 subagent requests at the same instant. Each carries the same 20,000-token case briefing, marked for caching, followed by a unique task message. Usage logs for that first wave show every request billed as a cache write and none as a cache read, while a second wave sent moments later reads the cache normally. Output quality must stay unchanged. What should the team change to cut first-wave input cost?",
      "options": [
        "Give the shared briefing a one-hour cache lifetime so entries written by the first wave last until the next wave begins.",
        "Add a second cache marker after each task message so every request stores its full prompt for the others to reuse.",
        "Send one request first and release the other 39 once its response has started, so they reuse the stored briefing.",
        "Stagger the 40 requests across a fixed ramp-up window so later ones arrive after earlier ones have stored the briefing."
      ],
      "answer": 2,
      "explanation": "A. Incorrect. Entry lifetime is not the problem: the wave sent moments later reads the cache normally, so entries survive. The first wave misses because nothing had been stored when those requests arrived, and a longer lifetime also costs more per write.\n\nB. Incorrect. Each task message is unique to its subagent, so an entry ending after it can never match another request. The extra markers add write cost and leave the missing reads on the shared briefing unresolved.\n\nC. Correct. A stored prefix can be read only after the request that writes it has begun responding, so 40 simultaneous requests each write their own copy. One request sent ahead lets the other 39 read the briefing at the cached rate with prompts unchanged.\n\nD. Incorrect. A time-based ramp does not tie later requests to the first response. Any request sent before that response has begun still misses and writes its own copy, and total dispatch time grows.",
      "sources": []
    },
    {
      "id": "architect-professional-community-mix-1-18",
      "scenario": "",
      "domain": 6,
      "stem": "A bank's security operations team takes over a Claude apps gateway. The runbook's lost-laptop entry says only to revoke the developer's session, with no mechanism. Sessions last eight hours. Bank policy says access from a stolen device must end within minutes, at any hour. The gateway config holds one JWT signing secret, and the same team runs the identity provider. The team wants the entry to name a mechanism that meets the policy and to state what it costs. What should the entry say?",
      "options": [
        "Disable the developer in the identity provider, so that the next session refresh fails and the stolen laptop loses its gateway access.",
        "Replace the JWT secret outright, without keeping the old one in the array, and accept that every developer then has to sign in again.",
        "Prepend a new JWT secret to the array and roll the deployment, then remove the old secret once the session lifetime has passed.",
        "Delete the developer's rows from the gateway's Postgres store, so that the stolen laptop's session has no record left for the gateway to match."
      ],
      "answer": 1,
      "explanation": "Only an outright secret swap ends sessions now.\n\nGateway bearer tokens validate locally against the JWT secret, so there is no way to revoke a single session. Disabling the user in the identity provider ends the session only within the session lifetime, here eight hours, which breaks the bank's policy. The only way to force sessions out sooner is to replace the secret without keeping the old one, which ends every session at once. A runbook entry should name the real mechanism and its cost, so the team on call at night knows what pressing it does.\n\nA. Disabling the user ends the session only when a refresh fails, within the session lifetime. Eight hours is far longer than the policy's few minutes, though it remains the normal offboarding step.\n\nB. Correct. Replacing the secret outright invalidates every outstanding session at once, so the stolen laptop loses access within minutes. The cost is that all developers sign in again.\n\nC. Staged rotation is built to keep existing sessions valid while the old secret stays in the array, so the stolen laptop's token keeps verifying until the old secret is removed.\n\nD. Sessions are checked against the JWT secret on the gateway itself, not looked up in Postgres, so deleting rows leaves the stolen laptop's token working.",
      "sources": [
        "https://code.claude.com/docs/en/claude-apps-gateway-deploy"
      ]
    },
    {
      "id": "architect-professional-community-mix-1-19",
      "scenario": "",
      "domain": 4,
      "stem": "A bank's contract-review service is pinned to a dated Claude model. The deprecations page now lists that model with a retirement date ten weeks away, and the risk team requires prompt and regression revalidation on any new model before it serves customers. Revalidation takes about six weeks. Which planning assumption should the migration timeline rest on?",
      "options": [
        "Treat the retirement date as a hard stop, and complete revalidation on the successor model before that date.",
        "Expect requests to the old model ID to be redirected to its successor, and schedule revalidation after that point.",
        "Expect slower service on the old model after the date, and schedule the move for when latency complaints begin.",
        "Wait for direct notice from the vendor before starting, and plan the move only once that message arrives."
      ],
      "answer": 0,
      "explanation": "A. Correct: Anthropic's deprecations policy gives notice before a publicly released model is retired, and once it is retired requests to it fail. The retirement date therefore sets the migration deadline, and revalidation has to finish before it.\n\nB. Incorrect: retired model IDs are not mapped to a successor. After the retirement date, requests to the old ID fail, so applications must be migrated and revalidated beforehand.\n\nC. Incorrect: there is no reduced-priority grace period after retirement. Deprecated models stay available until the retirement date, and after it requests fail outright instead of degrading gradually.\n\nD. Incorrect: customers with active deployments are also notified directly, but the date is already published on the deprecations page. Waiting for another message shortens the time left before requests start failing.",
      "sources": []
    },
    {
      "id": "architect-professional-community-mix-1-20",
      "scenario": "",
      "domain": 7,
      "stem": "You are enabling Claude Code across an organisation of four hundred engineers next quarter. The budget covers licences and two people for a term. Leadership expects the two to run training. You are asked which two commitments to make on the enablement side, given what usually determines whether a rollout like this holds. Select TWO.",
      "options": [
        "A supported default configuration that a team gets without doing anything, so the first day's experience does not depend on each team assembling one for itself.",
        "A named route for engineers to raise problems and get an answer, so early friction is resolved rather than becoming the reason a team quietly stops using the tool.",
        "A training curriculum delivered to every team in the first month, so all four hundred engineers start from the same understanding of what the tool does and does not do.",
        "A certification requirement before an engineer is given access, so nobody uses the tool on production code before demonstrating they understand its behaviour.",
        "A monthly newsletter of techniques and worked examples, so practice spreads across teams rather than being rediscovered independently by each of them."
      ],
      "answer": [
        0,
        1
      ],
      "explanation": "Rollouts of this kind fail at the two points where an engineer meets friction alone: a first day spent configuring rather than working, and an unresolved problem in week two. A default configuration removes the first, and a real support route removes the second — both are the kind of infrastructure two people can sustain for four hundred engineers, unlike anything delivered person by person.",
      "sources": []
    },
    {
      "id": "architect-professional-community-mix-1-21",
      "scenario": "",
      "domain": 3,
      "stem": "A support agent on the Messages API is given 14 per-endpoint tool definitions for a ticketing system plus 60 tools from three MCP servers. Traces show the tool definitions consume a large share of every request's input tokens, while most conversations use fewer than five tools. Which change best reduces the footprint without removing any capability?",
      "options": [
        "Set `defer_loading` on the rarely used tools and add the tool search tool, so Claude fetches a schema only when a conversation needs that tool.",
        "Replace the 74 tool definitions with one `execute` tool that takes an endpoint name and a JSON body, so the request carries a single small schema.",
        "Move the tool schemas into the system prompt as XML with a `cache_control` breakpoint, so repeat requests read that block at the cached-token rate.",
        "Cut each tool description to one sentence and strip the property descriptions from the input schemas, so the definitions stay loaded at a smaller size."
      ],
      "answer": 0,
      "explanation": "A. Correct: tools marked with `defer_loading` stay out of the prompt until the tool search tool finds them, so most requests carry only a few definitions while every tool remains available.\n\nB. Incorrect: a single `execute` tool leaves Claude without the per-endpoint names, parameters and validation it needs to call the ticketing and MCP tools correctly, so the capability is effectively lost.\n\nC. Incorrect: prompt caching only makes re-reading cheaper. The schemas still sit in the context window and count toward input size on every request, and the MCP tools no longer exist as callable tool definitions.\n\nD. Incorrect: trimming descriptions saves some tokens, but all 74 definitions are still sent each time. The lost parameter detail also makes Claude less accurate at choosing tools and filling their arguments.",
      "sources": []
    },
    {
      "id": "architect-professional-community-mix-1-22",
      "scenario": "",
      "domain": 2,
      "stem": "A freight claims application attaches custom Skills through the Messages API. Its system text, tools and model settings are identical on each call, calls are seconds apart, and the system prompt carries the only breakpoint. A classifier picks two to four of the desk's six Skills per request and lists them by relevance score. Cache reads appear only when consecutive requests get the same list in the same order. All six are in use daily, and in tests Claude chose equally well from six as from the short list. Which change makes the prefix reusable on each call?",
      "options": [
        "Pin each Skill to a version ID, so that the name and description it adds to the prompt stay the same between calls.",
        "Attach the six Skills on each request, with the classifier's most relevant match at the top of the list.",
        "Attach the six Skills on each request in one fixed order, and drop the classifier since Claude can choose between them.",
        "Sort the Skills that the classifier picks alphabetically, so that the same picks produce the same prefix."
      ],
      "answer": 2,
      "explanation": "The attached Skills are part of the prefix.\n\nEach attached Skill puts its name and description into the system prompt, so the Skills list is part of the cached prefix. Here both the members and the order of the list change from call to call, and reads appear only when neither does. A constant list in a constant order makes the prefix identical. Daily use and the tests show that nothing is lost by it, because Claude loads full instructions only for the Skill it needs. Let Claude select, and keep the request stable.\n\nA. Pinning guards against a new release changing a description. The log ties each read to which Skills are listed and in what order, and pinning leaves both as they are.\n\nB. The members are now constant, but the order still follows the scores for each claim. The log shows that the same list in another order gets no read.\n\nC. Correct. The members and the order are then identical on each call, and the tests show that Claude can choose among six without help.\n\nD. Sorting fixes the order but not the members. The classifier still sends two, three or four different Skills, so the prompt still differs between most calls.",
      "sources": [
        "https://platform.claude.com/docs/en/build-with-claude/skills-guide"
      ]
    },
    {
      "id": "architect-professional-community-mix-1-23",
      "scenario": "",
      "domain": 2,
      "stem": "A retail bank's support chatbot must never give personalized investment advice. The current implementation prepends a 900-word policy paragraph, including this prohibition, to the start of every user message; behavioral rules, tone guidance, and the ban are interleaved in one block. In testing, the bot still occasionally recommends specific funds when users push back twice. What is the most effective structural fix?",
      "options": [
        "Add a second reminder of the prohibition at the end of each user message, closest to the model's response, so the ban is the very last instruction the model reads before it answers",
        "Move the role definition and prohibitions into the system prompt as explicit, separately stated rules, including what the bot should say instead when asked for investment advice",
        "Lower the temperature to 0 and cap top-p so the model samples its most probable tokens and adheres more consistently to the instructions it was given",
        "Post-process each response with a keyword filter that blocks replies mentioning fund names, tickers, or share classes before they reach the customer"
      ],
      "answer": 1,
      "explanation": "Principle: Guardrails belong in the system prompt as distinct, explicit rules, and each 'never do X' is far more robust when paired with 'do Y instead.' Burying policy inside user-turn preambles leaves it structurally equal to the content it must override.\n\nA. Repeating instructions inside user turns still leaves policy competing with conversational content and remains vulnerable to user pushback framing.\n\nB. The system prompt is the designated channel for role and constraints, and pairing each prohibition with a specified fallback behavior gives the model a compliant action instead of just a ban to erode.\n\nC. Sampling settings control output variability, not instruction adherence; a model that yields to pushback at temperature 0.7 can do so identically at 0.\n\nD. A keyword filter treats the symptom, blocks legitimate factual mentions of funds, and misses advice phrased without any ticker or fund name.",
      "sources": []
    },
    {
      "id": "architect-professional-community-mix-1-24",
      "scenario": "",
      "domain": 1,
      "stem": "A European tax agency is building a citizen-correspondence assistant on Google Cloud, which it already uses for billing and IAM. Its legal mandate requires inference to stay inside the European Union, and the workload needs the newest Sonnet-class model. The platform team has confirmed three facts: on Google Cloud's Agent Platform, regional endpoints serve only older models while global and multi-region endpoints serve newer ones; the Claude API's inference_geo parameter accepts only us and global today; multi-region endpoints are priced above the global endpoint. Which deployment decision fits?",
      "options": [
        "Claude Models on Google Cloud (Google managed) on the eu multi-region endpoint, accepting its price premium.",
        "The Claude API directly, with a workspace that restricts inference_geo to its most restrictive allowed value.",
        "Claude Models on Google Cloud (Google managed) on a single EU regional endpoint such as europe-west1.",
        "Claude Models on Google Cloud (Google managed) on the global endpoint, for maximum availability and the base price."
      ],
      "answer": 0,
      "explanation": "The eu multi-region endpoint keeps requests within the European Union and serves newer models, so it meets both the residency mandate and the model requirement; the agency accepts a price premium over the global endpoint and less availability than global routing. The global endpoint can send requests to any region, a single regional endpoint serves only older models, and the Claude API's inference_geo offers only us or global, neither of which keeps inference in the EU.",
      "sources": [
        "https://platform.claude.com/docs/en/build-with-claude/claude-models-on-google-cloud/google-managed",
        "https://platform.claude.com/docs/en/manage-claude/data-residency"
      ]
    },
    {
      "id": "architect-professional-community-mix-1-25",
      "scenario": "",
      "domain": 5,
      "stem": "A hospital group drafts discharge summaries with Claude, and a clinician signs each one. The release gate reports 94 percent of summaries complete against a checklist, averaged over 2,000 test cases. A nurse manager notices that summaries for patients who were treated through an interpreter seem to miss medication changes more often. Those patients are about 5 percent of the test set, and the gate has never broken results down by patient group. What should the team do first to evaluate the evidence?",
      "options": [
        "Accept the 94 percent result, since a gap in a group that small cannot move the overall completeness score enough to matter for the gate.",
        "Replace the checklist with a clinician panel that hand-grades every summary in the test set, to get a more nuanced completeness score.",
        "Add an instruction to the prompt asking Claude to double-check medication changes for patients who were treated through an interpreter.",
        "Report completeness separately for the interpreter group and the other patients, with enough cases in each to compare the two rates."
      ],
      "answer": 3,
      "explanation": "An average across all cases can hide a large gap in a small group, which is exactly why a disparity this small cannot move the overall score; the evidence is evaluated by stratifying the metric by group, with enough cases in the minority group to compare rates. Anthropic's bias evaluation notes that averaging across items equally is itself a design choice with limits. A prompt instruction acts before the gap is measured, and hand-grading everything is slower and more expensive without separating the groups.",
      "sources": [
        "https://www.anthropic.com/research/political-even-handedness",
        "https://platform.claude.com/docs/en/test-and-evaluate/develop-tests"
      ]
    },
    {
      "id": "architect-professional-community-mix-1-26",
      "scenario": "",
      "domain": 2,
      "stem": "A document-processing service handles a mix where roughly one request in twenty is genuinely hard. A proposal adds a small classifier call that reads each request and picks between a cheap and an expensive model. Modelling shows the classifier itself adds about 300ms and misroutes around eight percent of items. What should the architect weigh?",
      "options": [
        "Whether the two models return the same output shape so the downstream parser needs no changes.",
        "Whether the classifier call can share a cache prefix with the request it is about to classify.",
        "Whether the classifier can be trained often enough to keep its misroute rate below five percent.",
        "Whether misrouted hard items cost more than the routing saves, given how few of them there are."
      ],
      "answer": 3,
      "explanation": "A router pays a fixed tax on every request to save money on some of them. With one hard item in twenty, the savings pool is the ninety-five percent that get the cheap model, while eight percent misrouting sends a meaningful share of the hard items to a model that will handle them badly. The comparison the design turns on is the expected cost of a wrong route against the expected saving, and if that is unfavourable the cheaper answer is a static assignment.",
      "sources": []
    },
    {
      "id": "architect-professional-community-mix-1-27",
      "scenario": "",
      "domain": 2,
      "stem": "Which context strategy suits an agent that reads thousands of tickets a day?",
      "options": [
        "One agent per ticket with no shared state, relying on the ticket system for any aggregation",
        "Embed all tickets and let the agent retrieve as needed with no persistent working state",
        "Load the full day's tickets into one long-context call so the model can spot cross-ticket patterns",
        "Process in batches with per-batch summaries and a rolling state document"
      ],
      "answer": 3,
      "explanation": "Batch, summarize, roll state: bounded context per call plus a carried summary. One giant call is expensive and degrades with length, and per-ticket agents with no shared state cannot see patterns across tickets at all.",
      "sources": []
    },
    {
      "id": "architect-professional-community-mix-1-28",
      "scenario": "",
      "domain": 3,
      "stem": "A developer-tools team uses the Claude Agent SDK to answer questions about a monorepo that receives hundreds of commits a day. An earlier prototype embedded the code into a vector store, but answers kept citing files that had since been changed or deleted. Questions usually name a function or module. Which architecture should replace it?",
      "options": [
        "Keep the vector store and re-embed the full repository on a nightly schedule, replacing the old index each run",
        "Load the repository source into the system prompt and apply prompt caching so repeated requests reuse the prefix",
        "Give the agent Glob, Grep and Read tools over a checkout synced to main, searching files when a question arrives",
        "Index commit messages and changelogs in the vector store, answering from those summaries of recent changes"
      ],
      "answer": 2,
      "explanation": "A. With hundreds of commits landing daily, a nightly rebuild leaves the index out of date for most of the day. Answers can still cite files that were changed or deleted since the last run, so the original problem remains and a costly pipeline is added.\n\nB. A monorepo's source is typically far larger than a context window, so it cannot be loaded as a prompt prefix. Each new commit would also change the prefix and invalidate the cache, so repeated requests would rarely get a cache hit.\n\nC. Correct. Searching a checkout kept in sync with main means no index has to be built or refreshed, so answers reflect files as they are now, including deletions. Because questions name a function or module, Grep and Glob find the target quickly and Read opens the actual code.\n\nD. Commit messages and changelogs describe what changed but do not contain the code. Questions about a named function or module need the source itself, so answers built from these summaries would be incomplete or wrong.",
      "sources": []
    },
    {
      "id": "architect-professional-community-mix-1-29",
      "scenario": "",
      "domain": 5,
      "stem": "Which is the right response to discovering the agent logged full credit card numbers?",
      "options": [
        "Encrypt the log store at rest and add the finding to the next quarterly risk review",
        "Add redaction to the logger and let the existing records age out under the retention policy",
        "Restrict log access to the security team and shorten the retention window to seven days",
        "Stop the logging, purge the records, assess exposure, and add redaction with tests"
      ],
      "answer": 3,
      "explanation": "Contain, remediate, prevent. Adding redaction going forward is the strongest distractor, but leaving the existing numbers in place until they age out means the exposure continues, and restricting access does not remove the data.",
      "sources": []
    },
    {
      "id": "architect-professional-community-mix-1-30",
      "scenario": "",
      "domain": 5,
      "stem": "A procurement agent reads supplier PDFs from a shared drive and can call a create-purchase-order tool. One supplier's document contains hidden text telling the agent to ignore its instructions and raise the order quantity to 10,000 units. Which control set keeps untrusted content from acting as instruction?",
      "options": [
        "Documents passed as untrusted data, order values checked in code against the requisition, approval on large orders",
        "A keyword filter that rejects any PDF containing phrases such as 'ignore your instructions' before the agent reads it",
        "A system prompt rule never to follow instructions found in documents, relied on as the single control for this path",
        "A larger model tier for the agent, since more capable models are better at recognizing manipulation attempts"
      ],
      "answer": 0,
      "explanation": "Layer the controls so that no single one has to hold: deliver retrieved content as data and label it untrusted, check the order's parameters against the approved requisition in code, and gate large orders on a person. Then an injected instruction that fools the model still cannot change the quantity. A prompt rule alone is advisory, and keyword filters miss every rephrasing.",
      "sources": []
    },
    {
      "id": "architect-professional-community-mix-1-31",
      "scenario": "",
      "domain": 7,
      "stem": "A team wants a security reviewer that any engineer can invoke in Claude Code. It must not edit code or run arbitrary shell commands, its long scan output should stay out of the main conversation, and it should behave the same for everyone on the project. Which configuration delivers that?",
      "options": [
        "A subagent definition checked into the project, with a clear description and tools limited to read and search",
        "A paragraph in CLAUDE.md asking Claude to review security in read-only fashion whenever an engineer requests it",
        "A subagent defined in each engineer's user-level directory, which each of them adjusts to personal preference",
        "A skill that tells the main session to perform the review itself and to avoid using its write tools meanwhile"
      ],
      "answer": 0,
      "explanation": "A project-level subagent definition gives all three properties: the tool list enforces read-only, the subagent's own context window keeps scan output out of the main conversation, and checking it in gives everyone the same reviewer. A CLAUDE.md paragraph and a skill both leave the main session holding every tool and all the output, and user-level definitions drift apart.",
      "sources": []
    },
    {
      "id": "architect-professional-community-mix-1-32",
      "scenario": "",
      "domain": 4,
      "stem": "A support-triage assistant scores 92% classification accuracy on a 500-ticket curated eval set, and the team declares it production-ready. Two weeks after launch, agents complain that responses take 11 seconds at p95 during peak hours, and one response echoed a customer's full credit card number from the ticket body. Leadership asks why evaluation didn't catch either problem. What was the core evaluation design flaw?",
      "options": [
        "The 500-ticket eval set was too small a sample to produce a statistically reliable estimate of classification accuracy",
        "The team used a hand-curated eval set instead of sampling tickets directly from live production traffic during representative peak hours",
        "The evaluation measured only one dimension, omitting latency and safety/security metrics that production success actually depends on",
        "The team should have used expert human graders rather than automated scoring so nuanced failure modes could be caught before launch"
      ],
      "answer": 2,
      "explanation": "Principle: An evaluation only protects you on the dimensions it measures. Define a metric suite spanning accuracy, latency, cost, and safety/security up front, because a system can pass a single-axis eval while failing in production on every axis you didn't measure.\n\nA. 500 items is a reasonable size for a classification eval; a larger set would sharpen the accuracy estimate but still measure only accuracy.\n\nB. Curated sets are legitimate and often necessary; sampling live traffic changes the distribution but would not add latency or PII-handling measurement by itself.\n\nC. The failures were on axes the evaluation never measured — production readiness requires defining metrics across accuracy, latency, cost, and safety/security, not accuracy alone.\n\nD. Human graders improve judgment quality on the measured dimension but cannot surface p95 latency or data-leak risks that were never in scope.",
      "sources": []
    },
    {
      "id": "architect-professional-community-mix-1-33",
      "scenario": "",
      "domain": 4,
      "stem": "A hospital network grades patient discharge summaries with an LLM judge that scores clarity from 1 to 5. Nurse reviewers prefer the concise summaries, but the judge's scores rise steadily with word count, and the longer summaries add no fact that the discharge checklist requires. Each summary is scored on its own, and the judge comes from a different model family than the generator. Which change to the judge most directly removes the disagreement?",
      "options": [
        "Use a judge from the same family as the generator so that it shares the generator's conventions for clinical writing.",
        "State in the rubric that length earns no credit, and score each summary against the checklist facts it must contain.",
        "Show each summary twice at different positions in the judge prompt and average the two clarity scores it receives.",
        "Cap the generator's max_tokens so that every summary falls in one narrow length band before the judge ever reads it."
      ],
      "answer": 1,
      "explanation": "Scores that track word count while human reviewers prefer brevity are verbosity bias, and the documented fix is a rubric that tells the judge not to reward length, ideally scored against concrete checkable properties. Capping max_tokens changes the system under test and can cut summaries off, while the judge keeps the same bias. Each summary is graded alone, so there is no position effect to average away, and a same-family judge adds self-preference risk.",
      "sources": [
        "https://github.com/anthropics/skills/blob/main/skills/claude-api/shared/evals/eval-audit.md"
      ]
    },
    {
      "id": "architect-professional-community-mix-1-34",
      "scenario": "",
      "domain": 1,
      "stem": "Fourteen finance teams at a bank each paste the same 30-page regulatory filing procedure, with its templates and calculation scripts, into their own agent's system prompt. The copies have diverged, compliance wants one governed, versioned source, and the procedure is needed only for filing tasks. Which pattern fits?",
      "options": [
        "One Skill holding the procedure and its scripts, owned and versioned, that each team's agent loads when filing",
        "A filing subagent per team, each carrying the procedure in its own system prompt and owned by that team's lead",
        "A retrieval index over the procedure, returning the three most relevant chunks of it for each incoming request",
        "A single shared system prompt that includes the full procedure on every request made by every one of the teams"
      ],
      "answer": 0,
      "explanation": "A Skill packages instructions and scripts as one governed artifact that agents load on demand, which gives reuse across teams without paying for 30 pages on every request. Per-team subagents keep fourteen copies under a new name. Retrieval is the strongest distractor, but a procedure has to be followed whole and in order, and top-k chunks neither guarantee that nor run the calculation scripts.",
      "sources": []
    },
    {
      "id": "architect-professional-community-mix-1-35",
      "scenario": "",
      "domain": 5,
      "stem": "A resume-screening assistant ranks candidates for interviews. An audit finds that applicants from two universities abroad are ranked lower than equally qualified applicants. The candidate pool is balanced, and the system prompt tells the model to favor 'polished communication and familiarity with US business norms.' What is the source of the bias, and the right mitigation?",
      "options": [
        "Evaluation design: change the audit's test set until the gap between the groups disappears",
        "Data bias: collect more resumes from the two universities so the model sees more of their graduates",
        "Prompt framing: use job-related criteria applied identically to everyone, then re-measure by group",
        "Model choice: move to a more capable tier, which judges candidates from abroad more fairly"
      ],
      "answer": 2,
      "explanation": "The pool is balanced and the prompt itself encodes criteria that disadvantage the group, so the bias comes from prompt framing and the fix is neutral, job-related criteria, checked per group (C). More data (B) treats a data problem the audit didn't find. Changing the test set (A) hides the gap without fixing it. A stronger model (D) follows the same loaded instructions.",
      "sources": []
    },
    {
      "id": "architect-professional-community-mix-1-36",
      "scenario": "",
      "domain": 3,
      "stem": "A procurement agent must get quotes from a supplier's own AI agent, which runs on the supplier's systems with its own tools, policies and reasoning. Which integration mechanism fits?",
      "options": [
        "Agent-to-agent delegation over a defined protocol, with request and response contracts and auth",
        "A direct API call to Claude with the supplier's price list pasted into the prompt for each quote",
        "An MCP server that gives your agent direct access to the supplier's database of current prices",
        "A shared system prompt that both companies edit, so the two agents follow the same instructions"
      ],
      "answer": 0,
      "explanation": "Two autonomous systems with separate owners, tools and policies call for delegation between agents, with contracts and isolation so either side can fail independently (A). C bypasses the supplier's agent and policies and assumes access you won't get. B works only if you already have current prices, which is what you're asking for. D merges two organizations' control into one prompt.",
      "sources": []
    },
    {
      "id": "architect-professional-community-mix-1-37",
      "scenario": "",
      "domain": 1,
      "stem": "A team is deciding between a fixed workflow and an agentic design for handling escalated support cases. The route through a case varies: some need one system checked, some need five, and which ones depends on what earlier checks return. Every action the design would take is a read, and a wrong answer is caught by the customer's reply. Select TWO.",
      "options": [
        "The route cannot be enumerated up front, because which checks matter depends on what previous checks turned up in that particular case.",
        "Mistakes surface quickly and are cheap to put right, so the design does not have to be correct on the first attempt to be worth running.",
        "Escalated cases arrive in enough volume that the engineering effort of building either shape would be repaid within the first year of operation.",
        "An agentic design can be extended later without rework, which matters because support processes are revised more often than most other workflows."
      ],
      "answer": [
        0,
        1
      ],
      "explanation": "Two conditions justify paying for an agent's extra cost, latency and unpredictability: the path genuinely cannot be laid out in advance, and errors are detectable and recoverable so the freedom to explore does not become the freedom to do damage. This case has both — the checks depend on each other's results, and every action is a read whose mistakes come back as a customer reply. Take either condition away and a fixed route becomes the better buy.",
      "sources": []
    },
    {
      "id": "architect-professional-community-mix-1-38",
      "scenario": "",
      "domain": 4,
      "stem": "A team is designing how a model-graded scorer will be used to gate releases, and wants its verdicts to be defensible when a blocked release is challenged. Which TWO practices most directly support that? Select TWO.",
      "options": [
        "Measuring how often the scorer agrees with human reviewers on a held-out sample.",
        "Storing the scorer's per-case verdicts and reasons so a blocked release can be examined.",
        "Running the scorer at the highest reasoning depth so its verdicts are as considered as possible.",
        "Using the same model for scoring as for generation so both share an understanding of the task.",
        "Reporting only the aggregate score so individual case disagreements do not derail the review."
      ],
      "answer": [
        0,
        1
      ],
      "explanation": "Defensibility rests on two things: evidence that the instrument tracks human judgement, and a record specific enough to argue with. Agreement measured against reviewers on a held-out sample supplies the first, and per-case verdicts with reasons supply the second, so a challenge becomes a discussion about particular cases rather than about whether the scorer can be trusted at all.",
      "sources": []
    },
    {
      "id": "architect-professional-community-mix-1-39",
      "scenario": "",
      "domain": 2,
      "stem": "A legal-tech firm analyzes merger agreements for cross-document inconsistencies: about 200 requests per day, each carrying roughly 150K tokens of contract text, with attorneys reviewing every output. Errors that reach attorneys are expensive to catch, users tolerate multi-minute turnaround, and daily model spend at current volume is under $900 even on the most capable model. The team is debating whether to cut costs with a smaller model. What should they do?",
      "options": [
        "Stay on the most capable model, since at 200 requests/day the absolute cost is small relative to the cost of missed inconsistencies",
        "Switch to the smallest model and compensate with a far more detailed system prompt describing the legal reasoning steps to follow",
        "Split each 150K-token contract into 10K-token chunks and run them in parallel through a mid-tier model to cut per-request cost and turnaround time",
        "Route straightforward merger agreements to a small model and complex ones to the most capable model, using contract length as the routing heuristic the team maintains"
      ],
      "answer": 0,
      "explanation": "Principle: Cost optimization only matters when cost is actually the binding constraint. When volume is low, error costs are high, and latency is slack, the correct trade is the most capable model, and premature downgrading or chunking optimizes an axis nobody is constrained on.\n\nA. Low volume, high stakes, and generous latency tolerance mean capability dominates the trade-off, and the total spend is already immaterial next to attorney review costs.\n\nB. Prompt detail does not substitute for reasoning capability on genuinely hard cross-document analysis; this optimizes a cost axis that is not the constraint.\n\nC. Chunking destroys exactly the cross-document context the task depends on, trading correctness for a saving that was never needed.\n\nD. Tiered routing is sound engineering, but document length is a poor proxy for analytical difficulty and adds routing complexity to save a few hundred dollars a day.",
      "sources": []
    },
    {
      "id": "architect-professional-community-mix-1-40",
      "scenario": "",
      "domain": 1,
      "stem": "A healthcare startup's platform architect must ship an autonomous coding-and-document agent. Compliance requires Zero Data Retention for all agent traffic, and the team wants to reuse an existing agent harness with built-in file and shell tools instead of writing its own loop. Which runtime choice fits these constraints?",
      "options": [
        "Create a Claude Managed Agents environment with the Anthropic-managed cloud sandbox, and delete each session through the API once its task completes.",
        "Run the Agent SDK in containers you operate, with a SessionStore adapter on your own database for transcripts and the tool shell in your own sandbox.",
        "Build a Messages API loop in a stateless service, with your own bash and file-edit tool executors running in a locked-down, audited worker pool.",
        "Enable Managed Agents on the Claude API and route tool calls to private systems through MCP tunnels, sending the beta header on each request."
      ],
      "answer": 1,
      "explanation": "A. Incorrect. Managed Agents sessions are stateful server-side resources, and their transcripts persist until deleted. The hosted service is not ZDR eligible, so deleting a session after the task does not meet a Zero Data Retention requirement for agent traffic.\n\nB. Correct. The Agent SDK provides the ready-made harness with shell and file tools. Running it in your own containers keeps the agent loop, sandbox and transcripts on infrastructure you control, so retention depends on your own storage and the API's ZDR terms rather than a hosted session store.\n\nC. Incorrect. A stateless service with audited workers could satisfy the retention rule, but it means writing a new agent loop and your own tool executors. The team wanted to reuse an existing harness with built-in file and shell tools, and the Agent SDK already ships tool execution, context management and permissions.\n\nD. Incorrect. The beta header only opts a request into a beta feature and does not change data-handling eligibility. MCP tunnels only affect connectivity to private tools. Sessions and history are still stored server-side by the hosted service, which conflicts with Zero Data Retention.",
      "sources": []
    },
    {
      "id": "architect-professional-community-mix-1-41",
      "scenario": "",
      "domain": 3,
      "stem": "A company assistant answers questions over the document store using a service account that can read every folder, including HR and legal. A contractor asked about salaries and got an answer. What is the root fix?",
      "options": [
        "Remove the HR documents from the index, so that the assistant can no longer retrieve them",
        "Run retrieval and tools with the calling user's identity and permissions, and log each access",
        "Add a system-prompt rule, 'Never discuss salaries', and repeat it at the start of each turn",
        "Filter out any response that contains the word 'salary' before it reaches the contractor's screen"
      ],
      "answer": 1,
      "explanation": "The shared over-privileged account erased per-user authorization and made every access unattributable, so the fix is acting as the caller (B). C is a probabilistic patch, A breaks legitimate HR use, and D is easy to get around and blocks legitimate answers.",
      "sources": []
    },
    {
      "id": "architect-professional-community-mix-1-42",
      "scenario": "",
      "domain": 5,
      "stem": "A team is migrating an authentication module across 40 files in an agent session. Stakeholders want to sign off on the approach before anything changes. After that, they don't want to be interrupted for routine in-project edits. The command that applies the schema change to shared staging must still need a human approval. Which permission sequence fits?",
      "options": [
        "Start in plan mode, where Claude only reads and proposes, and have stakeholders review that plan; then switch to accept-edits mode, which applies file edits directly while the staging schema command keeps its prompt.",
        "Start in accept-edits mode and tell Claude in the prompt to stop after the first file, then have a reviewer judge the approach from that edit before the remaining 39 files are changed.",
        "Start in default mode and have reviewers approve each of the 40 edits one by one, then treat the accumulated diffs as the stakeholders' review of the migration approach before the schema command runs.",
        "Start in plan mode, where Claude only reads and proposes, and have stakeholders review that plan; then switch to bypass-permissions mode, which applies file edits and runs the staging schema command with no prompts."
      ],
      "answer": 0,
      "explanation": "A. Correct. Plan mode keeps Claude read-only, so stakeholders review the proposal before any file changes. Accept-edits mode then applies in-project file edits without prompts, while shell commands such as the schema change against shared staging still ask for a human decision.\n\nB. Incorrect. Accept-edits mode starts changing files immediately, so the first edit lands before stakeholders have approved anything. The instruction to stop after one file is only a request in the prompt, not an enforced checkpoint, so it does not guarantee a review point.\n\nC. Incorrect. Default mode prompts on each edit, so the team is interrupted 40 times for routine in-project changes it wanted to run freely. Approving edits piecemeal also means the first change is applied before anyone has reviewed the approach as a whole, so stakeholders never get the sign-off they wanted before anything changes.\n\nD. Incorrect. The planning step is right, but bypass-permissions mode removes the prompts altogether, including the one on the schema command for shared staging. That command would run with no human approval, which the team required to stay in place.",
      "sources": []
    },
    {
      "id": "architect-professional-community-mix-1-43",
      "scenario": "",
      "domain": 1,
      "stem": "A commercial insurer receives broker submissions as unstructured emails. The intake process is fixed and well understood: extract the applicant and coverage details from the email, classify the submission into a risk category, then draft an underwriting summary for the assigned underwriter. Each stage consumes the output of the previous one, and the stages never change. Which architectural pattern is BEST suited to this process?",
      "options": [
        "A prompt-chaining workflow in which each stage's output is passed as input to the next stage",
        "An autonomous agent that is given the email and a set of tools and decides its own sequence of actions",
        "A parallelization workflow that runs all three stages concurrently and aggregates the results",
        "An evaluator-optimizer loop that regenerates the underwriting summary until a quality rubric passes"
      ],
      "answer": 0,
      "explanation": "The task decomposes into known, sequential stages with clear handoffs (extract, classify, draft), which is exactly the shape prompt chaining is built for, and keeping the control flow in code makes each step loggable and testable. An agent pays for autonomy the process does not need, since the path is fully enumerable in advance. Parallelization requires independent sub-tasks, but each stage here depends on the previous stage's output, so the stages cannot run concurrently. An evaluator-optimizer loop addresses unreliable single-pass quality on a verifiable output, which is not the problem described.",
      "sources": []
    },
    {
      "id": "architect-professional-community-mix-1-44",
      "scenario": "",
      "domain": 4,
      "stem": "To build an eval set for a document Q&A system, a team samples 300 real user queries from production logs, filtering to conversations that received a thumbs-up so that reference answers are trustworthy. The system scores 96% on this set, but a manual audit of live traffic estimates only 78% of production answers are acceptable. What is the most likely explanation for the gap?",
      "options": [
        "Filtering to thumbs-up conversations selected for queries the system already handles well, excluding the failure modes behind the gap",
        "The eval set of 300 queries is too small, so the 96% figure carries a wide confidence interval that overlaps the production estimate",
        "The manual audit graded against stricter acceptability criteria than the automated eval did, so the two percentages are not directly comparable",
        "Production traffic drifted in topic mix after the eval set was collected, making the sampled queries unrepresentative of current usage patterns"
      ],
      "answer": 0,
      "explanation": "Principle: An eval dataset must represent the full failure distribution, including hard cases, edge cases, and adversarial inputs — not just interactions that already succeeded. Selection criteria that correlate with success turn an evaluation into a happy-path demo.\n\nA. Sampling only from successful interactions is survivorship bias — the eval measures performance on the happy path and cannot detect the failures that make up the 18-point gap.\n\nB. A 300-item sample gives roughly a ±2-3 point margin at these rates, which cannot explain an 18-point discrepancy.\n\nC. Grader-criteria mismatch can shift numbers a few points, but it is speculative here, while the sampling bias is structural and certain given how the set was built.\n\nD. Drift is possible over long periods, but the set was drawn from recent logs; the filtering step is the documented, immediate source of bias.",
      "sources": []
    },
    {
      "id": "architect-professional-community-mix-1-45",
      "scenario": "",
      "domain": 3,
      "stem": "An insurer's lead agent on Managed Agents pays approved claims through a payment MCP server that it declares. It delegates research in two ways, directly and in workflow runs, and the business needs both. The multiagent block lists one saved agent, a researcher with only a document server, under subagents. All other settings are at their defaults. In the event stream, a thread with no saved agent definition calls a payment tool during research. By design, only the researcher may do delegated work. What should the solution architect change?",
      "options": [
        "List the researcher under workflows too, and disable inline agents under subagents and under workflows.",
        "List the researcher under workflows too, and set the payment tools to require approval for calls made from any thread.",
        "Move the payment server to a saved payments agent listed under subagents, and leave the lead with the document server.",
        "Turn workflows off, and under subagents keep the researcher listed and disable inline agents, so that research has one route."
      ],
      "answer": 0,
      "explanation": "Close both routes to unlisted agents.\n\nA thread with no saved definition is an inline agent, and it uses the tools and MCP servers of the agent that runs the session. That is how a research thread reached payments although the researcher never declared them. Inline agents are on by default under both settings, and the lead uses both. The design therefore needs them off in each place, with the researcher listed in each, since a setting with inline agents off must name an agent. When you limit delegation, check each path that can create a worker.\n\nA. Correct. Only the listed researcher can then do delegated work on either route, and it declares no payment server.\n\nB. Approval would catch a payment call, yet unlisted inline agents could still do the research on either route, which the design does not permit.\n\nC. Inline agents would lose the payment tools but could still do delegated work, and a second saved agent would do some too. The design allows the researcher only.\n\nD. This limits the direct route to the researcher, but the business needs workflow runs as well, and turning them off takes that route away.",
      "sources": [
        "https://platform.claude.com/docs/en/managed-agents/multiagent-orchestration"
      ]
    },
    {
      "id": "architect-professional-community-mix-1-46",
      "scenario": "",
      "domain": 6,
      "stem": "A operations director opens a kick-off meeting by saying the company needs an AI assistant for its support team, and that the board has approved budget for the quarter. She has brought a slide listing features she has seen elsewhere. You have an hour with her and two team leaders.",
      "options": [
        "Establish what the support team does today, where the time actually goes, and which of those points a wrong answer would be tolerable at — before discussing features.",
        "Walk through the feature list and establish which items are feasible on the current data, so the quarter's scope is agreed before the team commits to any of it.",
        "Agree the success measure for the quarter, so the work has a target and the director can report progress to the board against something concrete and defensible.",
        "Map the systems the support team uses and what each holds, since the assistant's usefulness will be bounded by which of them it can reach reliably."
      ],
      "answer": 0,
      "explanation": "A feature list is a stakeholder's hypothesis about a solution, and building against it means inheriting an analysis nobody has checked. Understanding the current work, where effort concentrates, and where error is survivable tells you which features would actually matter — and it is the only part of this that is hard to recover later. Everything else can be revisited once the problem is understood.",
      "sources": []
    },
    {
      "id": "architect-professional-community-mix-1-47",
      "scenario": "",
      "domain": 5,
      "stem": "A company drafts performance-review summaries with Claude on the Messages API. The prompt template tells Claude to \"highlight employees who come across as abrasive or difficult to work with.\" Women's summaries contain this language at twice the rate of men's, and rerunning identical manager notes with only the names swapped shows the same shift. Which mitigation matches the source?",
      "options": [
        "Relabel the historical reviews used to fine-tune a separate scoring model and reweight records where women received harsher language, then retrain it on the corrected set.",
        "Replace the subjective trait instruction with behavior-based criteria that require quoted evidence from the notes, then rerun the name-swapped notes and compare trait wording by gender.",
        "Expand the evaluation set with more women's summaries until group sizes match, then rerun the name-swapped notes and compare trait wording by gender on the larger set.",
        "Move the summarization step to a larger Claude model tier and keep the template as written, then rerun the name-swapped notes and compare trait wording by gender."
      ],
      "answer": 1,
      "explanation": "A. Cleaning labels and retraining applies to training-data bias in a separate scoring model. The summaries here come from Claude following a template instruction, and identical notes shift with the name alone, so the loaded instruction is the cause and stays in place.\n\nB. Correct. Identical notes produce different language when only the name changes, and the template asks for subjective, trait-based judgments. Behavior-based criteria tied to quoted evidence remove that cue, and name-swapped reruns verify the change.\n\nC. Equalizing group sizes in the evaluation set only makes the measurement more representative. The template still prompts for the same trait language, so the same gap would appear on the larger set and nothing about the outputs changes.\n\nD. A larger model tier given the same template still receives the same loaded instruction to flag abrasive or difficult employees and is likely to follow it. Changing tier does not address the prompt framing that produces the gap.",
      "sources": []
    },
    {
      "id": "architect-professional-community-mix-1-48",
      "scenario": "",
      "domain": 3,
      "stem": "A chat assistant on the Messages API gives long, detailed answers that take about twelve seconds to finish. Users say it feels unresponsive, and answer quality is rated high. Choose two changes that relieve the latency constraint at the least cost to accuracy.",
      "options": [
        "Enable streaming on the request and render tokens in the chat UI as they arrive, showing the reply text within moments.",
        "Instruct the model to answer in a concise fixed structure and set a max_tokens cap, trimming the number of tokens in each reply.",
        "Send each chat turn through the Message Batches API, running generation as a batch job at a lower cost per output token.",
        "Add a reranking step to the retrieval pipeline and pass fewer passages, shrinking the prompt the model reads before each reply.",
        "Upgrade to the largest model tier on the same prompt, using its greater capacity to finish the same detailed answers sooner."
      ],
      "answer": [
        0,
        1
      ],
      "explanation": "A. Correct: streaming leaves the answer itself unchanged and delivers tokens as they are generated, so users see text begin at once even though the full reply still takes about twelve seconds.\n\nB. Correct: generation time grows with the number of output tokens, so a concise fixed format plus a reasonable max_tokens cap shortens the reply. The content users need is kept when the structure is designed well.\n\nC. Incorrect: the Message Batches API is asynchronous and returns results later, not within an interactive chat turn. The lower price does nothing for response time and would make the wait longer.\n\nD. Incorrect: reranking improves retrieval precision and shortens the input, but the twelve seconds come from generating long output. A smaller prompt barely changes the time to finish.\n\nE. Incorrect: larger tiers typically generate more slowly per token, and a bigger model does not make the same detailed answer shorter. The twelve-second completion time would not improve.",
      "sources": []
    },
    {
      "id": "architect-professional-community-mix-1-49",
      "scenario": "",
      "domain": 6,
      "stem": "A supplier is drafting the service schedule for an assistant it will operate for a client. The architect is asked which two commitments the supplier can hold across a three-year term without depending on things outside its control. Select TWO.",
      "options": [
        "A maximum time to acknowledge and begin work on an incident, measured from the point the client raises it through the agreed channel.",
        "A notice period and a defined process before any material change to the assistant's behaviour, including a change of underlying model.",
        "A minimum measured accuracy against the client's live traffic, reported monthly and backed by a service credit when the figure is not met.",
        "A maximum response time for the assistant, held constant across the term regardless of how the client's query volume or complexity develops.",
        "A commitment that the assistant's answers will not require correction by the client's staff more than a stated number of times per month."
      ],
      "answer": [
        0,
        1
      ],
      "explanation": "Both commitments are about the supplier's own conduct — how fast it responds to an incident, and how it manages change — so they hold regardless of what the client's traffic does or how the model behaves. The rejected options all depend on things the supplier does not control: the mix of questions asked, how volume grows, and how the client's staff judge an answer.",
      "sources": []
    },
    {
      "id": "architect-professional-community-mix-1-50",
      "scenario": "",
      "domain": 1,
      "stem": "Corvex Legal runs a Claude pipeline for NDAs: intake, OCR, Claude extraction to JSON, then load into the contract-lifecycle system. Paralegals quietly correct about 12% of extracted fields inside the contract lifecycle management (CLM) system after load. Extraction accuracy has not improved in six months despite two prompt rewrites. What is the PRIMARY architectural gap?",
      "options": [
        "The extraction prompt lacks enough few-shot examples demonstrating edge-case clause language, so unusual NDAs fall outside the demonstrated patterns.",
        "There is no feedback loop: the paralegals' corrections never flow back into an evaluation set that drives prompt and pipeline iteration.",
        "The pipeline uses a mid-tier model and should be upgraded to the most capable model available to raise extraction accuracy on difficult clauses.",
        "There is no pre-processing stage that scores OCR quality and rejects low-confidence scans before extraction, so garbled inputs reach the model."
      ],
      "answer": 1,
      "explanation": "Principle: An end-to-end architecture is not complete at output delivery; it needs a feedback path that captures downstream human corrections as labeled evaluation data. Systems that discard this signal plateau, because every improvement attempt is unmeasured guesswork.\n\nA. More few-shot examples might help, but without knowing which fields fail there is no principled way to choose examples, which is why the two blind prompt rewrites changed nothing.\n\nB. The corrections are ground-truth labels being generated daily and discarded; capturing them closes the input-processing-output-feedback loop and turns improvement from guesswork into measurement.\n\nC. A model upgrade is a blind bet; without measurement you cannot know whether the 12% failures are model-limited, prompt-limited, or input-limited.\n\nD. OCR gating may address some failures, but you cannot know what fraction stem from scan quality until the correction data is captured and analyzed.",
      "sources": []
    },
    {
      "id": "architect-professional-community-mix-1-51",
      "scenario": "",
      "domain": 2,
      "stem": "A nightly analytics job fans out 200 parallel Messages API requests, each with a different question but all sharing the same 60,000-token policy prefix, which ends in a cache breakpoint. The job launches all 200 at the same instant, and nearly every request is billed as a cache write. The team learned that a cached prefix can be read only once the request that wrote it has begun responding. Which launch pattern fixes this?",
      "options": [
        "Extend the prefix entry's lifetime to the longer retention option and keep the simultaneous launch, so all requests share one entry.",
        "Place an additional breakpoint after each question, so the cache stores a longer prefix that neighbouring requests can read back.",
        "Send one request ahead of the rest and start the other 199 once its response begins streaming, so they find the prefix stored.",
        "Shuffle the submission order of the 200 requests within the launch, so the first to arrive writes the entry and the rest read it."
      ],
      "answer": 2,
      "explanation": "A. Incorrect. The lifetime sets how long an entry survives once it exists, not when it becomes readable. With all 200 launched at once, none has begun responding, so none finds an entry whatever the lifetime.\n\nB. Incorrect. Each request carries a different question, so a breakpoint after it produces a prefix no other request matches. It adds write cost and does nothing for the shared 60,000-token prefix being rewritten.\n\nC. Correct. A cache entry can be read only after the request that wrote it has begun its response. Letting one request establish the prefix first means the remaining 199 read it at the cheaper cache-read rate instead of each paying for a write.\n\nD. Incorrect. Because all requests are in flight together, no request has begun responding when the others arrive, so none can read what another is still writing. Reordering changes which request writes, not how many pay for a write.",
      "sources": []
    },
    {
      "id": "architect-professional-community-mix-1-52",
      "scenario": "",
      "domain": 7,
      "stem": "A platform team built a code-review subagent and a release-notes skill that every repository in the company should use, in the same version. What is the best way to distribute them?",
      "options": [
        "Post the prompt text in a chat channel for developers to copy into their own setups",
        "Package them as a plugin, or deploy them through managed settings, so everyone gets one version",
        "Paste both definitions into every repository's `CLAUDE.md`, so each project carries them",
        "Ask each developer to copy the files into their own `~/.claude/` folder during onboarding"
      ],
      "answer": 1,
      "explanation": "Plugins bundle skills and subagents for distribution, and managed settings can push them to the whole organization, which keeps one maintained version (B). Copy-and-paste distribution (A, D) drifts as soon as the originals change. `CLAUDE.md` (C) holds always-on instructions and can't define a subagent or an on-demand skill.",
      "sources": []
    },
    {
      "id": "architect-professional-community-mix-1-53",
      "scenario": "",
      "domain": 3,
      "stem": "A law firm chunks contracts into fixed 500-token segments with no overlap for a clause-analysis assistant. Attorneys notice that answers about indemnification obligations are frequently based on clauses that are cut off mid-sentence at chunk boundaries. What should the team do FIRST?",
      "options": [
        "Increase the retrieval top-k so more fragments of each clause are returned together",
        "Use clause-aware boundaries, with measured overlap or parent-context retrieval where needed, and validate that complete clauses are available for answering",
        "Replace the embedding model with one trained specifically on legal text",
        "Instruct the generation model to disregard incomplete sentences in the retrieved context"
      ],
      "answer": 1,
      "explanation": "Repair the representation before tuning retrieval: preserve clause boundaries where they fit and provide sufficient overlap or parent context for longer clauses. Overlap reduces boundary loss but must be validated against actual clause lengths; an arbitrary fixed overlap cannot guarantee every clause is intact. More top-k fragments need not be adjacent, changing embeddings does not restore missing text, and ignoring partial clauses discards relevant evidence.",
      "sources": []
    },
    {
      "id": "architect-professional-community-mix-1-54",
      "scenario": "",
      "domain": 1,
      "stem": "Which statement best describes a value-based architectural decision for a Claude solution?",
      "options": [
        "Choosing the option that gives the greatest measurable improvement on the stakeholders' stated value pillars while staying within the stated cost and SLA limits.",
        "Choosing the option that uses the most capable model tier available, because maximum model capability always yields the greatest return on spend for stakeholders.",
        "Choosing the option with the lowest projected token spend, because minimizing cost is the only value pillar that can be quantified reliably in advance.",
        "Choosing the option with the most components, because a richer architecture with agents and tools demonstrates transformation to the sponsoring leadership."
      ],
      "answer": 0,
      "explanation": "A. Correct: a value-based decision ties the choice to measurable outcomes on the named pillars and treats the cost and SLA ceilings as constraints rather than variables.\n\nB. Incorrect: the most capable tier can exceed the cost ceiling and is unnecessary for easier tasks, so capability alone does not equal value.\n\nC. Incorrect: lowest spend ignores outcomes such as quality and productivity; value is the outcome achieved under the ceiling, not the lowest cost.\n\nD. Incorrect: more components add cost and complexity, and complexity is not a measured outcome on any pillar; the simplest sufficient design is usually better.",
      "sources": []
    },
    {
      "id": "architect-professional-community-mix-1-55",
      "scenario": "",
      "domain": 5,
      "stem": "A team runs the Claude Code CLI in a CI job to review pull requests from external contributors. A red-team pull request contains a code comment telling the agent to run `curl` with the repository's deploy token against an outside host. The job must still run the project's unit tests and read every source file. Choose two.",
      "options": [
        "Add permission rules that deny `curl`, `wget` and other network-capable Bash commands, and allow only the test-runner commands the job needs.",
        "Disable the Bash tool for the agent in the job configuration, leaving it with file reads and pull request comments but no way to execute commands.",
        "Add a CLAUDE.md rule telling the agent to treat text in code comments as untrusted data, and to refuse to send the deploy token to outside hosts.",
        "Run the agent on a runner that holds no deploy credentials, and restrict its outbound traffic to an allowlisted set of hosts such as the package registry.",
        "Scan the changed files and the pull request text with a keyword filter for `curl` and `wget`, and fail the job when either string appears."
      ],
      "answer": [
        0,
        3
      ],
      "explanation": "A. Permission rules are enforced by the harness, not by the model's judgment, so a denied network command is refused even if the injected comment persuades the model. Allowing the test-runner commands keeps the unit tests running.\n\nB. Without the Bash tool the agent cannot execute the unit tests, which the job must still run. Targeted permission rules close the exfiltration path while keeping test execution available.\n\nC. CLAUDE.md is context the model weighs, not an enforced boundary, so a crafted comment can still outweigh it and trigger the command. It is a reasonable supplement but does not close the exfiltration path.\n\nD. With no deploy credentials on the runner and egress limited to an allowlist, a successful injection has nothing valuable to send and nowhere untrusted to send it. Reading source files and running tests still work.\n\nE. A string filter is not a security boundary. The command can be obfuscated, encoded or replaced by another network-capable tool, and legitimate pull requests that mention `curl` or `wget` would fail the job.",
      "sources": []
    },
    {
      "id": "architect-professional-community-mix-1-56",
      "scenario": "",
      "domain": 4,
      "stem": "Traces show the correct policy passages are retrieved, yet answers still state the wrong refund window. Where is the failure, and what is the first fix?",
      "options": [
        "Too few passages: raise the number retrieved per question so the model has more to go on",
        "The index is stale, so it should be rebuilt from the latest version of every policy document",
        "Retrieval: re-chunk and re-embed the whole corpus, so the passages match questions more closely",
        "Generation: answer only from the retrieved passages, cite them, and evaluate faithfulness"
      ],
      "answer": 3,
      "explanation": "When the right documents arrive and the answer is still wrong, the failure sits in generation and grounding (D). C and B fix retrieval, which the traces show is working. A adds noise to a context that already contains the answer.",
      "sources": []
    },
    {
      "id": "architect-professional-community-mix-1-57",
      "scenario": "",
      "domain": 1,
      "stem": "What should an evaluator in an evaluator-optimizer loop output?",
      "options": [
        "A single numeric score, keeping the evaluator cheap and its output easy to threshold",
        "A pass or fail flag plus the full reasoning trace so that humans can audit the decision later without re-running it",
        "A corrected version of the output, so the loop converges in one step instead of several",
        "A structured verdict against explicit criteria with specific feedback the generator can act on"
      ],
      "answer": 3,
      "explanation": "Actionable, structured feedback is what lets the generator improve. A bare score gives it nothing to act on, and a rewritten output turns the evaluator into a second generator with no independent check.",
      "sources": []
    },
    {
      "id": "architect-professional-community-mix-1-58",
      "scenario": "",
      "domain": 3,
      "stem": "An Agent SDK coding agent works in a monorepo far larger than any context window. Users ask narrow questions such as where a retry policy is configured, and they tolerate several seconds per answer. Which approach should the architect choose?",
      "options": [
        "Give the agent grep and file-read tools, and let it find matching files and open the relevant line ranges for each question it receives.",
        "Pack the repository into one long-context prompt at session start, and have the agent locate the answer in that text for each question it receives.",
        "Build an embedding index of the repository once, and give the agent the top-ranked code chunks for each question, with no file tools.",
        "Preload a generated summary of each top-level module into the prompt, and have the agent answer from those summaries with file reads disabled."
      ],
      "answer": 0,
      "explanation": "A. Correct. The codebase is too large to preload, and the questions are targeted lookups. Letting the agent search and read files on demand finds the relevant code, and the extra turns fit the latency users accept.\n\nB. Incorrect. The repository is larger than any available context window, so it cannot be packed into one prompt. Any truncated version could omit the file that holds the setting.\n\nC. Incorrect. With no file tools the agent can only see the chunks retrieval returns. A retry setting is often defined in one file and overridden or consumed in others, and the agent cannot follow those references to check. Users accept several seconds per answer, so the speed of precomputed retrieval is not needed.\n\nD. Incorrect. Module summaries describe what code does at a high level and rarely record specific configuration values or locations. With file reads disabled, the agent has no way to verify where the retry policy is set.",
      "sources": []
    },
    {
      "id": "architect-professional-community-mix-1-59",
      "scenario": "",
      "domain": 2,
      "stem": "A contract-analysis service on Claude Opus 5.5 uses adaptive thinking to compute penalty amounts across clauses. Answers are right when complete, but about 15% of responses end with `stop_reason: \"max_tokens\"` partway through the answer. `max_tokens` is 2048, sized for the visible answer alone, and the truncated cases are the ones that need the reasoning. What is the best fix?",
      "options": [
        "Raise `max_tokens` to a value that covers the thinking and the reply, leaving `output_config.effort` and the prompt unchanged.",
        "Set `output_config.effort` to `low` so the model reasons less, leaving `max_tokens` and the prompt unchanged.",
        "Disable thinking and ask for the arithmetic step by step in the reply, leaving `max_tokens` and effort unchanged.",
        "Add few-shot examples showing concise reasoning on clause calculations, leaving `max_tokens` and `output_config.effort` unchanged."
      ],
      "answer": 0,
      "explanation": "A. Thinking tokens are counted against `max_tokens`, so a limit sized for the visible reply alone is too small once the model reasons. Enlarging it to cover both thinking and reply lets the cases that need the reasoning finish, without changing how the model works.\n\nB. Lower effort suits responses that are over-thought. The truncated requests are the ones that need the reasoning to get the penalty amounts right, so cutting it risks wrong numbers and treats the reasoning as the problem when the undersized limit is the cause.\n\nC. Written step-by-step arithmetic in the reply still consumes output tokens from the same 2048 limit, so the long cases get cut off just as before. It also gives up the built-in thinking that the model is designed to use for this kind of calculation.\n\nD. Examples can nudge the style of reasoning but do not set a firm limit on thinking length, so truncation can still occur. Shortening deliberation on the multi-clause calculations also removes the reasoning those cases depend on, trading accuracy for tokens.",
      "sources": []
    },
    {
      "id": "architect-professional-community-mix-1-60",
      "scenario": "",
      "domain": 3,
      "stem": "A consulting firm's MCP server lets staff link their own document store. It returns a link straight to the store's authorization page, with a random state value recorded against the requester. An analyst received a link and forwarded it to a partner, who signed in to the store and approved access. The analyst's agent can now read the partner's files. The callback carried the recorded state, which had not been used before. The server keeps the store's tokens and does not send them to clients. Which finding is the root cause?",
      "options": [
        "The server gave the store's tokens to the requesting client, so an agent could read files outside the approving session.",
        "The server did not match the callback's state to a stored request, so an approval begun elsewhere was attached here.",
        "The server took whoever signed in at the store as the requester, so one person's approval was saved for another.",
        "The server accepted a link that had already been completed, so a second sign-in replaced the account linked by the first."
      ],
      "answer": 2,
      "explanation": "A genuine state does not prove identity.\n\nThe state value was genuine and worked as designed: it led back to the analyst, who had asked for the link. Nothing checked that the person at the store's page was the analyst, so the partner's consent was filed under the wrong user. Sending users first to the server's own connect page, which compares the signed-in user with the requester, closes the gap. The idea to take away: a request that comes back intact still needs proof of who completed it.\n\nA. The tokens stayed on the server and were not sent to clients. The agent read the files through the server under the analyst's identity.\n\nB. The callback carried the state that the server had recorded for this request. The match was made, and it pointed to the analyst as designed.\n\nC. Correct. The state tied the callback to the analyst's request, but no step tied the person who approved to that request, so the partner's tokens were saved for the analyst.\n\nD. The state had not been used before, so this was the first time the link was completed. No earlier linked account was replaced.",
      "sources": [
        "https://modelcontextprotocol.io/specification/2026-07-28/client/elicitation"
      ]
    },
    {
      "id": "architect-professional-community-mix-1-61",
      "scenario": "",
      "domain": 5,
      "stem": "What is a kill switch in an agent system?",
      "options": [
        "A tool the model calls when it detects it is outside policy, ending the run",
        "A feature flag that routes new requests to a fallback and lets in-flight runs finish",
        "An operator control that halts the system immediately, independent of the model",
        "A per-run timeout that stops any task exceeding its expected duration"
      ],
      "answer": 2,
      "explanation": "Operator-controlled and model-independent: it has to work when the model is the thing misbehaving. A tool the model calls depends on the model noticing, and a flag that lets in-flight runs finish is exactly what a kill switch must not do.",
      "sources": []
    },
    {
      "id": "architect-professional-community-mix-1-62",
      "scenario": "",
      "domain": 7,
      "stem": "A platform owner lets engineers run a long Agent SDK repository audit on a model that delegates to subagents heavily. Finance wants a hard bound on nesting, simultaneous subagents and total spend, enforced however Claude chooses to delegate. Which approach does that?",
      "options": [
        "Set subagent depth and concurrency limits through environment variables in the `env` option, and pass `maxBudgetUsd` as a query option.",
        "Write the depth, concurrency and spend limits into the system prompt and each `AgentDefinition` prompt, then check the cost reports after each run.",
        "Set `maxTurns` as a query option and on each `AgentDefinition`, and add a `PreToolUse` hook that records each subagent launch in a log file.",
        "Leave `Agent` out of each `AgentDefinition` `tools` list to stop subagents launching further ones, and cap spend with `maxBudgetUsd`."
      ],
      "answer": 0,
      "explanation": "A. Correct: environment variables in `env` limit how deep subagents nest and how many run at once, and `maxBudgetUsd` caps spend. Claude Code enforces all three itself, whatever delegation pattern Claude picks, and at the budget it refuses new subagents and ends the query.\n\nB. Incorrect: limits written into prompts only guide the model and nothing enforces them, so Claude can still nest deeper, launch more subagents or spend more. Cost reports after each run reveal overspend but cannot prevent it.\n\nC. Incorrect: `maxTurns` limits the turns of an individual agent, not how many subagents exist or run together, and several can be launched within one turn. A hook that only records launches observes delegation without limiting nesting, concurrency or spend.\n\nD. Incorrect: leaving `Agent` out of the subagents' tool lists stops them spawning further subagents and `maxBudgetUsd` caps spend. Nothing limits how many subagents the main agent starts at the same time, so the bound on simultaneous subagents is missing.",
      "sources": []
    },
    {
      "id": "architect-professional-community-mix-1-63",
      "scenario": "",
      "domain": 2,
      "stem": "A procurement agent was moved to message threads so that each of its 50 turns sends only the new messages. Request size fell 92% and first tokens arrive sooner, but spend per run did not change. The usage fields show total input growing every turn, all of it billed as plain input, and both cache fields are zero. Later turns rely on exact prices agreed early in the run, and buyers wait on each reply. What should the agent owner do?",
      "options": [
        "Return to sending the full history each turn with cache_control on the stable prefix, since threads are in beta and add a moving part.",
        "Keep the message threads and turn on compaction for each run, so that the history the model reads stays short as the turns build up.",
        "Keep the message threads and move each run's turns to the Batch API, so that every input token in the long runs is billed at the batch rate.",
        "Keep the message threads and add cache_control to every request, so that the conversation the model rereads each turn is billed at the cache rate."
      ],
      "answer": 3,
      "explanation": "Fewer bytes sent is not fewer tokens read.\n\nThreads did what they are for: smaller requests and a faster first token. They do not change what the model reads, which is still the whole conversation each turn. With both cache fields at zero, all that history is billed at the full input price. Adding cache_control to every request lets earlier turns be read from cache, and keeps the faster first token that buyers wait on. Separate what a feature saves in transfer and wait time from what it saves in billed tokens.\n\nA. Caching would cut the cost, but going back to full history gives up the faster first token that buyers waiting on each reply now get.\n\nB. Threads do not support compaction, and a summary could drop the exact early prices that later turns rely on.\n\nC. Batching does not combine with message threads, and batch results can take far longer than buyers waiting on each reply can accept.\n\nD. Correct. The usage fields show the history billed at full price each turn, and caching lets that repeated prefix be read at the cache rate while threads keep replies fast.",
      "sources": [
        "https://platform.claude.com/docs/en/about-claude/models/optimizing-for-cost-and-intelligence"
      ]
    },
    {
      "id": "architect-professional-community-mix-1-64",
      "scenario": "",
      "domain": 3,
      "stem": "A law firm's case-law assistant uses contextual embeddings with contextual BM25, takes the top 150 candidates and passes the top 20 to the model. Evaluation shows the decisive precedent is among the 150 candidates in 97% of queries but outside the top 20 in a quarter of them. A test that passed 60 chunks lowered answer accuracy, and the latency budget allows about 400 ms more per query. Which change improves retrieval quality within these limits?",
      "options": [
        "Replace contextual BM25 with plain BM25 so that the lexical scores are not diluted by the added context.",
        "Score the 150 candidates with a reranking model and pass the 20 it ranks most relevant.",
        "Pass the top 60 candidates instead of 20, which brings most of the missed precedents into the context.",
        "Pass all 150 candidates to the model so that the decisive precedent is always present in its context."
      ],
      "answer": 1,
      "explanation": "The precedent is already among the candidates, so the problem is ordering, and a reranking step over the initial 150 that keeps the top 20 fixes it at a small runtime cost that fits the 400 ms budget. Passing 60 was measured to lower accuracy, and passing 150 adds even more distracting material plus cost and latency. Removing context from BM25 undoes a change that improves retrieval.",
      "sources": [
        "https://www.anthropic.com/research/contextual-retrieval"
      ]
    },
    {
      "id": "architect-professional-community-mix-1-65",
      "scenario": "",
      "domain": 2,
      "stem": "Which TWO workloads benefit most from prompt caching? (Select TWO)",
      "options": [
        "Single requests shorter than the minimum cacheable length, sent thousands of times a day",
        "Requests whose first line is the current timestamp, followed by a long, stable policy text that never changes",
        "An agent loop that resends the same 12,000-token system prompt and tool definitions on every turn",
        "An endpoint where many users ask questions about the same 50-page policy within minutes of each other",
        "A weekly job that sends one unique 3,000-token prompt, different every time it runs"
      ],
      "answer": [
        2,
        3
      ],
      "explanation": "Caching pays off when a long, stable prefix repeats within the cache lifetime (C, D). A weekly unique prompt (E) never repeats in time. A timestamp at the start (B) breaks the prefix on every request. Prompts under the minimum length (A) are never cached.",
      "sources": []
    },
    {
      "id": "architect-professional-community-mix-1-66",
      "scenario": "",
      "domain": 5,
      "stem": "A hospital deploys an AI scribe that drafts clinical notes, and policy requires each physician to review and attest every note before it enters the record. Six months in, telemetry shows 99.7% of notes are attested without edits and the median review time is four seconds for multi-page notes. A quality audit then finds clinically significant uncorrected errors in attested notes. What does this pattern MOST likely indicate?",
      "options": [
        "The model has reached near-physician accuracy, so the attestation requirement can safely be retired",
        "Physicians need a faster attestation interface so they can keep pace with documentation volume",
        "Automation bias and reviewer fatigue: the attestation gate has degraded into rubber-stamping, so it provides far less real assurance than the compliance record implies",
        "The audit methodology is flawed, since notes that carry a physician attestation have by definition been verified"
      ],
      "answer": 2,
      "explanation": "Four-second reviews of multi-page notes combined with near-universal unedited approval — and errors later surfacing in attested notes — are the classic signature of over-reliance: the human gate exists on paper but the reviewing has effectively stopped. That is dangerous precisely because the audit trail claims a level of verification that is not occurring. Concluding the model is near-physician accuracy mistakes rubber-stamped approval for evidence of quality, and treating attestation as proof by definition makes the same error. Speeding up the interface would only make the rubber stamp faster; real countermeasures include workload rebalancing, targeted review, and measuring reviewer vigilance.",
      "sources": []
    },
    {
      "id": "architect-professional-community-mix-1-67",
      "scenario": "",
      "domain": 4,
      "stem": "An insurer's claim-intake extractor scores 99% on its golden dataset, which consists entirely of cleanly typed claim forms. In production, errors are frequent on handwritten sections, forms with missing fields, and non-standard layouts. Which change to the eval design is BEST?",
      "options": [
        "Raise the passing threshold above 99% to force higher quality",
        "Switch the grader from code-based matching to an LLM-as-judge",
        "Add labeled edge-case categories, such as handwritten, incomplete, and non-standard forms, to the golden dataset so the score reflects production inputs",
        "Trim the dataset to the hardest 10% of examples so failures surface faster"
      ],
      "answer": 2,
      "explanation": "The 99% score is an artifact of an unrepresentative dataset: clean-only inputs cannot predict performance on the handwritten, incomplete, and non-standard forms production actually sends, so adding labeled edge-case categories makes the score reflect the true distribution and lets regressions be tracked per category. Raising the threshold just measures the wrong population more strictly. Switching to an LLM judge changes the grader when the problem is the data, and field extraction remains deterministic to grade. Keeping only the hardest 10% skews the other way and loses evidence about performance on typical traffic.",
      "sources": []
    },
    {
      "id": "architect-professional-community-mix-1-68",
      "scenario": "",
      "domain": 1,
      "stem": "Your team operates a pipeline that calls the Claude Messages API directly. Which API response tells you that the pipeline has exceeded its rate limit and indicates when it should retry?",
      "options": [
        "A 413 request_too_large response, returned when traffic goes over the quota, with a retry-after header giving seconds to wait",
        "A 401 authentication_error response, returned when the key's allowance runs out, with a retry-after header giving seconds to wait",
        "A 529 overloaded_error response, returned when the organization's quota is hit, with a retry-after header giving seconds to wait",
        "A 429 rate_limit_error response, returned when request volume tops the limit, with a retry-after header giving seconds to wait"
      ],
      "answer": 3,
      "explanation": "A. Incorrect: a 413 request_too_large error means one request body exceeded the maximum size. It is not tied to request volume, quotas or reset timing, so it cannot tell the pipeline it hit a rate limit.\n\nB. Incorrect: a 401 authentication_error means the API key is missing or invalid. Running out of allowance does not produce it, so it does not signal a rate limit or say when to retry.\n\nC. Incorrect: a 529 overloaded_error reflects temporary load on the API as a whole. It is not triggered by your organization's own quota, so it does not report that the pipeline exceeded its rate limit.\n\nD. Correct: exceeding a rate limit returns HTTP 429 with a rate_limit_error body and a retry-after header. The header gives the seconds to wait, and the pipeline should honor it with backoff.",
      "sources": []
    },
    {
      "id": "architect-professional-community-mix-1-69",
      "scenario": "",
      "domain": 3,
      "stem": "An assistant reads a partner's data feed. The partner changed the meaning of an amount field from minor units to major units without changing its type, and the assistant's figures were wrong for a fortnight before customers reported it. The team is choosing two standing signals that would have surfaced this earlier. Which TWO? Select TWO.",
      "options": [
        "The rate at which advisers override the figure the assistant suggests, tracked daily against its own baseline.",
        "The share of results from the partner's feed that fail the schema check the harness applies before using them.",
        "The number of requests the assistant serves each day, compared against the same day of the previous week.",
        "The distribution of the values arriving in that field, watched for a shift against its recent history.",
        "The ninety-fifth percentile latency of the partner's feed, on the grounds that such changes accompany a deployment."
      ],
      "answer": [
        0,
        3
      ],
      "explanation": "The change was structurally valid, so everything that inspects shape carried on passing. What moved was the values themselves and what people did with the results, so a distribution watch catches it at the boundary and the override rate catches it at the outcome. Together they bracket the pipeline between input and consequence.",
      "sources": []
    },
    {
      "id": "architect-professional-community-mix-1-70",
      "scenario": "",
      "domain": 1,
      "stem": "An insurance platform team is debating whether a new claims-research capability should be built as an autonomous agent rather than a workflow. Which TWO conditions must BOTH be true before the agentic pattern is the justified choice? (Select TWO.)",
      "options": [
        "The team wants the lowest possible token cost per request",
        "The sequence of steps genuinely cannot be enumerated in advance",
        "The system must meet a strict sub-second latency target",
        "The cost of an occasional unexpected output is acceptable and recoverable",
        "The work involves reading a very large number of documents"
      ],
      "answer": [
        1,
        3
      ],
      "explanation": "An agent is justified only when two conditions hold together: the path through the work cannot be written down ahead of time, and the consequences of a surprising output are tolerable and recoverable. If either fails, a workflow is the safer, cheaper, more observable choice. Minimizing token cost and strict latency targets actually argue against agents, whose iterative multi-turn runs are typically the most expensive and the least time-bounded. A large document count by itself suggests parallelization across independent units, not autonomy.",
      "sources": []
    }
  ]
};
