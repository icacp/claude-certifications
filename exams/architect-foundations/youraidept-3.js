// Claude Certified Architect – Foundations · Your AI Department mock 3
// Source: Your AI Department (YAID), https://youraidept.com/network/claude-certification-practice-exam (unofficial practice material)
window.EXAM_DATA = {
  "id": "architect-foundations/youraidept-3",
  "name": "Your AI Department mock 3",
  "kind": "mock",
  "title": "Claude Certified Architect – Foundations",
  "subtitle": "Your AI Department mock 3 · 60 questions",
  "timeLimitSec": 7200,
  "passScaled": 720,
  "note": "Unofficial CCAR-F practice by Your AI Department (YAID): 60 questions in 120 minutes, like the real exam, weighted by the exam guide's domains.",
  "domains": {
    "1": "Agentic Architecture & Orchestration",
    "2": "Tool Design & MCP Integration",
    "3": "Claude Code Configuration & Workflows",
    "4": "Prompt Engineering & Structured Output",
    "5": "Context Management & Reliability"
  },
  "domainWeights": {
    "1": 27,
    "2": 18,
    "3": 20,
    "4": 20,
    "5": 15
  },
  "source": {
    "name": "Your AI Department (YAID)",
    "url": "https://youraidept.com/network/claude-certification-practice-exam"
  },
  "questions": [
    {
      "id": "architect-foundations-youraidept-3-1",
      "scenario": "",
      "domain": 3,
      "stem": "A hook blocks a command but Claude Code keeps retrying variations. What is missing?",
      "options": [
        "A stricter permission rule that denies the Bash tool entirely for the session",
        "A longer CLAUDE.md section repeating the rule the hook is enforcing",
        "A clear block message that says what is disallowed and what to do instead",
        "A second hook on the Stop event that ends the turn after the first block"
      ],
      "answer": 2,
      "explanation": "Blocks need explanations to redirect behavior. Without a reason the model treats the block as a transient failure and tries again.",
      "sources": []
    },
    {
      "id": "architect-foundations-youraidept-3-2",
      "scenario": "",
      "domain": 1,
      "stem": "A due-diligence agent must read 300 contracts and produce one risk table. Which structure keeps quality consistent?",
      "options": [
        "Load all 300 contracts into one long context and ask for a single risk table in one pass",
        "Fan out one worker per contract with the same extraction brief and schema, then merge the structured results",
        "Route each contract by type to a specialist prompt and let each specialist write its own section of the table",
        "Chain the contracts sequentially so each worker sees the previous worker's risk rows before extracting its own"
      ],
      "answer": 1,
      "explanation": "Uniform per-item briefs and structured returns make fan-out work reproducible and mergeable. Chaining contracts sequentially lets early errors contaminate later extractions and adds no consistency; routing by type produces sections written to different standards.",
      "sources": []
    },
    {
      "id": "architect-foundations-youraidept-3-3",
      "scenario": "",
      "domain": 1,
      "stem": "A workflow uses one large model call to do classification, extraction, and a summary at once, and quality is uneven. What is the usual improvement?",
      "options": [
        "Decompose into chained steps so each call has one job and can be checked",
        "Drop the summary from the call and generate it separately with a template",
        "Switch to a larger model so it can handle the three tasks in one pass",
        "Enable extended thinking so the model plans all three outputs before writing"
      ],
      "answer": 0,
      "explanation": "Splitting a multi-task prompt into single-purpose steps improves accuracy and makes each step testable. Extended thinking helps hard reasoning but does not fix a prompt that mixes three jobs; dropping one task is only a partial decomposition.",
      "sources": []
    },
    {
      "id": "architect-foundations-youraidept-3-4",
      "scenario": "",
      "domain": 2,
      "stem": "Which is a resource in MCP terms?",
      "options": [
        "The transport the client uses to reach the server, such as stdio or streamable HTTP",
        "Data the client can read, like a file or a record, addressed by URI",
        "A function the model can call to change state on the server",
        "A reusable template the user selects to start a conversation"
      ],
      "answer": 1,
      "explanation": "Resources are readable data; tools are callable actions; prompts are templates. Transport is how the client connects, not one of the three primitives.",
      "sources": []
    },
    {
      "id": "architect-foundations-youraidept-3-5",
      "scenario": "",
      "domain": 3,
      "stem": "Which is a good reason to use headless Claude Code inside a GitHub Action?",
      "options": [
        "Exploring an unfamiliar codebase, since the runner has a clean checkout to learn from",
        "Pair programming on a feature branch, with the Action re-running after every push",
        "Repeatable, reviewable automation such as summarizing a PR, with a fixed tool allow list",
        "Interactive debugging of a failing build, where the developer talks to Claude in the CI logs"
      ],
      "answer": 2,
      "explanation": "Headless suits repeatable, bounded jobs with a fixed allow list. Debugging and exploration need a person in the loop.",
      "sources": []
    },
    {
      "id": "architect-foundations-youraidept-3-6",
      "scenario": "",
      "domain": 1,
      "stem": "An agent's outputs are correct but users complain it 'never explains why'. What is the low-cost design fix?",
      "options": [
        "Enable extended thinking and return the thinking blocks to users as the explanation",
        "Ask for a brief rationale alongside the structured result, kept separate from the machine-readable fields",
        "Add a second model call that reads the result and writes an explanation for the user",
        "Drop the structured output and return prose so the reasoning and the answer arrive together in one readable block"
      ],
      "answer": 1,
      "explanation": "A separate rationale field gives users the why without breaking parsing. Thinking blocks are not written for end users, and a second call doubles cost for something the first call can produce.",
      "sources": []
    },
    {
      "id": "architect-foundations-youraidept-3-7",
      "scenario": "",
      "domain": 2,
      "stem": "Which tool response is best for a 'list orders' call that matched 5,000 orders?",
      "options": [
        "The first page with a total count and a cursor for more",
        "An error telling the model to narrow the query before retrying",
        "The total count only, with a note that details are available on request",
        "All 5,000 orders, so the model has everything it needs in one call"
      ],
      "answer": 0,
      "explanation": "Paginate with a cursor and a total. Forcing a narrower query throws away a valid result, and a count alone gives the model nothing to work with.",
      "sources": []
    },
    {
      "id": "architect-foundations-youraidept-3-8",
      "scenario": "",
      "domain": 1,
      "stem": "Which situation calls for human-in-the-loop by design rather than by exception?",
      "options": [
        "Any step where the model reports low confidence in its own answer partway through the run",
        "Approving legal commitments, spending above a threshold, or changes to people's records",
        "Steps where two workers in a parallel fan-out return different formatting",
        "Every tool call that reads from a production database rather than a staging copy"
      ],
      "answer": 1,
      "explanation": "High-consequence categories get a standing human step. Low model confidence triggers a review by exception, and reads or formatting mismatches are handled in code.",
      "sources": []
    },
    {
      "id": "architect-foundations-youraidept-3-9",
      "scenario": "",
      "domain": 4,
      "stem": "What is the drawback of stuffing every possible rule into one system prompt?",
      "options": [
        "The model treats later rules as higher priority, so the early rules get ignored",
        "Rules compete and get missed; prioritize, structure, and test which ones matter",
        "Longer system prompts break prompt caching, so each run pays full price for the rules",
        "There is no real drawback as long as the rules are numbered and grouped by topic"
      ],
      "answer": 1,
      "explanation": "More rules is not more adherence; rules compete for attention. A long stable system prompt caches well, so caching is not the drawback.",
      "sources": []
    },
    {
      "id": "architect-foundations-youraidept-3-10",
      "scenario": "",
      "domain": 2,
      "stem": "What should a tool's description include beyond what it does?",
      "options": [
        "When to use it and when not to, parameter meanings, and edge cases",
        "The list of other tools that must be called before it, so ordering is explicit",
        "The expected latency and rate limits so the model can plan parallel calls",
        "The server it lives on and the endpoint it calls, so the model can troubleshoot failures"
      ],
      "answer": 0,
      "explanation": "The description is the model's decision guide for the tool. Endpoint details and latency are operational data the model cannot act on; a required call order is better expressed by returning what the next call needs than by a list the model has to track.",
      "sources": []
    },
    {
      "id": "architect-foundations-youraidept-3-11",
      "scenario": "",
      "domain": 1,
      "stem": "An agent for booking travel has succeeded in demos but sometimes loops forever in production. The most important missing control is:",
      "options": [
        "A maximum turn count and a stop condition the loop checks on every iteration",
        "A larger context window so earlier attempts remain visible and are not repeated",
        "A wider tool set so the agent has an alternative route when one provider fails",
        "A more detailed persona and goal statement so the agent stays focused on the booking"
      ],
      "answer": 0,
      "explanation": "Every agent loop needs an explicit termination condition and a hard cap on turns, or a confused model runs up the bill. A larger window makes the loop remember more but does not end it; more tools give it more ways to keep going.",
      "sources": []
    },
    {
      "id": "architect-foundations-youraidept-3-12",
      "scenario": "",
      "domain": 3,
      "stem": "A PreToolUse hook exits with code 2 on a tool call. What should happen?",
      "options": [
        "Claude Code ends the session so the developer can inspect the hook's output manually",
        "The call is blocked and the hook's message is surfaced so the model can adjust",
        "The hook is disabled for the rest of the session and the call is retried once",
        "The call proceeds and the hook's stderr is shown to the user, as with other non-zero exits"
      ],
      "answer": 1,
      "explanation": "Exit code 2 is the blocking exit: the action stops and the hook's stderr is fed back to the model. Other non-zero codes surface the message to the user and let the call continue.",
      "sources": []
    },
    {
      "id": "architect-foundations-youraidept-3-13",
      "scenario": "",
      "domain": 3,
      "stem": "A developer complains Claude Code re-explores the codebase every session. The cheapest fix is:",
      "options": [
        "A subagent that explores the codebase and reports back at the start of each session",
        "A memory file the developer pastes into the first message of every session",
        "A longer first prompt each session that walks through the directory layout",
        "A CLAUDE.md with the project's structure, commands, and conventions"
      ],
      "answer": 3,
      "explanation": "CLAUDE.md is loaded automatically and is the place for standing project knowledge. An exploring subagent still spends the exploration every session; a pasted file is CLAUDE.md done by hand.",
      "sources": []
    },
    {
      "id": "architect-foundations-youraidept-3-14",
      "scenario": "",
      "domain": 2,
      "stem": "A tool's parameters are named a, b, and c. Why does that hurt?",
      "options": [
        "The model cannot infer meaning, so it guesses; descriptive names and descriptions fix it",
        "It only matters if the tool has no description, since the description explains the parameters",
        "Single-letter names shrink the JSON payload, so this is a reasonable trade for speed",
        "The schema will fail validation because JSON Schema requires property names of three or more characters"
      ],
      "answer": 0,
      "explanation": "Names carry meaning to the model. A description helps, but the model reads the schema at call time and short names give it nothing.",
      "sources": []
    },
    {
      "id": "architect-foundations-youraidept-3-15",
      "scenario": "",
      "domain": 3,
      "stem": "What is the purpose of a PreToolUse hook?",
      "options": [
        "Compact the context when a tool result is too large",
        "Inspect or block a tool call before it executes",
        "Run a command after the model has finished its response",
        "Swap the model for a cheaper one on routine tool calls"
      ],
      "answer": 1,
      "explanation": "Pre hooks gate actions; post hooks react to them. Running after the response is a Stop hook; compaction and model choice are not what hooks control.",
      "sources": []
    },
    {
      "id": "architect-foundations-youraidept-3-16",
      "scenario": "",
      "domain": 4,
      "stem": "What is a reasonable way to iterate on a prompt with a team?",
      "options": [
        "Freeze the prompt after launch and route new requirements to a separate prompt",
        "Versioned prompts, a shared eval set, and review of score changes before deploy",
        "Each teammate tests edits in their own environment and merges whichever version feels best",
        "One owner edits the production prompt by feel and watches user feedback for regressions"
      ],
      "answer": 1,
      "explanation": "Treat prompts like code: versioned, evaluated on a shared set, and reviewed. Merging by feel has no shared measure of better.",
      "sources": []
    },
    {
      "id": "architect-foundations-youraidept-3-17",
      "scenario": "",
      "domain": 5,
      "stem": "Why can a smaller, curated context beat a larger one?",
      "options": [
        "Less irrelevant material means better attention to what matters, alongside lower cost",
        "The claim does not hold; more context is better as long as it fits inside the model's window",
        "Models are trained on short prompts, so long prompts fall outside the distribution",
        "Smaller contexts are cheaper, and the cost saving is the only real difference"
      ],
      "answer": 0,
      "explanation": "Relevance beats volume: irrelevant material competes for attention. Cost is a bonus, not the only difference.",
      "sources": []
    },
    {
      "id": "architect-foundations-youraidept-3-18",
      "scenario": "",
      "domain": 1,
      "stem": "You are asked to justify why an agent design uses a single coordinator instead of a swarm of peer agents that message each other freely. The best justification:",
      "options": [
        "Peer messaging is slower in practice because every message needs its own model call",
        "A coordinator keeps control flow observable and debuggable, and bounds each subagent's context",
        "Peer agents cannot share tool results, so a coordinator is needed to relay them",
        "The API's multi-agent support is built around a single coordinator, so peer swarms need extra scaffolding"
      ],
      "answer": 1,
      "explanation": "Hub-and-spoke designs are easier to trace, test, and constrain than free-form peer messaging. The speed argument is not reliable, since a coordinator also spends calls; the API does not mandate either topology.",
      "sources": []
    },
    {
      "id": "architect-foundations-youraidept-3-19",
      "scenario": "",
      "domain": 1,
      "stem": "Which is the strongest reason to start a new client project with workflows rather than agents?",
      "options": [
        "Workflows can be built without prompt engineering, so the client's own team can maintain them",
        "Workflows are what stakeholders expect and are easier to present in a demo",
        "Workflows are predictable, testable, and cheaper, building the trust needed before autonomy",
        "Agents require the Agent SDK, which most client environments cannot run"
      ],
      "answer": 2,
      "explanation": "Predictability and testability come first. Autonomy is added where the evidence says it pays. Workflows still contain prompts, so maintainability without prompt work is not the argument, and the API supports agents without any special runtime.",
      "sources": []
    },
    {
      "id": "architect-foundations-youraidept-3-20",
      "scenario": "",
      "domain": 2,
      "stem": "A tool returns a 4 MB JSON dump on every call and the agent's context fills quickly. Best fix?",
      "options": [
        "Ask the model to summarize each result before continuing so the raw dump is dropped",
        "Return only the fields the task needs, paginate, and let the model request more",
        "Call the tool less often by caching its output in the system prompt for the session",
        "Compress the JSON before returning it so it occupies fewer tokens in context"
      ],
      "answer": 1,
      "explanation": "Tools should return concise, meaningful context, not raw dumps. Compressing JSON does not reduce tokens meaningfully; having the model summarize still costs the full dump in context first.",
      "sources": []
    },
    {
      "id": "architect-foundations-youraidept-3-21",
      "scenario": "",
      "domain": 2,
      "stem": "Which naming convention helps a model with many tools?",
      "options": [
        "Consistent namespacing by system, such as crm_search and crm_update",
        "Short names of one or two characters so the tool list stays compact",
        "Names that describe the return type, such as list_result and single_result",
        "Names that include the version, such as search_v2, so the model picks the latest"
      ],
      "answer": 0,
      "explanation": "Predictable, namespaced names make the tool surface legible to the model. Return-type names say nothing about purpose; version suffixes ask the model to guess which one is current.",
      "sources": []
    },
    {
      "id": "architect-foundations-youraidept-3-22",
      "scenario": "",
      "domain": 5,
      "stem": "Which practice supports prompt caching across many users of the same app?",
      "options": [
        "Randomize the order of instructions so no single prefix dominates the cache",
        "Disable the system prompt and pass all instructions in the first user message",
        "Put each user's profile at the start of the system prompt so it is cached per user",
        "A shared stable prefix, with user-specific content after the cache breakpoint"
      ],
      "answer": 3,
      "explanation": "Shared prefix first, user content after. Putting the profile first makes every user's prefix different, so nothing is shared.",
      "sources": []
    },
    {
      "id": "architect-foundations-youraidept-3-23",
      "scenario": "",
      "domain": 5,
      "stem": "Which content should sit at the start of the prompt for prompt caching to help?",
      "options": [
        "The conversation history, since it is the largest part of the request",
        "The user's latest question, so the model reads it before the long material",
        "The stable system prompt and tool definitions",
        "The most recent tool results, since those are reused across turns"
      ],
      "answer": 2,
      "explanation": "Cache hits depend on a stable prefix. Tool results and the latest question change every turn, so placing them first breaks the prefix for every request.",
      "sources": []
    },
    {
      "id": "architect-foundations-youraidept-3-24",
      "scenario": "",
      "domain": 5,
      "stem": "A team wants to cut cost on a chat product with a long, stable system prompt and many short user turns. First lever?",
      "options": [
        "Prompt caching on the system prompt and tool definitions",
        "Batching user turns so several are answered in one request",
        "Switching to a smaller model for every turn after the first",
        "Trimming the system prompt to a few lines so every request is smaller"
      ],
      "answer": 0,
      "explanation": "Caching the stable prefix is the cheapest win for that shape. Trimming the system prompt may cost quality; batching turns breaks the chat experience; a smaller model changes the product.",
      "sources": []
    },
    {
      "id": "architect-foundations-youraidept-3-25",
      "scenario": "",
      "domain": 1,
      "stem": "A stakeholder asks for 'an AI that runs the whole department'. As the architect, the first design move is:",
      "options": [
        "Build one general agent with every department tool attached and let it learn the workflows from use",
        "Start with an orchestrator-workers system so each function of the department gets its own dedicated worker agent",
        "Map the workflows, classify steps by predictability and blast radius, and start with the predictable ones",
        "Pick the most capable model available so the agent can handle whatever the department throws at it"
      ],
      "answer": 2,
      "explanation": "Decompose, classify, and start where reliability is easy to prove. Jumping to an orchestrator or a single general agent commits to an architecture before the work has been understood.",
      "sources": []
    },
    {
      "id": "architect-foundations-youraidept-3-26",
      "scenario": "",
      "domain": 4,
      "stem": "A system prompt says 'be helpful' and the outputs vary wildly in format. The highest-leverage change is:",
      "options": [
        "Adding 'be concise and consistent' to the system prompt",
        "Lowering the temperature so the formatting varies less",
        "Stating the exact output format with a short example",
        "Adding a persona so the model has a stable voice to write in"
      ],
      "answer": 2,
      "explanation": "Concrete format specification with an example beats abstract adjectives. Lower temperature narrows sampling but cannot supply a format that was never stated; a persona shapes tone, not structure.",
      "sources": []
    },
    {
      "id": "architect-foundations-youraidept-3-27",
      "scenario": "",
      "domain": 1,
      "stem": "Which metric would you add to detect that an agent is 'succeeding' by giving up early?",
      "options": [
        "Task completion checked against explicit acceptance criteria, not the model reporting done",
        "Tool calls per task, since an agent that stops early makes fewer calls than expected",
        "Latency per task, since early exits finish faster than runs that do the whole job",
        "Average tokens per task, since a run that gives up early uses noticeably fewer tokens than a full run"
      ],
      "answer": 0,
      "explanation": "Verify completion against criteria, not self-report. Token, call, and latency counts are proxies that an efficient run and an early exit can share.",
      "sources": []
    },
    {
      "id": "architect-foundations-youraidept-3-28",
      "scenario": "",
      "domain": 5,
      "stem": "Which is a symptom that a context window is being wasted?",
      "options": [
        "Responses that arrive faster than the previous session's",
        "Frequent cache hits on the system prompt across many consecutive requests from the same client",
        "Large tool results the model never uses and repeated boilerplate in every turn",
        "Short prompts that leave most of the window empty"
      ],
      "answer": 2,
      "explanation": "Unused bulk and repetition are the usual waste. Cache hits and fast responses are signs of a healthy prompt; empty headroom is not waste.",
      "sources": []
    },
    {
      "id": "architect-foundations-youraidept-3-29",
      "scenario": "",
      "domain": 1,
      "stem": "A client wants the agent to run overnight unattended. Which capability must exist first?",
      "options": [
        "Extended thinking on every turn so the agent reasons carefully without supervision",
        "A hard stop on cost and turns plus alerting, so an unattended run cannot spiral",
        "A dashboard showing live progress so the team can check on it in the morning",
        "A larger model, so the run makes fewer mistakes when nobody is there to correct it"
      ],
      "answer": 1,
      "explanation": "Unattended means bounded and observable. A dashboard shows a spiral but does not stop it.",
      "sources": []
    },
    {
      "id": "architect-foundations-youraidept-3-30",
      "scenario": "",
      "domain": 1,
      "stem": "A task requires editing an unknown number of files across a repository, and the set of files cannot be predicted until the work is under way. Which pattern applies?",
      "options": [
        "Parallelization with a worker per file type, each scanning its share of the tree for changes to make",
        "Prompt chaining with one step per directory, so every part of the repository gets its own fixed pass",
        "Orchestrator-workers, with a coordinator that discovers the subtasks during the run and delegates each one",
        "A single call with the full repository loaded into context, asking the model to return every edit in one response"
      ],
      "answer": 2,
      "explanation": "Orchestrator-workers is the pattern for work whose subtasks are only discoverable during execution; the coordinator plans, delegates, and synthesizes. Chaining by directory and fanning out by file type both fix the decomposition before the work starts, which is exactly what this task does not allow.",
      "sources": []
    },
    {
      "id": "architect-foundations-youraidept-3-31",
      "scenario": "",
      "domain": 3,
      "stem": "Where does an MCP server configuration belong when it should apply to everyone working in the repository?",
      "options": [
        "In each developer's user-level settings, synced through a dotfiles repository",
        "In the project-scoped configuration checked into the repository",
        "In a SessionStart hook that registers the servers when Claude Code launches",
        "In the system prompt for the session, listed as servers Claude should connect to"
      ],
      "answer": 1,
      "explanation": "Project scope travels with the repo; user scope is personal. A dotfiles sync approximates it but relies on every developer keeping up; the system prompt cannot register a server.",
      "sources": []
    },
    {
      "id": "architect-foundations-youraidept-3-32",
      "scenario": "",
      "domain": 4,
      "stem": "Which is the best way to get the model to ask a clarifying question instead of guessing?",
      "options": [
        "Include examples of confident guesses marked as wrong so the model learns to avoid them in similar cases",
        "Add a persona of a cautious consultant who checks with the client before acting",
        "Instruct it to ask when a required detail is missing, and define what counts as required",
        "Lower the temperature so the model is less willing to commit to an uncertain answer"
      ],
      "answer": 2,
      "explanation": "Define the condition for asking. A cautious persona shifts tone but does not tell the model which details are required.",
      "sources": []
    },
    {
      "id": "architect-foundations-youraidept-3-33",
      "scenario": "",
      "domain": 1,
      "stem": "Why should a subagent's brief include the success criteria and the expected return format?",
      "options": [
        "So the coordinator can reuse the subagent's full transcript as context for later steps instead of a lossy summary",
        "So the subagent knows when to stop and the coordinator can merge results without re-reading transcripts",
        "So the subagent can skip tool calls and answer from the brief alone, saving tokens",
        "Because the Agent SDK rejects a subagent definition that has no output schema attached"
      ],
      "answer": 1,
      "explanation": "Clear criteria and formats make delegation composable: the worker stops at the right point and the coordinator merges structured returns. Reusing full transcripts is the thing a good brief avoids.",
      "sources": []
    },
    {
      "id": "architect-foundations-youraidept-3-34",
      "scenario": "",
      "domain": 5,
      "stem": "A coordinator agent's window is filling with subagent chatter. What is the structural fix?",
      "options": [
        "Have subagents return only structured results and keep their transcripts out of the coordinator",
        "Compact the coordinator's context after each subagent returns so the accumulated chatter is summarized away",
        "Disable logging in the subagents so their tool output is not echoed back",
        "Use fewer subagents so less of their output reaches the coordinator's window"
      ],
      "answer": 0,
      "explanation": "Return results, not transcripts. Compacting after the fact pays for the chatter first; fewer subagents reduces capability rather than fixing the leak.",
      "sources": []
    },
    {
      "id": "architect-foundations-youraidept-3-35",
      "scenario": "",
      "domain": 4,
      "stem": "You need the model to reason through a multi-step pricing rule before answering. Which technique?",
      "options": [
        "Split the request across two turns, one for the rule and one for the answer",
        "Provide several unrelated worked examples so the model learns to be careful",
        "Ask for the final price only, with a rule that the answer must be a single number",
        "Ask it to work through the steps before answering, or enable extended thinking for the hard cases"
      ],
      "answer": 3,
      "explanation": "Letting the model reason before answering improves multi-step accuracy. Asking for the number only removes the working that makes the answer right; unrelated examples teach nothing about this rule.",
      "sources": []
    },
    {
      "id": "architect-foundations-youraidept-3-36",
      "scenario": "",
      "domain": 4,
      "stem": "Which is the best use of XML-style tags in a prompt?",
      "options": [
        "Separating instructions, reference documents, and examples so the model does not confuse them",
        "Signalling to the API which sections of the prompt are eligible for prompt caching",
        "Marking the parts of the prompt the model may skip when the context is nearly full",
        "Replacing the system prompt with a tagged block at the top of the user turn"
      ],
      "answer": 0,
      "explanation": "Clear structure prevents content from being read as instructions and makes long prompts unambiguous. Tags are not read by the API for caching; cache_control does that. The model does not skip tagged sections.",
      "sources": []
    },
    {
      "id": "architect-foundations-youraidept-3-37",
      "scenario": "",
      "domain": 2,
      "stem": "Why include units and formats in parameter descriptions?",
      "options": [
        "They let the model skip the schema and construct calls from the description alone",
        "So the model supplies values the tool can parse, avoiding silent errors",
        "They are mainly for the humans who review tool calls in the logs",
        "The MCP specification requires units in every numeric parameter description"
      ],
      "answer": 1,
      "explanation": "Precision prevents malformed calls, such as seconds passed where milliseconds were expected. Descriptions are model-facing, and the schema still applies.",
      "sources": []
    },
    {
      "id": "architect-foundations-youraidept-3-38",
      "scenario": "",
      "domain": 1,
      "stem": "What is the main cost of adding a 'reflection' step where the agent critiques its own output before returning it?",
      "options": [
        "Added tokens and latency, so it pays off where errors are expensive and the criteria are checkable",
        "It blocks tool use during the critique turn, so agents that rely on tools cannot use reflection safely",
        "It only works with a larger model as the critic, which doubles the cost of every task in the pipeline",
        "The critique tends to anchor on the draft, so it should replace the generator rather than follow it"
      ],
      "answer": 0,
      "explanation": "Self-critique costs tokens and time, so it belongs on high-stakes, checkable work and wastes budget elsewhere. A critic does not need a larger model, does not block tools, and is meant to follow the generator, not replace it.",
      "sources": []
    },
    {
      "id": "architect-foundations-youraidept-3-39",
      "scenario": "",
      "domain": 2,
      "stem": "A tool takes 20 optional parameters and the model rarely sets them correctly. Best redesign?",
      "options": [
        "Move the parameter guidance into the system prompt so it is not lost in the schema",
        "Keep the tool but add a validation step that rejects calls with unset parameters",
        "Make every parameter required so the model has to think about each one explicitly",
        "Split into focused tools with few required parameters and sensible defaults"
      ],
      "answer": 3,
      "explanation": "Narrow tools with few parameters are easier to call correctly. Making all 20 required makes every call harder, and validation catches errors without reducing them.",
      "sources": []
    },
    {
      "id": "architect-foundations-youraidept-3-40",
      "scenario": "",
      "domain": 3,
      "stem": "Which permission approach is right for a shared CI runner using Claude Code?",
      "options": [
        "Accept every tool call automatically, since no developer is present to approve",
        "Deny every tool so the run is a pure text response with no side effects",
        "An explicit allow list of tools and commands, with no interactive approvals",
        "Prompt the developer who pushed the commit for each tool approval via chat"
      ],
      "answer": 2,
      "explanation": "Headless runs cannot ask a human, so the allowed surface is defined up front and kept narrow. Accepting everything removes the boundary; denying every tool leaves Claude unable to read the code it is meant to work on.",
      "sources": []
    },
    {
      "id": "architect-foundations-youraidept-3-41",
      "scenario": "",
      "domain": 3,
      "stem": "A team notices Claude Code sometimes runs the test suite three times in a row. Which is the right lever?",
      "options": [
        "Removing the test command from the allowed tools and running tests in CI instead",
        "Increasing the max turns so the session can finish before the loop is cut off",
        "A hook or CLAUDE.md rule defining when tests run, plus a check of the loop for missing stop conditions",
        "A stricter system prompt telling Claude to run the tests only once per task"
      ],
      "answer": 2,
      "explanation": "Repeated actions point to missing structure: explicit rules for when to run tests and clear stop conditions. Removing the command hides the symptom and slows feedback; more turns give the loop more room to repeat.",
      "sources": []
    },
    {
      "id": "architect-foundations-youraidept-3-42",
      "scenario": "",
      "domain": 5,
      "stem": "An agent needs occasional access to a 500-page manual. Best approach?",
      "options": [
        "Load the whole manual into every prompt and rely on prompt caching to keep it cheap",
        "Summarize it once into a few pages and give the agent only the summary",
        "Index it and retrieve relevant sections on demand, giving the model identifiers it can fetch",
        "Split it into ten chunks and run a subagent per chunk on every question"
      ],
      "answer": 2,
      "explanation": "Just-in-time retrieval keeps the window lean and accurate. Caching makes the full manual cheaper but not free, and 500 pages of mostly irrelevant text still degrades attention; a one-time summary loses the details the occasional question needs.",
      "sources": []
    },
    {
      "id": "architect-foundations-youraidept-3-43",
      "scenario": "",
      "domain": 3,
      "stem": "What should a team review when a Claude Code change is opened as a pull request?",
      "options": [
        "The test output only, because a green suite proves the change is correct",
        "The diff, the tests it ran, and whether the scope matched the request",
        "Whether the CLAUDE.md conventions were followed, with the diff left to CI",
        "The commit message and the model version, since the diff itself was generated"
      ],
      "answer": 1,
      "explanation": "Review automated changes like any other: the diff, the evidence, and the scope. A green suite does not prove the change did what was asked.",
      "sources": []
    },
    {
      "id": "architect-foundations-youraidept-3-44",
      "scenario": "",
      "domain": 2,
      "stem": "Two tools, search_customers and find_customers, do nearly the same thing and the model picks inconsistently. What should you do?",
      "options": [
        "Add a routing instruction to the system prompt that says which tool to prefer",
        "Merge them into one well-described tool, or make their purposes clearly distinct in name and description",
        "Set tool_choice to the preferred tool so the model no longer has to choose",
        "Keep both and add a third tool that wraps them and picks the right one internally"
      ],
      "answer": 1,
      "explanation": "Overlapping tools confuse selection; fewer, clearly scoped tools work better. Forcing tool_choice removes the model's choice on every turn, including turns where no tool is needed; a wrapper tool adds a third overlapping name.",
      "sources": []
    },
    {
      "id": "architect-foundations-youraidept-3-45",
      "scenario": "",
      "domain": 1,
      "stem": "Which question best decides whether a task needs an agent at all?",
      "options": [
        "Can the steps be written down in advance, or does the path depend on what the model finds along the way?",
        "Is the budget large enough to absorb the extra tokens that an agent loop consumes?",
        "Does the task involve tools, since tool use is what distinguishes an agent from a prompt?",
        "Is the model capable enough to complete the task end to end without a human checking each intermediate step?"
      ],
      "answer": 0,
      "explanation": "Agents are for open-ended paths; predictable steps are workflows or code. Workflows can use tools too, so tool use alone does not decide it.",
      "sources": []
    },
    {
      "id": "architect-foundations-youraidept-3-46",
      "scenario": "",
      "domain": 4,
      "stem": "How do you test a prompt change without a full eval suite yet?",
      "options": [
        "Change the prompt, the model, and the temperature together so any improvement shows clearly",
        "Ship the change to a small share of users and watch the support queue for complaints",
        "Ask the model to compare the old and new prompt and say which one it prefers",
        "A small fixed set of representative inputs, including edge cases, compared before and after"
      ],
      "answer": 3,
      "explanation": "Small, fixed, representative. Changing several things at once means you cannot tell which change helped.",
      "sources": []
    },
    {
      "id": "architect-foundations-youraidept-3-47",
      "scenario": "",
      "domain": 2,
      "stem": "An agent misuses a tool because its description was written for developers. What changes?",
      "options": [
        "Keep the developer description and add a system prompt section explaining to the model how and when to use the tool",
        "Move the developer notes into the parameter descriptions where the model reads them",
        "Rewrite it for the model: what it does, when to use it, when not to, parameter meanings, an example",
        "Add more parameters so the model has finer control over the tool's behavior"
      ],
      "answer": 2,
      "explanation": "Descriptions are model-facing, so rewrite the description itself. A system prompt section is further from the point of selection than the tool's own text.",
      "sources": []
    },
    {
      "id": "architect-foundations-youraidept-3-48",
      "scenario": "",
      "domain": 3,
      "stem": "What is the difference between a slash command and a skill in practice?",
      "options": [
        "Slash commands need an MCP server behind them; skills run entirely from Markdown",
        "Skills run in a separate subagent context by default; slash commands run inside the main session with its full history",
        "Slash commands are built in; skills are only available through installed plugins",
        "A slash command is a reusable prompt you invoke; a skill packages a procedure with instructions and supporting files"
      ],
      "answer": 3,
      "explanation": "Commands are prompts; skills are packaged procedures with their own files. Neither needs an MCP server, and both can be project-defined.",
      "sources": []
    },
    {
      "id": "architect-foundations-youraidept-3-49",
      "scenario": "",
      "domain": 5,
      "stem": "What is the trade-off of aggressive summarization in an agent loop?",
      "options": [
        "Summaries make later turns slower because the model must reconstruct the details",
        "Headroom and speed at the cost of detail, so keep exact values and identifiers later steps need",
        "Summaries break tool use because tool_result blocks cannot be summarized",
        "Summaries are safe as long as the summary is written by a larger model"
      ],
      "answer": 1,
      "explanation": "Summaries lose detail; preserve what downstream steps depend on. Later turns are usually faster with a shorter context, not slower, and tool results can be summarized like anything else.",
      "sources": []
    },
    {
      "id": "architect-foundations-youraidept-3-50",
      "scenario": "",
      "domain": 4,
      "stem": "A prompt uses the word 'summarize' but the stakeholder wants an executive brief with decisions and risks. What is the fix?",
      "options": [
        "Keep 'summarize' but add 'good' and 'executive' as qualifiers to signal the audience",
        "Add a persona of a chief of staff so the model understands who the reader is",
        "Replace the vague verb with the required sections and length, plus an example brief",
        "Move to a larger model, since executive briefs need stronger reasoning than summaries"
      ],
      "answer": 2,
      "explanation": "Name the sections and show an example. A persona hints at the reader but does not say what a brief must contain.",
      "sources": []
    },
    {
      "id": "architect-foundations-youraidept-3-51",
      "scenario": "",
      "domain": 4,
      "stem": "Which instruction most improves factual grounding when documents are provided?",
      "options": [
        "'You are a careful analyst who values accuracy above all else in every answer you give'",
        "'Be concise and accurate, and avoid speculation unless the user asks for it'",
        "'Combine the documents with your own knowledge and give the most complete answer'",
        "'Answer only from the provided documents and cite the passage; if it is not there, say so'"
      ],
      "answer": 3,
      "explanation": "Explicit grounding plus a permitted 'not found' path is what stops the model filling gaps. A persona of an accurate analyst sets tone but gives the model no rule for missing facts.",
      "sources": []
    },
    {
      "id": "architect-foundations-youraidept-3-52",
      "scenario": "",
      "domain": 4,
      "stem": "You want the model to output only 'APPROVE' or 'REJECT'. What is the most reliable approach?",
      "options": [
        "Constrain the output to the two labels with an enum in a tool schema or in structured outputs",
        "Add a strict reviewer persona and ask the model to be decisive in every answer it gives",
        "Raise max_tokens and instruct the model to end its response with the final label on its own line",
        "Ask the question twice and accept the label only when both responses agree with each other"
      ],
      "answer": 0,
      "explanation": "Enforce the label set with a schema. A label on the last line still needs parsing and can be preceded by unwanted text.",
      "sources": []
    },
    {
      "id": "architect-foundations-youraidept-3-53",
      "scenario": "",
      "domain": 1,
      "stem": "Three independent checks (toxicity, PII, and policy) must run on every response before it is shown. Latency matters. Which pattern?",
      "options": [
        "Have one classifier call decide which checks are needed",
        "Fold all three checks into a single call with one prompt",
        "Chain the checks in sequence so each one sees the previous verdict",
        "Run the three checks concurrently and aggregate the verdicts"
      ],
      "answer": 3,
      "explanation": "Independent work with no dependencies is the parallelization pattern; running the checks concurrently cuts latency. Folding them into one call is tempting but mixes three jobs in one prompt and makes each verdict harder to test on its own.",
      "sources": []
    },
    {
      "id": "architect-foundations-youraidept-3-54",
      "scenario": "",
      "domain": 1,
      "stem": "What is the practical reason to make agent steps observable with structured logs rather than free-text notes?",
      "options": [
        "Structured logs can be queried, rolled into metrics, and replayed for evaluation",
        "The model produces more consistent reasoning when it is asked to log in a structured format",
        "Free-text notes consume more tokens per step, so structured logs keep the run inside the context budget",
        "Structured logs are required for prompt caching to work across steps of the run"
      ],
      "answer": 0,
      "explanation": "Structure makes behavior measurable and replayable. Logs live outside the context window, so token savings and caching are not the reason.",
      "sources": []
    },
    {
      "id": "architect-foundations-youraidept-3-55",
      "scenario": "",
      "domain": 4,
      "stem": "Which instruction helps most when the model must handle inputs in several languages?",
      "options": [
        "State the expected input languages and the required output language explicitly",
        "Tell the model it is multilingual and let it match whatever language the user writes in",
        "Instruct the model to translate everything to English internally before answering",
        "Provide one example conversation in each language the product supports"
      ],
      "answer": 0,
      "explanation": "Explicit language handling removes the guess about which language to answer in. Matching the user's language is one policy, but it needs to be stated, not assumed.",
      "sources": []
    },
    {
      "id": "architect-foundations-youraidept-3-56",
      "scenario": "",
      "domain": 2,
      "stem": "A tool should be idempotent when:",
      "options": [
        "It only reads data, since reads are the calls the loop repeats most",
        "Its effects must be safe to repeat, because agent loops retry",
        "It has no parameters, so every call is identical by construction",
        "It runs over stdio, where a dropped connection replays the call"
      ],
      "answer": 1,
      "explanation": "Retries are normal; idempotency makes them harmless. Read-only tools are already idempotent by nature; the property matters for tools with side effects. Transport does not replay calls.",
      "sources": []
    },
    {
      "id": "architect-foundations-youraidept-3-57",
      "scenario": "",
      "domain": 3,
      "stem": "You want a nightly job where Claude Code triages new issues and labels them. Which pieces?",
      "options": [
        "Print mode in a scheduled job with a read-only tool set plus one allowed labeling action",
        "A PostToolUse hook that fires whenever a new issue is created and labels it in place",
        "A subagent with full permissions, invoked from a cron entry with the issue list as input",
        "An interactive session left open overnight with auto-accept enabled for all tool calls"
      ],
      "answer": 0,
      "explanation": "Headless, scheduled, and least-privilege. Hooks respond to Claude's own tool calls, not to external events, and full permissions are more than a labeling job needs.",
      "sources": []
    },
    {
      "id": "architect-foundations-youraidept-3-58",
      "scenario": "",
      "domain": 3,
      "stem": "What is the benefit of committing project-scoped MCP configuration to the repo?",
      "options": [
        "It lets the repo's MCP servers override the user's own server settings for the project",
        "Every contributor gets the same integrations without manual setup on each machine",
        "Claude Code caches the server tool lists in git, which speeds up session start",
        "Server credentials travel with the code, so contributors do not need their own tokens"
      ],
      "answer": 1,
      "explanation": "Shared config travels with the code, so integrations are consistent across the team. Credentials should stay out of the repo, in environment variables or user-level config.",
      "sources": []
    },
    {
      "id": "architect-foundations-youraidept-3-59",
      "scenario": "",
      "domain": 4,
      "stem": "A prompt must produce output in a strict template across thousands of runs. Which combination is strongest?",
      "options": [
        "A detailed persona plus a high temperature so the model stays engaged across runs",
        "Ten varied examples with no explicit template, so the model infers the pattern",
        "A precise template, one or two examples, and schema enforcement where possible",
        "A long narrative description of the task that explains why the template matters"
      ],
      "answer": 2,
      "explanation": "Specification, examples, and enforcement. Examples alone leave the model to infer the template, and varied examples pull output in different directions.",
      "sources": []
    },
    {
      "id": "architect-foundations-youraidept-3-60",
      "scenario": "",
      "domain": 5,
      "stem": "Which is a symptom of context overflow rather than a bad prompt?",
      "options": [
        "The model asks for information that was never provided in the conversation",
        "Late-conversation instructions ignored and earlier details contradicted",
        "Answers that are shorter than usual and skip the requested formatting",
        "Slower responses and higher cost per turn as the conversation grows"
      ],
      "answer": 1,
      "explanation": "Overflow shows as lost or contradicted details. Asking for missing information is a sign of too little context, and slower responses are a cost symptom, not a quality one.",
      "sources": []
    }
  ]
};
