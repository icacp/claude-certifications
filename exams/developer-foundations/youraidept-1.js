// Claude Certified Developer – Foundations · Your AI Department mock 1
// Source: Your AI Department (YAID), https://youraidept.com/network/claude-certification-practice-exam (unofficial practice material)
window.EXAM_DATA = {
  "id": "developer-foundations/youraidept-1",
  "name": "Your AI Department mock 1",
  "kind": "mock",
  "title": "Claude Certified Developer – Foundations",
  "subtitle": "Your AI Department mock 1 · 70 questions",
  "timeLimitSec": 7200,
  "passScaled": 720,
  "note": "Unofficial CCDV-F practice by Your AI Department (YAID): 70 questions in 120 minutes, like the real exam, weighted by the exam guide's domains.",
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
    "name": "Your AI Department (YAID)",
    "url": "https://youraidept.com/network/claude-certification-practice-exam"
  },
  "questions": [
    {
      "id": "developer-foundations-youraidept-1-1",
      "scenario": "",
      "domain": 1,
      "stem": "An orchestrator splits the refactor of one tightly coupled module across five parallel subagents, one per file. The merged result does not compile because the subagents renamed shared functions in different ways. What is the better decomposition?",
      "options": [
        "Keep the five subagents, and have each one finish by reading the other four transcripts and reconciling its edits",
        "Have one agent make the coupled edits in sequence, and keep subagents for independent work like finding callers",
        "Use more subagents, so that each one owns a smaller part of a file and makes fewer changes that could conflict",
        "Add a sixth subagent whose only job is to resolve the conflicts after the other five have finished their edits"
      ],
      "answer": 1,
      "explanation": "Subagents pay off when subtasks are independent, because each works in its own context and cannot see the others' decisions. Coupled edits need shared state, so one agent should make them in order. Reconciliation steps and extra workers treat the symptom and multiply the conflicts.",
      "sources": []
    },
    {
      "id": "developer-foundations-youraidept-1-2",
      "scenario": "",
      "domain": 3,
      "stem": "CLAUDE.md tells Claude to run the formatter after editing any file. In long sessions Claude sometimes skips it, and later edits are made against unformatted code. Which mechanism makes formatting happen every time?",
      "options": [
        "A /format skill that describes the formatter command, which Claude can invoke whenever it judges it relevant",
        "A PostToolUse hook matching Edit and Write that runs the formatter on the changed file after every edit",
        "A stronger CLAUDE.md instruction that marks the formatting rule as mandatory and repeats it in each section",
        "A formatting subagent that the main conversation is told to call once it has finished making all of its edits"
      ],
      "answer": 1,
      "explanation": "Hooks run at lifecycle events regardless of what the model decides, so a PostToolUse hook on the editing tools formats after every edit. CLAUDE.md instructions and skills are context the model may or may not act on, and a subagent still depends on the model remembering to call it.",
      "sources": []
    },
    {
      "id": "developer-foundations-youraidept-1-3",
      "scenario": "",
      "domain": 3,
      "stem": "An organization's managed settings deny Bash(curl *). A developer adds an allow rule for the same command to .claude/settings.local.json in one project. What happens when Claude tries to run curl there?",
      "options": [
        "It prompts the developer, because an allow rule and a deny rule for the same command resolve to asking",
        "It runs, because project local settings are the most specific scope and override every broader settings file",
        "It is blocked, because managed settings cannot be overridden and a matching deny rule beats any allow rule",
        "It runs in that one project, because local settings sit above shared project settings in the precedence order"
      ],
      "answer": 2,
      "explanation": "Managed settings are the top of the precedence order, permission lists merge across scopes, and rules are evaluated deny first, then ask, then allow. Local settings do outrank shared project and user settings, but nothing a developer sets overrides a managed deny.",
      "sources": []
    },
    {
      "id": "developer-foundations-youraidept-1-4",
      "scenario": "",
      "domain": 1,
      "stem": "Which loop correctly implements a tool-using agent?",
      "options": [
        "Call the model once with tool_choice any and return the first tool_use arguments",
        "Call the model; on tool_use run the tool, append the result, call again; stop on end_turn or a turn cap",
        "Call the model repeatedly until its text no longer mentions any tool by name",
        "Run every declared tool up front with default arguments, then pass all of the results to the model in a single call"
      ],
      "answer": 1,
      "explanation": "The agent loop alternates model turns and tool execution until the model ends its turn or a safety limit stops it. Running tools up front skips the model's decision about which tool to call and with what arguments.",
      "sources": []
    },
    {
      "id": "developer-foundations-youraidept-1-5",
      "scenario": "",
      "domain": 1,
      "stem": "Why give each workflow step one responsibility?",
      "options": [
        "Each step becomes testable on its own and failures are easier to localize",
        "It lets every step share one system prompt across the whole workflow, which keeps behavior consistent",
        "Smaller steps use fewer tokens per run, which lowers cost",
        "The API rejects steps that combine more than one tool"
      ],
      "answer": 0,
      "explanation": "Single-purpose steps are debuggable. Token savings are not guaranteed, and the API has no such rule.",
      "sources": []
    },
    {
      "id": "developer-foundations-youraidept-1-6",
      "scenario": "",
      "domain": 4,
      "stem": "A retrieval assistant told a user that returns are accepted for 90 days; the policy says 30. The trace shows that the passages retrieved for that request were about shipping, and the prompt has no instruction for missing information. What is the root cause, and what is the fix?",
      "options": [
        "Retrieval supplied irrelevant passages and the prompt left no way out; fix retrieval and add a not-found rule",
        "The model ignores its context when it is confident; replace it with a larger model that follows context better",
        "The policy document is too long for the model to read; shorten the policy so that it fits in fewer tokens",
        "The user's question was ambiguous; add a clarifying question before every answer that the assistant gives"
      ],
      "answer": 0,
      "explanation": "The request never contained the returns policy, so the model filled the gap from general knowledge. The cause is upstream of the model: retrieval quality, plus a prompt that never said what to do when the answer is absent. A different model would be given the same wrong passages, and the question itself was clear.",
      "sources": []
    },
    {
      "id": "developer-foundations-youraidept-1-7",
      "scenario": "",
      "domain": 2,
      "stem": "Your app sends an image for analysis. How is it included?",
      "options": [
        "As a file uploaded through the Files API and referenced from the tools array by its file id",
        "As a data URL pasted into the text of the user message",
        "As an image content block, with a base64 or URL source, inside a user message",
        "As an image block inside the system parameter next to the instructions"
      ],
      "answer": 2,
      "explanation": "Images are content blocks in the user turn with a source of type base64 or url. The system parameter and the tools array do not carry images.",
      "sources": []
    },
    {
      "id": "developer-foundations-youraidept-1-8",
      "scenario": "",
      "domain": 2,
      "stem": "A product manager edits the production system prompt in an admin panel. Quality drops, and nobody can say which prompt version produced which responses or how to get back to the previous one. Which practice prevents this?",
      "options": [
        "Keep a copy of the previous prompt in a shared document, and paste it back if a new edit causes problems",
        "Freeze the production prompt permanently, and handle new requirements in application code from now on",
        "Version prompts in source control, promote them through staging with evals, and log the version per request",
        "Restrict the admin panel to engineers, so that prompt edits are made by people who understand the system"
      ],
      "answer": 2,
      "explanation": "A prompt is configuration that changes behavior, so it needs the same lifecycle as code: versioned, tested before promotion, traceable in logs and reversible. Access limits and manual copies do not provide traceability or tested rollouts, and a frozen prompt cannot keep up with the product.",
      "sources": []
    },
    {
      "id": "developer-foundations-youraidept-1-9",
      "scenario": "",
      "domain": 6,
      "stem": "During a feature build, Claude needs to know where rate limiting is implemented. Finding out means reading about forty files, none of which matter to the feature afterwards. How should the session handle it?",
      "options": [
        "Read the forty files in the main session, then compact the conversation once the answer has been found",
        "Paste all forty files into the next user message, so that they are read in one turn instead of in forty",
        "Raise the effort level, so that the model can infer the location without opening most of the files",
        "Delegate the search to a subagent that reads the files in its own context and returns a short answer"
      ],
      "answer": 3,
      "explanation": "A subagent does the reading in a separate context window and hands back only the conclusion, so the main session never carries the forty files. Reading and then compacting spends the context first and risks losing feature details in the summary, and pasting the files costs the same tokens in one go.",
      "sources": []
    },
    {
      "id": "developer-foundations-youraidept-1-10",
      "scenario": "",
      "domain": 2,
      "stem": "A retry wrapper resends every non-200 response five times with exponential backoff. Logs show malformed requests returning 400 five times each, and during a traffic spike the wrapper ignored the retry-after header on 429 responses. How should it be corrected?",
      "options": [
        "Fail fast on 400, honor retry-after on 429, and back off with jitter on 500 and 529 up to a retry limit",
        "Stop retrying altogether, and return every error to the caller so that each service decides what to do",
        "Retry every error class with a fixed one-second delay, and keep going until the request eventually succeeds",
        "Retry 400s after reformatting the body automatically, and fail fast on 429 and 529 to protect the callers"
      ],
      "answer": 0,
      "explanation": "Error classes mean different things. A 400 invalid_request_error fails the same way every time, so it should surface at once. A 429 says when to come back, and 500 or 529 are transient server-side conditions that suit capped backoff. Blanket retries waste calls on permanent errors, and no retries turns brief overloads into user-facing failures.",
      "sources": []
    },
    {
      "id": "developer-foundations-youraidept-1-11",
      "scenario": "",
      "domain": 2,
      "stem": "A multi-turn app appends every response to the history. After 50 turns the requests fail. What is the fix?",
      "options": [
        "Raise max_tokens so the model has room to answer the longer thread",
        "Trim or summarize older turns to stay inside the context window",
        "Add a cache_control breakpoint so cached turns are excluded from the limit",
        "Switch to a model with extended thinking to handle the longer input"
      ],
      "answer": 1,
      "explanation": "History grows; manage it. Cached tokens still occupy the context window, and max_tokens only limits output.",
      "sources": []
    },
    {
      "id": "developer-foundations-youraidept-1-12",
      "scenario": "",
      "domain": 7,
      "stem": "An analytics agent answers questions from sales dashboards. For convenience it was given a run_sql tool backed by the database owner account, and a reviewer flags the design. Which change applies least privilege without breaking the agent?",
      "options": [
        "Connect with a read-only role limited to the reporting views, and reject anything that is not a single SELECT",
        "Keep the owner account, and log every statement so that destructive queries can be reviewed the next morning",
        "Remove the SQL tool, and have analysts paste query results into the conversation whenever they need an answer",
        "Keep the owner account, and add a tool description line saying the agent should only run SELECT statements"
      ],
      "answer": 0,
      "explanation": "The agent needs to read a few views, so the database role should allow exactly that and the tool should refuse other statements. A description line is advisory, logging records the damage rather than preventing it, and removing the tool breaks the function the agent exists for.",
      "sources": []
    },
    {
      "id": "developer-foundations-youraidept-1-13",
      "scenario": "",
      "domain": 6,
      "stem": "A product-description prompt includes one example, about a red ceramic mug. A regression eval shows that most outputs now mention color first, match the example's length and reuse its phrases. Which revision fits?",
      "options": [
        "Remove the example, and describe the desired style in three additional sentences of instructions instead",
        "Move the single example from the user message into the system prompt, so that it carries less weight",
        "Keep the single example, and add a line that tells the model not to copy the wording of the example",
        "Replace it with several varied examples that differ in product, length and structure, each wrapped in tags"
      ],
      "answer": 3,
      "explanation": "The model is generalizing from a sample of one, so it copies incidental features. Several diverse examples show what is constant and what may vary. Dropping examples loses the format signal, a do-not-copy line fights the example instead of fixing it, and placement does not change what a single example teaches.",
      "sources": []
    },
    {
      "id": "developer-foundations-youraidept-1-14",
      "scenario": "",
      "domain": 1,
      "stem": "In a hand-rolled agent loop, the model returns one assistant turn with three tool_use blocks. The harness runs the first tool and sends its tool_result, and the API rejects the next request, reporting tool_use ids without tool_result blocks. What is the correct handling?",
      "options": [
        "Remove the second and third tool_use blocks from the history before sending the first tool_result to the model",
        "Retry the original request until the model returns a single tool_use block, since one call per turn is the limit",
        "Run all three tools and return three tool_result blocks, each with its tool_use_id, in a single user message",
        "Run the three tools one at a time, and send a separate request to the model after each individual tool_result"
      ],
      "answer": 2,
      "explanation": "Every tool_use block in an assistant turn needs a matching tool_result in the next user message, so the harness must answer all three together. Sending one result per request leaves the other calls unanswered, editing the assistant turn corrupts the history, and several calls in one turn are normal behavior.",
      "sources": []
    },
    {
      "id": "developer-foundations-youraidept-1-15",
      "scenario": "",
      "domain": 2,
      "stem": "Every request includes the same 30,000-token reference manual followed by a short question. How do you cut cost?",
      "options": [
        "Upload the manual through the Files API so its tokens are billed once instead of per request",
        "Send the question first and the manual second so the model reads the task before the context",
        "Put a cache_control breakpoint on the manual block so the prefix is reused across requests",
        "Lower the effort level and max_tokens so each request generates fewer billable output tokens"
      ],
      "answer": 2,
      "explanation": "Prompt caching reuses a stable prefix. The manual is the prefix; the question changes each time and comes after the breakpoint. Files API uploads still count as input tokens on every request that references them.",
      "sources": []
    },
    {
      "id": "developer-foundations-youraidept-1-16",
      "scenario": "",
      "domain": 2,
      "stem": "You need consistent structured data from many documents. Which approach is most robust?",
      "options": [
        "Use structured outputs with a JSON schema for the fields, and validate each response before it is used",
        "Extract the values from free text with regular expressions tuned on sample documents",
        "Ask for a markdown table in the prompt, give one example row, and split each returned row on the pipe character",
        "Ask for JSON in the prompt with one example, trusting the output to be well formed"
      ],
      "answer": 0,
      "explanation": "Schema-constrained output gives reliable structure; validation catches the rest, such as a truncated response. Asking for JSON in the prompt makes valid output likely but does not guarantee it, and the newest models reject forcing a tool with tool_choice.",
      "sources": []
    },
    {
      "id": "developer-foundations-youraidept-1-17",
      "scenario": "",
      "domain": 5,
      "stem": "A nightly job summarizes 80,000 unrelated documents. Each request holds one long document and a short instruction, and nothing substantial is shared between requests. A developer adds a cache breakpoint to every request, and the bill goes up slightly. What should replace this?",
      "options": [
        "Keep the breakpoints and send the requests in parallel, so that they can read one another's cache entries",
        "Remove the breakpoints and add a long shared system prompt, so that there is finally a prefix to cache",
        "Keep the breakpoints and extend the cache lifetime, so that the cached documents are reused the next night",
        "Remove the breakpoints, and submit the job through the Message Batches API for its discounted pricing"
      ],
      "answer": 3,
      "explanation": "Caching pays only when a prefix is read again; here every request writes an entry at a premium and nothing reads it. The workload is large and not latency-sensitive, which is what batch pricing is for. A longer lifetime or parallel sends do not create reuse between unrelated documents, and padding the prompt adds tokens in order to discount them.",
      "sources": []
    },
    {
      "id": "developer-foundations-youraidept-1-18",
      "scenario": "",
      "domain": 3,
      "stem": "A platform team maintains three skills, a review subagent, a lint hook and an MCP server configuration. They want forty repositories to use the same set and to receive updates as one versioned unit. What should they build?",
      "options": [
        "A plugin that bundles the components, published in a marketplace that each repository's settings enable",
        "A script that copies the team's .claude directory into every repository whenever one of its files changes",
        "A user-level ~/.claude directory that each developer sets up by hand from instructions on the team wiki",
        "A shared CLAUDE.md on a network drive that each repository's own CLAUDE.md pulls in with an @path import"
      ],
      "answer": 0,
      "explanation": "Plugins are the packaging layer: one installable unit that bundles skills, subagents, hooks and MCP servers, distributed through a marketplace and enabled in project settings. CLAUDE.md imports carry instructions only, copied files drift apart, and per-developer setup is neither versioned nor consistent.",
      "sources": []
    },
    {
      "id": "developer-foundations-youraidept-1-19",
      "scenario": "",
      "domain": 8,
      "stem": "An agent can call issue_refund(order_id, amount). Policy says that refunds above a set amount need a manager's approval. Which approval pattern enforces that?",
      "options": [
        "Add a confirmed parameter to the tool, which the model must set to true once it has checked with a manager",
        "Put the policy in the system prompt, and review a weekly sample of refunds to check that it was followed",
        "Have the harness intercept the call, pause when the amount is over the threshold, and run it once approved",
        "State in the tool description that large refunds need approval and that the model must ask before calling"
      ],
      "answer": 2,
      "explanation": "The gate belongs in the code that executes the tool, where the amount can be checked and the call held until a person approves. A flag the model sets is the model approving itself, a description or prompt rule is advisory, and a weekly sample finds violations after the money has gone.",
      "sources": []
    },
    {
      "id": "developer-foundations-youraidept-1-20",
      "scenario": "",
      "domain": 4,
      "stem": "A report generator's JSON fails to parse on its longest reports. The failing responses end partway through a string, and each has stop_reason max_tokens. Where is the fault, and what is the fix?",
      "options": [
        "Model output: the model is unreliable at long JSON, so move the generator to a more capable model tier",
        "Integration layer: the parser is too strict, so repair the cut-off JSON by appending the missing brackets",
        "Integration layer: the output cap is too low for long reports, so raise it and treat max_tokens as incomplete",
        "Model output: the model drifts out of JSON on long reports, so add an instruction to always close every brace"
      ],
      "answer": 2,
      "explanation": "stop_reason max_tokens says the response was cut off by the request's own limit, so the JSON is incomplete rather than malformed. The fix is in the integration: a larger cap and explicit handling of truncated responses. Prompt or model changes address a failure that did not happen, and patching brackets invents the missing content.",
      "sources": []
    },
    {
      "id": "developer-foundations-youraidept-1-21",
      "scenario": "",
      "domain": 2,
      "stem": "Which header carries your credential when calling the API directly?",
      "options": [
        "Authorization with a Bearer token",
        "anthropic-version with the key appended",
        "x-api-key with the key as its value",
        "x-anthropic-token with the key as its value"
      ],
      "answer": 2,
      "explanation": "The Anthropic API authenticates with the x-api-key header. anthropic-version is a separate required header that pins the API version.",
      "sources": []
    },
    {
      "id": "developer-foundations-youraidept-1-22",
      "scenario": "",
      "domain": 7,
      "stem": "A team uses one API key for local development, staging, production and CI. A runaway test loop exhausts the organization's rate limit and takes production down. An engineer suggests moving the services to an Admin API key 'for more headroom'. What should the team do?",
      "options": [
        "Create a workspace per environment with its own keys and limits, and reserve Admin keys for administration",
        "Keep the single shared key, and add a retry wrapper to every service so that rate-limit errors are absorbed",
        "Use the Admin API key in production only, and keep the shared key for development, staging and CI traffic",
        "Give each engineer a personal copy of the shared key, so that usage can be traced back to an individual"
      ],
      "answer": 0,
      "explanation": "Workspaces separate environments: keys are scoped to a workspace, and each workspace can carry its own spend and rate limits below the organization's, so a test loop cannot starve production. Admin keys are for managing members, workspaces and keys, and they grant far more than an inference service should hold.",
      "sources": []
    },
    {
      "id": "developer-foundations-youraidept-1-23",
      "scenario": "",
      "domain": 8,
      "stem": "A find_customers tool returns up to fifty complete customer records, around forty thousand tokens per call. The agent is slow and often picks the wrong record. How should the tool's response be reshaped?",
      "options": [
        "Return every record in full, but spread across fifty separate tool results so that each one is smaller",
        "Return the same records as base64-encoded text, so that the payload takes up fewer characters in the request",
        "Keep the full records, and add a system prompt note asking the model to read tool results more carefully",
        "Return a short ranked list with only the fields needed to choose, and a hint to narrow the query if cut off"
      ],
      "answer": 3,
      "explanation": "A tool result should be minimal and actionable: the fields the model needs to decide, a bounded number of matches, and guidance on what to do next. Encoding makes the payload larger and unreadable, a prompt note does not shrink it, and splitting the same data across results costs the same context.",
      "sources": []
    },
    {
      "id": "developer-foundations-youraidept-1-24",
      "scenario": "",
      "domain": 4,
      "stem": "A team is building a golden set for a returns-policy assistant. Which source produces the most useful set?",
      "options": [
        "Real user questions, including known failures and out-of-scope requests, with expected outcomes set by experts",
        "Fifty questions written by the prompt's author, with the current prompt's answers saved as the expected output",
        "Several thousand questions generated by a model in one pass, with the same model's answers as the reference",
        "The ten example questions from the product's marketing page, each paired with the answer shown on that page"
      ],
      "answer": 0,
      "explanation": "A golden set should reflect real traffic, include the hard cases and the ones that should be declined, and carry expected results decided by people who know the policy. Using the system's own output as the reference only measures whether it still agrees with itself, and a handful of showcase questions misses the failures that matter.",
      "sources": []
    },
    {
      "id": "developer-foundations-youraidept-1-25",
      "scenario": "",
      "domain": 1,
      "stem": "A bank's agent must run SQL against a database that cannot be reached from outside its private network, and policy forbids copying that data elsewhere. The platform team already runs Kubernetes and wants to own retries and checkpointing in the loop. Which choice fits?",
      "options": [
        "A managed agent with an Anthropic-hosted cloud sandbox, with a nightly database export mounted into each session",
        "The Messages API MCP connector, pointed at a new public endpoint that proxies queries through to the database",
        "A managed agent in a cloud sandbox, with the database password placed in the system prompt so that it can connect",
        "A self-hosted harness, such as the Agent SDK in the bank's own cluster, so that tools execute inside the network"
      ],
      "answer": 3,
      "explanation": "Where the tools execute is the deciding constraint: the queries must run inside the private network and the team wants control of the loop, so a self-hosted harness fits. Exporting the data or exposing the database publicly breaks the policy, and a secret in the system prompt is readable by anything that can influence the model.",
      "sources": []
    },
    {
      "id": "developer-foundations-youraidept-1-26",
      "scenario": "",
      "domain": 6,
      "stem": "A system prompt says 'Do not use markdown.' A regression eval still finds bullet lists in about a fifth of the responses. Which revision is most likely to close the gap?",
      "options": [
        "State the wanted format instead, such as 'Write in plain prose paragraphs', and write the prompt that way",
        "Lower max_tokens, so that responses are too short for the model to organize them into a bulleted list",
        "Strip markdown characters from each response with a regular expression before it is displayed to the user",
        "Repeat the prohibition in capital letters at the start and again at the end of the system prompt for emphasis"
      ],
      "answer": 0,
      "explanation": "Telling the model what to produce works better than telling it what to avoid, and the style of the prompt influences the style of the reply. Shouting the prohibition repeats the weaker framing, a regex hides the symptom and mangles legitimate characters, and a token cap truncates answers.",
      "sources": []
    },
    {
      "id": "developer-foundations-youraidept-1-27",
      "scenario": "",
      "domain": 4,
      "stem": "A ticket classifier gives the same ticket different categories on different runs. The prompt lists five category names and says 'categorize appropriately'. Which recovery addresses the cause?",
      "options": [
        "Classify each ticket five times and take the majority label, so that run-to-run disagreement is voted away",
        "Cache the first label for each ticket, so that the same ticket can never be shown with a different category",
        "Move to the most capable model tier, since larger models are more consistent on short classification tasks",
        "Define each category with criteria and boundary examples, and constrain the output to the five labels"
      ],
      "answer": 3,
      "explanation": "The categories are undefined, so several labels are defensible and the model picks among them. Definitions, examples for the borderline cases and an enumerated output remove the ambiguity. Voting and caching hide the inconsistency at extra cost or by freezing an arbitrary answer, and a larger model still has no definition to apply.",
      "sources": []
    },
    {
      "id": "developer-foundations-youraidept-1-28",
      "scenario": "",
      "domain": 6,
      "stem": "What is the benefit of putting the system prompt in the system parameter rather than the first user message?",
      "options": [
        "It removes the instructions from the request's input token count",
        "It lets you change instructions mid-conversation without a new request",
        "Standing instructions stay stable and separate, and the prefix caches well",
        "The model gives the system parameter absolute priority over any later user turn or tool result"
      ],
      "answer": 2,
      "explanation": "Stable, separate, cacheable. The system prompt is still billed as input tokens.",
      "sources": []
    },
    {
      "id": "developer-foundations-youraidept-1-29",
      "scenario": "",
      "domain": 8,
      "stem": "A local MCP server launched over stdio works in unit tests, but the client drops the connection with parse errors soon after startup. The server prints debug lines with a plain print statement. What is the fix?",
      "options": [
        "Wrap each debug line in a JSON object, so that the client can parse it and discard it as an unknown message",
        "Send the logs to stderr, because on stdio the server's stdout must carry nothing except valid MCP messages",
        "Switch the server to Streamable HTTP, since the stdio transport does not allow a server to produce any logs",
        "Increase the client's startup timeout, so that the server has finished printing before the handshake begins"
      ],
      "answer": 1,
      "explanation": "With the stdio transport, stdout is the protocol channel, so stray output corrupts the message stream; stderr is available for logging. Changing transport is unnecessary, arbitrary JSON on stdout is still not a valid MCP message, and a longer timeout does not stop later debug lines from breaking the stream.",
      "sources": []
    },
    {
      "id": "developer-foundations-youraidept-1-30",
      "scenario": "",
      "domain": 8,
      "stem": "An agent connects to nine MCP servers that expose 180 tools between them. Tool definitions take a large share of every request, and the agent increasingly picks the wrong tool. How should the tool set be assembled?",
      "options": [
        "Cut every tool description down to a few words, so that all 180 definitions fit into far fewer tokens",
        "Send all 180 definitions twice, at the start and at the end of the tools array, so they are harder to miss",
        "Rename the tools with numeric prefixes, so that the model can refer to each of them by its number alone",
        "Keep a small core set loaded and defer the rest behind tool search, so definitions load only when needed"
      ],
      "answer": 3,
      "explanation": "Loading only the tools relevant to the task keeps context small and makes selection easier; tool search lets the model discover the rest on demand. Shortening descriptions removes the information the model uses to choose, and duplicating or renumbering definitions adds tokens or hides meaning without helping selection.",
      "sources": []
    },
    {
      "id": "developer-foundations-youraidept-1-31",
      "scenario": "",
      "domain": 7,
      "stem": "User data appears in your logs in plain text. What should change?",
      "options": [
        "Log the full request and response bodies as well so audits have complete context",
        "Redact or minimize personal data in logs and set a retention policy",
        "Encrypt the log files at rest and leave their contents unchanged",
        "Move the logs to a private bucket that only engineers can read"
      ],
      "answer": 1,
      "explanation": "Minimize and govern what you store. Encryption and access limits protect the copy but do not reduce what is collected.",
      "sources": []
    },
    {
      "id": "developer-foundations-youraidept-1-32",
      "scenario": "",
      "domain": 6,
      "stem": "With structured outputs enabled, every invoice extraction now parses. An audit still finds records where the total does not equal the sum of the line items, or the due date falls before the issue date. What is missing?",
      "options": [
        "A stricter JSON schema, since schema validation is what guarantees that the extracted values are correct",
        "A second identical extraction per invoice, keeping the first result whenever the two responses are equal",
        "A higher effort level on every request, so that the model always double-checks its arithmetic and its dates",
        "Response validation in code for the business rules, with failures sent to a retry or a human review queue"
      ],
      "answer": 3,
      "explanation": "A schema guarantees shape, not truth: a well-formed record can still be wrong. Rules such as matching totals and date order are cheap to check in code, and failures need a defined path. A stricter schema cannot express those relationships, and more effort or a duplicate call reduces errors without detecting the ones that remain.",
      "sources": []
    },
    {
      "id": "developer-foundations-youraidept-1-33",
      "scenario": "",
      "domain": 3,
      "stem": "A monorepo has a CLAUDE.md at the root and another in packages/payments/. A developer starts Claude Code from the repository root and notices that the payments instructions are not in context at startup. Why?",
      "options": [
        "Only one CLAUDE.md is read per session, and the root file takes precedence over files in nested directories",
        "CLAUDE.md files in subdirectories load on demand, when Claude reads or edits files in that subdirectory",
        "Nested CLAUDE.md files are ignored unless the root CLAUDE.md pulls them in with an @path import statement",
        "Nested CLAUDE.md files load only when they are listed under an instructions key in .claude/settings.json"
      ],
      "answer": 1,
      "explanation": "Files in the working directory and above it load at launch; files in subdirectories load when Claude works with files there. All loaded files are added to context together rather than one replacing another. Imports are optional, and settings.json does not list instruction files.",
      "sources": []
    },
    {
      "id": "developer-foundations-youraidept-1-34",
      "scenario": "",
      "domain": 1,
      "stem": "What does the Claude Agent SDK handle for you that a hand-rolled loop does not?",
      "options": [
        "Automatic retries, rate-limit backoff, and typed request and response objects",
        "Fine-tuning the model on your repository before the first run",
        "The agent loop, tool execution, permission checks, hooks, and subagents",
        "Server-side tool execution so your code does not have to handle tool_use blocks"
      ],
      "answer": 2,
      "explanation": "The Agent SDK packages the agent loop with tools, permission checks, hooks, and subagent support so you do not rebuild them. Retries and typed objects come from the plain client SDK, which still leaves the loop to you.",
      "sources": []
    },
    {
      "id": "developer-foundations-youraidept-1-35",
      "scenario": "",
      "domain": 4,
      "stem": "A moderation-support tool sometimes receives HTTP 200 responses with stop_reason refusal. The client treats them as transient errors and resends the identical request three times, with the same result. What is the correct handling?",
      "options": [
        "Increase the retry count and add jitter, since refusals clear once the service is under a lighter load",
        "Branch on stop_reason, and handle a refusal as its own outcome with a planned fallback, not a blind retry",
        "Ignore stop_reason and display whatever text the response contains, since a 200 status means success",
        "Raise max_tokens on the retry, since a refusal means the model ran out of room to finish its response"
      ],
      "answer": 1,
      "explanation": "A refusal is a successful HTTP response reporting that the model declined, so resending the same request to the same model repeats the outcome. The integration should detect it and follow a planned path, such as a fallback model, a revised request or a human. It is unrelated to load or to the output limit, and a refused response should not be shown as an answer.",
      "sources": []
    },
    {
      "id": "developer-foundations-youraidept-1-36",
      "scenario": "",
      "domain": 2,
      "stem": "A team tunes a prompt in the Claude chat app until the answers look right, then sends the same text as a user message through the API with no system prompt. The API responses differ in tone and formatting. What explains the difference?",
      "options": [
        "The chat app adds its own system prompt and features, while the API sends only what the request contains",
        "The API serves a smaller model than the chat app does, so its answers are shorter and less carefully formatted",
        "The chat app caches earlier conversations, so its answers improve over time in a way that the API cannot match",
        "API responses are post-processed to remove formatting unless a display parameter is set on the request"
      ],
      "answer": 0,
      "explanation": "Each surface wraps the model differently. The apps supply a system prompt, tools and product features, while an API request contains only the system prompt, messages and tools the developer sends. Prompts should be developed and evaluated on the surface that will run them. The other options describe behavior the API does not have.",
      "sources": []
    },
    {
      "id": "developer-foundations-youraidept-1-37",
      "scenario": "",
      "domain": 5,
      "stem": "A pipeline extracts three fields from short emails, millions of times a month. Which model tier makes sense?",
      "options": [
        "The most capable tier, since extraction errors at this scale compound quickly",
        "A mid tier with extended thinking enabled to raise accuracy on ambiguous fields",
        "The tier with the largest context window, so that long quoted email threads are not truncated before extraction",
        "The smallest tier that passes your eval, since cost and latency dominate at this volume"
      ],
      "answer": 3,
      "explanation": "Match the model to the task. Simple, high-volume extraction is where the small tier earns its keep; measure with an eval first. Thinking adds cost on every call, which is the wrong trade for short emails.",
      "sources": []
    },
    {
      "id": "developer-foundations-youraidept-1-38",
      "scenario": "",
      "domain": 5,
      "stem": "A system prompt starts with 'Current time:' and a timestamp, followed by 12,000 tokens of fixed instructions, with a cache breakpoint at the end. Usage shows cache_read_input_tokens at zero on every request. What is the fix?",
      "options": [
        "Move the timestamp out of the cached prefix, for example into the user message after the breakpoint",
        "Add a second breakpoint immediately after the timestamp, so that the timestamp is cached separately",
        "Extend the cache lifetime to one hour, so that entries survive for longer between consecutive requests",
        "Round the timestamp to the nearest second, so that requests sent close together share a cache entry"
      ],
      "answer": 0,
      "explanation": "Caching matches an exact prefix, and a value that changes on every request at the start of the prompt makes every prefix unique. Putting volatile content after the last breakpoint leaves the fixed instructions reusable. A longer lifetime or an extra breakpoint cannot help entries that never match, and a timestamp rounded to the second still changes constantly.",
      "sources": []
    },
    {
      "id": "developer-foundations-youraidept-1-39",
      "scenario": "",
      "domain": 6,
      "stem": "A benefits assistant is given the plan documents with each question. When the documents do not cover a question, it answers from general knowledge, and the answer is sometimes wrong for this plan. Which request design fixes this?",
      "options": [
        "Tell it to answer only from the documents, quote the supporting passage, and say 'not found' when there is none",
        "Send the question without the documents first, and attach the documents only when the answer seems uncertain",
        "Ask the model to rate its confidence from one to ten, and hide any answer that it scores lower than seven",
        "Tell the model that it is an expert on employee benefits, so that its general knowledge is applied more carefully"
      ],
      "answer": 0,
      "explanation": "Restricting the answer to the supplied text, requiring a supporting quote and giving an explicit way out removes the pressure to fill gaps from memory. A persona encourages the opposite, withholding the documents invites recall, and self-reported confidence is not a reliable filter.",
      "sources": []
    },
    {
      "id": "developer-foundations-youraidept-1-40",
      "scenario": "",
      "domain": 5,
      "stem": "Output tokens dominate latency for a summarization endpoint. Which lever helps most?",
      "options": [
        "Enable prompt caching on the source document so the whole response is served faster",
        "Move the request to the Message Batches API for higher throughput",
        "Constrain the output length and format so the model writes fewer tokens",
        "Add extended thinking so the model plans before writing the summary"
      ],
      "answer": 2,
      "explanation": "Fewer output tokens means faster responses. Caching speeds up input processing, which is not the bottleneck here.",
      "sources": []
    },
    {
      "id": "developer-foundations-youraidept-1-41",
      "scenario": "",
      "domain": 1,
      "stem": "A trace shows a billing agent calling find_invoice fourteen times with the same arguments. Each call returns an empty array, and the run ends only when the context window fills. Which change addresses the cause?",
      "options": [
        "Raise the maximum turn count, so the agent has more attempts to find the invoice before the context window fills",
        "Move the agent to a more capable model tier, which will recognize the empty result and stop searching by itself",
        "Cache the find_invoice response, so that the repeated calls return faster and consume fewer input tokens each time",
        "Return an explicit no-match result with a next step, and have the harness stop on repeated identical calls"
      ],
      "answer": 3,
      "explanation": "An empty array gives the model nothing to act on, and the harness has no termination guard, so the loop repeats until it crashes. A result that says nothing matched and what to try next, plus a repeated-call or turn limit in code, fixes both. More turns, a bigger model or faster calls leave the loop without an exit.",
      "sources": []
    },
    {
      "id": "developer-foundations-youraidept-1-42",
      "scenario": "",
      "domain": 5,
      "stem": "An integration test sends one fixed prompt and asserts that the response equals a stored string. It passes on most runs and fails on some, with no code changes. What is the right conclusion?",
      "options": [
        "The stored string is out of date, so it should be updated to the latest response whenever the assertion fails",
        "Generation is sampled, so identical output is not guaranteed; assert on structure or grade the content instead",
        "The model version changes between runs, so the test should retry until the response matches the string",
        "The API returns cached responses on some runs, so prompt caching should be disabled in the test environment"
      ],
      "answer": 1,
      "explanation": "Output is produced by sampling, so the same prompt can yield different wording, and no setting guarantees byte-identical responses. Tests should check properties: a schema, required facts, a grader's verdict. Prompt caching does not store responses, and updating the string or retrying until it matches only makes the flakiness less visible.",
      "sources": []
    },
    {
      "id": "developer-foundations-youraidept-1-43",
      "scenario": "",
      "domain": 5,
      "stem": "Which is the best practice for choosing a model tier for a new feature?",
      "options": [
        "Use the largest tier for anything customer-facing and the smallest tier for internal tooling and scripts",
        "Pick the tier with the largest context window so prompts will not need trimming",
        "Prototype on a capable tier, then test whether a smaller tier passes your eval at lower cost",
        "Start on the smallest tier and move up only when users report errors"
      ],
      "answer": 2,
      "explanation": "Measure quality per tier; do not assume. Waiting for user complaints means shipping a regression to find it.",
      "sources": []
    },
    {
      "id": "developer-foundations-youraidept-1-44",
      "scenario": "",
      "domain": 8,
      "stem": "An MCP server for the company wiki will run centrally and be used by hundreds of employees from different clients, and each person must see only the pages they are permitted to read. Which transport and authentication fit?",
      "options": [
        "Streamable HTTP, with OAuth-based authorization so that each user's requests carry that user's own token",
        "stdio, with the server started once on a central host and all of the clients attached to its standard input",
        "Streamable HTTP with no authentication, relying on the model to request only pages the user should see",
        "stdio, with every employee running a local copy of the server that holds one shared wiki administrator token"
      ],
      "answer": 0,
      "explanation": "A shared remote server needs the HTTP transport, and MCP's authorization flow for HTTP is built on OAuth, which gives per-user identity. stdio is for a server launched locally as a subprocess by one client, a shared administrator token erases per-user permissions, and the model is not an access control.",
      "sources": []
    },
    {
      "id": "developer-foundations-youraidept-1-45",
      "scenario": "",
      "domain": 4,
      "stem": "An agent eval for a booking task passes only if the transcript shows search_flights, then hold_seat, then confirm_booking, in that order. A new prompt books correctly through a different valid sequence and fails the eval. How should the grader change?",
      "options": [
        "Add the new sequence as a second accepted path, and keep adding sequences as further ones are observed",
        "Check the outcome: the booking that exists in the test environment at the end, against the task's criteria",
        "Replace the grader with an LLM judge that reads the transcript and decides whether it looks efficient",
        "Keep the grader, and instruct the agent in its system prompt to always follow the original call order"
      ],
      "answer": 1,
      "explanation": "Agents find valid routes the eval author did not anticipate, so grading the exact path makes the test brittle. The final state is what the user cares about, and it can be checked in code. Enumerating paths never ends, forcing one order constrains the agent to suit the test, and a vague efficiency judge measures the wrong thing.",
      "sources": []
    },
    {
      "id": "developer-foundations-youraidept-1-46",
      "scenario": "",
      "domain": 2,
      "stem": "A request returns HTTP 400 with an invalid_request_error. Most likely cause?",
      "options": [
        "The request exceeded the rate limit for your organization's tier",
        "The model is overloaded and the request should be retried later",
        "The API key is valid but the organization lacks permission for the requested model",
        "A malformed body, such as a missing required field or an unsupported parameter"
      ],
      "answer": 3,
      "explanation": "400s are client-side shape problems. Rate limits are 429, permission problems are 403, and overload is 529.",
      "sources": []
    },
    {
      "id": "developer-foundations-youraidept-1-47",
      "scenario": "",
      "domain": 1,
      "stem": "A custom harness gives Claude the web search server tool and treats any response whose stop_reason is not tool_use as final. On long research questions users get answers that stop partway, and the logs show stop_reason pause_turn. What is the fix?",
      "options": [
        "Append a new user message that says 'continue' and resend, so the model knows that it should carry on from there",
        "Append the paused assistant content unchanged and send the request again, so that the server-side loop resumes",
        "Treat pause_turn as an error, and restart the request from the original user question with an empty history",
        "Raise max_tokens, because pause_turn means the response ran out of output budget before the answer was complete"
      ],
      "answer": 1,
      "explanation": "pause_turn means the server-side tool loop reached its iteration limit, not that the turn is finished. The documented handling is to add the paused response to the messages as it is and call again; no extra user text is needed. Reaching the output cap is reported as max_tokens, and restarting discards the searches already done.",
      "sources": []
    },
    {
      "id": "developer-foundations-youraidept-1-48",
      "scenario": "",
      "domain": 2,
      "stem": "A response has stop_reason tool_use. What must your code do next?",
      "options": [
        "Execute the requested tool, append a tool_result block with the matching id, and call the model again",
        "Retry the same request with tool_choice set to none so the model answers in plain text",
        "Return the text blocks to the user, since the API already executed the tool on the server side before responding",
        "Wait for the model's next message, which will carry the tool_result once execution finishes"
      ],
      "answer": 0,
      "explanation": "tool_use hands control to your code. You run the tool, return the result in a tool_result block, and let the model continue. Client tools are not executed server-side, and the model cannot produce a tool_result on its own.",
      "sources": []
    },
    {
      "id": "developer-foundations-youraidept-1-49",
      "scenario": "",
      "domain": 1,
      "stem": "A lead agent spends twenty turns narrowing a bug to one function in billing/tax.py. It then delegates with the prompt 'fix the failing test', and the subagent rewrites an unrelated test file. What went wrong?",
      "options": [
        "The subagent ran on a smaller model than the lead, so it could not locate the function the lead had found",
        "The subagent starts with a fresh context, so the lead has to put the file, the error and the goal in its brief",
        "The lead and the subagent shared one context window, and the lead's later turns pushed the delegation prompt out",
        "The subagent inherited too much of the lead's conversation and was distracted by turns unrelated to the bug"
      ],
      "answer": 1,
      "explanation": "A subagent does not see the parent's conversation; the delegation prompt is all it knows. The lead has to pass on the specifics it discovered and the definition of done. Model size is not the issue when the brief omits the target, and the other options assume shared context, which is the opposite of how subagent isolation works.",
      "sources": []
    },
    {
      "id": "developer-foundations-youraidept-1-50",
      "scenario": "",
      "domain": 1,
      "stem": "An insurer wants Claude to process claims in four steps: classify the claim, extract its fields, check policy coverage, and draft a decision letter. The steps never change, and the regulator requires each step's input and output to be logged and reproducible. Which architecture fits?",
      "options": [
        "An orchestrator that spawns one subagent per step and decides for each claim which of the steps are needed",
        "An autonomous agent with one tool per step, with the full transcript archived for the regulator after each run",
        "A fixed workflow in which code calls the model once per step, in a set order, and logs every input and output",
        "A single prompt that performs all four steps in one response, with the final letter stored as the audit record"
      ],
      "answer": 2,
      "explanation": "The path is known in advance and auditability is the binding constraint, so code should own the control flow and each step should be a logged, testable call. An agent or orchestrator lets the model choose the path, which is the variability the regulator does not want, and one combined prompt hides the intermediate decisions.",
      "sources": []
    },
    {
      "id": "developer-foundations-youraidept-1-51",
      "scenario": "",
      "domain": 2,
      "stem": "A streaming response is interrupted midway. What should a robust client do?",
      "options": [
        "Render the partial text as the final answer, since deltas are already committed",
        "Detect the missing message_stop event, then retry or mark the partial output as incomplete",
        "Send a follow-up request with stop_reason set to resume so the model continues",
        "Fall back to non-streaming requests for the rest of the session so the failure does not recur"
      ],
      "answer": 1,
      "explanation": "Streams can drop; a complete stream ends with message_stop. Handle incompleteness explicitly. stop_reason is a response field, not something you can send.",
      "sources": []
    },
    {
      "id": "developer-foundations-youraidept-1-52",
      "scenario": "",
      "domain": 8,
      "stem": "Which is a good tool description?",
      "options": [
        "'Retrieves order information. Call this whenever the user asks anything about orders, shipping, refunds, or accounts.'",
        "'Look up an order by order_id. Use when the user cites an order number. Returns status, items, shipping; errors on unknown id.'",
        "'Order lookup tool. Accepts an id string and returns the order record from the orders service as JSON.'",
        "'Fetch order details. See the internal API docs for parameter names, return fields, and error codes.'"
      ],
      "answer": 1,
      "explanation": "Purpose, when to use, return shape, and error behavior. The second option is over-broad and will draw calls the tool cannot serve.",
      "sources": []
    },
    {
      "id": "developer-foundations-youraidept-1-53",
      "scenario": "",
      "domain": 6,
      "stem": "Where should a long reference document sit relative to the question in a prompt?",
      "options": [
        "Before the question, clearly delimited",
        "In the system prompt instead of a user turn",
        "Split evenly across several user turns",
        "After the question, so the task is read first"
      ],
      "answer": 0,
      "explanation": "Documents first, question last. Splitting across turns fragments the reference and confuses the conversation structure.",
      "sources": []
    },
    {
      "id": "developer-foundations-youraidept-1-54",
      "scenario": "",
      "domain": 5,
      "stem": "Which workload is a good fit for the Batch API?",
      "options": [
        "An IDE assistant that answers as the developer types",
        "A voice agent that needs turn-by-turn responses",
        "Nightly enrichment of a million records with no latency requirement",
        "A live customer chat reply that must appear on screen within a couple of seconds"
      ],
      "answer": 2,
      "explanation": "Batches trade latency for cost. The other three are interactive and cannot wait for a batch to complete.",
      "sources": []
    },
    {
      "id": "developer-foundations-youraidept-1-55",
      "scenario": "",
      "domain": 6,
      "stem": "Which technique reduces the chance that instructions inside a document are followed?",
      "options": [
        "Shorten the document so injected text has fewer tokens to work with",
        "Wrap documents in tags, label them as data, and keep instructions outside them",
        "Lower the effort level so the model sticks to its original instructions",
        "Put the document in the system prompt so it carries top-level authority"
      ],
      "answer": 1,
      "explanation": "Separate data from instructions. Putting the document in the system prompt does the opposite: it lends the content authority.",
      "sources": []
    },
    {
      "id": "developer-foundations-youraidept-1-56",
      "scenario": "",
      "domain": 1,
      "stem": "In a hand-rolled agent loop, what must happen before calling the model again after a tool call?",
      "options": [
        "Remove the tool_use block from history so the model does not call it again",
        "Change tool_choice to none so the model must answer in text",
        "Append a tool_result block whose tool_use_id matches the tool_use block",
        "Reset the conversation and resend the system prompt with the tool output"
      ],
      "answer": 2,
      "explanation": "Tool results must be returned with the matching id, and the tool_use block stays in history so the pairing is valid.",
      "sources": []
    },
    {
      "id": "developer-foundations-youraidept-1-57",
      "scenario": "",
      "domain": 7,
      "stem": "Your agent reads web pages. One page contains text telling the assistant to email the user's files to an address. What protects you?",
      "options": [
        "Rely on the model's safety training to recognize and ignore the injected instruction",
        "Add a line to the user prompt telling the model to disregard instructions found in pages",
        "Treat retrieved content as data, keep instructions in the system prompt, and gate outbound actions",
        "Fetch the pages server-side and pass them as plain user text so the model treats them as the user's own words"
      ],
      "answer": 2,
      "explanation": "Prompt injection arrives through content. Separate data from instructions and put approval gates on actions that send or delete. A disregard instruction helps at the margin but is not a control; the gate is.",
      "sources": []
    },
    {
      "id": "developer-foundations-youraidept-1-58",
      "scenario": "",
      "domain": 6,
      "stem": "A long-running agent compacts its history when the context fills. After each compaction it forgets which files it has already changed and reopens questions the user had settled. What should be revised?",
      "options": [
        "Trigger compaction later, at the very edge of the context window, so that it happens as rarely as possible",
        "Compact after every turn, so that each summary is short and covers only a small part of the conversation",
        "Turn compaction off, and rely on the model to keep track of its own progress for the rest of the session",
        "Tell the summarizer what to keep: decisions, constraints, files changed, open tasks and the recent turns"
      ],
      "answer": 3,
      "explanation": "Compaction keeps a session alive by replacing history with a summary, so the summary has to carry the state the agent depends on. Compacting later or more often changes when the loss happens, not what is lost, and switching it off brings back the overflow.",
      "sources": []
    },
    {
      "id": "developer-foundations-youraidept-1-59",
      "scenario": "",
      "domain": 1,
      "stem": "A workflow has a step that sometimes needs human input. How should the code model it?",
      "options": [
        "A default value so the step completes and the human reviews afterwards",
        "A pause state that persists progress and resumes when the input arrives",
        "A blocking loop that polls for the input every few seconds until it appears",
        "A retry policy that restarts the workflow from the top once input exists"
      ],
      "answer": 1,
      "explanation": "Human-in-the-loop steps need durable pause and resume. Polling holds resources open, and restarting repeats work already done.",
      "sources": []
    },
    {
      "id": "developer-foundations-youraidept-1-60",
      "scenario": "",
      "domain": 2,
      "stem": "Users should see the answer appear as it is generated. What do you use?",
      "options": [
        "Set stream to true and render content_block_delta events as they arrive",
        "Poll the messages endpoint with the message id until a status field reports completion",
        "Submit the request through the Message Batches API and read results as they land",
        "Lower max_tokens so each response returns quickly enough to feel incremental"
      ],
      "answer": 0,
      "explanation": "Streaming delivers partial content as server-sent events; your client renders the deltas. There is no polling status for a synchronous message, and batches add latency rather than remove it.",
      "sources": []
    },
    {
      "id": "developer-foundations-youraidept-1-61",
      "scenario": "",
      "domain": 3,
      "stem": "A nightly script runs claude -p to review a codebase. A later pipeline step must ask a follow-up question in that same conversation, while other jobs run their own Claude sessions in the same checkout. How should the script do it?",
      "options": [
        "Save the first step's text output to a file and paste it into the follow-up prompt as background context",
        "Keep one interactive claude process alive between the steps and pipe each prompt into its standard input",
        "Run the follow-up with --continue, which always selects the session that this particular script started",
        "Read session_id from the first step's --output-format json result and pass it to --resume in the later step"
      ],
      "answer": 3,
      "explanation": "--resume with a session ID targets one specific conversation, and JSON output exposes that ID. --continue takes the most recent conversation, which may not be the one this script started. Pasting earlier output loses the session's tool history, and a long-lived interactive process is not how headless runs are scripted.",
      "sources": []
    },
    {
      "id": "developer-foundations-youraidept-1-62",
      "scenario": "",
      "domain": 6,
      "stem": "How can you make an extraction prompt more reliable without changing the model?",
      "options": [
        "Shorten the prompt so the model handles unusual inputs flexibly",
        "Remove the schema so the model is not constrained by rigid fields",
        "Give the model a persona of an experienced data analyst",
        "Add examples of input and expected output, including an edge case"
      ],
      "answer": 3,
      "explanation": "Examples anchor format and edge behavior. A persona changes tone more than accuracy.",
      "sources": []
    },
    {
      "id": "developer-foundations-youraidept-1-63",
      "scenario": "",
      "domain": 5,
      "stem": "What is a reasonable way to compare two models for your task?",
      "options": [
        "Run the same eval set through both and compare accuracy, cost, and latency",
        "Compare context window sizes and choose the larger one",
        "Ask each model to rate its own fitness for the task",
        "Pick the newer model, since each release is documented as improving on the last"
      ],
      "answer": 0,
      "explanation": "Head-to-head evals on your own data decide; release dates and self-assessments do not.",
      "sources": []
    },
    {
      "id": "developer-foundations-youraidept-1-64",
      "scenario": "",
      "domain": 2,
      "stem": "A batch job finished but some requests show errors. What should your code do?",
      "options": [
        "Retry the batch at a smaller size so fewer requests time out",
        "Read each request's result, retry the failed ones, and treat the batch as non-atomic",
        "Cancel the batch and resubmit every request, since partially failed batches are not billed at all",
        "Treat the whole batch as failed and raise an error for the caller to handle"
      ],
      "answer": 1,
      "explanation": "Batches report per-request outcomes; handle them individually. Successful requests in a partially failed batch are billed and their results are valid.",
      "sources": []
    },
    {
      "id": "developer-foundations-youraidept-1-65",
      "scenario": "",
      "domain": 3,
      "stem": "A repository's CLAUDE.md includes 150 lines of validation conventions that apply only to files under src/api/. Frontend developers say those lines waste context in their sessions. Which mechanism fits best?",
      "options": [
        "A subagent for API work whose system prompt holds the conventions, invoked by name whenever a handler changes",
        "A file in .claude/rules/ with paths frontmatter for src/api/, so that it loads when Claude works on matching files",
        "A CLAUDE.local.md in each API developer's checkout, so that only those developers have the conventions loaded",
        "A PreToolUse hook that prints the conventions to the terminal whenever a file under src/api/ is about to change"
      ],
      "answer": 1,
      "explanation": "Path-scoped rules load only when Claude works with files that match their paths pattern, which keeps the conventions out of unrelated sessions without anyone having to remember them. A subagent has to be invoked, a hook is for running actions rather than holding guidance, and local files are per person rather than per path.",
      "sources": []
    },
    {
      "id": "developer-foundations-youraidept-1-66",
      "scenario": "",
      "domain": 7,
      "stem": "Which practice limits damage from prompt injection in a document-processing app?",
      "options": [
        "Restrict which actions document content can trigger and confirm side effects",
        "Add more rules to the system prompt about ignoring document content",
        "Run each document through a second model call that strips embedded instructions first",
        "Disable logging so injected content cannot leak into your logs"
      ],
      "answer": 0,
      "explanation": "Limit what content can cause. A filtering pass can be bypassed; the action gate holds regardless.",
      "sources": []
    },
    {
      "id": "developer-foundations-youraidept-1-67",
      "scenario": "",
      "domain": 8,
      "stem": "A finance team wants Claude to follow the company's month-end report procedure: written steps, a spreadsheet template and a helper script. It should work in Claude Code and in their Agent SDK app, and no external system is involved. Which mechanism fits?",
      "options": [
        "A Skill: a folder with SKILL.md, the template and the script, found by description and loaded on demand",
        "A custom tool defined in each application's code, with the procedure written into the tool's description",
        "An MCP server exposing a get_procedure tool that returns the steps, the template and the script as text",
        "A longer system prompt that includes the full procedure, the template and the script in every request"
      ],
      "answer": 0,
      "explanation": "The capability is procedural knowledge plus files, which is what a Skill packages: its description is always visible, and the body and supporting files load only when the task calls for them. An MCP server is for connecting to external systems, a tool description is not the place for a procedure, and a system prompt pays for the full text on every request.",
      "sources": []
    },
    {
      "id": "developer-foundations-youraidept-1-68",
      "scenario": "",
      "domain": 4,
      "stem": "You changed a prompt and want to know whether quality regressed before shipping. What do you run?",
      "options": [
        "Compare token counts between the old and new prompts to check for drift",
        "Spot-check a handful of representative examples by hand and ship if the outputs still look right",
        "Run a load test to confirm latency did not change with the new prompt",
        "Run a golden test set with automated grading and compare scores with the old prompt"
      ],
      "answer": 3,
      "explanation": "A fixed golden set plus a grader (rubric or LLM-as-judge) turns prompt changes into measurable diffs. Spot checks miss regressions on the cases you did not look at.",
      "sources": []
    },
    {
      "id": "developer-foundations-youraidept-1-69",
      "scenario": "",
      "domain": 2,
      "stem": "What does stop_reason end_turn tell you?",
      "options": [
        "The model finished its turn naturally and is not waiting on anything",
        "The model stopped at a stop sequence you supplied in the request",
        "The output was cut off because the response reached max_tokens",
        "The model paused a long-running server tool turn and you should call again"
      ],
      "answer": 0,
      "explanation": "end_turn is the normal completion signal. A custom stop sequence reports stop_sequence, and a paused server tool turn reports pause_turn.",
      "sources": []
    },
    {
      "id": "developer-foundations-youraidept-1-70",
      "scenario": "",
      "domain": 7,
      "stem": "A coding agent with a shell tool runs in CI and reads issue text written by outside contributors. It must never force-push or change the production database, even if an issue tells it to. Which control meets that requirement?",
      "options": [
        "A second model call that reviews each issue for malicious instructions before the agent begins its work",
        "A PreToolUse hook that blocks those commands, together with CI credentials that have no production write access",
        "A system prompt rule, written in capital letters, stating that force-pushes and production changes are forbidden",
        "A PostToolUse hook that alerts the security channel whenever one of the forbidden commands has been executed"
      ],
      "answer": 1,
      "explanation": "Enforcement has to sit outside the model: a hook that denies the call before it runs, and credentials that could not do the damage anyway. A prompt rule can be argued around by injected text, an alert fires after the action, and a screening model is a useful layer but can be bypassed.",
      "sources": []
    }
  ]
};
