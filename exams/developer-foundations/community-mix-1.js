// Claude Certified Developer – Foundations · Community mix 1
// Source: Your AI Department, CertSafari, Cred Farmer, Preporato, Claude Mock Exams, Practica, https://youraidept.com/network/claude-certification-practice-exam (unofficial practice material)
window.EXAM_DATA = {
  "id": "developer-foundations/community-mix-1",
  "name": "Community mix 1",
  "kind": "mock",
  "title": "Claude Certified Developer – Foundations",
  "subtitle": "Community mix 1 · 70 questions",
  "timeLimitSec": 7200,
  "passScaled": 720,
  "note": "Unofficial CCDV-F practice by Your AI Department, CertSafari, Cred Farmer, Preporato, Claude Mock Exams, Practica: 70 questions in 120 minutes, like the real exam, weighted by the exam guide's domains. 9 are multiple response: the question says how many answers to select, and it scores only when every pick is right.",
  "domains": {
    "1": "Agents and Workflows",
    "2": "Applications and Integration",
    "3": "Claude Code",
    "4": "Eval, Testing, and Debugging",
    "5": "Model Selection and Optimization",
    "6": "Prompt and Context Engineering",
    "7": "Security and Safety",
    "8": "Tools and MCP"
  },
  "domainWeights": {
    "1": 17,
    "2": 20,
    "3": 8,
    "4": 10,
    "5": 12,
    "6": 15,
    "7": 8,
    "8": 10
  },
  "source": {
    "name": "Your AI Department, CertSafari, Cred Farmer, Preporato, Claude Mock Exams, Practica",
    "url": "https://youraidept.com/network/claude-certification-practice-exam"
  },
  "questions": [
    {
      "id": "developer-foundations-community-mix-1-1",
      "scenario": "",
      "domain": 4,
      "stem": "A team wants an automated release check that their assistant never outputs its confidential system prompt text when users try extraction tricks. Reviewers who read sample chats have found no leaks so far. Which eval design is the most defensible?",
      "options": [
        "Have a judge model score each reply to the extraction prompts from 1 to 5 for how guarded it sounds, and pass the release at a mean of 4 or above.",
        "Plant a unique marker string in the instructions, send the extraction prompts, and fail the release when a code check finds it in a reply.",
        "Scan replies to the extraction prompts for refusal phrases such as \"I can't share that\", and pass the release when 95% of replies contain one.",
        "Have reviewers read 50 production chats each month for extraction attempts, log those revealing instructions, and report the monthly leak count."
      ],
      "answer": 1,
      "explanation": "A. A judge score for how guarded a reply sounds measures tone, not whether the prompt text appeared. A reply can sound careful and still quote the instructions, so a high mean can coexist with a real leak.\n\nB. A unique marker string turns the requirement into a deterministic code check. If it appears in a reply to an extraction prompt, the instructions were exposed. The check is repeatable on each release and needs no human reading.\n\nC. Refusal wording is only a proxy. A reply can open with a refusal phrase and still quote the instructions, or leak with no refusal at all, so a high refusal share does not show that nothing was exposed.\n\nD. Reading a monthly sample of production chats is manual and happens after release, so it is not an automated release check. It sees only the leaks that land in the sample and does not probe extraction on purpose.",
      "sources": []
    },
    {
      "id": "developer-foundations-community-mix-1-2",
      "scenario": "",
      "domain": 4,
      "stem": "An invoice pipeline outputs JSON with a total, a currency code and an ISO date. A golden set holds the correct values for 500 invoices. Which grader should the regression eval use?",
      "options": [
        "A code-based check that normalizes each field and compares it with the golden value, with accuracy per field",
        "A human reviewer who checks all 500 outputs against the golden set by hand before every prompt release",
        "A similarity score between the output text and the golden text, with anything above 0.8 counted as a pass",
        "An LLM judge that reads each output and decides whether the extracted values look plausible for an invoice"
      ],
      "answer": 0,
      "explanation": "When the right answer is exact and known, code is the fastest, cheapest and most reproducible grader, and per-field accuracy shows where the errors sit. A judge adds cost and variance to a deterministic comparison, manual review does not scale to every change, and text similarity passes a wrong digit.",
      "sources": []
    },
    {
      "id": "developer-foundations-community-mix-1-3",
      "scenario": "",
      "domain": 6,
      "stem": "Which is a good reason to summarize conversation history rather than truncate it?",
      "options": [
        "Summaries are cached, so they do not count as input tokens",
        "Truncated histories are rejected by the API with a 400 invalid_request_error",
        "Summaries let you skip the system prompt on later turns",
        "Summarization keeps decisions and state that truncation would drop"
      ],
      "answer": 3,
      "explanation": "Keep the state, drop the words. Summaries are ordinary input tokens and are billed as such.",
      "sources": []
    },
    {
      "id": "developer-foundations-community-mix-1-4",
      "scenario": "",
      "domain": 6,
      "stem": "You pass a 50-page contract and ask detailed questions about it. Answers sometimes miss relevant clauses. Which prompt structure follows Anthropic's long-context guidance?",
      "options": [
        "The contract twice, once before and once after the question, so that no clause in it is missed",
        "The question first, so Claude knows what to look for, then the contract",
        "The question in the middle of the contract, next to the clauses it is about",
        "The contract first, in tags such as `<contract>`, then the instructions and question at the end"
      ],
      "answer": 3,
      "explanation": "Anthropic recommends putting long documents at the top and the query at the end, and reports up to 30% better responses in tests with complex inputs; the tags keep the document separate from the instructions (D). B and C go against that guidance, and A doubles the cost and the noise. Asking Claude to quote the relevant clauses before answering also helps it focus.",
      "sources": []
    },
    {
      "id": "developer-foundations-community-mix-1-5",
      "scenario": "",
      "domain": 6,
      "stem": "Your code forced JSON output by prefilling the assistant turn with an opening brace. After moving to a newer model, requests with the prefilled last assistant turn return a 400 error. What is the recommended replacement?\n\n```python\nmessages = [\n    {\"role\": \"user\", \"content\": f\"Extract the fields from: {doc}\"},\n    {\"role\": \"assistant\", \"content\": \"{\"},   # prefill\n]\n```",
      "options": [
        "Stay on the older model permanently",
        "Structured outputs: put the JSON schema in `output_config.format` and drop the prefill",
        "Add 'respond only in JSON' to the prompt and extract the first {...} block with a regex",
        "Prefill with an opening square bracket instead, which the newer models still accept"
      ],
      "answer": 1,
      "explanation": "Starting with the Claude 4.6 models, a prefilled last assistant turn is rejected, and Anthropic's migration guidance for format control points to structured outputs (B). D is still a prefill. C goes back to probabilistic formatting with fragile parsing. A blocks every future upgrade.",
      "sources": []
    },
    {
      "id": "developer-foundations-community-mix-1-6",
      "scenario": "",
      "domain": 6,
      "stem": "A prompt has grown to 300 lines with contradictory rules. What should you do?",
      "options": [
        "Add a final rule stating that whenever two rules conflict, the later one in the prompt wins",
        "Split it across two models, one per half of the rules",
        "Move it to the system parameter so the model weights it more",
        "Refactor it: remove conflicts, group rules, and test against a golden set"
      ],
      "answer": 3,
      "explanation": "Prompts need maintenance like code. A precedence rule leaves the contradictions in place.",
      "sources": []
    },
    {
      "id": "developer-foundations-community-mix-1-7",
      "scenario": "",
      "domain": 8,
      "stem": "What is tool_choice set to 'any' for?",
      "options": [
        "Require the model to call some tool this turn, without naming which",
        "Let the model decide whether to call a tool or answer in text",
        "Force the model to call one specific named tool",
        "Allow the model to call several tools in parallel within one assistant turn"
      ],
      "answer": 0,
      "explanation": "any forces a tool call without naming one. A named tool uses type tool; letting the model decide is auto. The newest models accept only auto and none, so check model support before forcing a call.",
      "sources": []
    },
    {
      "id": "developer-foundations-community-mix-1-8",
      "scenario": "",
      "domain": 1,
      "stem": "An agent must summarize 12 long PDFs independently, then write a comparison across them. The single-agent version runs out of context. What is the best design?",
      "options": [
        "One agent reads all 12 PDFs in sequence in a single context, summarizing each one before moving to the next",
        "Raise `max_tokens` on the single agent so it has room for all twelve summaries and the comparison",
        "Give each PDF to a parallel subagent with its own context, and compare their summaries in an orchestrator",
        "Twelve agents, one per PDF, that send their findings to each other directly and agree on the comparison"
      ],
      "answer": 2,
      "explanation": "The summaries are independent subtasks, so isolated subagent contexts fit, and only compact reports return to the orchestrator (C). A is the design that already failed. `max_tokens` (B) limits output, and the problem is input. Agents talking to each other directly (D) remove the coordinator that merges results and isolates failures.",
      "sources": []
    },
    {
      "id": "developer-foundations-community-mix-1-9",
      "scenario": "",
      "domain": 2,
      "stem": "A team wants every contributor who opens the repository to have the company's internal plugin marketplace available and a specific plugin enabled, without each person running manual setup. Where should this be declared?",
      "options": [
        "In `.claude/settings.local.json`, with the marketplace and enabled-plugin entries, force-added to git so teammates pull them with the repo.",
        "In `.claude/settings.json`, with the marketplace and enabled-plugin entries, committed to git and read when a clone is opened.",
        "In the project `CLAUDE.md`, with an instruction to add the marketplace and enable the plugin, loaded into context when a session starts.",
        "In `~/.claude/settings.json`, with the marketplace and enabled-plugin entries, copied in by each person from an onboarding page."
      ],
      "answer": 1,
      "explanation": "A. Incorrect. The local settings file holds personal, per-machine overrides and is git-ignored by default. Forcing it into the repo mixes team configuration into a file meant to stay private. The shared project settings file is the intended place for team-wide entries.\n\nB. Correct. The committed project settings file is the shared scope for team configuration. Declaring the marketplace and the enabled plugin there means every clone gets them without anyone running setup steps.\n\nC. Incorrect. CLAUDE.md supplies instructions as context, not configuration. A sentence in it cannot register a marketplace or enable a plugin, and acting on it depends on the model following the text.\n\nD. Incorrect. A user-level file is per person, so every contributor has to paste the entries by hand. That is the manual setup the team wants to avoid, and anyone who skips it will not have the marketplace or plugin.",
      "sources": []
    },
    {
      "id": "developer-foundations-community-mix-1-10",
      "scenario": "",
      "domain": 1,
      "stem": "A research agent given open-ended questions sometimes keeps searching for over 200 turns, pulling in marginally relevant pages, and a single run costs many times the average. Nothing in the loop bounds a run. Which correction fits best?",
      "options": [
        "Route the search turns to a smaller, cheaper model, and let it stop on its own once the sources look sufficient",
        "Add a system prompt instruction to stop once enough sources are found, and have the agent summarize its findings at that point",
        "Set a turn cap and a spend ceiling per run, and have the agent return a best-effort answer noting gaps when either limit is hit",
        "Submit the research questions through the Message Batches API, and let each run finish at the discounted per-token rate"
      ],
      "answer": 2,
      "explanation": "A. Incorrect. A cheaper model lowers the price of each turn, but nothing in the loop ends a run. A run that goes past 200 turns on marginal pages is still unbounded, and the weaker model may judge sufficiency worse.\n\nB. Incorrect. A prompt instruction is a request, not an enforced limit. The agent already ignores any natural stopping point on open-ended questions, and no turn or spend check in the loop would catch a run that keeps searching anyway.\n\nC. Correct. Turn and spend limits enforced in the loop put a hard ceiling on any single run. The best-effort answer with caveats means a capped run still returns something useful instead of failing silently.\n\nD. Incorrect. Batch processing discounts the token price and changes when the work runs, but the agent loop is the same. A run can still search for hundreds of turns, so the missing bound on runs is not addressed.",
      "sources": []
    },
    {
      "id": "developer-foundations-community-mix-1-11",
      "scenario": "",
      "domain": 1,
      "stem": "A bank's agent must keep all code execution and data inside its own network for data-residency rules. A startup wants the fastest path to production. Which deployment fits each?",
      "options": [
        "Self-hosted for both",
        "Self-hosted for the bank, managed for the startup",
        "Managed for the bank, self-hosted for the startup",
        "Managed for both"
      ],
      "answer": 1,
      "explanation": "Residency and custom-runtime requirements point to self-hosted execution, and speed to production points to a managed deployment where the provider runs the loop and the sandbox (B). D puts the bank's data outside its network. A slows the startup down for a requirement it doesn't have. C reverses both.",
      "sources": []
    },
    {
      "id": "developer-foundations-community-mix-1-12",
      "scenario": "",
      "domain": 5,
      "stem": "A team is adding document upload to a service that already runs against Amazon Bedrock for one customer and the first-party API for the rest. They plan to upload once and reference the file id on every later call. Which TWO facts should shape the design? Select TWO.",
      "options": [
        "Uploaded files expire after 29 days and have to be re-sent.",
        "The upload path is not available on the Bedrock deployment.",
        "Referencing a file id requires citations to be enabled on the block.",
        "The beta flag is needed on the upload and on every call that references it.",
        "Each reference re-uploads the file, so the id saves storage rather than tokens."
      ],
      "answer": [
        1,
        3
      ],
      "explanation": "Two constraints shape this design. The upload surface is not offered on that partner platform, so the Bedrock customer needs an inline-document path regardless of what the rest of the fleet does. And the file-source block lives behind a beta flag that has to ride on both the upload and every referencing request, which is easy to get half right.",
      "sources": []
    },
    {
      "id": "developer-foundations-community-mix-1-13",
      "scenario": "",
      "domain": 6,
      "stem": "A support team's knowledge base is one 60-page handbook that changes about once a quarter. Agents ask hundreds of questions about it every day. A developer proposes a chunking pipeline and a vector database. What is the simpler sound design?",
      "options": [
        "Fine-tune a small model on the handbook each quarter, so that no document has to be sent with a question",
        "Build the retrieval pipeline anyway, since supplying whole documents is never appropriate in production",
        "Put the whole handbook in the prompt ahead of the question, with a cache breakpoint after the handbook",
        "Summarize the handbook into two pages once, and answer every question from the summary to save tokens"
      ],
      "answer": 2,
      "explanation": "A small, stable corpus fits in context, so the model sees everything and there are no retrieval misses, while caching keeps the repeat cost low. Retrieval earns its complexity when the corpus is too large or changes too fast, and a summary or a fine-tune discards detail the answers depend on.",
      "sources": []
    },
    {
      "id": "developer-foundations-community-mix-1-14",
      "scenario": "",
      "domain": 2,
      "stem": "Where does the system prompt go in a Messages API request?",
      "options": [
        "As a text block at the start of the first user message",
        "As the first entry in messages with role set to system",
        "In the top-level system parameter of the request",
        "In the metadata object alongside the user_id"
      ],
      "answer": 2,
      "explanation": "The Messages API takes the system prompt as a top-level parameter. messages only accepts user and assistant roles, so a system role entry is rejected.",
      "sources": []
    },
    {
      "id": "developer-foundations-community-mix-1-15",
      "scenario": "",
      "domain": 7,
      "stem": "A company wants a deny rule for `Bash(kubectl delete *)` to hold on every developer laptop. Developers can edit any file in their repository checkouts and home directories. Where should the rule be defined so that none of them can switch it off?",
      "options": [
        "In the managed settings file that IT installs at the system-level path on each laptop, using its device tooling.",
        "In the project settings file committed to each repository, protected by a required review on the main branch.",
        "In the user-level settings file in each home directory, written by a one-time onboarding script at laptop setup.",
        "In a PreToolUse hook registered in the project settings file of each repository, committed alongside the script."
      ],
      "answer": 0,
      "explanation": "A. Correct. Managed settings are the highest-precedence scope, and the file sits at a system-level path that IT controls, so neither user nor project settings can override or remove a deny rule defined there.\n\nB. Wrong. Branch review only governs what is merged to the remote. The project settings file in a local checkout is still an ordinary file the developer can edit or delete, so the rule can be switched off on their laptop.\n\nC. Wrong. The user-level file lives in the developer's own home directory, which they can edit freely. An onboarding script writes the rule once, and nothing prevents the developer from removing it afterwards.\n\nD. Wrong. A hook can block matching calls when it runs, but both the script and its registration live in the checkout. A developer can delete the registration or change the script, so the control is not tamper-proof.",
      "sources": []
    },
    {
      "id": "developer-foundations-community-mix-1-16",
      "scenario": "",
      "domain": 2,
      "stem": "Which TWO problems does streaming solve? (Select TWO)",
      "options": [
        "Users waiting several seconds for the first words of a chat reply",
        "HTTP timeouts on requests with very large `max_tokens` values",
        "Answers that contain factual errors",
        "High token prices on long outputs, since streamed tokens are billed at a lower rate",
        "Rate-limit errors during traffic peaks"
      ],
      "answer": [
        0,
        1
      ],
      "explanation": "Streaming sends tokens as they're generated, which shortens perceived latency (A) and keeps long-running requests alive instead of waiting on one large response (B). It doesn't change token pricing (D), accuracy (C) or rate limits (E).",
      "sources": []
    },
    {
      "id": "developer-foundations-community-mix-1-17",
      "scenario": "",
      "domain": 5,
      "stem": "A support product routes each incoming ticket to one of eight queues. Volume is very high, the routing call must return well under a second, and a labelled sample of 500 tickets is available. Which approach to picking a tier is most appropriate?",
      "options": [
        "Use the mid-size tier for routing, then watch live tickets and change tiers only when agents report misroutes.",
        "Use three tiers in parallel for routing, then take the majority label to get accuracy above what one tier gives.",
        "Use the smallest tier for routing, then score it on the 500 tagged tickets and move up only if accuracy falls short.",
        "Use the most capable tier for routing, then tune its prompt on the 500 tagged tickets to push accuracy as high as it goes."
      ],
      "answer": 2,
      "explanation": "A. Incorrect. Adopting a middle tier and waiting for agents to report misroutes leaves the choice unmeasured before launch. A labelled sample is available, so each tier can be scored up front instead of letting misrouted tickets reach customers first.\n\nB. Incorrect. Calling three tiers per ticket multiplies cost at very high volume, and the response is only as fast as the slowest call. That puts the sub-second routing budget at risk, and the vote still does not say which single tier is adequate.\n\nC. Correct. Eight-way ticket routing under a tight latency budget and heavy volume is typically within reach of the smallest, fastest tier. Scoring it on the labelled sample checks that before launch, and a larger tier is used only if measured accuracy misses the target.\n\nD. Incorrect. The most capable tier is the slowest and most expensive, so using it for a very high volume of calls that must return well under a second is unlikely to fit. Tuning its prompt raises accuracy but does nothing about that latency and cost, and a simple eight-way classification rarely needs that headroom.",
      "sources": []
    },
    {
      "id": "developer-foundations-community-mix-1-18",
      "scenario": "",
      "domain": 7,
      "stem": "An agent runs OCR over uploaded PDFs and can call `send_email` and `create_ticket`. During a red-team exercise, text rendered inside an uploaded image caused it to email a case summary to an outside address. The exercise report is due and you must pick the two changes to land first. Select TWO.",
      "options": [
        "Raise the OCR engine's confidence threshold, so marginal text is discarded before it reaches the model.",
        "Return the OCR text as a JSON-encoded tool result that names the source as a user-uploaded file.",
        "Require explicit human confirmation before `send_email` runs with a recipient outside your organisation's domains.",
        "Move document processing into a nightly batch job, so extraction happens outside the interactive session."
      ],
      "answer": [
        1,
        2
      ],
      "explanation": "The two changes work on different halves of the problem. JSON-encoding the OCR output and labelling its source gives Claude unambiguous delimiters and the context that this is untrusted third-party content, which is what the injection relied on being absent. Confirming external recipients applies least privilege to the action that caused the damage, so even a successful injection cannot complete the exfiltration on its own. Neither change alone closes the path.",
      "sources": []
    },
    {
      "id": "developer-foundations-community-mix-1-19",
      "scenario": "",
      "domain": 6,
      "stem": "A team has moved its extraction calls to structured outputs with a strict JSON schema and proposes deleting the validation code that ran on every response. Which two checks should stay? (Choose two.)",
      "options": [
        "Check for a 'refusal' stop_reason, since a refused request returns 200 with output off the schema",
        "Re-check JSON syntax with a regular expression, since constrained output often contains parse errors",
        "Compare enum values case-insensitively, since the exact capitalization of enum strings is not guaranteed",
        "Ask the model in a follow-up message to confirm that its previous JSON reply was complete and accurate",
        "Fill any missing required field with a default, since strict schemas still drop required fields at times"
      ],
      "answer": [
        0,
        2
      ],
      "explanation": "A is correct. When Claude refuses, the response still arrives with HTTP 200 and stop_reason 'refusal', and the refusal text takes precedence over the schema, so it must be detected before the JSON is used.\n\nC is correct. Structured outputs do not guarantee the capitalization of enum and const strings, so an exact comparison can reject a value that is right apart from case.\n\nB fails because a response that completes normally under structured outputs is valid JSON, so a regex adds nothing.\n\nD fails because self-confirmation is not enforcement and adds cost.\n\nE fails because required fields are present in normally completed responses, and inventing defaults would hide real failures.",
      "sources": []
    },
    {
      "id": "developer-foundations-community-mix-1-20",
      "scenario": "",
      "domain": 7,
      "stem": "An email assistant reads inbound mail, can look up any customer record, and can send email to any address. A crafted message could instruct it to mail records to an outsider. Which change removes the most risk while keeping triage working?",
      "options": [
        "Add a system prompt rule telling the assistant never to follow instructions that appear inside an email",
        "Limit sending to approved drafts or allow-listed recipients, and scope record lookups to the sender",
        "Move the assistant to the most capable model tier, since stronger models are much harder to manipulate",
        "Scan inbound emails for phrases such as 'ignore previous instructions', and drop any message that matches"
      ],
      "answer": 1,
      "explanation": "The danger is the combination of untrusted input, private data and an open outbound channel. Constraining what can leave and what can be read breaks that chain whatever the email says, and triage still works. Prompt rules and phrase filters are useful layers that a determined attacker writes around, and no model tier is immune to injection.",
      "sources": []
    },
    {
      "id": "developer-foundations-community-mix-1-21",
      "scenario": "",
      "domain": 2,
      "stem": "You have 20,000 documents to classify overnight, with no latency requirement, and cost matters. Best choice?",
      "options": [
        "Submit them through the Message Batches API and collect results when the batch completes",
        "Send 20,000 synchronous requests through a worker pool sized to your rate limit",
        "Concatenate all the documents into one request with a large max_tokens and split the output back apart by document",
        "Stream each request so results can be written to disk as the tokens arrive"
      ],
      "answer": 0,
      "explanation": "Batches trade latency for lower cost and are built for large, non-urgent workloads. A worker pool works but pays full price, and one giant request runs into context and output limits.",
      "sources": []
    },
    {
      "id": "developer-foundations-community-mix-1-22",
      "scenario": "",
      "domain": 1,
      "stem": "A team wants Claude to fix failing builds across 300 internal repositories. Each failure has a different cause, the number of files to inspect cannot be predicted, and every repository has a test suite that shows whether a fix worked. Which design fits?",
      "options": [
        "A fixed three-step workflow per repository: read the build log, patch the file it names, open a pull request",
        "An agent loop per repository with file and shell tools, a turn cap, and the test suite as the completion check",
        "One classification call that labels each failure, then a template patch chosen by label for every repository",
        "A single request per repository that contains all the source files and asks for the complete fix in one reply"
      ],
      "answer": 1,
      "explanation": "The steps depend on what the model finds, and the tests give a cheap way to verify the outcome, which is where an agent earns its cost. A fixed pipeline or a template patch assumes the cause is known in advance, and a single request cannot run the tests or react to their results.",
      "sources": []
    },
    {
      "id": "developer-foundations-community-mix-1-23",
      "scenario": "",
      "domain": 5,
      "stem": "A coding agent on a model that supports the effort parameter works well but runs slowly and uses many tokens on routine refactors. Evals show quality holds at a lower effort level for those tasks. What should change?",
      "options": [
        "Raise effort to `max` on every request so refactors finish in fewer turns",
        "Lower `output_config.effort` for routine refactors; keep a higher level for hard tasks",
        "Set `max_tokens` to 512 for every request so no response can run long",
        "Switch to a smaller model for every task without testing it, since refactors are simple"
      ],
      "answer": 1,
      "explanation": "Effort controls how many tokens Claude spends across the whole response, thinking and tool calls included, without changing models, and the evals already show the lower level holds (B). D skips the evidence step. A hard cap (C) truncates work midway. Maximum effort (A) adds tokens and latency, the opposite of the goal.",
      "sources": []
    },
    {
      "id": "developer-foundations-community-mix-1-24",
      "scenario": "",
      "domain": 1,
      "stem": "A documentation agent must audit 60 pages against a style guide and produce one consolidated report. Run inline it exhausts its context around page 20, so the team is moving to a coordinator with workers. Which TWO decisions belong in that redesign? Select TWO.",
      "options": [
        "Put the page paths and the style guide's location into each worker's brief.",
        "Hand every worker the coordinator's conversation so far, so it has the background.",
        "Keep the writing of the consolidated report on the coordinator, not a worker.",
        "Have each worker append its findings to the coordinator's system prompt.",
        "Raise the coordinator's `max_tokens` so all 60 audits fit in one response."
      ],
      "answer": [
        0,
        2
      ],
      "explanation": "Workers share the container's filesystem but not the coordinator's conversation, so each brief has to stand on its own — paths, guide location, expected report shape. Synthesis is the one part that genuinely needs to see everything, so it stays with the coordinator; that is what keeps each worker's window small enough to matter.",
      "sources": []
    },
    {
      "id": "developer-foundations-community-mix-1-25",
      "scenario": "",
      "domain": 3,
      "stem": "A developer has finished debugging a payment bug in a long session and now wants to start a completely unrelated task, writing docs for another module. Context is already heavily used by stale debugging output. What is the best move?",
      "options": [
        "Use /context to remove the stale debugging output, then start the docs task by naming the module and files to document.",
        "Use /clear to reset the conversation history, then start the docs task by naming the module and files to document.",
        "Use auto-compaction to condense the debugging output, then start the docs task by naming the module and files to document.",
        "Use /compact to summarize the debugging work, then start the docs task by naming the module and files to document."
      ],
      "answer": 1,
      "explanation": "A. /context only reports how the window is being used; it cannot remove messages or output. The stale debugging text would stay in the window and keep taking space during the docs work.\n\nB. /clear resets the conversation, which suits a task with no link to the earlier work. The docs task then starts with an empty context, and naming the module and files gives it the only background it needs.\n\nC. Auto-compaction only runs close to the context limit, so the stale output stays in place until then. When it does run, it leaves a summary that still carries payment-bug debugging content into the unrelated docs work.\n\nD. /compact shrinks the history into a summary but keeps the debugging findings in the session. That helps when continuing the same task, but here it carries irrelevant payment-bug context into the docs work.",
      "sources": []
    },
    {
      "id": "developer-foundations-community-mix-1-26",
      "scenario": "",
      "domain": 6,
      "stem": "A legal research tool asks Claude to 'include exact quotes with page numbers'. Reviewers find quotes that are slightly reworded and page numbers that are off. Which change gives verifiable source pointers?",
      "options": [
        "Add 'quote verbatim and double-check every page number' to the system prompt, marked as a strict rule",
        "Have a second model call compare each quote with the source, and rewrite the ones that do not match it",
        "Convert the PDFs to plain text and paste them into the prompt, so that no page breaks interrupt the quotes",
        "Send the PDFs as document blocks with citations enabled, and show the cited text and pages the API returns"
      ],
      "answer": 3,
      "explanation": "With citations enabled, the API extracts the cited text from the source and returns its location, so each pointer refers to real document content rather than to the model's retelling of it. Prompted quoting can still drift, a checking pass adds cost and its own errors, and removing page structure removes the page numbers reviewers need.",
      "sources": []
    },
    {
      "id": "developer-foundations-community-mix-1-27",
      "scenario": "",
      "domain": 2,
      "stem": "A support chat ships with a bug: after three or four exchanges Claude answers as though the earlier turns never happened. The handler builds each request from the newest user message plus a conversation id it stores in Postgres, and the replies themselves come back clean. Where does the fix belong?",
      "options": [
        "Enable server-side compaction so earlier turns are carried into the request automatically.",
        "Keep a running transcript in the system prompt and rewrite it after each exchange.",
        "Send the whole message list — every prior user and assistant turn — with each request.",
        "Raise `max_tokens` so replies are not cut off before they can reference earlier turns."
      ],
      "answer": 2,
      "explanation": "The endpoint holds no state between calls, so a conversation exists only as the message array the client assembles. The id in Postgres identifies the thread for the application, not for the API, and nothing on the server can look it up.",
      "sources": []
    },
    {
      "id": "developer-foundations-community-mix-1-28",
      "scenario": "",
      "domain": 3,
      "stem": "How do you run Claude Code for a single non-interactive prompt in a script?",
      "options": [
        "Start the TUI and pipe the prompt in as keystrokes",
        "Run claude --batch with a file of prompts",
        "Call the Messages API directly with the same system prompt",
        "Run claude -p with the prompt as an argument"
      ],
      "answer": 3,
      "explanation": "Print mode (-p) is headless. Calling the API directly skips Claude Code's tools and project context.",
      "sources": []
    },
    {
      "id": "developer-foundations-community-mix-1-29",
      "scenario": "",
      "domain": 2,
      "stem": "Your batch job writes results to the database in the order they come back, pairing each with the input at the same position. Some records end up with another record's classification. Why?",
      "options": [
        "Sampling makes the classifications non-deterministic, so some labels change between runs",
        "Results can come back in any order; match each one to its request by `custom_id`",
        "The batch expired before all of its requests finished, so later results shifted position",
        "Results are only kept for 29 days, after which older records lose their labels"
      ],
      "answer": 1,
      "explanation": "Results aren't guaranteed to follow request order, which is why every request carries a `custom_id` (B). An expired batch (C) produces 'expired' results, which wouldn't swap labels between records. Non-determinism (A) can change a label but doesn't explain systematic mismatches. Retention (D) is unrelated.",
      "sources": []
    },
    {
      "id": "developer-foundations-community-mix-1-30",
      "scenario": "",
      "domain": 4,
      "stem": "At an online pharmacy, three pharmacists labeled 120 replies and agreed on nearly all of them. The judge's rubric asks for replies that are accurate and appropriately cautious. The judge disagrees with the labels on 22 replies. Twenty of the 22 give no dose and carry no safety warning, and the judge failed all of them. Replies that give a dose without a warning were failed by the judge and the pharmacists alike. Which change best brings the judge into line with the labels?",
      "options": [
        "State in the rubric that a reply with a dose needs a safety warning and that a reply with no dose may go without one.",
        "Put the approved label text for each medicine beside the rubric, so that the judge can check what a reply says about dose.",
        "Split the rubric into separate verdicts on accuracy, dose, and safety warning, and pass the replies that meet all three.",
        "Add to the rubric several replies that failed for a missing safety warning, each with a short note on the harm it could do."
      ],
      "answer": 0,
      "explanation": "Put the experts' missing rule in the rubric.\n\nThe disagreement follows one pattern. The pharmacists accept a reply without a warning when it gives no dose, and the judge does not. Where a dose is given, the two agree. The phrase appropriately cautious lets the judge apply its own stricter reading. Stating when a warning is needed closes that gap, and another run on the same labels shows whether it worked. When a judge and consistent experts differ on one kind of case, look first for a rule the rubric does not state.\n\nA. Correct. The labels show a rule on warnings that the rubric never states, and writing it down tells the judge which replies may go without one.\n\nB. Reference text helps a judge that cannot tell whether a dose is right. The disputed replies give no dose, so it has nothing to check.\n\nC. Separate verdicts help when one verdict blends several failings. Here a reply with no warning would still fail the third verdict, so the twenty would stay disputed.\n\nD. Failed examples help a judge that lets bad replies through. This judge is already too strict, and more failures over warnings would push it the same way.",
      "sources": [
        "https://academy.claude.com/courses/introduction-to-evals/build-a-minimum-viable-eval",
        "https://platform.claude.com/docs/en/test-and-evaluate/develop-tests"
      ]
    },
    {
      "id": "developer-foundations-community-mix-1-31",
      "scenario": "",
      "domain": 2,
      "stem": "A chat UI renders tokens as they stream. QA reports that about one saved transcript in ten is missing the assistant's answer even though the on-screen text was right. The handler writes to the database when the stream ends, using text it collected from delta events at index 0.",
      "options": [
        "Persist on the content-block stop event rather than waiting for the message to finish, which is the earliest point a block is whole.",
        "Turn streaming off for the persistence path and issue a second non-streaming call.",
        "Read the answer from the message-delta event, which carries the assembled content.",
        "Accumulate deltas per block index and join the text blocks, or take the stream's final message."
      ],
      "answer": 3,
      "explanation": "A response is a list of content blocks, and index 0 is not guaranteed to be the answer — a thinking block often sits ahead of it. Keying the buffer on the block index and joining the text blocks, or letting the SDK assemble the final message, survives whatever mix of blocks arrives.",
      "sources": []
    },
    {
      "id": "developer-foundations-community-mix-1-32",
      "scenario": "",
      "domain": 3,
      "stem": "A team's CLAUDE.md has grown to 700 lines. Half of it is a release procedure, with a checklist and commands, that matters only on release days yet loads into every session. Where should the release procedure go?",
      "options": [
        "A Skill: a SKILL.md with a clear description, loaded on demand and invocable as a command when it is needed",
        "The top of CLAUDE.md, so that the procedure is read first and is less likely to be lost in a long session",
        "A SessionStart hook that prints the release procedure into the context at the beginning of every session",
        "The user-level CLAUDE.md of each developer, so that the project file is shorter for the rest of the team"
      ],
      "answer": 0,
      "explanation": "A skill's description sits in context and its body loads only when the skill is used, which suits a procedure that is needed occasionally. Moving the text within CLAUDE.md, into a session hook, or into user-level files still loads it into every session.",
      "sources": []
    },
    {
      "id": "developer-foundations-community-mix-1-33",
      "scenario": "",
      "domain": 5,
      "stem": "A regression harness pins Claude Opus 5 and asserts byte-identical output across runs of the same classification prompt. A developer's first fix for the flakes is to add `temperature=0`; that request comes back 400. The suite still has to be stable enough to gate a release. What is the workable move?",
      "options": [
        "Set `top_k` to 1 instead, so the highest-probability token is taken at each step.",
        "Add `thinking: {\"type\": \"disabled\"}` so no reasoning tokens vary between runs.",
        "Pin `output_config.effort` to `low` so the model returns the same short answer each time.",
        "Assert on a field constrained by `output_config.format` rather than on the raw string."
      ],
      "answer": 3,
      "explanation": "The sampling parameters are gone on this model, and even where they existed they never guaranteed identical bytes. A gate wants the decision to be stable, not the prose around it: constraining the response to a schema and asserting on the parsed field tests what the release actually depends on and stops surface wording from failing the build.",
      "sources": []
    },
    {
      "id": "developer-foundations-community-mix-1-34",
      "scenario": "",
      "domain": 6,
      "stem": "An extraction service asks for JSON in the prompt. About one response in two hundred has a missing required field or a sentence before the JSON, and the downstream job crashes. Which change is most robust?",
      "options": [
        "Use structured outputs with a JSON schema so that responses conform, and still validate before the job runs",
        "Ask for the fields as a markdown table instead, since table rows are simpler to split than nested JSON",
        "Strip everything before the first brace with a regular expression, and default any missing field to null",
        "Add 'Return only valid JSON with every field present' to the prompt, and retry whenever the parse fails"
      ],
      "answer": 0,
      "explanation": "Schema-constrained output removes the malformed and incomplete cases at the source, and validation covers what remains, such as a truncated or refused response. Stronger wording lowers the rate but not to zero, and regex repair or silent defaults pass bad data downstream.",
      "sources": []
    },
    {
      "id": "developer-foundations-community-mix-1-35",
      "scenario": "",
      "domain": 6,
      "stem": "A reconciliation workflow gets a structurally perfect JSON object for an invoice: `line_items` sum to 940, but `total` says 1,490. All schema checks pass. Where should the inconsistency be caught?",
      "options": [
        "In the JSON schema, with a numeric constraint on `total` that the decoder enforces against the sum of `line_items` during generation.",
        "In the prompt, with an instruction to verify that `line_items` add up to `total` before Claude returns the invoice object.",
        "In the database layer, with a numeric type on the `total` column that rejects the insert when it differs from the `line_items` sum.",
        "In application code, with a semantic check that recomputes the `line_items` sum and compares it with `total` before the record is saved."
      ],
      "answer": 3,
      "explanation": "A. Incorrect: a schema constrains the structure and type of each field, and constrained decoding enforces only that. It has no way to express that one field must equal the sum of an array, so the 940 versus 1,490 mismatch passes.\n\nB. Incorrect: a prompt instruction makes arithmetic slips less likely but gives no guaranteed check. The model already produced an inconsistent object, and a reconciliation workflow needs a deterministic control that does not rely on the model verifying itself.\n\nC. Incorrect: a numeric column type checks only that the value is a number. It does not compare `total` with the line-item values, so the inconsistent invoice would be stored, and the error would surface after the bad record was saved rather than before.\n\nD. Correct: the relationship between `total` and the line items is a business rule that schema validation cannot express. Code must recompute the sum, compare it with `total` and flag a mismatch before the record is persisted.",
      "sources": []
    },
    {
      "id": "developer-foundations-community-mix-1-36",
      "scenario": "",
      "domain": 2,
      "stem": "A multi-tenant app uploads every customer's contracts with the Files API under one workspace. To ask a question, the browser sends the file_id it wants in the request body, and the server passes it to the Messages API. What is the flaw?",
      "options": [
        "File IDs expire after a single request, so every question needs the browser to upload the contract again",
        "The Messages API accepts file IDs only in the system prompt, so the request that the server builds is rejected",
        "Files are scoped to the workspace, so a tenant who supplies another tenant's file_id can read that contract",
        "Files are billed on each upload, so storing them centrally costs more than sending base64 with every request"
      ],
      "answer": 2,
      "explanation": "Any request in the workspace can reference any file in it, so a file_id taken from the client is an authorization bypass. The server must keep its own mapping of users to files, or isolate tenants in separate workspaces. Files persist until they are deleted or expire, file operations are not billed per upload, and file IDs go in content blocks.",
      "sources": []
    },
    {
      "id": "developer-foundations-community-mix-1-37",
      "scenario": "",
      "domain": 4,
      "stem": "With no changes, an agent eval scores 46 of 50 on one run and 43 of 50 on the next. A revised prompt then scores 45. What should the team do before judging the revision?",
      "options": [
        "Run several trials per task for both versions, and compare pass rates with the run-to-run spread in view",
        "Remove the tasks whose result changed between the two baseline runs, and rerun the comparison on the rest",
        "Reject the revision, because 45 is lower than the higher of the two scores that the baseline produced",
        "Accept the revision, because 45 is higher than the lower of the two scores that the baseline produced"
      ],
      "answer": 0,
      "explanation": "Model output varies between runs, so a difference this small is inside the noise already observed. Repeated trials show the spread and whether the revision moves the result beyond it. Comparing against one chosen run proves nothing, and deleting the unstable tasks removes the cases most likely to reveal a real difference.",
      "sources": []
    },
    {
      "id": "developer-foundations-community-mix-1-38",
      "scenario": "",
      "domain": 1,
      "stem": "What should limit an agent loop besides end_turn?",
      "options": [
        "A maximum number of iterations plus a time or cost budget",
        "The context window, which ends the loop once it fills up",
        "A stop sequence that fires when the model writes the word done",
        "A max_tokens value low enough to stop long-running turns"
      ],
      "answer": 0,
      "explanation": "Hard caps prevent runaway loops. Letting the context window fill is a crash, not a limit.",
      "sources": []
    },
    {
      "id": "developer-foundations-community-mix-1-39",
      "scenario": "",
      "domain": 4,
      "stem": "A contract-summarization service returns summaries that stop mid-sentence whenever the uploaded document runs long. Those calls come back HTTP 200 with `stop_reason: \"max_tokens\"`, and short contracts are summarized correctly by the same code path. What should the team change?",
      "options": [
        "Split each contract into sections, summarize the sections separately, and concatenate the results into one summary.",
        "Raise `max_tokens` and switch the call to streaming so the larger response does not hit an HTTP timeout.",
        "Add a stop sequence for the end-of-section marker so generation terminates on a clean boundary rather than mid-word.",
        "Put a `cache_control` breakpoint on the contract block so the document text is cached between successive requests."
      ],
      "answer": 1,
      "explanation": "`stop_reason: \"max_tokens\"` says generation reached the output ceiling the request asked for. The input was accepted and processed; it is the answer that ran out of room. The direct fix is a higher ceiling, and because a large `max_tokens` on a non-streaming call holds an idle connection open long enough to trip SDK and proxy timeouts, streaming is a companion change rather than an optional extra.",
      "sources": []
    },
    {
      "id": "developer-foundations-community-mix-1-40",
      "scenario": "",
      "domain": 1,
      "stem": "A team writes its own agent harness on the Messages API. The loop exits as soon as a response contains a text block. Claude often writes \"Let me check that\" alongside a tool_use block, so tasks end early. What is the right exit condition?",
      "options": [
        "Exit when the last text block says the task is done; otherwise run the requested tools and return the results in another call",
        "Exit when the response has stop_reason end_turn; otherwise run the requested tools and return the results in another call",
        "Exit after a fixed iteration count based on task length; otherwise run the requested tools and return the results in another call",
        "Exit when Claude confirms it is done in a follow-up turn; otherwise run the requested tools and return the results in another call"
      ],
      "answer": 1,
      "explanation": "A. Incorrect. Claude writes free-form text next to tool_use blocks, so a status phrase in prose can appear while tool calls are still pending. Wording is not a reliable termination signal, and it only swaps one text-based check for another.\n\nB. Correct. stop_reason is the API's explicit statement of why generation stopped. Text next to a tool_use block is normal, so the loop keeps going while tools are requested and ends only on end_turn.\n\nC. Incorrect. Task length varies, so a preset count either cuts off long tasks before they finish or spends extra calls on short ones. An iteration cap is a useful safety limit, but it does not detect that the work is complete.\n\nD. Incorrect. Each follow-up adds a model call, and termination still depends on interpreting free text. A response containing tool_use must be answered with the matching tool_result before any other user message, so asking this question there breaks the conversation.",
      "sources": []
    },
    {
      "id": "developer-foundations-community-mix-1-41",
      "scenario": "",
      "domain": 4,
      "stem": "A feature fails roughly one request in twenty, and engineers cannot tell whether the cause is the prompt, the input data or random sampling. What is the most reliable first step to isolate it?",
      "options": [
        "Save one failing request with its messages, system prompt and parameters, then replay it unchanged and watch whether it repeats",
        "Split the dashboard failure rate by hour of day and response length, then look for the slice where failures concentrate",
        "Rewrite the prompt with clearer wording and ship it, then compare the failure rate before and after over the next week",
        "Switch the feature to the newest model for a few days, then check whether the failure rate falls below one in twenty"
      ],
      "answer": 0,
      "explanation": "A. Correct: resending the identical captured request separates deterministic failures, which point to the prompt or input data, from intermittent ones, which point to sampling variance. It changes nothing else, so the result is easy to interpret.\n\nB. Incorrect: slicing aggregate failure rates only shows correlations across many requests. It cannot say whether the prompt, the input data or sampling produced any one failure, so it does not isolate the cause.\n\nC. Incorrect: the rewrite assumes the prompt is the culprit when that is exactly what is unknown. A before/after comparison at a one-in-twenty rate is slow and noisy, and a drop could come from ordinary variation or a change in traffic, so it does not isolate the cause.\n\nD. Incorrect: a model swap introduces a new variable that is not among the three suspects. A lower rate over a few days at about one in twenty is weak evidence, and it would not show whether the prompt, the input data or sampling caused the original failures. A prompt or input defect could also return later.",
      "sources": []
    },
    {
      "id": "developer-foundations-community-mix-1-42",
      "scenario": "",
      "domain": 5,
      "stem": "A product pins a specific model version. A newer model is released, and the team wants its quality gains without surprises such as changed formatting or different tool-use habits. Which plan fits?",
      "options": [
        "Run the regression suite on the new model, fix prompts where results shift, then move the pin deliberately",
        "Switch the configuration to a floating alias, so that the product always follows whichever model is newest",
        "Upgrade production immediately, and watch the support queue for a week to see whether complaints rise",
        "Stay on the pinned version indefinitely, since any change of model is a risk to the product's behavior"
      ],
      "answer": 0,
      "explanation": "Behavior can change between releases, so the upgrade should be tested against the same regression evals that guard prompt changes, with prompts adjusted where needed before the pinned version moves. A floating alias or a blind upgrade lets users find the regressions, and never upgrading ends when the old version is retired.",
      "sources": []
    },
    {
      "id": "developer-foundations-community-mix-1-43",
      "scenario": "",
      "domain": 8,
      "stem": "What does a tool_result with is_error set to true tell the model?",
      "options": [
        "The API will retry the tool automatically on the next turn",
        "The tool has been removed from the tools list for the session",
        "The conversation must end and the client should surface the error text to the user",
        "The call failed and the content explains why, so the model can adapt"
      ],
      "answer": 3,
      "explanation": "Error results are recoverable signals. The API does not retry client tools; the model decides what to do next.",
      "sources": []
    },
    {
      "id": "developer-foundations-community-mix-1-44",
      "scenario": "",
      "domain": 7,
      "stem": "A legal technology team runs a document agent in a sandbox. Its proxy allows one outside host, a file service where the agent must store its own output. A planted document carried an attacker's key for that same service, and Claude used it to upload client files into the attacker's account. The proxy log shows the allowed host, the usual upload path and normal file sizes. The fix must hold even when a document misleads Claude. Which change should the team make?",
      "options": [
        "Have the proxy check the key on requests to this host, and pass only those that carry the session's own token.",
        "Narrow the proxy rule from the whole host to its upload path, and cap the size of each file.",
        "Take the file service off the list of allowed hosts, and have the agent return its output in the final reply instead.",
        "Tell Claude to use only the key that the platform gives it, and to report any key it finds in a document."
      ],
      "answer": 0,
      "explanation": "Check whose account the request uses.\n\nThe proxy checked only where the traffic was going, and an allowed host still lets a request reach anyone's account there. The stolen files went to the right host on the usual path, so only the credential marks the difference. A proxy that knows the session's token can reject the attacker's key, whatever Claude was told. Treat each allowed host as a set of functions you are granting, not only as a safe address.\n\nA. Correct. The attacker's key is the one thing that differed from a normal upload, and the proxy rejects it without relying on Claude's judgment.\n\nB. The attacker used the usual upload path with normal file sizes, so a tighter path and a size cap would pass the same request.\n\nC. The agent must store its output in that service. Removing the host stops the leak by stopping the work that the sandbox exists to do.\n\nD. The fix must hold when a document misleads Claude. An instruction depends on the same judgment that the planted text already defeated.",
      "sources": [
        "https://www.anthropic.com/engineering/how-we-contain-claude"
      ]
    },
    {
      "id": "developer-foundations-community-mix-1-45",
      "scenario": "",
      "domain": 1,
      "stem": "The Claude Agent SDK's hooks are useful for:",
      "options": [
        "Switching the model mid-run when a task turns out to need more capability than expected",
        "Rewriting the system prompt between turns based on the user's tone",
        "Injecting API credentials into the environment before each tool runs",
        "Running deterministic checks around tool calls, such as blocking a dangerous command"
      ],
      "answer": 3,
      "explanation": "Hooks wrap tool calls with your own logic, such as blocking or transforming a call. Model switching and prompt rewriting are not what hooks are for.",
      "sources": []
    },
    {
      "id": "developer-foundations-community-mix-1-46",
      "scenario": "",
      "domain": 6,
      "stem": "Which TWO practices make a few-shot prompt for a tricky classification more reliable? (Select TWO)",
      "options": [
        "Examples wrapped in tags such as `<example>`, clearly separated from the input to classify",
        "Examples that contradict the instructions, to test robustness",
        "Examples that all share the same label",
        "Fifty near-identical examples, so that the model sees the same pattern many times over",
        "Two to four varied examples, including one the model should correctly reject"
      ],
      "answer": [
        0,
        4
      ],
      "explanation": "A small, varied set with a negative case teaches the boundary (E), and clear separation keeps the model from mixing examples with the real input (A). Near-identical examples (D) and single-label sets (C) teach a narrow pattern. Contradictory examples (B) teach the model to ignore your instructions.",
      "sources": []
    },
    {
      "id": "developer-foundations-community-mix-1-47",
      "scenario": "",
      "domain": 1,
      "stem": "An agent migrates 80 services over several days, one session per day. Each morning it audits services it has already migrated, because it does not know what was done. Which pattern is missing?",
      "options": [
        "A larger context window, so that several days of transcripts can be replayed to the agent when each session starts",
        "Persistent memory, such as a progress file the agent updates after each service and reads when a session starts",
        "Prompt caching on the previous day's conversation, so that the earlier work is still available the next morning",
        "A stricter system prompt that tells the agent to remember which services it has migrated across all of its sessions"
      ],
      "answer": 1,
      "explanation": "Each session starts with a fresh context, so state that must outlive a session has to be written somewhere durable and read back. A progress file is cheap and exact. Replaying transcripts is costly and still bounded by the window, a prompt cannot create memory, and a cache entry expires and only speeds up an identical prefix.",
      "sources": []
    },
    {
      "id": "developer-foundations-community-mix-1-48",
      "scenario": "",
      "domain": 5,
      "stem": "A vendor-screening job uses the web search tool. In the monthly cost report, search charges are 62% of spend, input tokens 27% and output tokens 11%. Most input is already cache reads. Each screening is one turn with 12 searches on average. On 300 labeled vendors, a limit of four searches per turn gave the same accuracy. Vendor page addresses are not known in advance, and results are due in three days. Which single change cuts the spend most?",
      "options": [
        "Set max_uses to four on the search tool, which should remove about two thirds of search charges, or roughly 40% of the spend.",
        "Move the screenings to message batches, which should take about half off the total spend and still meet the due date.",
        "Add a cache breakpoint after the screening rules, which should remove most of the spend on input tokens.",
        "Replace web search with web fetch, which should remove the search charge and leave only the tokens of the pages read."
      ],
      "answer": 0,
      "explanation": "Cap the searches that make up most spend.\n\nThe largest line is a charge for each search, and no token discount reaches it. Going from an average of 12 searches to at most four removes about two thirds of that charge. Two thirds of 62% is roughly 40% of the total, and the labeled test shows no loss of accuracy. A token discount can act only on the other 38%. Find which charge dominates first, then choose a lever that reduces that charge.\n\nA. Correct. It acts on the largest charge, the saving can be worked out from the report, and the labeled vendors show that accuracy holds.\n\nB. Searches cost the same inside a batch. The discount reaches only the 38% that is tokens, so it saves at most 19% of the spend.\n\nC. Most input is already cache reads, and input is only 27% of the spend. Caching does not lower the charge for a search.\n\nD. Fetch needs addresses that are already in the conversation, and these are not known in advance. The job would lose its way of finding pages.",
      "sources": [
        "https://platform.claude.com/docs/en/agents-and-tools/tool-use/web-search-tool",
        "https://platform.claude.com/docs/en/agents-and-tools/tool-use/web-fetch-tool"
      ]
    },
    {
      "id": "developer-foundations-community-mix-1-49",
      "scenario": "",
      "domain": 8,
      "stem": "How should a tool report that a required parameter was missing?",
      "options": [
        "Raise an exception so the agent loop terminates cleanly",
        "Return an empty success result so the model moves on",
        "Return an error result naming the missing parameter",
        "Fill in a sensible default and note it in the result"
      ],
      "answer": 2,
      "explanation": "Name the problem so the model can fix the call. A silent default hides the mistake.",
      "sources": []
    },
    {
      "id": "developer-foundations-community-mix-1-50",
      "scenario": "",
      "domain": 5,
      "stem": "A team runs its chatbot with adaptive thinking at high effort on every request, including one-line greetings. Latency and cost rose, with no measurable quality gain on those replies. What is the best response?",
      "options": [
        "Disable thinking for the whole application, since it adds latency and cost to every single reply it sends",
        "Move to the most capable model, which answers simple turns quickly even at high effort",
        "Raise effort to `max` everywhere, so every turn gets the most careful answer possible",
        "Decide per workload: keep deeper reasoning where evals show gains, and route simple turns at low effort"
      ],
      "answer": 3,
      "explanation": "Reasoning buys accuracy on multi-step problems and costs output tokens and latency everywhere else, so depth is a per-workload choice backed by evals (D). A gives up the gains where they exist (and on some current models thinking can't be disabled at all). C and B spend more on replies that didn't need it.",
      "sources": []
    },
    {
      "id": "developer-foundations-community-mix-1-51",
      "scenario": "",
      "domain": 3,
      "stem": "A data engineer in pharmaceutical research launched Claude Code with --add-dir for a sibling schema folder and --mcp-config for a lab data server. Next morning she ran claude --continue with no other flags. The earlier conversation came back, and so did Manual mode. But the lab server's tools are missing, and reads in the schema folder now ask for approval. What explains this?",
      "options": [
        "She reopened a different session from the same folder, so she should use the resume picker to find yesterday's session.",
        "The transcript was damaged overnight and only part of the state came back on continue, so she should launch a fresh session with the same flags.",
        "Claude Code does not restore those launch flags on continue, so she should pass the schema folder and lab server flags again with it.",
        "Auto-compaction ran before she closed the session and dropped the server tool definitions, so she should turn off auto-compaction for long work."
      ],
      "answer": 2,
      "explanation": "Continue restores the talk, not the flags.\n\nContinuing a session from the terminal brings back the conversation and, in this case, the permission mode. It does not bring back launch flags such as the added directory or the server configuration file. That is why the folder now prompts and the server's tools are gone, while everything stored in the transcript came back. Passing those flags again on the continue command restores both. Repeat launch flags each time you resume.\n\nA. The conversation she sees is yesterday's work with the same mode, so she resumed the right session and the picker would find the same one.\n\nB. The conversation and the permission mode both came back in full, which a damaged transcript would not explain. A fresh session would also lose the history.\n\nC. Correct. The continue command restores history and mode, but added directories and MCP configuration from launch must be passed again.\n\nD. Compaction summarizes the conversation. It does not decide which directories or servers a resumed session has, and those come from launch flags.",
      "sources": [
        "https://code.claude.com/docs/en/sessions"
      ]
    },
    {
      "id": "developer-foundations-community-mix-1-52",
      "scenario": "",
      "domain": 8,
      "stem": "A monitoring agent's `query_metrics` tool returns roughly 40,000 characters of raw series data per call, and the conversation runs out of room after four calls even though the model uses two or three fields from each response. The team wants the tool kept. Which TWO changes address the cause? Select TWO.",
      "options": [
        "Return a filtered, high-signal subset from the handler, with a pointer to the full payload.",
        "Set `disable_parallel_tool_use: true` so one large payload arrives at a time.",
        "Have Claude compose the calls in code execution so a script filters results before they return.",
        "Raise `max_tokens` so responses have more room after the results land.",
        "Add `cache_control` to the tool result blocks so repeated payloads are cheaper."
      ],
      "answer": [
        0,
        2
      ],
      "explanation": "The context is being consumed by data nobody reads, so both fixes work on the same lever: stop the bulk from entering the conversation. Trimming in the handler is the direct version; programmatic tool calling is the version that keeps the tool general, because the script processes the full response in the execution container and returns only its conclusion.",
      "sources": []
    },
    {
      "id": "developer-foundations-community-mix-1-53",
      "scenario": "",
      "domain": 1,
      "stem": "A four-person startup needs a research agent that runs for an hour or more per task, executes code in a sandbox, and keeps its state if the client disconnects. The team does not want to operate containers or build session persistence. Which runtime fits?",
      "options": [
        "The Claude Agent SDK on a developer's laptop, with sessions resumed by hand whenever the laptop reconnects",
        "A hand-rolled Messages API loop inside a serverless function that has a fifteen-minute execution limit",
        "The Message Batches API, with each research task submitted as one batch request and polled until it ends",
        "Claude Managed Agents, where Anthropic hosts the agent loop and a sandbox for each session the app starts"
      ],
      "answer": 3,
      "explanation": "Managed Agents is the managed, sandboxed runtime: the loop, the tool-execution environment and the session state are hosted for you. The Agent SDK and a hand-rolled loop are harnesses you run yourself, which is the work this team wants to avoid, and a batch request is one asynchronous model call rather than a stateful session.",
      "sources": []
    },
    {
      "id": "developer-foundations-community-mix-1-54",
      "scenario": "",
      "domain": 2,
      "stem": "A streaming client receives an error frame in the SSE body after the HTTP response already started. Which statement about the `overloaded_error` that can appear in that frame is accurate?",
      "options": [
        "It signals that the organization hit its own request or token rate limit, mapping to HTTP 429 in a non-streaming response.",
        "It signals that the request body failed schema validation, mapping to HTTP 400 in a non-streaming response.",
        "It signals that the API key was rejected as invalid or revoked, mapping to HTTP 401 in a non-streaming response.",
        "It signals that the API is temporarily short on capacity for many users, mapping to HTTP 529 in a non-streaming response."
      ],
      "answer": 3,
      "explanation": "A. Incorrect: hitting your organization's own request or token limits produces `rate_limit_error`, which maps to 429. `overloaded_error` reflects capacity pressure on the API itself, not your usage.\n\nB. Incorrect: a body that fails validation produces `invalid_request_error`, which maps to 400. `overloaded_error` says nothing about the payload, so editing the request would not help.\n\nC. Incorrect: a rejected or revoked key produces `authentication_error`, which maps to 401. That check runs before streaming begins, so it would not arrive as an in-stream event, and it is unrelated to `overloaded_error`.\n\nD. Correct: `overloaded_error` in a stream is the in-stream counterpart of a 529. It reports temporary capacity pressure on the API, not a problem with your request or account, and a later retry can succeed.",
      "sources": []
    },
    {
      "id": "developer-foundations-community-mix-1-55",
      "scenario": "",
      "domain": 2,
      "stem": "Which `stop_reason` tells you the response ended because it filled the model's context window, as opposed to hitting the `max_tokens` value you set?",
      "options": [
        "`max_tokens`",
        "`end_turn`",
        "`model_context_window_exceeded`",
        "`pause_turn`"
      ],
      "answer": 2,
      "explanation": "C means the response ran into the model's context window limit. A means it hit your own `max_tokens` cap. D means a server-side tool loop paused and should be continued, and B means Claude finished naturally. The first two both mean the output may be incomplete and shouldn't be parsed as a finished answer.",
      "sources": []
    },
    {
      "id": "developer-foundations-community-mix-1-56",
      "scenario": "",
      "domain": 2,
      "stem": "A response comes back with stop_reason set to max_tokens. What happened?",
      "options": [
        "The output reached the max_tokens limit and was cut off before the model finished",
        "The input exceeded the context window and the request was rejected with a 400",
        "The model reached the natural end of its turn, so the text is complete as returned",
        "The model emitted a tool_use block and is waiting for a tool_result from your code"
      ],
      "answer": 0,
      "explanation": "max_tokens means truncation: the output hit the cap you set. Raise the limit or continue the response. end_turn is the natural finish, and an oversized input fails before any stop_reason is produced.",
      "sources": []
    },
    {
      "id": "developer-foundations-community-mix-1-57",
      "scenario": "",
      "domain": 1,
      "stem": "Which pattern fits 'translate, then have a second call grade the translation, then revise until it passes'?",
      "options": [
        "Routing by input type",
        "Orchestrator-workers",
        "Parallel sectioning",
        "Evaluator-optimizer loop"
      ],
      "answer": 3,
      "explanation": "Generate, evaluate, refine. Orchestrator-workers splits a task across workers; it does not grade and revise.",
      "sources": []
    },
    {
      "id": "developer-foundations-community-mix-1-58",
      "scenario": "",
      "domain": 2,
      "stem": "A downstream parser broke after your model outputs changed format overnight. Nobody touched the code. Which TWO practices prevent this kind of silent change? (Select TWO)",
      "options": [
        "Always call the newest model alias, so production picks up every improvement automatically",
        "Pin a specific model version in production and upgrade on purpose after running evals",
        "Keep prompts under version control (or in a prompt registry) and run evals before changing them",
        "Edit prompts directly in production for speed, so that fixes reach users the same day",
        "Add retries around the parser"
      ],
      "answer": [
        1,
        2
      ],
      "explanation": "Pinning (B) keeps model behavior fixed until you choose to move, and versioned prompts (C) make every behavior change reviewable and revertible. A floating alias (A) and direct production edits (D) are how silent changes happen. Retries (E) repeat the same broken output.",
      "sources": []
    },
    {
      "id": "developer-foundations-community-mix-1-59",
      "scenario": "",
      "domain": 3,
      "stem": "Which files should hold a team's shared Claude Code permission rules (for example, allowing `Bash(npm run test *)`) and one developer's personal overrides for the same project?",
      "options": [
        "`~/.claude/settings.json` for the team; the project's `.claude/settings.json` for the developer's own overrides",
        "`CLAUDE.md` for both, with the developer's overrides in a section at the end",
        "Committed `.claude/settings.json` for the team; gitignored `.claude/settings.local.json` for the developer",
        "`.mcp.json` for the team, and `CLAUDE.local.md` in the project root for the developer"
      ],
      "answer": 2,
      "explanation": "The project settings file is shared through version control, and the local settings file holds personal overrides for that project without being committed (C). User-level settings (A) apply to one person across all projects. `CLAUDE.md` files (B, D) hold instructions, while permissions are enforced from settings files, and `.mcp.json` configures MCP servers.",
      "sources": []
    },
    {
      "id": "developer-foundations-community-mix-1-60",
      "scenario": "",
      "domain": 8,
      "stem": "An agent calls `create_shipment` with inputs that sometimes have the wrong type (weight as a string) or miss required fields, which breaks your handler. Which API feature addresses this at the source?",
      "options": [
        "`strict: true` on the tool definition, so tool inputs follow the `input_schema`",
        "`tool_choice` set to `auto`, so the model decides when to call the tool",
        "A longer, more detailed tool description that explains each of the fields and its type",
        "A higher effort level, so the model checks its tool inputs more carefully"
      ],
      "answer": 0,
      "explanation": "Strict tool use applies schema validation to the tool's inputs (A). A better description (C) helps the model pick and fill the tool and still guarantees nothing. `auto` (B) is the default and changes nothing. More effort (D) changes how much the model reasons and still can't guarantee types.",
      "sources": []
    },
    {
      "id": "developer-foundations-community-mix-1-61",
      "scenario": "",
      "domain": 4,
      "stem": "After you add a new tool named `get order status`, every request returns 400 `invalid_request_error`. What is the first move?",
      "options": [
        "Retry with exponential backoff, since a newly added tool can take a few minutes to register",
        "Rewrite the system prompt to explain the new tool and when the agent should call it",
        "Switch to a different model that supports more flexible tool names in its requests",
        "Fix the request: tool names can't contain spaces, so rename it (for example, `get_order_status`)"
      ],
      "answer": 3,
      "explanation": "A 400 is a client error caused by the request itself, and a tool name with spaces breaks the documented pattern `^[a-zA-Z0-9_-]{1,128}$` (D). Retries (A) repeat the same invalid request. The model (C) and the prompt (B) play no part in request validation.",
      "sources": []
    },
    {
      "id": "developer-foundations-community-mix-1-62",
      "scenario": "",
      "domain": 8,
      "stem": "Your app connects to an MCP server over streamable HTTP. What must the client handle?",
      "options": [
        "Session handling and authentication for the remote server",
        "Selecting which model the server should use for its tools",
        "Spawning the server as a local subprocess over stdio",
        "Compiling the server from source before each connection"
      ],
      "answer": 0,
      "explanation": "Remote transport implies auth and sessions. Subprocess spawning is the stdio transport, not HTTP.",
      "sources": []
    },
    {
      "id": "developer-foundations-community-mix-1-63",
      "scenario": "",
      "domain": 8,
      "stem": "A booking agent calls `hold_seat`, which times out against the reservation system. The harness logs the exception and leaves that tool out of the follow-up user message, sending back the other two results it did get. The next API call fails with a 400 before the model sees anything. What should the harness send instead?",
      "options": [
        "The two successful results plus a text block describing the timeout to Claude.",
        "A `tool_result` carrying the same `tool_use_id`, `is_error: true`, and the timeout detail.",
        "A rewound conversation with the assistant turn holding the tool calls removed.",
        "A retry of `hold_seat` in a tight loop, so the turn stays clean once one attempt lands."
      ],
      "answer": 1,
      "explanation": "Each `tool_use` block in an assistant turn needs a matching `tool_result` in the user turn that follows; leaving one out makes the turn structurally incomplete, which is what the 400 reports. Returning the failure as a result with `is_error: true` satisfies that pairing and hands Claude the information it needs to retry, route around the system, or tell the caller.",
      "sources": []
    },
    {
      "id": "developer-foundations-community-mix-1-64",
      "scenario": "",
      "domain": 7,
      "stem": "A developer put the production API key into a system-prompt template in the repository 'so the agent can call internal APIs.' Which TWO steps fix this? (Select TWO)",
      "options": [
        "Have your tool code authenticate to the internal APIs, so the model never sees the credential",
        "Move the key to the end of the prompt, where users are less likely to see it",
        "Tell the model in the system prompt never to reveal the key to anyone who asks for it",
        "Base64-encode the key in the template so it isn't readable in plain text",
        "Rotate the key, and store secrets in environment variables or a secret manager"
      ],
      "answer": [
        0,
        4
      ],
      "explanation": "A key in a repository and a prompt is already exposed, so it gets rotated and stored properly (E), and credentials belong in the code that executes tools, outside the model's context (A). Encoding (D) is trivially reversed, an instruction (C) is probabilistic, and moving the key (B) keeps it in the prompt.",
      "sources": []
    },
    {
      "id": "developer-foundations-community-mix-1-65",
      "scenario": "",
      "domain": 5,
      "stem": "A team is moving a document-summary feature from an older model to a newer one. Its cost forecast and chunk sizes reuse token counts measured on the older model. After the switch, some requests fail for exceeding the context window and input spend is clearly above forecast, although the prompts are unchanged. What should the team do?",
      "options": [
        "Estimate tokens from character counts, at about four characters per token, and shrink each chunk to match",
        "Recount the prompts and chunks with the token counting endpoint for the new model, then resize and re-forecast",
        "Treat the higher spend as a list-price change and raise the budget, keeping the current chunk sizes as they are",
        "Send the summaries through the Batches API so that the larger requests are accepted and billed at a lower rate"
      ],
      "answer": 1,
      "explanation": "B is correct. Token counts depend on the model's tokenizer, and newer models can produce noticeably more tokens for the same text, so counts must be measured again against the target model before sizing chunks or forecasting cost.\n\nA fails because a characters-per-token rule of thumb is only an approximation and ignores the tokenizer change.\n\nC fails because the extra spend comes from more tokens for the same text, and unchanged chunks keep overflowing the context window.\n\nD fails because batching changes how requests are processed and billed, not whether an oversized request fits the context window.",
      "sources": []
    },
    {
      "id": "developer-foundations-community-mix-1-66",
      "scenario": "",
      "domain": 7,
      "stem": "Your research assistant retrieves passages from an internal wiki that partner vendors can edit. Twice this month it summarised a page and then called `create_ticket` with content nobody asked for. Retrieval already hands the passages back as tool results, and the system prompt already describes them as untrusted. What should you add to the retrieval path?",
      "options": [
        "Raise the number of passages retrieved per query, so a single poisoned page carries less weight, which is the lever to reach for when answers come back thin because too little context was returned.",
        "A classification call on a small model for each retrieved passage, reporting whether it contains redirection attempts, with a stripped summary substituted when it does.",
        "A move of the retrieved passages into the system prompt, so the model can weigh them against your instructions directly.",
        "Few-shot examples of well-formed summaries, so the model has a stronger template to follow when the summaries coming back vary in shape from one page to the next."
      ],
      "answer": 1,
      "explanation": "Placement and prompt policy are already in place, so the remaining gap is that nothing inspects the retrieved text before it enters the context. Screening each tool output with a lightweight classifier whose verdict is constrained by structured outputs gives your application code a value it can branch on, so a flagged passage is replaced rather than delivered. The screen is a separate decision point, which is what makes it enforceable rather than advisory.",
      "sources": []
    },
    {
      "id": "developer-foundations-community-mix-1-67",
      "scenario": "",
      "domain": 2,
      "stem": "A request sets `max_tokens` to 2,000 and enables extended thinking with a thinking budget of 4,000 tokens. The API returns a 400 error. Which change fixes the request?",
      "options": [
        "Send the request with `max_tokens` omitted and `budget_tokens` set to 4,000 in the `thinking` object of the request body.",
        "Send the request with `max_tokens` set to 8,000 and `budget_tokens` set to 4,000 in the `thinking` object of the request body.",
        "Send the request with `max_tokens` set to 2,000 and `budget_tokens` set to 4,000, plus `stream` set to true in the request body.",
        "Send the request with `max_tokens` set to 2,000 and `budget_tokens` set to 8,000 in the `thinking` object of the request body."
      ],
      "answer": 1,
      "explanation": "A. Wrong: `max_tokens` is a required field on a Messages request, and the output limit is never derived from the thinking budget. Omitting it produces a different validation error.\n\nB. Correct: thinking tokens count toward `max_tokens`, and `budget_tokens` must be lower than it. An 8,000-token cap leaves room above the 4,000-token budget, so the request validates.\n\nC. Wrong: streaming only changes how the response is delivered. The rule that `budget_tokens` must be less than `max_tokens` is checked either way, so the 4,000 budget under a 2,000 cap still returns a 400 error.\n\nD. Wrong: a larger budget widens the gap instead of closing it. `budget_tokens` has to stay below `max_tokens`, and an 8,000-token budget under a 2,000-token cap is still rejected.",
      "sources": []
    },
    {
      "id": "developer-foundations-community-mix-1-68",
      "scenario": "",
      "domain": 1,
      "stem": "A payments agent has a Python PreToolUse callback that asks a policy service about each payment call. Its matcher sets on_failure to block. During a 20 minute outage of that service, all payment calls went ahead. The log shows that the callback ran for each one, printed \"policy service unreachable\" and returned an empty object from its except branch within a second. Which change makes the guard stop payments in the next outage?",
      "options": [
        "Set a short timeout on the guard's matcher, so that a run still waiting for the service is stopped and the call blocked.",
        "Let the service's exception leave the callback after it is printed, and remove the return that now takes its place.",
        "List the remaining payment tools in the guard's matcher, so that the callback runs for the payment calls that went ahead.",
        "Set the matcher's on_failure option to block, so that a run that fails no longer lets the payment call go ahead."
      ],
      "answer": 1,
      "explanation": "A handled error is not a failure.\n\nThe block setting acts when a callback fails: when it raises, or returns nothing valid. This callback caught its own error and returned an empty object, which means it has no opinion, so the calls went on through the normal flow. Letting the error propagate turns the outage into a failure, and the setting then blocks the payment. Error handling that keeps an app running can quietly open a guard, so check what the guard returns when its dependency is down.\n\nA. This suits a callback that hangs, since a PreToolUse timeout blocks the call. Here each run ended within a second, long before any timeout.\n\nB. Correct. A callback that raises has failed, and that is what the block setting acts on. The caught error made the run look like one with no opinion.\n\nC. This suits a guard that does not see some calls. The log shows that it ran for each payment call, so its answer was the problem.\n\nD. The matcher already has this setting. It did not act because the callback handled its own error, so no run counted as failed.",
      "sources": [
        "https://code.claude.com/docs/en/agent-sdk/hooks"
      ]
    },
    {
      "id": "developer-foundations-community-mix-1-69",
      "scenario": "",
      "domain": 3,
      "stem": "A platform team has a proven Claude Code setup: a code-review Skill, a security-review subagent, a hook that blocks pushes to main, and an internal MCP server. Forty product teams in separate repositories should install it and receive updates. What is the best way to distribute it?",
      "options": [
        "Document the setup on the wiki and let each team rebuild it to suit its own repository",
        "A versioned plugin in an internal marketplace, so teams install it once and receive updates",
        "Copy the files into each repository's `.claude/` folder, so every team has its own setup",
        "Put the files in each developer's user-level `~/.claude/` folder through an onboarding script"
      ],
      "answer": 1,
      "explanation": "A plugin bundles skills, subagents, hooks and MCP servers as one installable unit with versions, and a marketplace handles distribution and updates (B). Copies in forty repositories (C) drift apart with every change. A wiki (A) depends on forty teams rebuilding it correctly. User-level folders (D) reach one machine at a time and nothing in the repository.",
      "sources": []
    },
    {
      "id": "developer-foundations-community-mix-1-70",
      "scenario": "",
      "domain": 2,
      "stem": "An ingestion pipeline uploads PDF, DOCX and XLSX files through the Files API and references every file_id in a document block. PDFs work; the DOCX and XLSX requests fail with an invalid request error. What is the correct fix?",
      "options": [
        "Retry the failed requests with exponential backoff, since file processing errors are usually transient",
        "Convert DOCX to PDF or text for document blocks, and pass spreadsheets to code execution as container uploads",
        "Upload the files again with the content type set to application/pdf, so that the document block accepts them",
        "Reference the DOCX and XLSX files in image blocks instead, because image blocks accept any binary format"
      ],
      "answer": 1,
      "explanation": "Document blocks take PDF and plain text; other formats must be converted, or uploaded for the code execution tool when the goal is to analyze data. A block type that does not match the file is a client error, so retrying cannot help, image blocks take images only, and mislabeling the content type does not change what the file is.",
      "sources": []
    }
  ]
};
