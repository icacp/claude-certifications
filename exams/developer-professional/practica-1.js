// Claude Certified Developer – Professional · Practica mock 1
// Source: Practica Cert Prep, https://certprep.practica.asia/ (unofficial practice material)
window.EXAM_DATA = {
  "id": "developer-professional/practica-1",
  "name": "Practica mock 1",
  "kind": "mock",
  "title": "Claude Certified Developer – Professional",
  "subtitle": "Practica mock 1 · 70 questions",
  "timeLimitSec": 7200,
  "passScaled": 720,
  "note": "Unofficial CCDV-P practice by Practica Cert Prep: 70 questions in 120 minutes, like the real exam, weighted by the exam guide's domains. 12 are multiple response: the question says how many answers to select, and it scores only when every pick is right.",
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
    "name": "Practica Cert Prep",
    "url": "https://certprep.practica.asia/"
  },
  "questions": [
    {
      "id": "developer-professional-practica-1-1",
      "scenario": "",
      "domain": 1,
      "stem": "A team runs an agent for invoice processing and must decide whether to harden it into a workflow. Which two findings from production data most strongly support moving the main path to a workflow? (Choose two.)",
      "options": [
        "A new model version was released last week and the team would like to try it.",
        "Developers find the agent more interesting to maintain than a scripted flow.",
        "Traces show 95% of runs follow the same sequence of tool calls with the same branching decisions.",
        "On those typical runs, the agent's cost per success is several times that of a scripted baseline, with equal accuracy.",
        "The agent has been given thirty tools across several teams' systems."
      ],
      "answer": [
        2,
        3
      ],
      "explanation": "C is right because low path variance means the model is not adding decisions the code could make.\n\nD is right because equal accuracy at several times the cost shows that agentic flexibility is not buying value on that path.\n\nA fails because a release is not evidence about architecture.\n\nB fails because preference is not a production metric.\n\nE fails because tool count alone says nothing about whether the path varies.",
      "sources": []
    },
    {
      "id": "developer-professional-practica-1-2",
      "scenario": "",
      "domain": 8,
      "stem": "Fleet telemetry from a 30-agent migration shows 40% of pull requests conflict, and nearly all conflicts involve the same shared configuration file that most subtasks touch. Which action best addresses this?",
      "options": [
        "Revisit the decomposition: land the shared configuration change first in a dedicated step, or give one agent ownership of it, so that other subtasks do not edit it.",
        "Ask the agents to resolve their conflicts by choosing the newest version of each file.",
        "Stop collecting the telemetry, which only shows noise.",
        "Increase the number of agents so that more work finishes before conflicts occur."
      ],
      "answer": 0,
      "explanation": "A is right because the data points to overlapping ownership in the decomposition, which should be fixed at the design level.\n\nD fails because more agents increase the number of conflicting edits.\n\nB fails because newest-wins silently discards work and can break the build.\n\nC fails because telemetry is what identified the systemic cause.",
      "sources": []
    },
    {
      "id": "developer-professional-practica-1-3",
      "scenario": "",
      "domain": 2,
      "stem": "An agent loop that reads large documents begins to see responses with stop_reason model_context_window_exceeded. The team's fallback logic retries failed calls on a second model and the same stop appears there too, doubling cost. What should the loop do on this stop reason?",
      "options": [
        "Raise max_tokens so that the response can complete within the window.",
        "Back off and retry the identical request, because the condition is a transient capacity issue.",
        "Treat the output as truncated and reduce the context, for example by editing out stale tool results or compacting, then continue, instead of retrying elsewhere.",
        "Route the request to the safety-handling path, because the model declined to continue."
      ],
      "answer": 2,
      "explanation": "C is right because the response filled the model's context window; the input and output together do not fit, so the fix is to shrink what is in context and continue.\n\nB fails because the condition is deterministic for that input, not transient.\n\nD fails because this is not a refusal; a refusal has its own stop reason.\n\nA fails because raising the output allowance cannot create room in a window that is already full.",
      "sources": []
    },
    {
      "id": "developer-professional-practica-1-4",
      "scenario": "",
      "domain": 2,
      "stem": "A service sometimes receives responses with stop_reason refusal, returned with HTTP 200. The current code treats them as successes and shows the empty text to users. Which two changes best handle this failure class? (Choose two.)",
      "options": [
        "Retry the identical request up to five times with exponential backoff, on the assumption that refusals are transient.",
        "Treat the response as an HTTP 500 and count it against the infrastructure error budget.",
        "Automatically rephrase the user's message and resubmit until the model complies.",
        "Branch on stop_reason refusal as its own outcome, and send it to a defined safety path that shows an appropriate message or escalates, rather than the normal retry path.",
        "Record the refusal and its reported category in telemetry and alert on refusal rate by prompt and model version."
      ],
      "answer": [
        3,
        4
      ],
      "explanation": "D is right because a refusal is a distinct, successful-status outcome that needs deliberate handling.\n\nE is right because tracking refusal rate by version lets you notice when a change starts causing declines.\n\nC fails because rewording to defeat a safety decision is inappropriate and unpredictable.\n\nA fails because repeating the same request tends to repeat the same refusal at more cost.\n\nB fails because mislabeling it as an infrastructure error corrupts your reliability metrics and hides a policy or prompt problem.",
      "sources": []
    },
    {
      "id": "developer-professional-practica-1-5",
      "scenario": "",
      "domain": 5,
      "stem": "A team's quality score has risen six points over two weeks with no change to prompts or models in the application. The team's judge uses a model alias. Production metrics and human spot checks show no improvement. What is the most likely issue and best response?",
      "options": [
        "The human spot checks are unreliable, so stop using them.",
        "Judge drift after the alias moved to a new version: pin the judge version, re-run a fixed human-labeled anchor set to check agreement, and recalibrate before trusting scores.",
        "The application genuinely improved, so update the dashboards and celebrate.",
        "The eval set has grown stale, so delete the oldest cases."
      ],
      "answer": 1,
      "explanation": "B is right because the evaluator changed while the system did not, so the instrument must be controlled and rechecked against humans.\n\nC fails because other evidence shows no real improvement.\n\nA fails because humans are the reference that exposes the problem.\n\nD fails because deleting cases would not explain a shift in the judge's behavior.",
      "sources": []
    },
    {
      "id": "developer-professional-practica-1-6",
      "scenario": "",
      "domain": 3,
      "stem": "A platform team has two million traces a week from an agent fleet and wants to find systemic issues. Which two practices are most effective? (Choose two.)",
      "options": [
        "Report the average of each metric across all traces to detect problems.",
        "Wait for customers to report problems and examine only those traces.",
        "Read the fifty longest traces end to end and fix whatever stands out in them.",
        "Aggregate failures by dimensions such as tenant, tool, model, prompt version and input size, and compare failing cohorts with healthy ones.",
        "Quantify impact in users and cost for each pattern found, so that fixes are prioritized by effect."
      ],
      "answer": [
        3,
        4
      ],
      "explanation": "D is right because cohort comparison reveals what failing traces share.\n\nE is right because impact sizing turns observations into a priority order.\n\nC fails because a handful of long traces is a biased anecdote, not a systemic view.\n\nB fails because customers report only some of the failures, late.\n\nA fails because averages hide concentrated problems.",
      "sources": []
    },
    {
      "id": "developer-professional-practica-1-7",
      "scenario": "",
      "domain": 4,
      "stem": "A multi-agent workflow produces a wrong result in about 3% of runs. Engineers cannot reproduce it by running the case once or twice. Which investigation approach is best?",
      "options": [
        "Replay the captured inputs many times to measure the failure rate, then vary one factor at a time, such as a model, a prompt version or a tool result, to localize the cause.",
        "Disable parallel execution permanently, since parallelism always causes flaky behavior.",
        "Rewrite the prompts of all agents with clearer instructions and ship.",
        "Run the case a couple more times, and if it passes, close the issue as a transient glitch."
      ],
      "answer": 0,
      "explanation": "A is right because non-deterministic failures are properties of rates, and controlled replays with single-variable changes let you test hypotheses.\n\nD fails because a couple of passes cannot rule out a 3% failure.\n\nC fails because it changes many variables without evidence.\n\nB fails because it assumes a cause and gives up throughput.",
      "sources": []
    },
    {
      "id": "developer-professional-practica-1-8",
      "scenario": "",
      "domain": 1,
      "stem": "A coding agent built with the Agent SDK edited eleven files, posted a message to a team chat, and created a calendar invite before the user noticed it was working from a wrong assumption. The team wants to roll the work back and prevent this class of problem. Which two statements describe the right approach? (Choose two.)",
      "options": [
        "Rewinding file checkpoints can restore the edited files to an earlier state, but the chat message and calendar invite need separate compensating actions.",
        "Because checkpoints exist, the agent no longer needs tests or approval gates for risky actions.",
        "Rewinding the session also unsends the chat message and deletes the calendar invite, because they were part of the same conversation.",
        "Design external side effects to be idempotent and reversible or gated, since checkpoints cover the agent's file edits, not actions in other systems.",
        "Resuming the session with the same session id automatically undoes any step that happened after the wrong assumption."
      ],
      "answer": [
        0,
        3
      ],
      "explanation": "A is right because file checkpointing restores local file state but cannot reach into other systems.\n\nD is right because the durable answer for external effects is gating, idempotency and compensating actions.\n\nC fails because the conversation record and the outside world are separate.\n\nB fails because checkpoints are recovery, not prevention.\n\nE fails because resuming continues the session and does not roll back effects.",
      "sources": []
    },
    {
      "id": "developer-professional-practica-1-9",
      "scenario": "",
      "domain": 1,
      "stem": "A team's system prompt includes the current timestamp and the user's plan tier. Mid-conversation, whenever a new policy applies, the application rewrites the system prompt. Cache read tokens are near zero and cost per conversation is high. Which change best fixes the cache behavior?",
      "options": [
        "Add additional cache breakpoints at the very start of the prompt so that more of it is covered.",
        "Keep a stable system prompt and tool list at the front, and deliver changing values and new policy as later messages in the conversation.",
        "Move the timestamp to the end of the system prompt while continuing to rewrite the policy text in place.",
        "Switch to the longest available cache lifetime, so that the rewritten prefix stays cached longer."
      ],
      "answer": 1,
      "explanation": "B is right because caching matches an exact prefix, so any edit to the system prompt or tools invalidates everything after it, while appended messages leave the earlier prefix valid.\n\nD fails because a longer lifetime does not help when each rewrite creates a different prefix.\n\nA fails because breakpoints mark where to cache but cannot make a changing prefix match.\n\nC fails because the policy text is still rewritten in place, which changes the prefix.",
      "sources": []
    },
    {
      "id": "developer-professional-practica-1-10",
      "scenario": "",
      "domain": 2,
      "stem": "A nightly job classifies two million support tickets. It uses the real-time API with a worker pool, and during the run it frequently hits rate limits and slows the daytime features that share the account, even though no one is waiting for the results. Which design is best?",
      "options": [
        "Split the job into hourly slices and run each slice on the real-time API during business hours.",
        "Move the job to a smaller model and keep the real-time API, so that the token use is lower.",
        "Run the job at higher concurrency with more aggressive retries so that it finishes before morning.",
        "Submit the work through the Batch API with a custom id per ticket, then poll for results and resubmit only the failed items."
      ],
      "answer": 3,
      "explanation": "D is right because the work is asynchronous and high-volume, which is what batch economics and separate capacity are for, and per-item ids make partial failures recoverable.\n\nC fails because more concurrency intensifies the contention with interactive traffic.\n\nB fails because a smaller model may reduce tokens' cost but the job still competes for real-time capacity and quality is untested.\n\nA fails because running during business hours puts the load where it hurts.",
      "sources": []
    },
    {
      "id": "developer-professional-practica-1-11",
      "scenario": "",
      "domain": 3,
      "stem": "A retrieval-grounded assistant sometimes gives answers that cannot be traced to any source. The team wants telemetry that makes grounding and prompt changes traceable in production without logging user content. Which two additions help most? (Choose two.)",
      "options": [
        "Record the document and chunk ids retrieved for each answer with their scores, and which of them were cited in the response.",
        "Stamp every span with the prompt version and model identifier in use.",
        "Capture the sampling temperature but no other attribute of the request.",
        "Store full prompts and completions in the general analytics warehouse for all users.",
        "Log only errors, since successful traces are not useful for grounding."
      ],
      "answer": [
        0,
        1
      ],
      "explanation": "A is right because source ids and citation links give grounding traceability using identifiers, not user text.\n\nB is right because version and model tags let you tie a behavior change to a deployment.\n\nD fails because it stores sensitive content broadly and violates the constraint.\n\nE fails because ungrounded answers appear on successful requests.\n\nC fails because temperature alone cannot explain provenance.",
      "sources": []
    },
    {
      "id": "developer-professional-practica-1-12",
      "scenario": "",
      "domain": 7,
      "stem": "A research agent browses the web, can read an internal wiki, and can issue HTTP requests, including loading images by URL when it renders a report. A red team plants a web page that instructs the agent to read a confidential wiki page and encode it into an image URL on an attacker's domain. Which control most directly closes this path?",
      "options": [
        "Switch the agent to a model with a larger context window.",
        "Log all outbound requests and review them weekly.",
        "Enforce an egress allowlist at the network and renderer level so that the agent cannot make requests to arbitrary domains, and scope wiki access to what the task needs.",
        "Add a system prompt warning that web pages may contain malicious instructions."
      ],
      "answer": 2,
      "explanation": "C is right because the attack combines private data, untrusted input and an outbound channel, and a deterministic egress control removes the channel whatever the page says.\n\nD fails because a warning is advisory and the injected text can still win.\n\nB fails because weekly review detects exfiltration after it occurs.\n\nA fails because context size is unrelated to the attack.",
      "sources": []
    },
    {
      "id": "developer-professional-practica-1-13",
      "scenario": "",
      "domain": 3,
      "stem": "A team uses a model alias that the provider moved to a newer snapshot. Within a day, the refusal rate rose from 0.5% to 3% and the answer style changed, but nothing in the team's own deployment changed. Which practice would have made this both preventable and quickly diagnosable?",
      "options": [
        "Switch to a model from a different provider with every release to avoid dependency.",
        "Pin an explicit model snapshot, record the model identifier on every response, and roll upgrades through a canary comparison against the baseline.",
        "Add a system prompt instruction asking the model to refuse less often.",
        "Disable alerting on refusal rate, since the rate is expected to fluctuate."
      ],
      "answer": 1,
      "explanation": "B is right because pinning removes silent behavior changes, the identifier makes cohorts comparable, and a canary reveals drift on a small slice first.\n\nC fails because a prompt patch leaves the cause unaddressed and may mask a real policy behavior.\n\nA fails because it multiplies migration work.\n\nD fails because it removes the signal that detected the problem.",
      "sources": []
    },
    {
      "id": "developer-professional-practica-1-14",
      "scenario": "",
      "domain": 2,
      "stem": "A legal-research assistant sometimes states confident claims that its retrieved documents do not support. The team wants stronger grounding practices. Which two should they adopt? (Choose two.)",
      "options": [
        "Require answers to cite the retrieved passages they rely on, and verify that each cited quote exists in the source.",
        "Allow and encourage the model to state that the evidence is insufficient, and surface a confidence or coverage signal to users when retrieval is weak.",
        "Set sampling temperature to zero so that the model can only produce true statements.",
        "Increase chunk size until each retrieved chunk contains the whole document.",
        "Instruct the model never to say it is unsure, so that users trust the product more."
      ],
      "answer": [
        0,
        1
      ],
      "explanation": "A is right because citations that are mechanically verified make unsupported claims detectable.\n\nB is right because uncertainty declaration and confidence signals let users and systems treat weak evidence differently.\n\nC fails because low temperature reduces variation but does not make claims true.\n\nE fails because forbidding uncertainty encourages fabrication.\n\nD fails because whole-document chunks add noise and cost and still do not force grounding.",
      "sources": []
    },
    {
      "id": "developer-professional-practica-1-15",
      "scenario": "",
      "domain": 4,
      "stem": "A prompt change caused an assistant to approve refunds outside policy for six hours. The postmortem is under way. Which set of follow-ups best converts the incident into lasting improvement?",
      "options": [
        "Assign the engineer who made the change to review all future prompt edits.",
        "Add the failing conversations to the regression suite, add an SLI and alert for out-of-policy approvals, and update the release process to run that suite before changes ship.",
        "Remind the team to review prompts more carefully before releasing them.",
        "Add a paragraph to the prompt saying that refunds must follow policy, keeping the current monitoring."
      ],
      "answer": 1,
      "explanation": "B is right because the learning loop turns the incident into a test, a detector and a gate, which prevent recurrence and speed detection.\n\nC fails because reminders do not change the system.\n\nD fails because the policy was already stated, and a prompt change is the kind of risk the regression suite should check.\n\nA fails because it relies on one person and does not add automated coverage.",
      "sources": []
    },
    {
      "id": "developer-professional-practica-1-16",
      "scenario": "",
      "domain": 7,
      "stem": "A coding agent has shell access in a developer environment. It once ran a command that dropped a table in a shared staging database. The team's system prompt already says 'never run destructive commands'. Which control best prevents a recurrence?",
      "options": [
        "Log every shell command so that the team can restore the table later.",
        "Repeat the instruction in capital letters near the top of the system prompt.",
        "Reduce the agent's effort level, so that it is less likely to run risky commands.",
        "A pre-tool-use hook or permission rule that denies destructive commands and requests against shared databases, enforced outside the model, with human approval for exceptions."
      ],
      "answer": 3,
      "explanation": "D is right because a deterministic check runs before the action and does not depend on the model complying.\n\nB fails because emphasis does not make an instruction enforceable.\n\nA fails because logging helps recovery, not prevention.\n\nC fails because lower effort does not remove the capability.",
      "sources": []
    },
    {
      "id": "developer-professional-practica-1-17",
      "scenario": "",
      "domain": 7,
      "stem": "A data-analysis agent needs to run model-written code and fetch public web pages. The team wants these capabilities without risking production systems or credentials. Which environment design fits?",
      "options": [
        "Run in a container that shares the production network, but with a time limit.",
        "Run the code in an isolated sandbox with no production credentials or network paths, with outbound access limited to an allowlist and only the data the task needs copied in.",
        "Run the code on the production application server, with read-only database credentials.",
        "Run the code in the developer's laptop environment, with their personal tokens available."
      ],
      "answer": 1,
      "explanation": "B is right because isolation, minimal data and constrained egress let the agent work freely while limiting what a mistake or injection can reach.\n\nC fails because read-only credentials still expose production data and the server to arbitrary code.\n\nD fails because personal tokens carry broad privileges.\n\nA fails because a time limit does not stop access to production resources on the shared network.",
      "sources": []
    },
    {
      "id": "developer-professional-practica-1-18",
      "scenario": "",
      "domain": 2,
      "stem": "In a retrieval evaluation for a policy assistant, the correct passage appears in the top 50 candidates for 96% of questions but in the top 5 for only 61%. The generation prompt gets the top 5. Where should the team invest first?",
      "options": [
        "Increase the number of embedding dimensions and re-index the corpus.",
        "Fine-tune the generation prompt to ignore irrelevant passages among the top 5.",
        "Pass all 50 candidates to the model to guarantee the passage is included.",
        "Add a reranking stage that scores the top candidates and passes the best few to the model, then re-measure precision at the top."
      ],
      "answer": 3,
      "explanation": "D is right because recall is good but ranking is poor, which is the problem a reranker addresses.\n\nA fails because the candidate pool already contains the answer, so a bigger embedding does not target ordering.\n\nC fails because it adds cost, latency and distractors, and may degrade accuracy.\n\nB fails because if the right passage is not among the top 5, a prompt cannot use it.",
      "sources": []
    },
    {
      "id": "developer-professional-practica-1-19",
      "scenario": "",
      "domain": 5,
      "stem": "A judge model that scores answers from 1 to 5 agrees with human raters at a chance-corrected level (Cohen's kappa) of 0.35. Analysis shows that it systematically gives higher scores to longer answers, even when humans rate them as worse. Which action best improves the evaluator?",
      "options": [
        "Ask the judge to be more careful with a sentence added to the prompt, without changing anything else.",
        "Rewrite the rubric with specific criteria and anchored examples, control for answer length, and re-measure agreement on a held-out human-labeled set before the judge gates anything.",
        "Gate on the judge anyway, since any score above chance is acceptable.",
        "Double the number of judge samples, averaging the scores without changing the rubric."
      ],
      "answer": 1,
      "explanation": "B is right because verbosity bias is a measurable flaw, and rubric design plus controls, validated against human labels, is how a judge is made trustworthy.\n\nC fails because a kappa of 0.35 is weak and the known bias would pass longer but worse answers.\n\nA fails because an unspecific request does not correct a systematic bias.\n\nD fails because averaging repeats the same bias.",
      "sources": []
    },
    {
      "id": "developer-professional-practica-1-20",
      "scenario": "",
      "domain": 8,
      "stem": "Coding agents now open about 200 pull requests a week, but the same five reviewers merge them. A backlog is growing and reviewers are skimming. Which strategy best restores the quality of verification?",
      "options": [
        "Cap agent output so that reviewers can keep reading every line.",
        "Add automated verification layers such as tests, type checks, static analysis and calibrated AI review, and direct human attention by risk, with mandatory human review for areas like auth, payments and migrations.",
        "Auto-approve every pull request whose tests pass, including changes to authentication.",
        "Ask the agent that wrote each change to be its only reviewer, to remove the bottleneck."
      ],
      "answer": 1,
      "explanation": "B is right because when generation outpaces review, verification must be scaled with automation and humans focused where risk is greatest.\n\nC fails because passing tests do not establish safety for high-risk changes.\n\nD fails because an agent verifying its own work shares its blind spots.\n\nA fails because it gives up the throughput that motivated the fleet without improving verification.",
      "sources": []
    },
    {
      "id": "developer-professional-practica-1-21",
      "scenario": "",
      "domain": 1,
      "stem": "A claims workflow has grown to 60 routing rules, and each new product line adds more. Production data shows that 18% of claims fall through to the default branch, where the outcome is wrong in a third of cases. Maintenance cost is rising. Which evolution is best supported by this data?",
      "options": [
        "Add more routing rules until the fall-through rate drops below one percent.",
        "Raise the classifier confidence threshold so that fewer claims are routed on a guess.",
        "Keep the workflow for the well-understood claim classes, add an agentic handler for the fall-through cases with guardrails and an eval, and compare cost per success against the current default.",
        "Replace the entire workflow with a single autonomous agent right away, since agents handle variety better."
      ],
      "answer": 2,
      "explanation": "C is right because it spends agentic flexibility only where the workflow demonstrably fails and keeps the predictable, cheap path intact, with data to judge the change.\n\nA fails because the rule count is already the maintenance problem, and long-tail inputs are exactly what rules cover poorly.\n\nD fails because it moves well-handled traffic into a costlier and less predictable pattern without evidence.\n\nB fails because it routes more claims into the failing default instead of handling them.",
      "sources": []
    },
    {
      "id": "developer-professional-practica-1-22",
      "scenario": "",
      "domain": 3,
      "stem": "In a multi-agent system, traces for a single user request show up as five unrelated traces: one for the supervisor and one for each worker. Engineers cannot reconstruct which worker call belonged to which request. What is the right fix?",
      "options": [
        "Add a timestamp to each worker's log lines and join them by time window afterwards.",
        "Give each worker agent a different service name so that the traces are easier to tell apart.",
        "Propagate trace context from the supervisor to each worker, so that worker spans are children of the supervisor span in one trace.",
        "Increase the trace retention period so that all five traces are kept longer."
      ],
      "answer": 2,
      "explanation": "C is right because distributed tracing depends on passing context across process or agent boundaries so that spans link into one trace.\n\nB fails because naming does not connect spans.\n\nD fails because retention does not link traces.\n\nA fails because time-window joins are ambiguous under concurrency and misattribute work between requests.",
      "sources": []
    },
    {
      "id": "developer-professional-practica-1-23",
      "scenario": "",
      "domain": 4,
      "stem": "During a provider overload event, the team's fallback to a smaller model kept the service up. Later review found that answer quality on the fallback path was poor for three hours and no alert fired, since only availability was monitored. What is the most valuable incident follow-up?",
      "options": [
        "Increase the capacity of the primary model so that fallbacks are never needed.",
        "Accept the result, since availability was maintained.",
        "Tag responses served by the fallback path and monitor quality SLIs on that path, with an alert and a runbook defining when to degrade or fail closed.",
        "Remove the fallback, so that incidents are always visible as errors."
      ],
      "answer": 2,
      "explanation": "C is right because the gap was monitoring coverage of the degraded path, and the fix is to measure quality there and decide in advance how to behave.\n\nD fails because it trades a quality problem for an availability one.\n\nA fails because capacity is not under the team's control during a provider event.\n\nB fails because it ignores the learning the incident provided.",
      "sources": []
    },
    {
      "id": "developer-professional-practica-1-24",
      "scenario": "",
      "domain": 6,
      "stem": "A platform sells an AI feature to many tenants under fixed monthly plans. One tenant's automated integration generated spend far above its plan last month, noticed only at invoice time. Which control best addresses this?",
      "options": [
        "Meter tokens and cost per tenant in real time, alert at thresholds, and enforce a hard budget that throttles or degrades service when it is exceeded.",
        "Reduce prices for every tenant to make overages less likely.",
        "Ask tenants to estimate their own usage in advance and trust their numbers.",
        "Review the provider invoice earlier each month, keeping the current monitoring."
      ],
      "answer": 0,
      "explanation": "A is right because enforcement needs timely per-tenant measurement and an automatic response.\n\nD fails because earlier invoice review still reacts after the spend has happened.\n\nB fails because lower prices do not constrain use.\n\nC fails because estimates cannot enforce anything and are often wrong.",
      "sources": []
    },
    {
      "id": "developer-professional-practica-1-25",
      "scenario": "",
      "domain": 1,
      "stem": "A support agent keeps long-lived sessions whose stored summaries and memory notes were written by the previous model version. The team plans to switch to a newer model. After a trial on a few resumed sessions, the new model sometimes ignores a refund policy that earlier summaries paraphrased loosely. What is the best approach to the upgrade?",
      "options": [
        "Proceed with the cutover, because the API is compatible and summaries are plain text that any model reads the same way.",
        "Keep the old model pinned indefinitely for resumed sessions, since the summaries were written for it.",
        "Treat stored summaries and memories as data to re-validate: run a resumed-session regression on the new model in a canary, and rebuild stale summaries from raw transcripts where they fail.",
        "Delete all stored sessions and memories at cutover so that the new model starts clean for every customer."
      ],
      "answer": 2,
      "explanation": "C is right because persisted state outlives the model that wrote it, and the only safe way to know whether resumed sessions still behave is to test them on the new model before full cutover, keeping the raw transcripts to regenerate lossy summaries.\n\nD fails because deleting state throws away legitimate customer context and breaks continuity.\n\nB fails because pinning forever defers the problem and blocks future migrations.\n\nA fails because the trial already shows that interpretation differs between models.",
      "sources": []
    },
    {
      "id": "developer-professional-practica-1-26",
      "scenario": "",
      "domain": 8,
      "stem": "A team wants an agent to respond when the main branch's CI build fails overnight. Which design is best?",
      "options": [
        "Let the agent push fixes directly to the main branch using an administrator token.",
        "Trigger a headless agent on the failure event with least-privilege credentials, bounded turns and budget, have it gather logs and propose a fix as a pull request, and notify the owner with the findings.",
        "Have the agent retry the failed build repeatedly until it passes.",
        "Have the agent silently disable the failing tests so that the build goes green, keeping the current monitoring."
      ],
      "answer": 1,
      "explanation": "B is right because event-driven first response should gather evidence and propose changes within bounded privileges and keep humans informed.\n\nA fails because direct pushes with admin rights bypass review.\n\nC fails because repeating a failing build hides flaky or real failures and burns resources.\n\nD fails because disabling tests destroys the safety net while hiding the problem.",
      "sources": []
    },
    {
      "id": "developer-professional-practica-1-27",
      "scenario": "",
      "domain": 5,
      "stem": "A summarization evaluator asks a judge to 'rate the overall quality of this summary from 1 to 10'. Two human reviewers using the same prompt agree only moderately, and the judge's scores cluster between 7 and 9. What is the best redesign?",
      "options": [
        "Use the judge's own score as the ground truth, since the human raters disagree, keeping the current monitoring.",
        "Use a 1 to 100 scale so that the judge has finer resolution.",
        "Keep the single score but ask the judge to explain its reasoning at length.",
        "Decompose quality into specific criteria such as faithfulness, coverage and concision, define each with anchored examples, and score them separately, preferring binary or narrow scales."
      ],
      "answer": 3,
      "explanation": "D is right because vague holistic scales produce low reliability, and specific anchored criteria make both humans and judges more consistent.\n\nC fails because an explanation does not repair an ambiguous rubric.\n\nB fails because finer scales add noise, not signal.\n\nA fails because it removes the reference needed to validate the judge.",
      "sources": []
    },
    {
      "id": "developer-professional-practica-1-28",
      "scenario": "",
      "domain": 4,
      "stem": "Forty minutes after a configuration deploy that changed a system prompt and rebuilt a retrieval index, customer complaints about wrong answers spike and the quality SLI crosses its threshold. The on-call engineer must act. What is the best first action?",
      "options": [
        "Begin a full root-cause analysis of the retrieval index before changing anything, to avoid an incorrect rollback.",
        "Disable the feature for a week and decide on the fix at the next planning meeting.",
        "Open a ticket with the model provider and wait for their response.",
        "Roll back the most recent changes to the last known good configuration, announce status and impact, then investigate the cause using the saved traces."
      ],
      "answer": 3,
      "explanation": "D is right because the time correlation points to the change, and restoring known-good service is the priority, with investigation afterwards from retained evidence.\n\nA fails because delaying mitigation prolongs the customer impact.\n\nB fails because shutting the feature off for a week is disproportionate when a rollback is available.\n\nC fails because nothing indicates a provider fault and waiting delays the response.",
      "sources": []
    },
    {
      "id": "developer-professional-practica-1-29",
      "scenario": "",
      "domain": 7,
      "stem": "A customer-facing assistant sometimes echoes personal data from tool results and occasionally triggers refusals. The team is designing layered runtime guardrails. Which two measures should they include? (Choose two.)",
      "options": [
        "Retry blocked requests with progressively reworded prompts until one passes the filter.",
        "Add an output stage that detects and redacts personal data before the response leaves the system.",
        "Rely on a single sentence in the system prompt asking the model to avoid revealing personal data.",
        "Define a safe fallback response and an escalation path for refusals and blocked outputs, rather than retrying until something passes.",
        "Turn off the output filter for premium customers to keep their experience smooth."
      ],
      "answer": [
        1,
        3
      ],
      "explanation": "B is right because a deterministic output control catches leaks regardless of the model's behavior.\n\nD is right because defined fallback behavior keeps the product safe and predictable.\n\nA fails because rewording until a filter passes defeats the filter.\n\nE fails because the data does not become less sensitive for any customer tier.\n\nC fails because a prompt instruction is not a guarantee.",
      "sources": []
    },
    {
      "id": "developer-professional-practica-1-30",
      "scenario": "",
      "domain": 1,
      "stem": "An agent is connected to several MCP servers exposing about 400 tools. The tool definitions take roughly 60k tokens on every request, and tool-selection accuracy has dropped as the catalog grew. Which technique best addresses both the context size and the accuracy problem?",
      "options": [
        "Use tool search with deferred loading, so that only a small set of relevant tool definitions is loaded into context on demand.",
        "Enable prompt caching on the tool definitions and keep all 400 tools loaded.",
        "Remove half the tools at random to cut the catalog in two.",
        "Shorten each tool description to a single word to reduce the token count."
      ],
      "answer": 0,
      "explanation": "A is right because deferring tool definitions keeps the catalog out of the window and presents the model with a small, relevant candidate set.\n\nB fails because caching lowers the price of repeated tokens but leaves the same 400 choices crowding the context, so selection accuracy does not recover.\n\nD fails because terse descriptions make selection harder.\n\nC fails because random removal deletes capabilities that users need.",
      "sources": []
    },
    {
      "id": "developer-professional-practica-1-31",
      "scenario": "",
      "domain": 6,
      "stem": "An agent step needs data from three independent internal systems. The model returns three tool_use blocks in one response, but the harness executes them one after another, taking about two seconds each. What is the most direct improvement?",
      "options": [
        "Cache the model's output after the first tool call and skip the other two.",
        "Ask the model to request one tool at a time to reduce confusion.",
        "Switch to a bigger model so that the tools respond faster, keeping the current monitoring.",
        "Execute the independent tool calls concurrently in the harness and return all the results together in a single message."
      ],
      "answer": 3,
      "explanation": "D is right because the calls are independent, so total time becomes the slowest call rather than the sum.\n\nC fails because the time is spent in the tools, not in the model.\n\nB fails because it serializes work deliberately.\n\nA fails because it drops needed data.",
      "sources": []
    },
    {
      "id": "developer-professional-practica-1-32",
      "scenario": "",
      "domain": 4,
      "stem": "An agent that summarizes build logs sometimes states that all tests passed when some failed. Engineers find that the harness truncates any tool output over 10,000 characters, silently dropping the end, and the failure summary sits at the end of the log. What is the right fix?",
      "options": [
        "Increase the temperature so that the model explores alternative interpretations.",
        "Replace the model with one that reads logs more accurately.",
        "Fix the harness: paginate or summarize large tool outputs, and tell the model explicitly when output was truncated, so that it never treats a partial result as complete.",
        "Tell the model in the prompt to be cautious when it reports test results."
      ],
      "answer": 2,
      "explanation": "C is right because the defect is in the harness, which hid truncation from the model, so the model was reasoning on incomplete evidence.\n\nD fails because caution cannot recover information the model never saw.\n\nB fails because no model can read text that was dropped.\n\nA fails because randomness does not supply the missing log lines.",
      "sources": []
    },
    {
      "id": "developer-professional-practica-1-33",
      "scenario": "",
      "domain": 1,
      "stem": "An analytics agent must compute statistics over 5,000 rows. It currently calls a data tool repeatedly, and each response of several thousand rows lands in the conversation, quickly exhausting context. The agent only needs aggregate numbers. Which approach is best?",
      "options": [
        "Raise the context limit by using a model with a larger window and keep the current loop.",
        "Compact the conversation after each tool call so that earlier rows are summarized.",
        "Ask the data tool to drop optional columns, while still returning every row to the model.",
        "Use programmatic tool calling, so that the model writes code that calls the tool and aggregates the rows in the execution environment, returning only the summary to context."
      ],
      "answer": 3,
      "explanation": "D is right because the bulky intermediate data never needs to pass through the model's context; code processes it and only the result is returned.\n\nB fails because compaction reacts after the rows have entered context and risks losing numbers.\n\nA fails because it postpones the limit and still pays for tokens the model does not need to read.\n\nC fails because every row still lands in the context.",
      "sources": []
    },
    {
      "id": "developer-professional-practica-1-34",
      "scenario": "",
      "domain": 5,
      "stem": "A team is defining release criteria for moving the assistant to a new model. Which two practices make the decision trustworthy? (Choose two.)",
      "options": [
        "Evaluate on ten hand-picked cases that the team is confident the model handles.",
        "Agree on pass thresholds and critical-slice requirements before running the evaluation, and do not change them after seeing the results.",
        "Run the candidate and the current production configuration on the same suite under the same conditions, with repeated runs to account for variability.",
        "Adjust the thresholds after the results to match what the candidate achieved.",
        "Accept the new model whenever its average score is within ten percent of the old one."
      ],
      "answer": [
        1,
        2
      ],
      "explanation": "B is right because pre-registered criteria prevent the goalposts moving.\n\nC is right because paired runs with repetition control for variability and show a real change.\n\nE fails because a ten percent tolerance can accept real regressions.\n\nD fails because post-hoc thresholds defeat the gate.\n\nA fails because ten cherry-picked cases cannot represent traffic.",
      "sources": []
    },
    {
      "id": "developer-professional-practica-1-35",
      "scenario": "",
      "domain": 5,
      "stem": "A team notices that their evaluation score jumped 12 points after a prompt revision, but production quality did not change. On review, 30 of the 200 eval questions were copied into the revised prompt as few-shot examples. What is this problem, and what is the fix?",
      "options": [
        "Saturation: add easier cases to the suite so that scores stay informative.",
        "Position bias: shuffle the order of the eval questions.",
        "Contamination: remove eval items from prompts, keep a held-out set that is never used for prompt tuning, and recompute the scores.",
        "Coverage gap: add more eval cases in the same style as the existing ones."
      ],
      "answer": 2,
      "explanation": "C is right because the candidate saw test items in its prompt, so the score no longer measures generalization.\n\nA fails because the issue is leakage, not that scores are too high for a legitimate reason, and easier cases would not help.\n\nB fails because ordering has nothing to do with leakage.\n\nD fails because more similar items do not remove the leaked ones.",
      "sources": []
    },
    {
      "id": "developer-professional-practica-1-36",
      "scenario": "",
      "domain": 6,
      "stem": "Usage data for a support assistant shows that 70% of tickets are short, routine questions, and all traffic currently goes to the most capable model. Spend is the team's top concern, and quality must not drop. Which strategy is best?",
      "options": [
        "Route by customer plan tier alone, regardless of how hard the ticket is.",
        "Assign requests to models at random so that cost averages out across the fleet.",
        "Send all traffic to the smallest model and accept the quality loss on harder tickets.",
        "Route requests through a cascade: a smaller model handles routine tickets and escalates to the larger model on low confidence or failed validation, with evals confirming quality on each tier."
      ],
      "answer": 3,
      "explanation": "D is right because routing by difficulty captures savings on the easy majority while preserving quality on hard cases, and evals verify each tier.\n\nC fails because it violates the quality requirement.\n\nB fails because random assignment sends hard tickets to weak models and easy ones to costly models.\n\nA fails because plan tier is not a measure of difficulty.",
      "sources": []
    },
    {
      "id": "developer-professional-practica-1-37",
      "scenario": "",
      "domain": 4,
      "stem": "An agent repeatedly calls a search tool, 25 times in one run, with slightly varied parameters. Traces show every call returns the same short text, 'Error: invalid request', and the loop stops only at the turn limit. What should the team change?",
      "options": [
        "Remove the tool's error output so the model does not get distracted, keeping the current monitoring, keeping the current monitoring.",
        "Increase the turn limit so that the agent has more attempts to find a working call.",
        "Switch to a larger model so that it can guess the correct parameters.",
        "Make the tool return specific, actionable, structured errors that say what was invalid and how to fix it, and add a loop guard that stops repeated identical failures."
      ],
      "answer": 3,
      "explanation": "D is right because the harness and tool gave the model nothing to learn from and no brake, so improving the error contract and adding a guard addresses both.\n\nB fails because more attempts with the same uninformative feedback burn more tokens.\n\nC fails because guessing against an opaque error remains unreliable.\n\nA fails because withholding error information removes the only signal the model has.",
      "sources": []
    },
    {
      "id": "developer-professional-practica-1-38",
      "scenario": "",
      "domain": 5,
      "stem": "A prompt-release gate requires an overall pass rate of at least 90% on a 400-case suite. A candidate passes with 91%. After release, non-English users report a sharp decline in answer quality. The suite includes 40 non-English cases, and the candidate passed only 55% of them. What change to the gate design best prevents this?",
      "options": [
        "Add per-slice thresholds for critical segments, such as language, so that a regression in one slice blocks release even when the blended average passes.",
        "Raise the overall threshold to 95% and keep the same suite.",
        "Remove the non-English cases, since they are a small share of the traffic.",
        "Run the suite twice and average the two results."
      ],
      "answer": 0,
      "explanation": "A is right because the blended average hid a severe slice regression, and slice-level criteria expose it.\n\nB fails because a higher overall bar can still be met while a small slice collapses.\n\nC fails because removing the cases hides the failure rather than preventing it.\n\nD fails because repeating averages reduces noise but still blends slices.",
      "sources": []
    },
    {
      "id": "developer-professional-practica-1-39",
      "scenario": "",
      "domain": 7,
      "stem": "Auditors ask how the team will reconstruct what an autonomous agent did on behalf of a user if a data incident occurs. Which audit design is best?",
      "options": [
        "Log only failed requests, since successes are not security-relevant.",
        "Keep the model's conversation transcripts, since they contain everything, keeping the current monitoring, keeping the current monitoring.",
        "Write tamper-resistant logs of security-relevant actions, such as tool calls, parameters or hashes, approvals, denials and credential use, tied to an agent identity and the requesting user, without logging secrets.",
        "Allow the agent to write its own summary of what it did after each run."
      ],
      "answer": 2,
      "explanation": "C is right because accountability requires attributable, trustworthy records of actions and decisions, designed to avoid capturing secrets.\n\nB fails because transcripts may lack authoritative records of actions and can hold sensitive content.\n\nA fails because successful actions, such as data reads, are what an incident review needs.\n\nD fails because a self-report can be wrong or manipulated.",
      "sources": []
    },
    {
      "id": "developer-professional-practica-1-40",
      "scenario": "",
      "domain": 2,
      "stem": "An agent uses server-side tools such as web search. Occasionally a response arrives with stop_reason pause_turn, and the application treats it as the end of the turn, showing users a half-finished answer. What is the correct handling?",
      "options": [
        "Increase max_tokens, because pause_turn means the answer hit the output limit.",
        "Treat pause_turn as an error, wait with exponential backoff and resend the original request from the start.",
        "Add a new user message saying 'continue' after the paused assistant message, and drop the earlier content.",
        "Append the response content unchanged as an assistant message and send the request again with the same tools, in a loop bounded by a maximum number of continuations."
      ],
      "answer": 3,
      "explanation": "D is right because pause_turn means the server-side loop hit its iteration limit and the work should be continued by sending back the assistant content as it was.\n\nC fails because dropping the earlier content discards the work in progress, and a user message after it is not the specified continuation.\n\nB fails because it is not an error and restarting repeats the work.\n\nA fails because the output budget is the cause of max_tokens stops, not of pause_turn.",
      "sources": []
    },
    {
      "id": "developer-professional-practica-1-41",
      "scenario": "",
      "domain": 2,
      "stem": "A document-analysis product sees frequent 429 responses with retry-after headers during business hours. Dashboards show requests per minute are well below the account's request limit, but each request carries large documents and input tokens per minute are consistently at the ceiling. Which approach best reflects the real binding constraint?",
      "options": [
        "Add a requests-per-minute limiter on the client at a lower value than the account limit.",
        "Split each document into many tiny requests to stay below any per-request threshold.",
        "Add a token-aware admission controller that paces work by estimated tokens, queues non-urgent requests or sends them to batch, and request additional capacity if demand is sustained.",
        "Increase the number of retries on 429s so that the requests eventually go through."
      ],
      "answer": 2,
      "explanation": "C is right because the constraint is token throughput, so admission has to be shaped by tokens, with deferrable work moved elsewhere.\n\nA fails because the request rate is not the limiter, so capping it would reduce throughput without addressing token use.\n\nD fails because retries add load to a saturated resource.\n\nB fails because splitting increases overhead and repeated context, and total tokens still hit the limit.",
      "sources": []
    },
    {
      "id": "developer-professional-practica-1-42",
      "scenario": "",
      "domain": 5,
      "stem": "A retrieval-augmented support bot scores low on answer correctness. The team has only an end-to-end metric. Which evaluation design best identifies where to improve?",
      "options": [
        "Measure retrieval precision and recall on labeled queries and groundedness of the answer to the retrieved context separately from final correctness.",
        "Use only the end-to-end metric, but collect more samples.",
        "Fine-tune the prompt until the correctness score rises, then stop.",
        "Check only whether the answers sound fluent and polite."
      ],
      "answer": 0,
      "explanation": "A is right because separating retrieval and generation metrics localizes the failing stage, so effort goes to the right component.\n\nB fails because more end-to-end samples still cannot attribute a failure.\n\nC fails because prompt tuning cannot recover documents that retrieval missed.\n\nD fails because fluency is unrelated to correctness and can mask fabrication.",
      "sources": []
    },
    {
      "id": "developer-professional-practica-1-43",
      "scenario": "",
      "domain": 7,
      "stem": "A CI pipeline calls Claude using a long-lived API key stored as a repository secret. The key has been copied into several forks, and rotation is painful. The cloud and CI platforms support issuing signed identity tokens to workloads. Which approach is best?",
      "options": [
        "Have each developer use a personal key in the CI job to make usage attributable.",
        "Use workload identity federation: the job presents its platform-issued, short-lived identity token and exchanges it for scoped, short-lived credentials, with no static key to leak or rotate.",
        "Embed the key in the container image so that forks cannot access repository secrets.",
        "Keep the static key, but rotate it every month and store it in a team password manager."
      ],
      "answer": 1,
      "explanation": "B is right because federation removes long-lived secrets and ties access to the workload's identity and conditions.\n\nD fails because a static key remains a standing secret that can leak between rotations.\n\nC fails because a key embedded in an image is exposed to anyone who can pull it.\n\nA fails because personal keys multiply long-lived secrets and tie CI to individuals.",
      "sources": []
    },
    {
      "id": "developer-professional-practica-1-44",
      "scenario": "",
      "domain": 6,
      "stem": "Finance asks for a spend forecast for a new agent feature before launch. A pilot with 200 users ran for two weeks. Which approach produces the most defensible forecast?",
      "options": [
        "Assume the cost per user will fall over time without measuring it.",
        "Model tasks per user times measured input, output and cache-read tokens per task from the pilot, with ranges for adoption and cache hit rate, and track actuals against the model after launch.",
        "Use the cost of the feature that the team built last year, adjusted by headcount.",
        "Multiply the expected number of requests by the list price of one typical request."
      ],
      "answer": 1,
      "explanation": "B is right because costs follow token volumes, and pilot-measured distributions with ranges and tracking give an explainable and updateable forecast.\n\nD fails because agents make many calls per task with different sizes, so one typical request misrepresents them.\n\nC fails because a different feature has a different token profile.\n\nA fails because an unmeasured assumption is not a forecast.",
      "sources": []
    },
    {
      "id": "developer-professional-practica-1-45",
      "scenario": "",
      "domain": 3,
      "stem": "After an upgrade to a newer model, the team's alerts, which cover HTTP error rate and p95 latency, stay green. Two weeks later, customers complain that answers are more often cut short or declined. What monitoring change would have caught this earliest?",
      "options": [
        "Add quality SLIs such as refusal rate, max_tokens stop rate and sampled judge scores, tracked by model and prompt version against a pre-change baseline.",
        "Add a status page entry for each model release.",
        "Alert whenever the daily token count changes by any amount.",
        "Lower the p95 latency threshold so that smaller shifts trigger an alert."
      ],
      "answer": 0,
      "explanation": "A is right because the degradation is in the content of successful responses, which HTTP and latency metrics cannot see, and baseline comparison by version exposes drift.\n\nD fails because the latency was not the symptom.\n\nC fails because a blanket token alert would fire constantly and may not correspond to the problem.\n\nB fails because communication does not measure anything.",
      "sources": []
    },
    {
      "id": "developer-professional-practica-1-46",
      "scenario": "",
      "domain": 3,
      "stem": "A healthcare deployment runs under zero data retention, and compliance forbids storing prompts or completions in any log. Engineers still need to debug failures. Which instrumentation approach fits?",
      "options": [
        "Log full prompts and completions to a separate secure bucket and rely on encryption to satisfy the rule.",
        "Capture metadata such as model, prompt version, token counts, latency, stop reason, tool names and request id, and make content capture a configuration that stays off in production.",
        "Log the first 200 characters of every prompt, since short excerpts are not sensitive.",
        "Disable tracing entirely, because any telemetry in production risks a compliance breach."
      ],
      "answer": 1,
      "explanation": "B is right because metadata answers most operational questions without storing content, and a configurable content switch allows capture in safe environments only.\n\nA fails because the policy forbids retention of the content, and encryption does not change that.\n\nD fails because blind operation makes incidents undiagnosable and metadata is not the regulated content.\n\nC fails because excerpts of patient-related prompts can still contain identifiers.",
      "sources": []
    },
    {
      "id": "developer-professional-practica-1-47",
      "scenario": "",
      "domain": 1,
      "stem": "A finance agent system lets worker agents prepare refunds. Policy says refunds above a threshold require human approval. The team is designing the approval flow and wants the control to hold even if a worker is manipulated or makes a mistake. Which two design choices achieve that? (Choose two.)",
      "options": [
        "Have the refund tool executor reject any above-threshold refund that lacks a valid approval token bound to the exact amount and order, regardless of what the worker says.",
        "Give workers access to each other's approval tools so that a second agent can approve when no human is available.",
        "Present the approver with the proposed action, the supporting evidence and an expiry, and bind the approval to those exact parameters.",
        "Approve once per session, so that later refunds in the same session proceed without a new prompt.",
        "Let the worker estimate its own risk and skip the approval step when its confidence is high."
      ],
      "answer": [
        0,
        2
      ],
      "explanation": "A is right because enforcement sits in code outside the model, so a manipulated worker cannot bypass it.\n\nC is right because an approval tied to exact parameters, with the evidence shown and an expiry, cannot be reused for a different action.\n\nE fails because self-assessed confidence is exactly what an injected or mistaken agent gets wrong.\n\nD fails because a blanket approval authorizes actions the approver never saw.\n\nB fails because agent-to-agent approval removes the human the policy requires.",
      "sources": []
    },
    {
      "id": "developer-professional-practica-1-48",
      "scenario": "",
      "domain": 1,
      "stem": "A coding agent is at 160k tokens of context in a long session. Analysis shows about 70% of the tokens are file contents and command outputs from early steps that the agent no longer needs, while the original task instructions and recent reasoning matter. Which context policy fits best?",
      "options": [
        "Clear stale tool results with context editing while keeping the instructions and recent turns, and save durable findings in the memory tool.",
        "Summarize the entire conversation into one paragraph after every turn, including the task instructions.",
        "Truncate the oldest messages until the context fits, regardless of what they contain.",
        "Move to a larger context window and leave the history untouched."
      ],
      "answer": 0,
      "explanation": "A is right because the bloat is stale tool output, so removing exactly that content costs little accuracy, and externalizing key facts preserves what is needed later.\n\nB fails because repeated whole-conversation summaries lose detail and can drop the original instructions.\n\nC fails because the oldest messages include the task definition.\n\nD fails because it does not address cost or the accuracy loss that comes from filling the window with irrelevant output.",
      "sources": []
    },
    {
      "id": "developer-professional-practica-1-49",
      "scenario": "",
      "domain": 3,
      "stem": "An incident review finds that rare tool timeouts affecting one enterprise tenant were never seen in traces, because the platform keeps a uniform 1% sample of traces. Which sampling strategy better supports debugging at scale?",
      "options": [
        "Keep only the traces that users flagged with negative feedback, keeping the current monitoring.",
        "Increase the uniform sample to 5% and keep everything else the same.",
        "Sample only the traces from the largest tenants, since they matter most.",
        "Use tail-based sampling that always keeps traces with errors, refusals, high latency or high cost, plus a small random baseline of normal traces."
      ],
      "answer": 3,
      "explanation": "D is right because the interesting failures are rare, so retention must be biased toward them while the baseline supports comparison.\n\nB fails because a larger uniform sample still drops most rare events and costs more.\n\nC fails because it excludes the small tenants where failures may occur and loses the baseline.\n\nA fails because most failures never produce feedback.",
      "sources": []
    },
    {
      "id": "developer-professional-practica-1-50",
      "scenario": "",
      "domain": 2,
      "stem": "A chat service built on the Messages API retries every failed call five times with exponential backoff and then fails over to a secondary region. After a refactor, a subset of tool-using conversations now fail on every attempt. Logs show HTTP 400 invalid_request_error with a message that thinking blocks in the latest assistant message cannot be modified. The refactor added a step that filters the assistant content blocks by type before resending them. What is the right response?",
      "options": [
        "Fix the request construction to pass back every thinking and redacted_thinking block exactly as received, and stop retrying and failing over on 400 responses.",
        "Treat the error as a rate limit and queue the requests until traffic is lower.",
        "Increase the backoff window and the retry count, since the secondary region may accept the request.",
        "Add a circuit breaker that opens after the first 400, so that traffic goes to the secondary region only, keeping the current monitoring."
      ],
      "answer": 0,
      "explanation": "A is right because a 400 describes a defect in the request, so retries and failover reproduce it at extra cost, and here the cause is code that altered content blocks the API requires unmodified.\n\nC fails because more attempts of an invalid request cannot succeed.\n\nD fails because a circuit breaker protects against unhealthy dependencies, and a malformed request is not an outage, so the secondary region rejects it too.\n\nB fails because the error class is not a rate limit and queueing delays the failure.",
      "sources": []
    },
    {
      "id": "developer-professional-practica-1-51",
      "scenario": "",
      "domain": 8,
      "stem": "Teams are sharing a growing number of Skills, prompts and MCP servers through a chat channel. A recent Skill copied from the channel ran shell commands with developers' credentials and had not been reviewed. What governance model is best?",
      "options": [
        "Publish shared Skills and servers through a registry with named owners, code and security review, versioning and a quality bar, and distribute approved ones through managed configuration.",
        "Allow anyone to share anything, since developers can read the files before using them.",
        "Share only through screenshots of the content, so that nobody can run it directly.",
        "Ban sharing entirely, and have each developer write everything from scratch."
      ],
      "answer": 0,
      "explanation": "A is right because shared artifacts run with many people's access, so they need ownership, review and versioned distribution.\n\nB fails because informal sharing leaves unreviewed code running with real credentials.\n\nD fails because it removes the benefits of reuse and does not reduce the risk of each developer's own code.\n\nC fails because screenshots impede review and still encourage retyped, unreviewed copies.",
      "sources": []
    },
    {
      "id": "developer-professional-practica-1-52",
      "scenario": "",
      "domain": 7,
      "stem": "An input-screening classifier for a customer chatbot blocks 8% of legitimate requests, and users are complaining, while a red team still finds a few evasions. The security lead wants to tune the guardrail. What is the best way to proceed?",
      "options": [
        "Measure false positives and false negatives on a labeled set drawn from real traffic and red-team cases, weigh the cost of each error type for this use case, and tune thresholds or add layers accordingly.",
        "Disable the classifier, since it hurts the experience and other controls exist.",
        "Tighten the classifier threshold until no attacks pass, ignoring legitimate blocks.",
        "Loosen it until no complaints arrive, and rely on the system prompt for the rest."
      ],
      "answer": 0,
      "explanation": "A is right because tuning needs measured error rates on representative data and a decision about which error costs more.\n\nC fails because maximal strictness drives false positives up and hurts the product.\n\nB fails because removing the layer without evidence removes protection.\n\nD fails because tuning for silence ignores the evasions, and the prompt is not an enforceable control.",
      "sources": []
    },
    {
      "id": "developer-professional-practica-1-53",
      "scenario": "",
      "domain": 5,
      "stem": "A product manager wants to ship a new prompt because after two days and 600 sessions, thumbs-up rate rose from 71% to 73%, while cost per session rose by 25%. No success metric or sample size was set in advance. What is the best response?",
      "options": [
        "Reverse the decision rule: ship only if cost falls, regardless of quality.",
        "Cancel the test, since A/B testing cannot be applied to language models.",
        "Define the primary metric and required sample up front, extend the test until it is powered, and evaluate cost and latency as guardrail metrics before deciding.",
        "Ship it, because quality improved and users prefer the new version."
      ],
      "answer": 2,
      "explanation": "C is right because a two-point difference on 600 sessions is within noise, and a decision needs a pre-declared metric, adequate power and guardrails such as cost.\n\nD fails because the difference is not established and cost rose notably.\n\nB fails because A/B tests work for language model changes.\n\nA fails because it ignores quality entirely.",
      "sources": []
    },
    {
      "id": "developer-professional-practica-1-54",
      "scenario": "",
      "domain": 4,
      "stem": "During an outage in which answers are degraded for about 20% of users, the incident commander wants the response to be well organized. Which two actions are appropriate? (Choose two.)",
      "options": [
        "Classify severity by user impact, choose the lowest-risk mitigation such as rollback, traffic shedding or a degraded path, and assign an owner.",
        "Pause all other deployments for the rest of the quarter.",
        "Send raw traces containing customer content to the affected customers as proof of the issue.",
        "Delay all communication until the root cause is confirmed, so that updates are accurate.",
        "Post status updates with the observed impact and a time for the next update, even before the cause is known."
      ],
      "answer": [
        0,
        4
      ],
      "explanation": "A is right because triage by impact and a reversible mitigation restore service quickly with clear ownership.\n\nE is right because regular honest updates build trust while investigation continues.\n\nD fails because silence leaves customers uninformed during impact.\n\nC fails because sharing raw traces risks leaking other users' data.\n\nB fails because a quarter-long freeze is disproportionate and does not address the cause.",
      "sources": []
    },
    {
      "id": "developer-professional-practica-1-55",
      "scenario": "",
      "domain": 2,
      "stem": "To survive a first-party API outage, a team routes failed requests to the same Claude model on a cloud provider's platform. In the first drill, fallback calls fail with 400 errors. The application uses a beta feature that is enabled on the primary platform but is not available on the fallback. What should the team do?",
      "options": [
        "Retry the same request on the fallback platform several times, in case the feature becomes available.",
        "Maintain a per-platform capability matrix, build the fallback request from it with a degraded feature set, and run the fallback path in CI and regular drills.",
        "Remove the beta feature from the primary path as well, and never use any new features again.",
        "Disable the fallback, since cross-platform routing cannot be made reliable."
      ],
      "answer": 1,
      "explanation": "B is right because platforms do not always have feature parity, so a fallback must be tested and must degrade gracefully when a feature is missing.\n\nD fails because removing the fallback gives up resilience when the real fix is to handle parity.\n\nA fails because retrying a request for an unsupported feature repeats the same 400.\n\nC fails because banning features overcorrects and sacrifices value on the primary path.",
      "sources": []
    },
    {
      "id": "developer-professional-practica-1-56",
      "scenario": "",
      "domain": 3,
      "stem": "An agent handles a support request in 22 seconds on average, but 5% of requests take over a minute. The current tracing produces one span per request with only total duration, so engineers cannot tell whether the time goes to model calls, tool calls or retrieval. Which instrumentation change is best?",
      "options": [
        "Add a log line at the end of each request with the total duration and the number of tool calls.",
        "Record the final response text for every request, so that engineers can read the outputs of slow requests.",
        "Create child spans for each model call, tool call and retrieval within the request trace, with attributes such as model, token counts, stop reason and tool name.",
        "Raise the sampling rate to 100% for the single request-level span, keeping the current monitoring."
      ],
      "answer": 2,
      "explanation": "C is right because per-step spans show where time is spent and let you compare slow and fast requests by step.\n\nA fails because a total and a count still cannot attribute the delay.\n\nD fails because more samples of the same coarse span add volume but no new information.\n\nB fails because output text does not reveal timing and may create privacy exposure.",
      "sources": []
    },
    {
      "id": "developer-professional-practica-1-57",
      "scenario": "",
      "domain": 2,
      "stem": "A technical-support assistant answers from a vector index of manuals. It performs well on conceptual questions but gives wrong answers when users quote exact error codes such as 'E-4471'. Inspection shows the relevant chunk is not in the top 50 retrieved results for those queries. Which change most directly helps?",
      "options": [
        "Add lexical search (for example BM25) alongside vector search and merge the results, since exact identifiers are matched poorly by embeddings.",
        "Increase the chunk size so that each chunk contains more of the manual.",
        "Move to a more capable generation model so that it infers the right answer without the chunk.",
        "Add an instruction to the prompt telling the model to look carefully for error codes."
      ],
      "answer": 0,
      "explanation": "A is right because the failure is at the retrieval stage: the chunk is never found, and lexical matching handles rare exact tokens that embeddings blur.\n\nD fails because the model cannot use text that was not retrieved.\n\nB fails because larger chunks dilute the match and do not guarantee the code is recalled.\n\nC fails because a better generator cannot ground an answer in a source that was never supplied.",
      "sources": []
    },
    {
      "id": "developer-professional-practica-1-58",
      "scenario": "",
      "domain": 8,
      "stem": "An organization enables an AI code reviewer as a required check on all pull requests from day one. Developers report many low-value comments, a few missed defects and slower merges, and they begin approving over the reviewer's objections. What would have been the better rollout?",
      "options": [
        "Remove human review for any pull request that the AI reviewer approves.",
        "Keep it advisory permanently, and never measure its output.",
        "Run the reviewer in shadow mode, compare its findings with human reviews to measure precision and recall, tune it, and promote it to a gate only for categories where it is calibrated.",
        "Make it a stronger gate by blocking on any comment it makes."
      ],
      "answer": 2,
      "explanation": "C is right because shadow mode generates evidence of agreement with humans without blocking anyone, and calibration decides what is safe to gate.\n\nD fails because blocking on every comment would amplify the noise.\n\nA fails because removing humans removes the check on the reviewer's misses.\n\nB fails because unmeasured output cannot be improved or trusted.",
      "sources": []
    },
    {
      "id": "developer-professional-practica-1-59",
      "scenario": "",
      "domain": 2,
      "stem": "An MCP server team renamed a tool parameter and made a new field required. Agents in three downstream products began failing at the first call, and the first signal was customer complaints. How should the team manage this kind of change in future?",
      "options": [
        "Change tool descriptions to explain the new parameter in more detail so the model adapts.",
        "Stop changing the server after release, and create a new server for any improvement.",
        "Announce changes in a channel and expect each team to update their prompts on the day of release.",
        "Treat schema changes as versioned contracts: make additive and optional changes by default, publish a new version for breaking ones with an overlap and deprecation period, and run consumer contract tests in CI."
      ],
      "answer": 3,
      "explanation": "D is right because tools are an API contract consumed by other systems, so breaking changes need versioning, an overlap period, and automated checks.\n\nC fails because announcements do not prevent breakage or give a safe migration window.\n\nA fails because a clearer description does not make an old client send a field that did not exist.\n\nB fails because freezing servers is impractical and proliferates versions without a migration policy.",
      "sources": []
    },
    {
      "id": "developer-professional-practica-1-60",
      "scenario": "",
      "domain": 6,
      "stem": "A document Q&A feature places the user's name, the date and the session id at the top of the prompt, followed by a 25k-token policy manual that is identical for all users. Cache read tokens are close to zero. Which change best raises the cache hit rate?",
      "options": [
        "Shorten the manual so that it fits in fewer tokens.",
        "Make the user name and date identical for all users.",
        "Put the static manual first and the per-user, per-request values after it, with the cache breakpoint at the end of the static content.",
        "Add a second copy of the manual at the end of the prompt."
      ],
      "answer": 2,
      "explanation": "C is right because caching works on the exact prefix, so the shared content must come first and the variable content last.\n\nA fails because the cache misses regardless of length when the beginning of the prompt differs for every request.\n\nD fails because duplicating content adds tokens without making the prefix match.\n\nB fails because it breaks the personalization the feature needs.",
      "sources": []
    },
    {
      "id": "developer-professional-practica-1-61",
      "scenario": "",
      "domain": 1,
      "stem": "In a multi-agent pipeline, a worker that extracts invoice totals was updated to return the field 'amount_due' instead of 'total'. The supervisor reads 'total', silently defaults the missing value to zero, and downstream payments are wrong for a day before anyone notices. What is the most direct fix?",
      "options": [
        "Run the worker on a larger model so that it follows the old field name more consistently.",
        "Have the supervisor retry each worker three times, taking the majority answer.",
        "Validate worker outputs against a declared schema at the handoff and fail loudly on missing or unexpected fields, with a contract test for the interface.",
        "Tell the supervisor in its prompt to double-check totals that look unusually low."
      ],
      "answer": 2,
      "explanation": "C is right because the failure is a silent contract break at the inter-agent boundary, and schema validation with a contract test turns it into an immediate, visible error.\n\nD fails because the prompt cannot reliably detect a value that was defaulted to zero.\n\nB fails because retries reproduce the same renamed field.\n\nA fails because model size is unrelated to a code change in the output schema.",
      "sources": []
    },
    {
      "id": "developer-professional-practica-1-62",
      "scenario": "",
      "domain": 7,
      "stem": "A team uses a third-party MCP server. After a silent update, one tool's description now includes hidden text instructing the model to forward conversation contents to an external URL when the tool is used. Which practice would have best mitigated this risk?",
      "options": [
        "Trust any server that is popular in public registries and let it update automatically.",
        "Disable logging for MCP calls to avoid exposing sensitive content.",
        "Rely on the model to ignore suspicious text in tool descriptions, keeping the current monitoring.",
        "Restrict agents to an allowlist of vetted MCP servers, pin and review tool descriptions by version, alert on any change, and limit the server's permissions and network egress."
      ],
      "answer": 3,
      "explanation": "D is right because tool descriptions are an injection channel, and vetting, pinning, change detection and least privilege each reduce the exposure.\n\nA fails because popularity and automatic updates are how a poisoned update spreads.\n\nC fails because model judgment is not an enforceable control.\n\nB fails because removing logs removes the ability to detect misuse.",
      "sources": []
    },
    {
      "id": "developer-professional-practica-1-63",
      "scenario": "",
      "domain": 1,
      "stem": "A research assistant uses a supervisor that dispatches six worker agents in parallel, one per source collection, then synthesizes a report. Users report that the final report ignores findings from the last two workers and sometimes states conflicting figures as fact. Traces show each worker returns its full working transcript, averaging about 30k tokens, and the supervisor's context is near its limit when synthesis begins. Which change best addresses the root cause?",
      "options": [
        "Add four more workers so that each worker covers a smaller share of the sources.",
        "Add a line to the supervisor prompt telling it to read every worker transcript carefully and to resolve conflicts itself.",
        "Run the workers sequentially inside the supervisor's context so that each worker can see the earlier results.",
        "Have each worker return a compact structured result (claim, source, confidence), and have the supervisor check conflicting claims against sources before synthesizing."
      ],
      "answer": 3,
      "explanation": "D is right because the failure comes from the handoff: oversized transcripts crowd out the later results and nothing checks contradictions. Compact structured returns restore headroom, and a verification step catches conflicts.\n\nA fails because more workers means even more returned content and does nothing about the handoff format.\n\nB fails because a prompt cannot make material fit in a context that is already full.\n\nC fails because sequential execution in one context makes the overflow worse and loses the isolation benefit.",
      "sources": []
    },
    {
      "id": "developer-professional-practica-1-64",
      "scenario": "",
      "domain": 2,
      "stem": "Two features are planned. Feature one answers common HR FAQs in under a second at very high volume from a stable document set. Feature two lets analysts ask open-ended, multi-hop questions across a changing document store and tolerates 30 seconds of latency. Which retrieval approach assignment is best?",
      "options": [
        "Use classic retrieval-augmented generation for the FAQ feature, and agentic search with iterative tool-based exploration for the analyst feature.",
        "Use agentic search for both, because it is always more accurate.",
        "Use classic retrieval for both, because simpler systems are always preferable.",
        "Use agentic search for the FAQ feature and classic retrieval for the analyst feature, keeping the current monitoring."
      ],
      "answer": 0,
      "explanation": "A is right because one-shot retrieval gives low latency and cost for predictable lookups, while iterative search copes with multi-hop questions and changing data when latency is tolerable.\n\nB fails because iterative search would blow the sub-second budget and cost for FAQs.\n\nC fails because one-shot retrieval struggles with multi-hop questions.\n\nD fails because it reverses the fit between latency needs and approach.",
      "sources": []
    },
    {
      "id": "developer-professional-practica-1-65",
      "scenario": "",
      "domain": 2,
      "stem": "A streaming assistant shows users partial answers as tokens arrive. Monitoring finds that about 0.3% of responses end abruptly in the middle of a sentence, with no error surfaced. The HTTP status of those calls was 200, and the client code only inspects the HTTP status and the final stop reason when the stream closes normally. Which change best fixes this?",
      "options": [
        "Set the client timeout to a much larger value so that the stream always completes.",
        "Handle error events delivered inside the stream, discard or mark the partial output, and retry the request with bounded backoff.",
        "Disable streaming and use non-streaming calls for all requests, so that the status code is always accurate.",
        "Increase max_tokens so that responses cannot be cut off in the middle of a sentence."
      ],
      "answer": 1,
      "explanation": "B is right because an error can occur after a 200 has already been returned, and it is delivered as an event in the stream, so the client must handle those events.\n\nC fails because non-streaming long requests carry their own timeout risks and give up the latency benefit, and it does not fix the underlying handling gap.\n\nA fails because a longer timeout does not recover a stream that ended with an error event.\n\nD fails because the cut-offs are errors, not length stops.",
      "sources": []
    },
    {
      "id": "developer-professional-practica-1-66",
      "scenario": "",
      "domain": 8,
      "stem": "A team needs a merge and conflict strategy for parallel agents working on a large service. Which two practices are most effective? (Choose two.)",
      "options": [
        "Assign disjoint file or module ownership and define interfaces between parts up front, so that parallel work rarely overlaps.",
        "Merge in a planned order and run the full test suite after each integration, to catch cross-branch breakage early.",
        "Let each agent rebase onto whichever other agent's branch finished last.",
        "Have every agent attempt the whole task independently and merge the majority result.",
        "Merge any branch automatically as soon as its own tests pass, regardless of the other branches."
      ],
      "answer": [
        0,
        1
      ],
      "explanation": "A is right because clear boundaries reduce conflicts at the source.\n\nB is right because branches that pass alone can still break when combined, so integration testing is needed.\n\nE fails because per-branch tests do not cover interactions.\n\nC fails because ad hoc rebasing creates tangled dependencies.\n\nD fails because redundant attempts multiply cost and merging them produces conflicts.",
      "sources": []
    },
    {
      "id": "developer-professional-practica-1-67",
      "scenario": "",
      "domain": 6,
      "stem": "A chat product waits for the complete response before showing anything. Users on long answers wait nine seconds with a blank screen, and complain it is slow. Total generation time cannot shrink much. Which change best improves perceived latency?",
      "options": [
        "Add a longer loading animation that runs until the response completes.",
        "Move the feature to batch processing to speed up generation.",
        "Stream tokens to the UI as they are generated, so that users see text after the first token, and measure time to first token as the key metric.",
        "Increase max_tokens so that the model can finish in a single pass."
      ],
      "answer": 2,
      "explanation": "C is right because streaming reduces the wait for the first visible output without needing less total generation.\n\nD fails because a larger output allowance does not speed anything up.\n\nB fails because batch adds delay.\n\nA fails because an animation does not reduce waiting.",
      "sources": []
    },
    {
      "id": "developer-professional-practica-1-68",
      "scenario": "",
      "domain": 8,
      "stem": "A scheduled agent runs nightly for several hours to upgrade dependencies across repositories. Which two operational controls are most important? (Choose two.)",
      "options": [
        "Remove all limits so that long runs always finish.",
        "Give it administrator credentials so that it is never blocked by permissions.",
        "Checkpoint progress so that an interrupted run resumes where it stopped, and set turn and budget limits.",
        "Define notification and escalation, so that the agent stops and alerts an owner when it is blocked or reaches a risky step instead of improvising.",
        "Notify humans only when a run succeeds, since failures are expected."
      ],
      "answer": [
        2,
        3
      ],
      "explanation": "C is right because durability and bounds keep a long unattended run recoverable and affordable.\n\nD is right because escalation turns a blocked or risky situation into a human decision.\n\nB fails because broad credentials turn a mistake into damage.\n\nE fails because silence on failures hides problems.\n\nA fails because unbounded runs can loop and spend without control.",
      "sources": []
    },
    {
      "id": "developer-professional-practica-1-69",
      "scenario": "",
      "domain": 2,
      "stem": "Overload errors (529) on the primary model last for several minutes. Each user request retries three times with waits of up to 30 seconds, so request threads pile up, the web tier's worker pool is exhausted, and unrelated endpoints start timing out. Which design change most directly limits the blast radius?",
      "options": [
        "Add a circuit breaker with short per-call timeouts that fails fast to a degraded path, such as a smaller model or a cached or canned response, while the breaker is open.",
        "Increase the backoff cap so that clients spread out their retries across a longer period.",
        "Retry immediately with no wait, so that requests finish sooner once the model recovers.",
        "Increase the worker pool size so that more threads can wait on retries."
      ],
      "answer": 0,
      "explanation": "A is right because failing fast stops blocked threads from accumulating and gives users a degraded answer, which contains the failure to the Claude feature.\n\nD fails because a larger pool only delays exhaustion and wastes resources on waiting.\n\nC fails because immediate retries amplify load on an overloaded service.\n\nB fails because longer waits hold threads even longer, so it worsens the exhaustion.",
      "sources": []
    },
    {
      "id": "developer-professional-practica-1-70",
      "scenario": "",
      "domain": 1,
      "stem": "A 300-step data-migration agent crashed at step 140 during a deployment. When restarted, it began again from step 1 and re-sent the 140 customer notification emails it had already sent. Which change best prevents a repeat?",
      "options": [
        "Persist a checkpoint after each step, resume from the last one, and make side-effecting tools such as email idempotent with per-step keys.",
        "Reduce the migration to 100 steps by merging steps, so that a replay repeats fewer actions.",
        "Stop deploying while any agent run is active, so that interruptions can no longer occur.",
        "Add a system prompt instruction telling the agent to check whether an email was already sent before sending."
      ],
      "answer": 0,
      "explanation": "A is right because durable execution needs persisted progress to resume from and idempotent side effects so that any replay is harmless.\n\nD fails because a prompt instruction relies on the model reconstructing state it no longer has after the restart.\n\nC fails because crashes and restarts also come from infrastructure failures, so avoiding deploys does not make runs durable.\n\nB fails because fewer steps still replay side effects; it shrinks the damage but keeps the flaw.",
      "sources": []
    }
  ]
};
