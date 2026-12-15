// Claude Certified Architect – Foundations · Your AI Department mock 1
// Source: Your AI Department (YAID), https://youraidept.com/network/claude-certification-practice-exam (unofficial practice material)
window.EXAM_DATA = {
  "id": "architect-foundations/youraidept-1",
  "name": "Your AI Department mock 1",
  "kind": "mock",
  "title": "Claude Certified Architect – Foundations",
  "subtitle": "Your AI Department mock 1 · 60 questions",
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
      "id": "architect-foundations-youraidept-1-1",
      "scenario": "",
      "domain": 3,
      "stem": "What should a team do before letting Claude Code run database migrations in a shared environment?",
      "options": [
        "Ask Claude Code to review the migration SQL itself for mistakes before running it against the database",
        "Disable hooks for the migration step so nothing interrupts a long-running command",
        "Grant the Claude Code process admin rights so the migration cannot fail on permissions",
        "Gate the migration command behind approval, run it against a staging copy first, and log the run"
      ],
      "answer": 3,
      "explanation": "Irreversible actions get gates and rehearsal. Self-review by the same model is weaker than a staging run and a human approval.",
      "sources": []
    },
    {
      "id": "architect-foundations-youraidept-1-2",
      "scenario": "",
      "domain": 5,
      "stem": "What does 'give the agent lightweight identifiers' mean in context engineering?",
      "options": [
        "Pass file paths, record ids, and URLs so the agent can fetch details when needed instead of front-loading everything",
        "Replace user names with anonymous ids before content reaches the model",
        "Use short variable and file names in the code the agent works on so tokens are saved",
        "Give each tool a short alias so the tool list occupies fewer tokens"
      ],
      "answer": 0,
      "explanation": "Identifiers enable on-demand retrieval. Short names and tool aliases save a handful of tokens; anonymization is a privacy measure, not a context strategy.",
      "sources": []
    },
    {
      "id": "architect-foundations-youraidept-1-3",
      "scenario": "",
      "domain": 1,
      "stem": "An agent can issue refunds. The business wants any refund above $500 approved by a person. Where should that rule live?",
      "options": [
        "In a permission check or hook that intercepts the refund tool call and blocks it until a person approves",
        "In a weekly review of the refund log, so any refund over the limit is caught and reversed if it turns out to be wrong",
        "In the system prompt, as a rule telling the model to pause and ask before any refund above the limit",
        "In the refund tool's description, so the model reads the threshold every time it considers the tool"
      ],
      "answer": 0,
      "explanation": "Hard limits belong outside the model's judgment. A hook or permission gate enforces the rule even when the prompt is ignored or the model is confused. The system prompt and the tool description are both advisory: they improve the odds but cannot guarantee the check runs.",
      "sources": []
    },
    {
      "id": "architect-foundations-youraidept-1-4",
      "scenario": "",
      "domain": 4,
      "stem": "The model keeps inventing a citation when a source is missing. Which instruction helps most?",
      "options": [
        "'Keep answers short so there is less room for unsupported claims to appear'",
        "'If no source in the provided material supports the claim, say so instead of citing'",
        "'Cite at least one source for every claim, using the provided material where possible'",
        "'Use your own knowledge to fill gaps when the provided material does not cover a claim'"
      ],
      "answer": 1,
      "explanation": "Give the model an explicit permitted action for the missing-information case. 'Cite at least one source' is the instruction that produces invented citations; filling gaps from memory replaces one fabrication with another.",
      "sources": []
    },
    {
      "id": "architect-foundations-youraidept-1-5",
      "scenario": "",
      "domain": 2,
      "stem": "What should a search tool return to be most useful to an agent?",
      "options": [
        "The raw response from the underlying search service, unmodified",
        "A count of matches with a suggestion to narrow the query whenever the count is above a threshold",
        "Every matching record in full, so the agent never needs a second call",
        "A compact ranked list with identifiers and snippets, plus a way to fetch details"
      ],
      "answer": 3,
      "explanation": "Compact, actionable, and fetchable. Full records flood the context, and a count alone gives the agent nothing to act on.",
      "sources": []
    },
    {
      "id": "architect-foundations-youraidept-1-6",
      "scenario": "",
      "domain": 1,
      "stem": "A coding agent must never run a destructive git command. Which enforcement is reliable?",
      "options": [
        "A CLAUDE.md section describing which git operations are off limits in this repo",
        "A PreToolUse hook or permission rule that blocks matching commands before they execute",
        "A lower temperature setting so the agent sticks to the conservative commands it has already seen",
        "A system prompt rule listing every destructive git command the agent must not run"
      ],
      "answer": 1,
      "explanation": "Deterministic gates outside the model are the reliable layer. Prompts and CLAUDE.md are advisory: they lower the odds of a bad call but cannot block one, and temperature changes sampling, not policy.",
      "sources": []
    },
    {
      "id": "architect-foundations-youraidept-1-7",
      "scenario": "",
      "domain": 5,
      "stem": "How should you size retrieval chunks for a technical manual?",
      "options": [
        "As large as the context window allows, so each retrieved chunk carries the full surrounding material of the manual with it",
        "One sentence each, so retrieval can match the exact line the question is asking about",
        "Whole chapters, since a manual's own structure already groups the related material together and keeps procedures whole",
        "Large enough to hold one complete idea, like a procedure or section, and small enough to keep only relevant material in context"
      ],
      "answer": 3,
      "explanation": "Complete ideas, minimal noise. Single sentences lose the procedure they belong to, and chapters carry mostly irrelevant material.",
      "sources": []
    },
    {
      "id": "architect-foundations-youraidept-1-8",
      "scenario": "",
      "domain": 3,
      "stem": "You need Claude Code to review a pull request in CI and post comments, with no ability to push code. Which controls?",
      "options": [
        "Interactive mode on the runner so a reviewer can approve each tool call",
        "Print mode with full permissions, relying on the prompt to say 'do not push code'",
        "Print mode with a read-only tool allow list and the git push command denied",
        "Plan mode, since planning cannot push code and can still read the diff"
      ],
      "answer": 2,
      "explanation": "Least privilege for automation: read-only tools plus explicit denies on writes. Relying on the prompt is advisory; interactive mode has no reviewer present in CI.",
      "sources": []
    },
    {
      "id": "architect-foundations-youraidept-1-9",
      "scenario": "",
      "domain": 3,
      "stem": "How do subagents help with a large migration in Claude Code?",
      "options": [
        "They share the main session's context, so every slice sees the same file history and the same earlier decisions",
        "They run without tools, so they can plan slices while the main session performs the edits",
        "They bypass the test suite for each slice so the migration completes faster",
        "Each handles a bounded slice in its own context and returns a summary, keeping the main session coherent"
      ],
      "answer": 3,
      "explanation": "Bounded slices with summaries back keep the coordinator's window clean. Subagents have separate contexts and can use tools; sharing context is the problem they solve.",
      "sources": []
    },
    {
      "id": "architect-foundations-youraidept-1-10",
      "scenario": "",
      "domain": 1,
      "stem": "A nightly job classifies 50,000 support tickets into one of eight categories. Which architecture is right?",
      "options": [
        "One agent with the full ticket export in context so it can spot category patterns",
        "An autonomous agent per ticket with tools to look up the customer's history before deciding",
        "An orchestrator that spawns one classifier subagent per category and lets them vote on each ticket",
        "A batch workflow with a fixed prompt and schema-constrained output, plus a sampled human audit"
      ],
      "answer": 3,
      "explanation": "Fixed labels, huge volume, no branching: a batch workflow with constrained output and an audit sample. An agent per ticket adds cost and variance to a task with no open-ended path.",
      "sources": []
    },
    {
      "id": "architect-foundations-youraidept-1-11",
      "scenario": "",
      "domain": 4,
      "stem": "You want responses to begin with a JSON object and nothing else. Which technique reduces preamble?",
      "options": [
        "Adding 'respond with JSON only' as the last line of the system prompt",
        "Using structured outputs with a JSON schema for the response",
        "Setting stop_sequences to a closing brace so the model ends at the object",
        "Setting temperature to zero so the model picks the most likely opening"
      ],
      "answer": 1,
      "explanation": "Structured outputs constrain the response to the schema, which leaves no room for a chatty preamble. Prefilling the opening brace is rejected by current models. A stop sequence controls where the response ends, not where it starts; a 'JSON only' line helps but is still an instruction the model can ignore.",
      "sources": []
    },
    {
      "id": "architect-foundations-youraidept-1-12",
      "scenario": "",
      "domain": 4,
      "stem": "When should you show the model a negative example (what not to do)?",
      "options": [
        "When a specific failure keeps recurring and a positive example alone has not fixed it",
        "Only as a last resort after temperature and max_tokens adjustments have both failed to help",
        "In every prompt, paired with each positive example so the contrast is explicit",
        "Only in the system prompt, since negatives in the user turn are treated as content"
      ],
      "answer": 0,
      "explanation": "Targeted negatives address stubborn failure modes. Pairing a negative with every positive adds noise and can draw attention to the wrong behavior.",
      "sources": []
    },
    {
      "id": "architect-foundations-youraidept-1-13",
      "scenario": "",
      "domain": 4,
      "stem": "What does 'role prompting' do well and what does it not fix?",
      "options": [
        "It sets tone and perspective; it does not fix missing instructions, data, or ambiguous tasks",
        "It fixes ambiguous tasks by giving the model a viewpoint from which to resolve them",
        "It replaces the need for examples, since a strong persona implies the expected output",
        "It improves factual accuracy by activating domain expertise the model would not otherwise use"
      ],
      "answer": 0,
      "explanation": "Personas shape voice, not correctness. A role does not supply missing data or resolve an ambiguous task definition.",
      "sources": []
    },
    {
      "id": "architect-foundations-youraidept-1-14",
      "scenario": "",
      "domain": 5,
      "stem": "What is a reasonable trigger for compaction in a long session?",
      "options": [
        "Approaching the context budget or finishing a subtask",
        "Only when a tool call fails, since errors usually mean the context is polluted",
        "Only when the user asks, since the model cannot judge when to compact",
        "After every message, so the window stays as small as possible"
      ],
      "answer": 0,
      "explanation": "Compact at natural boundaries or near limits. Compacting every message loses detail constantly for no benefit.",
      "sources": []
    },
    {
      "id": "architect-foundations-youraidept-1-15",
      "scenario": "",
      "domain": 3,
      "stem": "A Claude Code session is asked to fix a bug and, without being asked, refactors three unrelated files. What reduces this?",
      "options": [
        "A larger context window so Claude can see why the other files are unrelated",
        "A PostToolUse hook that reverts any edit outside the file named in the prompt",
        "Running the fix headless so there is no room for exploratory editing",
        "Explicit scope in the prompt, CLAUDE.md conventions about minimal diffs, and plan mode for review"
      ],
      "answer": 3,
      "explanation": "Scope discipline comes from explicit instructions and a review step before edits. A revert hook is a blunt tool that also blocks legitimate changes in a second file; headless mode removes the review, not the drift.",
      "sources": []
    },
    {
      "id": "architect-foundations-youraidept-1-16",
      "scenario": "",
      "domain": 2,
      "stem": "A model keeps calling a tool that is not relevant to the task. Which fix comes first?",
      "options": [
        "Delete the tool from the set, since a tool that gets misused is a net cost",
        "Lower the temperature so the model becomes more conservative about tool selection",
        "Add a system prompt rule that lists the exact tasks the tool may be used for and the tasks it may not",
        "Tighten its description with 'when not to use' guidance and check for overlap with other tools"
      ],
      "answer": 3,
      "explanation": "Descriptions drive selection, so fix the description and any overlap first. A system prompt rule can help but is further from the point of choice than the tool's own description.",
      "sources": []
    },
    {
      "id": "architect-foundations-youraidept-1-17",
      "scenario": "",
      "domain": 5,
      "stem": "An agent must consult a policy document on every decision. Which approach balances cost and accuracy?",
      "options": [
        "Keep it in the cached prefix, or retrieve the relevant section per decision",
        "Paste the full document into each user turn so it is always the freshest input",
        "Summarize it once at session start and rely on the summary for every decision",
        "Load it through a tool call on each decision so it never occupies the prefix"
      ],
      "answer": 0,
      "explanation": "Cached prefix or targeted retrieval. A one-time summary loses the detail decisions depend on, and pasting per turn pays full price every time.",
      "sources": []
    },
    {
      "id": "architect-foundations-youraidept-1-18",
      "scenario": "",
      "domain": 1,
      "stem": "Which is the correct role of an evaluator in an evaluator-optimizer loop?",
      "options": [
        "Produce the first draft, then revise it against the same criteria in a single turn",
        "Decide which tools the generator may call on its next attempt at the task",
        "Summarize the generator's transcript so the loop fits in the context window",
        "Judge the draft against explicit criteria and return specific, actionable feedback"
      ],
      "answer": 3,
      "explanation": "Evaluators judge against criteria and feed back; generators produce. Drafting and revising in one turn is self-critique, not the two-role loop.",
      "sources": []
    },
    {
      "id": "architect-foundations-youraidept-1-19",
      "scenario": "",
      "domain": 5,
      "stem": "An agent must reference a style guide on every task. Where does it belong?",
      "options": [
        "Pasted into each user message so it is always the most recent input",
        "Summarized to one line in the system prompt to save tokens",
        "In the stable prefix so it caches, or loaded once per session",
        "Returned through a tool result on the first turn of each task"
      ],
      "answer": 2,
      "explanation": "Stable reference content lives in the cached prefix. Pasting it into each message duplicates it and defeats caching.",
      "sources": []
    },
    {
      "id": "architect-foundations-youraidept-1-20",
      "scenario": "",
      "domain": 5,
      "stem": "An agent's context contains three copies of the same document from repeated tool calls. What is the fix?",
      "options": [
        "Tell the model in the system prompt to ignore repeated documents and use the first copy",
        "Increase the context window so the duplicates fit alongside the rest of the task",
        "Deduplicate tool results and cache the document by identifier so it loads once",
        "Add a compaction step after every tool call so older copies are summarized away"
      ],
      "answer": 2,
      "explanation": "Deduplicate and cache. Asking the model to ignore copies still pays for them, and compacting every call loses detail.",
      "sources": []
    },
    {
      "id": "architect-foundations-youraidept-1-21",
      "scenario": "",
      "domain": 5,
      "stem": "Why hand a subagent a task instead of doing everything in one context?",
      "options": [
        "The subagent's working context stays separate and only its conclusion returns, preserving the main window",
        "Subagents can call tools the main session is not allowed to use",
        "Subagents run on a different model, so the main session's model stays available",
        "Subagents share the main session's context, so they start with full knowledge of the task"
      ],
      "answer": 0,
      "explanation": "Context isolation is the main benefit of delegation. Subagents do not share the main context, which is the point; the model and tool set can be configured but are not why you delegate.",
      "sources": []
    },
    {
      "id": "architect-foundations-youraidept-1-22",
      "scenario": "",
      "domain": 4,
      "stem": "A prompt includes a 40-page contract and one question about it. Where should the question go?",
      "options": [
        "In the system prompt, with the contract alone in the user turn, so instruction and content are separated",
        "Split across several user turns, one section of the contract per turn, with the question at the end",
        "At the end of the user message, after the contract, with the contract clearly delimited by tags",
        "At the top of the user message, before the contract, so the model knows what to look for while it reads"
      ],
      "answer": 2,
      "explanation": "For long context, put documents first and the question last, and delimit the document so instructions and content do not blur. Putting the question first is the common intuition but performs worse on long inputs; moving it to the system prompt separates it from the material it refers to.",
      "sources": []
    },
    {
      "id": "architect-foundations-youraidept-1-23",
      "scenario": "",
      "domain": 3,
      "stem": "Which task is a good fit for a Claude Code subagent?",
      "options": [
        "A large, self-contained investigation whose details would clutter the main session",
        "Changing the permission settings so the main session can run a tool",
        "Reading CLAUDE.md at the start of a session and summarizing its rules back to the user",
        "Applying a one-line change that the main session has already located"
      ],
      "answer": 0,
      "explanation": "Subagents isolate context. Delegate work whose transcript you do not need in the main thread. A one-line change is cheaper to make directly, and CLAUDE.md is already loaded for the main session.",
      "sources": []
    },
    {
      "id": "architect-foundations-youraidept-1-24",
      "scenario": "",
      "domain": 1,
      "stem": "A document pipeline runs the same three steps on every input: extract entities, normalize them, then write a summary. Each step's output feeds the next. Which pattern is this?",
      "options": [
        "Orchestrator-workers, with a planner assigning steps",
        "Evaluator-optimizer over the summary step",
        "Parallelization, with the three steps run at once",
        "Prompt chaining, with each output feeding the next"
      ],
      "answer": 3,
      "explanation": "Fixed sequential steps where each output feeds the next is prompt chaining. Parallelization does not fit because normalize depends on extract; an orchestrator adds planning cost and nondeterminism to a path that never changes.",
      "sources": []
    },
    {
      "id": "architect-foundations-youraidept-1-25",
      "scenario": "",
      "domain": 3,
      "stem": "Which permission stance fits a developer's laptop versus a shared CI runner?",
      "options": [
        "Allow everything in CI since nobody is there to answer prompts, and deny most on the laptop",
        "The same rules in both, so behavior is predictable regardless of where it runs",
        "Deny all writes in both and let a human apply the changes Claude proposes",
        "Interactive approvals on the laptop; a narrow pre-approved allow list with no prompts in CI"
      ],
      "answer": 3,
      "explanation": "Human present versus not present: approvals where someone can answer, a narrow allow list where nobody can. Allowing everything in CI is the opposite of what an unattended runner needs.",
      "sources": []
    },
    {
      "id": "architect-foundations-youraidept-1-26",
      "scenario": "",
      "domain": 5,
      "stem": "A long-running agent needs to remember decisions across sessions. Which mechanism fits?",
      "options": [
        "A longer system prompt that lists the decisions made so far",
        "A larger max_tokens value so the agent can restate all of its decisions in each response",
        "Prompt caching on the previous session's transcript so it is cheap to include",
        "A memory file or structured notes the agent reads at start and updates as it works"
      ],
      "answer": 3,
      "explanation": "Persistence across sessions needs an explicit store the agent maintains. Caching a transcript keeps it cheap to send but does not curate it, and the cache expires; a system prompt edited by hand is memory the agent cannot update.",
      "sources": []
    },
    {
      "id": "architect-foundations-youraidept-1-27",
      "scenario": "",
      "domain": 2,
      "stem": "An MCP server will run on the developer's own machine, launched by the client as a child process. Which transport?",
      "options": [
        "WebSockets over a public URL",
        "Server-sent events endpoint",
        "stdio over the child process",
        "Streamable HTTP on localhost"
      ],
      "answer": 2,
      "explanation": "stdio is the transport for a local server the client launches as a child process. Streamable HTTP is for remote servers that many clients connect to; running it on localhost works but adds a network layer and a port for no benefit here.",
      "sources": []
    },
    {
      "id": "architect-foundations-youraidept-1-28",
      "scenario": "",
      "domain": 2,
      "stem": "An MCP server exposes a 'prompts' primitive. What is it for?",
      "options": [
        "Reusable prompt templates the client can discover and invoke",
        "The configuration block that tells the client how to authenticate and transport",
        "Instructions the server injects into the client's system prompt on connect",
        "The templates a tool uses to format its own results before returning them"
      ],
      "answer": 0,
      "explanation": "MCP has tools, resources, and prompts; prompts are reusable templates the client exposes to the user. Servers do not inject text into the client's system prompt; authentication and transport are handled outside the primitives.",
      "sources": []
    },
    {
      "id": "architect-foundations-youraidept-1-29",
      "scenario": "",
      "domain": 3,
      "stem": "Which statement about CLAUDE.md scope is correct?",
      "options": [
        "CLAUDE.md is read only from the home directory, so project rules go in settings.json",
        "Files can live at the project root and in subdirectories, applying to work in those areas",
        "One CLAUDE.md file per repository is allowed, and it must sit at the repository root",
        "Subdirectory CLAUDE.md files replace the root file entirely when Claude works in that area"
      ],
      "answer": 1,
      "explanation": "Scoped memory files per area, layered with the root file rather than replacing it.",
      "sources": []
    },
    {
      "id": "architect-foundations-youraidept-1-30",
      "scenario": "",
      "domain": 3,
      "stem": "A team wants Claude Code to follow its commit message convention every time. Which approach is reliable?",
      "options": [
        "State the convention in CLAUDE.md with an example, and validate with a hook on commit",
        "Delegate all commits to a subagent whose prompt contains the convention",
        "Tell Claude Code once at the start of the session and rely on it for the rest of the work",
        "Let Claude Code infer the convention from the existing git log before it commits"
      ],
      "answer": 0,
      "explanation": "Guidance plus enforcement. Inferring from the log works until the log has inconsistent history, and a chat instruction does not survive the session.",
      "sources": []
    },
    {
      "id": "architect-foundations-youraidept-1-31",
      "scenario": "",
      "domain": 1,
      "stem": "An agent must decide between continuing a task and asking the user a question. Good design says it should ask when:",
      "options": [
        "Any tool call in the current step has returned an error",
        "It has consumed half of its token budget for the task at hand",
        "It has finished one subtask and the next one on the list belongs to a different owner",
        "The next action is irreversible, ambiguous, or outside its granted scope"
      ],
      "answer": 3,
      "explanation": "Human checkpoints belong at irreversible or ambiguous decisions, not at arbitrary points. A tool error is usually something the loop should handle with a retry or an alternate path; a token milestone says nothing about risk.",
      "sources": []
    },
    {
      "id": "architect-foundations-youraidept-1-32",
      "scenario": "",
      "domain": 1,
      "stem": "A routing workflow classifies requests into billing, technical, and sales. Ten percent of requests fit none. What should the design include?",
      "options": [
        "A fourth category learned from the unclassified requests after launch",
        "Retry classification with a second model until every request lands in one of the three",
        "A fallback route for 'other' that goes to a general handler or to a person",
        "A confidence threshold that forces low-confidence requests into the nearest bucket"
      ],
      "answer": 2,
      "explanation": "Routers need an explicit fallback path; forcing fits produces confident wrong handling. Retrying with another model still forces a fit, and a nearest-bucket threshold is the same forced fit with a number attached.",
      "sources": []
    },
    {
      "id": "architect-foundations-youraidept-1-33",
      "scenario": "",
      "domain": 2,
      "stem": "What is the practical difference between exposing data as an MCP resource versus returning it from a tool call?",
      "options": [
        "Resources are for structured data and tools are for text, so the choice follows the payload type",
        "Resources require user approval before the client loads them; tool calls are executed by the model directly without a prompt",
        "Resources are addressable read-only data the client loads when needed; tools perform actions and return results",
        "Resources are faster because the client caches them; tool results are fetched fresh every time"
      ],
      "answer": 2,
      "explanation": "Resources are addressable read-only data the client loads on demand; tools perform actions and return their results. Neither is defined by payload type or caching.",
      "sources": []
    },
    {
      "id": "architect-foundations-youraidept-1-34",
      "scenario": "",
      "domain": 4,
      "stem": "What is a good way to make a prompt testable?",
      "options": [
        "Test it against live traffic and roll back when the error rate rises",
        "Define expected outputs for a set of inputs and check the prompt against them after every change",
        "Freeze the prompt once it works and route changes through a new prompt",
        "Keep the prompt general so it holds up on inputs you did not anticipate"
      ],
      "answer": 1,
      "explanation": "A prompt with a test set can be improved safely; one without cannot. Live traffic tests find problems after users see them; freezing the prompt avoids regressions by refusing improvements.",
      "sources": []
    },
    {
      "id": "architect-foundations-youraidept-1-35",
      "scenario": "",
      "domain": 1,
      "stem": "A stakeholder asks why the agent needs a 'planning' step that costs extra tokens. Best answer?",
      "options": [
        "It makes the model look more deliberate, which builds stakeholder confidence in the output even when the plan is not followed",
        "The Agent SDK requires a planning turn before any tool call can be executed in a session",
        "Plans are cached as part of the prompt prefix, so every later turn in the same run costs less per token than the first",
        "On multi-step tasks a plan cuts wasted tool calls and lets people review intent before actions, usually saving more than it costs"
      ],
      "answer": 3,
      "explanation": "Plans cut thrash and enable review of intent before side effects. Nothing in the SDK requires a plan, and a plan in the conversation is not a cached prefix.",
      "sources": []
    },
    {
      "id": "architect-foundations-youraidept-1-36",
      "scenario": "",
      "domain": 2,
      "stem": "When should a tool return an error rather than a best-effort result?",
      "options": [
        "Only when the model has asked for strict mode; otherwise return a best-effort result silently",
        "When the input is invalid or the operation cannot complete correctly, with a message saying what would fix it",
        "Only on timeouts and network failures; for bad input, return the closest valid result with a note explaining the substitution",
        "Whenever the operation partially succeeds, so the model retries the whole call from scratch"
      ],
      "answer": 1,
      "explanation": "Honest errors beat silent partials, and an actionable message lets the model correct the call. Returning the closest valid result for bad input hides the problem from the model.",
      "sources": []
    },
    {
      "id": "architect-foundations-youraidept-1-37",
      "scenario": "",
      "domain": 4,
      "stem": "A prompt asks for 'a short answer' and gets three paragraphs. What fixes it reliably?",
      "options": [
        "Reduce temperature to zero so the model chooses the most likely, usually shorter, phrasing",
        "Specify the length in sentences or words and show an example of the right length",
        "Set max_tokens to a small value so the response cannot run to three paragraphs",
        "Add 'be brief' to both the system prompt and the user message"
      ],
      "answer": 1,
      "explanation": "Precise constraints and an example beat vague adjectives. A small max_tokens truncates mid-sentence rather than producing a short answer; temperature does not control length.",
      "sources": []
    },
    {
      "id": "architect-foundations-youraidept-1-38",
      "scenario": "",
      "domain": 4,
      "stem": "Which is a sign a prompt is over-specified?",
      "options": [
        "Cache hits fall because the system prompt changes with every rule added",
        "The model asks clarifying questions on inputs the rules already cover",
        "Consistent output on the eval set but higher cost per call than the team expected",
        "Long rule lists the model ignores while output quality drops on normal inputs"
      ],
      "answer": 3,
      "explanation": "Too many rules dilute the important ones. Higher cost with consistent output is a budget question, not a sign of over-specification.",
      "sources": []
    },
    {
      "id": "architect-foundations-youraidept-1-39",
      "scenario": "",
      "domain": 5,
      "stem": "What should be true of the summary you carry forward after compaction?",
      "options": [
        "It is as short as possible, ideally one sentence describing the goal",
        "It keeps the full tool results, since those are the hardest to reconstruct",
        "It restates the system prompt so the instructions survive the reset",
        "It preserves task definition, decisions, exact values, and next steps"
      ],
      "answer": 3,
      "explanation": "Preserve state, drop chatter. The system prompt persists on its own, and a one-line goal loses the decisions and values later steps need.",
      "sources": []
    },
    {
      "id": "architect-foundations-youraidept-1-40",
      "scenario": "",
      "domain": 1,
      "stem": "What does 'fail closed' mean for an agent that hits an unexpected error?",
      "options": [
        "Stop the action, record the state, and hand off to a person or a defined fallback",
        "Retry the failing step with a different tool until one of them succeeds",
        "Continue with the most likely interpretation and flag the guess in the final report",
        "Restart the whole task from the beginning with a fresh context and the same inputs"
      ],
      "answer": 0,
      "explanation": "Fail closed protects against acting on bad state. Continuing on a guess is failing open, and blind retries can repeat a harmful action.",
      "sources": []
    },
    {
      "id": "architect-foundations-youraidept-1-41",
      "scenario": "",
      "domain": 1,
      "stem": "A translation pipeline produces drafts that a reviewer can grade against clear criteria, and quality improves when feedback is applied. Which pattern matches?",
      "options": [
        "Routing by language pair, so each pair reaches a specialist prompt tuned with curated examples for that pair",
        "Parallelization across sentences, with each worker translating a slice and a final merge step",
        "Evaluator-optimizer, where one call drafts, a second grades against the criteria, and the loop repeats",
        "A single agent with a translation tool that it calls once per document and returns the result"
      ],
      "answer": 2,
      "explanation": "Evaluator-optimizer fits when there are explicit evaluation criteria and iterative refinement measurably helps. Routing by language pair may improve the first draft but has no feedback step, so the stated gain from applying review is left on the table.",
      "sources": []
    },
    {
      "id": "architect-foundations-youraidept-1-42",
      "scenario": "",
      "domain": 2,
      "stem": "A tool named q with the description \"queries db\" is being called at the wrong times with the wrong arguments. Best fix?",
      "options": [
        "Add separate tools for each common query so the model no longer has to work out the arguments",
        "Rename it and write a description covering when to use it, what each parameter means, and edge cases",
        "Add a system prompt rule that the model should think carefully before every database query",
        "Return a longer error message from the tool whenever the arguments do not match a known query"
      ],
      "answer": 1,
      "explanation": "The description is what the model reads to decide when and how to call a tool; write it for the model, with parameter meanings, edge cases, and an example. More tools with the same thin descriptions multiply the confusion, and error messages only help after a wrong call has already been made.",
      "sources": []
    },
    {
      "id": "architect-foundations-youraidept-1-43",
      "scenario": "",
      "domain": 2,
      "stem": "The model calls a tool with a date in the wrong format, repeatedly. Best fix?",
      "options": [
        "Remove the date parameter and have the tool default to today, asking the user for other dates",
        "Add a schema format hint and an example value in the description, and return a clear error on bad input",
        "Add a system prompt rule stating the date format, since the model reads the tool description less carefully",
        "Accept any format the model sends and normalize it inside the tool, so the loop never stalls"
      ],
      "answer": 1,
      "explanation": "Schema hints, examples, and actionable errors fix malformed calls. Silent normalization hides a defect that will bite when a date is ambiguous; the tool description is exactly where the model looks when it builds the call.",
      "sources": []
    },
    {
      "id": "architect-foundations-youraidept-1-44",
      "scenario": "",
      "domain": 2,
      "stem": "How do you keep an MCP server safe when it exposes both read and write operations?",
      "options": [
        "Trust the model's judgment on each call but log every write so problems can be traced and reversed afterward",
        "Separate read and write tools, require authentication, and gate writes with confirmation or scopes",
        "Combine reads and writes in one tool with a mode flag so the model sees fewer tools",
        "Expose write operations only over stdio, since local transport limits who can call them"
      ],
      "answer": 1,
      "explanation": "Separate the tools, authenticate callers, and gate writes. A mode flag makes it easier to write by accident, and logging after the fact does not prevent damage.",
      "sources": []
    },
    {
      "id": "architect-foundations-youraidept-1-45",
      "scenario": "",
      "domain": 2,
      "stem": "Which MCP capability lets a server suggest a full workflow prompt to the client?",
      "options": [
        "Resources, which expose text or data the client can load into context by URI when it needs it",
        "Sampling, which lets the server request a completion from the client's model",
        "Prompts, which are reusable templates the client can present for the user to invoke",
        "Tools, which return a suggested plan the client then executes step by step"
      ],
      "answer": 2,
      "explanation": "Prompts are reusable templates exposed by servers. Resources expose data, tools perform actions, and sampling runs in the other direction.",
      "sources": []
    },
    {
      "id": "architect-foundations-youraidept-1-46",
      "scenario": "",
      "domain": 3,
      "stem": "A repeated workflow, 'update the changelog from recent commits', should be one command. Which Claude Code feature?",
      "options": [
        "A subagent dedicated to changelog work, invoked from the main session",
        "A PostToolUse hook on git commit that appends the message to the changelog",
        "A custom slash command or skill that captures the prompt and steps",
        "An MCP server exposing a changelog tool that reads the git history"
      ],
      "answer": 2,
      "explanation": "Reusable prompts belong in slash commands or skills; hooks are for deterministic shell steps. A hook on commit fires per commit and cannot write a summarized changelog on demand; an MCP server adds a tool, not a reusable workflow.",
      "sources": []
    },
    {
      "id": "architect-foundations-youraidept-1-47",
      "scenario": "",
      "domain": 3,
      "stem": "You want Claude Code to plan before it edits on a large refactor. Which feature matches?",
      "options": [
        "Plan mode, which explores and proposes an approach before any file changes",
        "Headless mode with a prompt asking for a written plan and no tool access",
        "A PreToolUse hook that rejects edit calls until a plan file exists in the repository",
        "A custom slash command that runs the test suite before each edit is applied"
      ],
      "answer": 0,
      "explanation": "Plan mode separates thinking from editing so you can review the approach first. A hook that blocks edits enforces a gate but gives you no plan to review; headless mode is for automation, not a review step.",
      "sources": []
    },
    {
      "id": "architect-foundations-youraidept-1-48",
      "scenario": "",
      "domain": 1,
      "stem": "During a long multi-agent run one tool starts returning errors on every call, and the coordinator keeps re-issuing the same request. What is missing?",
      "options": [
        "A stronger model for the coordinator role so it notices the pattern and changes its approach",
        "A larger context window for the coordinator so the earlier error results stay visible to it",
        "Bounded retries with backoff and a circuit breaker that stops calling the tool after repeated failures",
        "A system prompt instruction telling the coordinator to switch to a different tool as soon as it sees an error result"
      ],
      "answer": 2,
      "explanation": "Failure handling is part of the architecture: cap retries, back off, and stop or escalate when a dependency is down. A prompt instruction may help a well-behaved model but is not a control; the loop itself must enforce the limit.",
      "sources": []
    },
    {
      "id": "architect-foundations-youraidept-1-49",
      "scenario": "",
      "domain": 1,
      "stem": "A team runs an agent that reads email and drafts replies. A client asks why it never sends automatically. Best answer?",
      "options": [
        "Autonomous sending would break prompt caching because each sent message changes the conversation prefix",
        "The Messages API has no outbound email capability of its own, so a person has to press send in the mail client each time",
        "Sending is irreversible and public, so it stays gated by a person until measured accuracy earns more autonomy",
        "The agent runs in a workflow rather than an agent loop, and workflows cannot trigger external actions"
      ],
      "answer": 2,
      "explanation": "Autonomy follows evidence; irreversible actions start gated. Sending is a tool the team could add at any time, so the limit is a design choice, not an API or caching constraint.",
      "sources": []
    },
    {
      "id": "architect-foundations-youraidept-1-50",
      "scenario": "",
      "domain": 2,
      "stem": "A tool's description says 'Use this for anything related to customers'. Why is that weak?",
      "options": [
        "It is too broad: it invites misuse and overlaps with other tools; describe the job and when not to use it",
        "It is phrased as an instruction to the model, when descriptions should be neutral statements of what the tool does and returns",
        "It fails to list the parameter types, so the model cannot construct a valid call",
        "It is too short; a description should run to several paragraphs to cover every case"
      ],
      "answer": 0,
      "explanation": "Specificity guides selection. Parameter types belong in the schema, and length alone does not make a description useful.",
      "sources": []
    },
    {
      "id": "architect-foundations-youraidept-1-51",
      "scenario": "",
      "domain": 4,
      "stem": "A summarization prompt is losing important numbers. What helps?",
      "options": [
        "Ask for a shorter summary so the model focuses on only the most important facts",
        "Instruct it to preserve all figures, dates, and names verbatim, with an example",
        "Increase max_tokens so the summary has room for every number in the source",
        "Switch to bullet points, since lists make omitted figures easier for a reader to spot"
      ],
      "answer": 1,
      "explanation": "Name what must survive and show it. Extra output room does not tell the model that figures matter, and a shorter summary drops more of them.",
      "sources": []
    },
    {
      "id": "architect-foundations-youraidept-1-52",
      "scenario": "",
      "domain": 1,
      "stem": "An agent is allowed to call a payments API. Which control is non-negotiable?",
      "options": [
        "An evaluator model that reviews each proposed payment call and rejects any that look unusual",
        "An enforced gate outside the model that requires approval or applies limits before the call executes",
        "A system prompt instruction to confirm the amount with the user before every payment call",
        "A detailed tool description that lists the payment limits so the model knows when to refuse a transfer"
      ],
      "answer": 1,
      "explanation": "Money moves only through gates enforced in code, not on the model's judgment. Descriptions, prompt instructions, and an evaluator model all rely on a model following guidance, which is not a hard control.",
      "sources": []
    },
    {
      "id": "architect-foundations-youraidept-1-53",
      "scenario": "",
      "domain": 3,
      "stem": "Which practice keeps a long Claude Code session productive?",
      "options": [
        "Pasting the previous session's transcript at the start so no earlier decision is lost",
        "Keeping one session open so the model keeps every file it has read",
        "Clearing or compacting between unrelated tasks and re-briefing the next task",
        "Disabling hooks mid-session so tool calls complete with less overhead"
      ],
      "answer": 2,
      "explanation": "Fresh context per task keeps attention on what matters. Pasting transcripts or holding every file read fills the window with material the next task does not need.",
      "sources": []
    },
    {
      "id": "architect-foundations-youraidept-1-54",
      "scenario": "",
      "domain": 3,
      "stem": "A developer asks Claude Code to 'make the tests pass' and it edits the tests to always pass. What prevents this?",
      "options": [
        "Removing the test files from the working tree during the task so only the source files are editable by the model",
        "Explicit instructions that tests define behavior and must not be weakened, plus review of test diffs",
        "A longer timeout, so the model has time to fix the code rather than the tests",
        "Running in plan mode so the model proposes edits but never applies them"
      ],
      "answer": 1,
      "explanation": "State the constraint and review test changes. Plan mode stops all edits, including the fix that was asked for.",
      "sources": []
    },
    {
      "id": "architect-foundations-youraidept-1-55",
      "scenario": "",
      "domain": 4,
      "stem": "When is extended thinking the wrong tool?",
      "options": [
        "Multi-step planning over a set of requirements that conflict with one another",
        "Debugging a subtle logic error across several interacting functions",
        "Weighing the trade-offs between two candidate system architectures",
        "A high-volume yes/no classifier where per-request cost and latency dominate"
      ],
      "answer": 3,
      "explanation": "Extended thinking costs tokens and time. It pays off on hard reasoning such as planning, debugging, and trade-off analysis, not on simple, high-volume decisions where a fast direct answer is just as accurate.",
      "sources": []
    },
    {
      "id": "architect-foundations-youraidept-1-56",
      "scenario": "",
      "domain": 4,
      "stem": "How should a prompt handle ambiguous user requests in a customer-facing product?",
      "options": [
        "Instruct the model to answer every plausible interpretation in turn so the user can pick the right one",
        "Instruct the model to state its interpretation or ask one clarifying question, per product policy",
        "Instruct the model to choose the most common interpretation and answer with confidence",
        "Instruct the model to decline ambiguous requests and direct the user to a support form"
      ],
      "answer": 1,
      "explanation": "Explicit ambiguity handling, matched to product policy. Answering every interpretation is long and confusing, and confident guesses hide the ambiguity from the user.",
      "sources": []
    },
    {
      "id": "architect-foundations-youraidept-1-57",
      "scenario": "",
      "domain": 4,
      "stem": "The model returns Markdown when you need plain text for an SMS. Simplest fix?",
      "options": [
        "Instruct plain text with no formatting, show an example, and validate before sending",
        "Switch to a smaller model, since smaller models use less formatting by default",
        "Ask for the message twice and send whichever version contains fewer formatting characters",
        "Strip Markdown syntax in code after generation and accept the occasional artifact"
      ],
      "answer": 0,
      "explanation": "Specify, exemplify, validate. Stripping in code is a fallback, not a fix, and leaves artifacts in the message.",
      "sources": []
    },
    {
      "id": "architect-foundations-youraidept-1-58",
      "scenario": "",
      "domain": 1,
      "stem": "A workflow needs a human to approve step three only when the amount exceeds a threshold. How do you model it?",
      "options": [
        "Instruct the model to decide when the amount seems high enough to ask a person",
        "Require approval on every run of step three, since a threshold check adds complexity",
        "A conditional gate in the workflow that routes to a human queue when the condition holds",
        "Have an evaluator model review step three's output and escalate whenever the amount looks risky"
      ],
      "answer": 2,
      "explanation": "Conditional gates are code, not model judgment. The threshold is known, so an evaluator's opinion adds variance where a comparison would do.",
      "sources": []
    },
    {
      "id": "architect-foundations-youraidept-1-59",
      "scenario": "",
      "domain": 1,
      "stem": "Which practice keeps agent behavior reproducible enough to debug?",
      "options": [
        "Logging the exact prompts, tool inputs and outputs, and model settings per step",
        "Using the largest model, since stronger models behave more predictably",
        "Turning off prompt caching so each step is computed fresh from the raw prompt",
        "Setting temperature to zero, which makes each run identical for the same input and settings"
      ],
      "answer": 0,
      "explanation": "Reproduction needs the full record. Temperature zero does not guarantee identical outputs and does not tell you what the tools returned.",
      "sources": []
    },
    {
      "id": "architect-foundations-youraidept-1-60",
      "scenario": "",
      "domain": 1,
      "stem": "An agent produced a correct answer but took 40 tool calls where 5 would do. Which lever addresses this?",
      "options": [
        "Sharper tool descriptions, an explicit plan step, and a per-task call budget with feedback as it nears the limit",
        "Cut the tool list down to the two or three tools the task used most, so there is less to choose from and fewer wrong turns",
        "Switch to parallel tool calls so the 40 calls complete in the time five sequential ones would take",
        "Lower the context window by trimming the system prompt so the model has less to reason over each turn"
      ],
      "answer": 0,
      "explanation": "Tool clarity, planning, and budgets reduce thrashing. Removing tools may break other tasks, and parallel calls hide the waste instead of removing it.",
      "sources": []
    }
  ]
};
