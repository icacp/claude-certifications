// Claude Certified Architect – Foundations · Zero to Hero mock 1
// Source: codedevloper (Claude Certification Zero to Hero), https://github.com/codedevloper/claude-certification-zero-to-hero (unofficial practice material)
window.EXAM_DATA = {
  "id": "architect-foundations/codedevloper-1",
  "name": "Zero to Hero mock 1",
  "kind": "mock",
  "title": "Claude Certified Architect – Foundations",
  "subtitle": "Zero to Hero mock 1 · 60 questions",
  "timeLimitSec": 7200,
  "passScaled": 720,
  "note": "Unofficial CCAR-F practice by codedevloper (Claude Certification Zero to Hero): 60 questions in 120 minutes, like the real exam, weighted by the exam guide's domains. 12 are multiple response: the question says how many answers to select, and it scores only when every pick is right.",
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
    "name": "codedevloper (Claude Certification Zero to Hero)",
    "url": "https://github.com/codedevloper/claude-certification-zero-to-hero"
  },
  "questions": [
    {
      "id": "architect-foundations-codedevloper-1-1",
      "scenario": "Developer Productivity with Claude",
      "domain": 1,
      "stem": "Kestrel Payments' incident-explorer agent gets timeline data from three MCP servers. One returns Unix epoch seconds, one ISO 8601, and one DD/MM/YYYY strings. The agent sometimes orders events wrongly when it merges them.\n\nWhat is the most reliable fix?",
      "options": [
        "Add a PostToolUse hook for those MCP tools that converts every timestamp to ISO 8601 with updatedToolOutput",
        "Add a PreToolUse hook that appends a format=iso parameter to every call made to the three MCP servers",
        "Ask the agent to write and run a small conversion script through Bash each time it merges the timelines",
        "Add a system-prompt section explaining the three formats and asking the agent to convert them before sorting"
      ],
      "answer": 0,
      "explanation": "A PostToolUse hook runs deterministic code on tool results before the model sees them. Normalising timestamps there removes the chance of misreading a format, rather than relying on the model to convert correctly each time.\n\nB is incorrect: Adding a parameter the servers may not support does not guarantee consistent output, and it may cause tool errors.\n\nC is incorrect: Generating a script on each run adds variability and cost. The normalisation belongs in fixed code on the result path.\n\nD is incorrect: Prompt guidance is probabilistic. Mixed formats keep causing occasional misreads, which is the failure being seen.",
      "sources": [
        "https://code.claude.com/docs/en/agent-sdk/hooks"
      ]
    },
    {
      "id": "architect-foundations-codedevloper-1-2",
      "scenario": "Developer Productivity with Claude",
      "domain": 1,
      "stem": "Ironbark Logistics' boilerplate tool must create 12 new event consumers from the team's standard template. Each consumer goes through the same steps: scaffold the code, add configuration, generate tests, write the README. Each step's output can be checked before the next starts.\n\nWhich decomposition strategy is the best fit?",
      "options": [
        "An autonomous agent that decides for each consumer which steps it needs and in what order it should run them",
        "A fixed sequential chain for each consumer, with a validation check between steps before the next step starts",
        "A single prompt that generates all 12 consumers' code, configuration, tests and documentation in one response",
        "Dynamic decomposition, where the agent rebuilds the plan for every consumer from what it discovers on the way"
      ],
      "answer": 1,
      "explanation": "When the steps are known and identical every time, prompt chaining is predictable, cheap and easy to test. Gates between steps catch problems early. Adaptive planning adds variability without benefit here.\n\nA is incorrect: Autonomy suits open-ended work. Here it adds cost and inconsistency to a fixed, well-understood procedure.\n\nC is incorrect: One huge response removes the checkpoints, so a template error spreads into all 12 consumers before anyone sees it.\n\nD is incorrect: Re-planning per consumer when the plan never changes adds variability and makes outputs harder to compare and validate.",
      "sources": [
        "https://www.anthropic.com/engineering/building-effective-agents"
      ]
    },
    {
      "id": "architect-foundations-codedevloper-1-3",
      "scenario": "Developer Productivity with Claude",
      "domain": 2,
      "stem": "Copperline Energy's code assistant has clear tool descriptions. Its system prompt includes: 'Whenever the user mentions documentation, call search_api_docs first.' Requests such as 'update the README documentation for the CLI flags' now trigger irrelevant API searches before Claude edits the file.\n\nWhat should the team change first?",
      "options": [
        "Reword the keyword-triggered instruction to state when an API search is needed, not to fire on a word",
        "Remove search_api_docs from the tool set, since the editing tools already cover most documentation work",
        "Lengthen the search_api_docs description so that it clearly states the tool is unrelated to README edits",
        "Add a PreToolUse hook that blocks search_api_docs whenever the user's request mentions the README file"
      ],
      "answer": 0,
      "explanation": "Keyword-sensitive system prompt instructions can override well-written tool descriptions and create unintended tool associations. The fix is to rewrite the instruction around the real condition (an API question) rather than a trigger word.\n\nB is incorrect: Removing the tool loses a capability that real API questions still need.\n\nC is incorrect: The description is already clear. The system prompt's keyword rule overrides it, so a longer description treats the symptom.\n\nD is incorrect: A hook keyed on another keyword repeats the original mistake and leaves the faulty instruction in place.",
      "sources": [
        "https://www.anthropic.com/engineering/writing-tools-for-agents"
      ]
    },
    {
      "id": "architect-foundations-codedevloper-1-4",
      "scenario": "Developer Productivity with Claude",
      "domain": 1,
      "stem": "A week ago an engineer at Basalt Systems ran a long analysis session over the order service. Since then a large merge has rewritten about 40% of its modules. She wants to pick the investigation back up.\n\nWhat is the most reliable way to continue?",
      "options": [
        "Resume the session and ask Claude to refresh its memory of the codebase before it answers anything else",
        "Fork the old session so that the stale analysis stays preserved while the fork continues the investigation",
        "Start a new session seeded with a structured summary of still-valid conclusions, then re-explore the changes",
        "Resume the session as it is, since the earlier tool results still describe how most of the service behaves"
      ],
      "answer": 2,
      "explanation": "When many earlier tool results are stale, resuming brings outdated file contents back into context as if they were current. A fresh session seeded with a curated summary of conclusions that still hold, followed by targeted re-exploration, is more reliable.\n\nA is incorrect: A vague refresh request does not say what changed, so Claude may re-read nothing or everything, and stale results remain in context.\n\nB is incorrect: A fork inherits the same stale history, so it has the same problem as resuming.\n\nD is incorrect: With 40% of modules rewritten, stale results would mislead the analysis. Resuming suits cases where prior context is mostly valid.",
      "sources": [
        "https://code.claude.com/docs/en/agent-sdk/sessions"
      ]
    },
    {
      "id": "architect-foundations-codedevloper-1-5",
      "scenario": "Developer Productivity with Claude",
      "domain": 2,
      "stem": "Ironbark Logistics wants its developer-productivity agent to read and update Jira issues, and to query an in-house deploy-ledger service that records which build is running in each environment.\n\nWhich TWO integration decisions are most appropriate? (Choose 2.)",
      "options": [
        "Have the agent use WebFetch on the Jira web UI to avoid adding another MCP server",
        "Adopt an existing, maintained MCP server for Jira rather than writing a new one",
        "Skip MCP and have the agent call both systems with curl through Bash, tokens in prompts",
        "Build a small custom MCP server for the deploy ledger with the team's own operations",
        "Write custom servers for both systems so that auth and tool naming are consistent"
      ],
      "answer": [
        1,
        3
      ],
      "explanation": "Standard integrations such as Jira are well served by existing MCP servers, which saves building and maintaining one. Custom servers are best kept for team-specific systems like the deploy ledger, where no ready-made server exists.\n\nA is incorrect: Scraping a web UI is brittle, may break authentication flows, and gives unstructured results compared with a proper integration.\n\nC is incorrect: Tokens in prompts leak credentials into context and logs, and raw curl gives no typed tool contract.\n\nE is incorrect: Rebuilding a standard integration costs effort and upkeep for little gain. Consistency does not justify maintaining a second Jira client.",
      "sources": [
        "https://code.claude.com/docs/en/mcp"
      ]
    },
    {
      "id": "architect-foundations-codedevloper-1-6",
      "scenario": "Developer Productivity with Claude",
      "domain": 2,
      "stem": "An engineer at Marlowe Publishing wants to try an experimental MCP server that indexes her personal engineering notes. She wants it in every project on her laptop, and teammates should never see it.\n\nWhich configuration fits best?",
      "options": [
        "Run claude mcp add with --scope user, which stores it in ~/.claude.json for all of her projects",
        "Commit it to every repository's .mcp.json and ask teammates to disable it in their own settings",
        "Run claude mcp add with no --scope flag inside each repository she works in, one project at a time",
        "Add it to each repository's .mcp.json and list that file in .gitignore so it is never committed"
      ],
      "answer": 0,
      "explanation": "User scope makes a server available in all of one person's projects and stores it in ~/.claude.json, outside any repository, which suits a personal or experimental server.\n\nB is incorrect: Committing a personal server pushes it onto everyone and puts the burden of opting out on teammates.\n\nC is incorrect: The default local scope applies to one project only, so she would repeat the setup per repository and still miss new ones.\n\nD is incorrect: Gitignoring .mcp.json in each repository is per-project setup, and it blocks the team from sharing project servers through that file.",
      "sources": [
        "https://code.claude.com/docs/en/mcp"
      ]
    },
    {
      "id": "architect-foundations-codedevloper-1-7",
      "scenario": "Developer Productivity with Claude",
      "domain": 1,
      "stem": "Brightwater Logistics' platform agent can run Bash to help engineers with infrastructure chores. Policy says it must never run terraform apply or kubectl delete against production contexts. A system-prompt instruction already says this, but in one run the agent ran terraform apply anyway.\n\nWhich control should the team add?",
      "options": [
        "A PreToolUse hook with matcher \"terraform apply|kubectl delete\" that returns a deny decision for each call",
        "A rewritten system prompt that states the production rule first, in capitals, with three refusal examples",
        "A PreToolUse hook on Bash that inspects the command and returns deny with a reason that points to the change process",
        "A PostToolUse hook on Bash that spots production-changing commands after they run and asks the agent to revert"
      ],
      "answer": 2,
      "explanation": "A PreToolUse hook blocks the call before it executes, which gives a deterministic guarantee where prompts only make compliance likely. Matching the Bash tool and checking tool_input.command inside the callback finds the forbidden commands, and the deny reason tells the agent what to do instead.\n\nA is incorrect: Matchers match the tool name, not its arguments, so this pattern never matches a Bash call. The command must be checked inside the callback.\n\nB is incorrect: Prompt wording makes compliance more likely, but the team has already seen it fail. A hard rule needs enforcement in code.\n\nD is incorrect: PostToolUse fires after the command has run, which is too late to stop a production change.",
      "sources": [
        "https://code.claude.com/docs/en/agent-sdk/hooks"
      ]
    },
    {
      "id": "architect-foundations-codedevloper-1-8",
      "scenario": "Developer Productivity with Claude",
      "domain": 2,
      "stem": "At Saltmarsh Robotics, legacy/index.js re-exports a dozen motor-control functions, several under aliases (for example, export { setTorqueV2 as setTorque }). An engineer asks the agent to find every place that uses any of these functions.\n\nWhich TWO steps produce the most complete result? (Choose 2.)",
      "options": [
        "Grep only for the original function names, since every alias resolves to the same symbol",
        "Grep the codebase for each exported alias as well as for the original function names",
        "Read legacy/index.js to list every name and alias that the wrapper module exports",
        "Glob for files whose names match the original function names in the legacy folder",
        "Read every file under src/ up front so that no indirect reference to them can be missed"
      ],
      "answer": [
        1,
        2
      ],
      "explanation": "Tracing usage through a wrapper starts with the full set of exported names, aliases included. Each name then needs its own content search, because callers use whichever name they imported.\n\nA is incorrect: Callers that import the alias never write the original name, so those call sites would be missed.\n\nD is incorrect: File names do not show where a function is called. Usage is a content question.\n\nE is incorrect: Reading everything up front is costly and fills context. Targeted searches find the same references more efficiently.",
      "sources": [
        "https://code.claude.com/docs/en/tools-reference"
      ]
    },
    {
      "id": "architect-foundations-codedevloper-1-9",
      "scenario": "Developer Productivity with Claude",
      "domain": 1,
      "stem": "Ironbark Logistics built a headless Agent SDK tool that explores legacy code. The options set allowedTools to [\"Read\", \"Grep\", \"Glob\"] and define a call-graph-tracer agent in agents. Logs show the main agent's attempts to call the Agent tool being refused, while Read and Grep calls succeed.\n\nWhat change most directly fixes this?",
      "options": [
        "Add \"Agent\" to each AgentDefinition's tools list so that each subagent is allowed to be spawned by others",
        "Add \"Agent\" to the main query's allowedTools so subagent invocations are approved in the headless run",
        "Set permissionMode to \"acceptEdits\" so that the Agent tool is approved together with file edits",
        "Move the agent definitions into .claude/agents/ files, since programmatic agents need interactive approval"
      ],
      "answer": 1,
      "explanation": "Claude invokes subagents through the Agent tool (formerly Task). In a headless run, that tool must be approved, and listing \"Agent\" in the main query's allowedTools does this, as the SDK examples show.\n\nA is incorrect: A subagent's tools list governs what that subagent can do, not whether the main agent may call the Agent tool.\n\nC is incorrect: acceptEdits auto-approves file edits and common filesystem commands. It does not cover the Agent tool.\n\nD is incorrect: Programmatic definitions are the recommended SDK approach and take precedence over files with the same name. The issue is permission to call the tool.",
      "sources": [
        "https://code.claude.com/docs/en/agent-sdk/subagents"
      ]
    },
    {
      "id": "architect-foundations-codedevloper-1-10",
      "scenario": "Developer Productivity with Claude",
      "domain": 1,
      "stem": "Silvergate Utilities' schema-helper agent generates database migrations. Any migration that drops a column must go to a human DBA for review instead of being written to the migrations folder. The agent can open review tickets through an MCP tool.\n\nWhich design enforces this most reliably?",
      "options": [
        "A PostToolUse hook that adds additionalContext reminding the agent of the review policy after each migration is written",
        "A Stop hook that scans the working tree when the run finishes and deletes any migration containing a DROP COLUMN",
        "A system-prompt rule telling the agent never to drop columns itself and to open a review ticket in such cases",
        "A PreToolUse hook on Write|Edit that denies DROP COLUMN content, with a reason directing the agent to file a review ticket"
      ],
      "answer": 3,
      "explanation": "Intercepting the write before it happens enforces the policy deterministically. The deny reason redirects the agent to the approved alternative, opening a review ticket, so the workflow continues correctly instead of just failing.\n\nA is incorrect: By the time PostToolUse fires, the migration is already in the folder. A reminder does not undo the write.\n\nB is incorrect: Deleting files at the end is destructive clean-up, and the review request may never be filed.\n\nC is incorrect: Prompt instructions make compliance likely but not certain. A rule with a mandatory human review needs enforcement in code.",
      "sources": [
        "https://code.claude.com/docs/en/agent-sdk/hooks"
      ]
    },
    {
      "id": "architect-foundations-codedevloper-1-11",
      "scenario": "Developer Productivity with Claude",
      "domain": 1,
      "stem": "In an Agent SDK pipeline at Ironbark Logistics, a dependency-scanner subagent finds risky library calls. A separate report-writer subagent then produces the engineer-facing report. Reviewers complain that the report's claims cannot be traced: file paths, line numbers and commit hashes are missing.\n\nWhat is the best fix?",
      "options": [
        "Tell the report-writer to read the scanner's transcript, since subagents in one session share their memory",
        "Give the report-writer the scanner's tools so it can re-scan the repository and collect locations for itself",
        "Have the coordinator pass the scanner's full findings to the report-writer as records with separate location fields",
        "Add 'always cite your sources' to the report-writer's prompt so that it includes file paths and line numbers"
      ],
      "answer": 2,
      "explanation": "Subagents receive only what the coordinator puts in their prompt. Passing complete findings in a structured form that keeps content apart from metadata (file, line, commit) lets the report-writer keep attribution intact.\n\nA is incorrect: Non-fork subagents start with fresh context and do not share memory or transcripts with sibling subagents.\n\nB is incorrect: Re-scanning duplicates work and cost, and the two scans may disagree. The scanner already produced the data.\n\nD is incorrect: An instruction cannot conjure locations the report-writer never received. The data has to be passed in.",
      "sources": [
        "https://code.claude.com/docs/en/agent-sdk/subagents"
      ]
    },
    {
      "id": "architect-foundations-codedevloper-1-12",
      "scenario": "Developer Productivity with Claude",
      "domain": 1,
      "stem": "An Agent SDK session at Copperline Energy has finished a detailed analysis of a legacy billing module. The team wants to compare two refactoring strategies, a strangler adapter and an in-place rewrite, starting from that same analysis without either line of work contaminating the other.\n\nWhat is the best approach?",
      "options": [
        "Resume the analysis session twice in a row, first exploring the adapter strategy and then the rewrite",
        "Use continue: true for both runs so each one picks up the most recent session and its full analysis",
        "Start two fresh sessions and repeat the full analysis in each, so the two strategies share no history",
        "Fork the analysis session once per strategy, giving each fork its own working copy for any file edits"
      ],
      "answer": 3,
      "explanation": "Resuming with fork_session (forkSession in TypeScript) creates a new session that starts from a copy of the original history, which stays unchanged. Forks branch the conversation, not the filesystem, so separate working copies keep each strategy's edits apart.\n\nA is incorrect: Sequential resumes put both strategies in one history, so the second is influenced by the first.\n\nB is incorrect: continue picks the most recent session. The second run would continue the first strategy's thread instead of the clean baseline.\n\nC is incorrect: Repeating the analysis wastes the work already done and may produce a different baseline for each strategy.",
      "sources": [
        "https://code.claude.com/docs/en/agent-sdk/sessions"
      ]
    },
    {
      "id": "architect-foundations-codedevloper-1-13",
      "scenario": "Developer Productivity with Claude",
      "domain": 5,
      "stem": "A developer at Larkspur Outfitters asks Claude Code to find every place a legacy billing module is used across a monorepo of 40 packages. Earlier attempts filled the main session with hundreds of lines of search output before any code was changed.\n\nBefore changing how invoices are rounded, how should the developer run this discovery step so the main session stays focused?",
      "options": [
        "Delegate the search to a subagent that explores in its own context and returns a short list of call sites with file paths",
        "Run the search in the main session with a larger output limit so that every match is visible at once",
        "Ask Claude to read every file in the billing packages first so that it has the full picture loaded",
        "Start a fresh session for every package and copy the results between them by hand"
      ],
      "answer": 0,
      "explanation": "A subagent does the verbose exploration in a separate context window and hands back only a summary, so the main session keeps room for the actual change. This is the standard way to keep exploration output from crowding the working context.\n\nB is incorrect: More output in the main session is exactly what crowded the context in earlier attempts.\n\nC is incorrect: Reading every file up front fills the context with material that is mostly irrelevant to the change.\n\nD is incorrect: Manual copying across sessions is slow and error-prone, and it loses the link between findings.",
      "sources": [
        "https://code.claude.com/docs/en/sub-agents",
        "https://code.claude.com/docs/en/context-window"
      ]
    },
    {
      "id": "architect-foundations-codedevloper-1-14",
      "scenario": "Developer Productivity with Claude",
      "domain": 1,
      "stem": "An engineer at Halyard Bank asks the team's codebase assistant: 'Why does the nightly reconciliation job sometimes post the same transaction twice?' Nobody on the team knows the job's code well.\n\nWhich task decomposition strategy fits this request best?",
      "options": [
        "Parallel subagents, one per top-level directory, each asked the same question, with the answers merged",
        "One large prompt containing the whole reconciliation package so Claude can reason over everything at once",
        "A fixed chain: list every file in the repository, summarise each in turn, then answer from the summaries",
        "Investigate adaptively from the job's entry point and logs, choosing each next subtask from what turns up"
      ],
      "answer": 3,
      "explanation": "Open-ended debugging calls for dynamic decomposition. Each finding, such as a retry wrapper, suggests the next question, such as whether posting is idempotent. A fixed plan cannot anticipate that path.\n\nA is incorrect: Most directories have nothing to do with the bug, and identical questions without shared findings cannot follow a trail across components.\n\nB is incorrect: Bulk context dilutes attention and does not reach the runtime evidence (logs, retries) that guides the investigation.\n\nC is incorrect: Summarising everything in a fixed order spends most effort on irrelevant code and delays following the actual evidence.",
      "sources": [
        "https://www.anthropic.com/engineering/building-effective-agents"
      ]
    },
    {
      "id": "architect-foundations-codedevloper-1-15",
      "scenario": "Developer Productivity with Claude",
      "domain": 2,
      "stem": "Wren Retail's engineering assistant has two custom tools: lookup ('Looks up information') and find_info ('Finds information'). One returns the code owners for a path; the other searches internal API documentation. The agent often calls the wrong one.\n\nWhich change most directly fixes the misrouting?",
      "options": [
        "Merge them into one tool with a mode parameter, keeping the description short so it uses fewer tokens",
        "Rename them get_code_owners and search_api_docs, each describing its inputs, outputs and when to use it",
        "Add a system-prompt paragraph listing a few example requests that belong with each of the two tools",
        "Remove find_info and let the agent answer API documentation questions from its general knowledge"
      ],
      "answer": 1,
      "explanation": "Near-identical names and descriptions give Claude nothing to choose by. Purpose-specific names, plus descriptions that state inputs, outputs and when to use each tool rather than the other, remove the overlap at its source.\n\nA is incorrect: A merged tool with a terse description moves the ambiguity into the mode parameter. Selection stays unreliable.\n\nC is incorrect: Examples in the system prompt help a little, but the tool definitions stay ambiguous everywhere else they are used.\n\nD is incorrect: Dropping a needed capability trades misrouting for wrong or invented API answers.",
      "sources": [
        "https://www.anthropic.com/engineering/writing-tools-for-agents"
      ]
    },
    {
      "id": "architect-foundations-codedevloper-1-16",
      "scenario": "Structured Data Extraction",
      "domain": 4,
      "stem": "Ashgrove Wholesale validates each extracted invoice in code. About 5% fail: dates are in DD/MM/YYYY instead of ISO 8601, or tax amounts are placed in the discount field. On failure, the pipeline simply sends the identical request again, and most retries fail the same way.\n\nHow should the retry be redesigned?",
      "options": [
        "Retry the identical request up to five times instead of once, and keep the first attempt that passes validation",
        "Send a follow-up with the original document, the failed extraction and the specific validation errors to correct",
        "Send failing invoices straight to manual entry, since a model that erred once is likely to repeat the same mistake",
        "Retry with a shorter prompt that removes the general instructions, so the model concentrates on the fields themselves"
      ],
      "answer": 1,
      "explanation": "Retry with error feedback works because it tells the model exactly what was wrong. Including the source document, the failed output and the concrete validation errors lets the model correct format and placement mistakes, which are the kind of errors retries fix well.\n\nA is incorrect: An identical request carries no new information, so the same errors tend to recur while cost grows.\n\nC is incorrect: These are correctable format and placement errors; sending them all to people wastes reviewer capacity.\n\nD is incorrect: Removing instructions gives the model less guidance, not information about what failed.",
      "sources": [
        "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/chain-prompts",
        "https://platform.claude.com/docs/en/build-with-claude/structured-outputs"
      ]
    },
    {
      "id": "architect-foundations-codedevloper-1-17",
      "scenario": "Structured Data Extraction",
      "domain": 4,
      "stem": "Ferngrove Pharma is about to batch-extract 250,000 archived supplier certificates in a new format that nobody has tried before. Last year a similar job was submitted in full, then corrected and resubmitted twice after systematic errors were discovered, nearly tripling its cost.\n\nWhat is the best way to plan this run?",
      "options": [
        "Submit all 250,000 at once to secure the batch discount, then fix systematic errors by resubmitting the affected documents",
        "Refine the prompt on a representative sample until it meets the quality bar, then submit the full volume as a batch",
        "Process every certificate through the synchronous API instead, so errors are visible immediately as each one returns",
        "Split the full volume into twenty batches and submit them all at the same time to finish sooner and spot errors earlier"
      ],
      "answer": 1,
      "explanation": "Testing and refining the prompt on a representative sample before batch-processing large volumes maximises first-pass success and avoids paying for repeated resubmissions. The batch discount applies only to work that does not have to be redone.\n\nA is incorrect: This repeats last year's pattern, paying for a full run before systematic errors are found.\n\nC is incorrect: Synchronous processing gives up the 50% batch discount on 250,000 documents without improving the prompt.\n\nD is incorrect: Submitting every batch at once still processes all documents before anyone checks quality.",
      "sources": [
        "https://platform.claude.com/docs/en/build-with-claude/batch-processing",
        "https://platform.claude.com/docs/en/test-and-evaluate/develop-tests"
      ]
    },
    {
      "id": "architect-foundations-codedevloper-1-18",
      "scenario": "Structured Data Extraction",
      "domain": 4,
      "stem": "Ashgrove Wholesale extracts supplier invoices from many layouts. Tabular invoices extract well, but for letter-style invoices the model returns null for `due_date` and `payment_terms`, even though a human can see sentences such as 'Settlement is expected by the 14th of the month after delivery'.\n\nWhat is the most effective fix?",
      "options": [
        "Make `due_date` and `payment_terms` required in the schema so that the model always has to return a value for both",
        "Add a paragraph explaining that payment terms can appear in prose, and that the model should read prose carefully",
        "Add few-shot examples that show correct extraction from a letter-style invoice alongside a tabular one",
        "Run OCR on every invoice and convert it into a table before it is sent to the model for extraction"
      ],
      "answer": 2,
      "explanation": "Empty or null extraction of fields that are present usually means the model has not seen how those fields look in that format. Few-shot examples demonstrating correct extraction from varied document structures, including prose-style terms, are the most effective way to close that gap.\n\nA is incorrect: Forcing required fields pushes the model to invent values on invoices where the terms really are absent.\n\nB is incorrect: General prose guidance helps less than a concrete demonstration of what to extract from a letter-style invoice.\n\nD is incorrect: Converting letters to tables does not turn a sentence about settlement into a structured field, and adds a lossy step.",
      "sources": [
        "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/multishot-prompting"
      ]
    },
    {
      "id": "architect-foundations-codedevloper-1-19",
      "scenario": "Structured Data Extraction",
      "domain": 4,
      "stem": "Marrowstone Bank must extract data from mortgage documents within 32 hours of arrival. It plans to use the Message Batches API, which can take up to 24 hours to finish a batch. After results arrive, validation and loading take up to 2 hours. Documents arrive continuously through the day.\n\nWhat is the longest interval between batch submissions that still guarantees the 32-hour deadline?",
      "options": [
        "Every 8 hours",
        "Every 6 hours",
        "Every 30 hours",
        "Every 12 hours"
      ],
      "answer": 1,
      "explanation": "A document that arrives just after a submission waits a full interval before it is batched, then up to 24 hours for processing, then up to 2 hours for validation. The interval plus 26 hours must not exceed 32 hours, so the interval can be at most 6 hours.\n\nA is incorrect: 8 + 24 + 2 = 34 hours, which misses the deadline for documents that arrive just after a submission.\n\nC is incorrect: This treats the deadline as if only the submission interval mattered and ignores batch processing time.\n\nD is incorrect: 12 + 24 + 2 = 38 hours; this ignores both the worst-case wait and the validation time.",
      "sources": [
        "https://platform.claude.com/docs/en/build-with-claude/batch-processing"
      ]
    },
    {
      "id": "architect-foundations-codedevloper-1-20",
      "scenario": "Structured Data Extraction",
      "domain": 5,
      "stem": "Halcyon Grid's invoice pipeline looks up each extracted supplier name in the vendor master. For 'Northwind Services', the lookup returns three records in different regions. The current code picks the record with the most recent invoice, and finance has found payments posted to the wrong legal entity.\n\nHow should the pipeline handle multiple matches?",
      "options": [
        "Have the model choose the most likely record based on the invoice's wording and its knowledge of each region",
        "Keep the most-recent-invoice rule, but log every case in which more than one candidate record matched the name",
        "Match on further identifiers from the invoice, such as tax ID or remittance account, and route to review if none decide it",
        "Pick the record whose region matches the region of the purchasing site that raised the original order"
      ],
      "answer": 2,
      "explanation": "Multiple matches need disambiguation from additional identifiers, not a heuristic choice. The invoice usually carries a tax ID or bank details that identify the entity; if it does not, a person should decide, because a wrong legal entity has financial consequences.\n\nA is incorrect: A model guess is still a heuristic and cannot be relied on to identify the correct legal entity.\n\nB is incorrect: Logging records the problem but still posts payments to a guessed entity.\n\nD is incorrect: This is another heuristic; suppliers often invoice from a regional entity that differs from the purchasing site.",
      "sources": [
        "https://www.anthropic.com/engineering/building-effective-agents"
      ]
    },
    {
      "id": "architect-foundations-codedevloper-1-21",
      "scenario": "Structured Data Extraction",
      "domain": 5,
      "stem": "Larkspur Legal's pipeline extracts claims from dozens of case documents, summarises them per matter, then synthesises a matter brief. Partners cannot trace statements in the brief back to a document or page, because the summary step drops that information. The extraction step uses structured outputs with a JSON schema.\n\nWhich design best preserves provenance through to the brief?",
      "options": [
        "Make every extracted claim carry its document name, page and excerpt, and require each later step to keep and merge them",
        "Instruct the synthesis step to cite sources where possible, using document names it remembers from the summaries",
        "Turn on the Citations feature for the documents while keeping `output_config.format`, so each JSON field gets a citation",
        "Add a list of all source documents at the end of the brief so partners know which files were used to write it"
      ],
      "answer": 0,
      "explanation": "Attribution is lost when summarisation compresses claims without their sources. Structured claim-source mappings created at extraction time, which every later step must carry forward and merge, keep each statement traceable to its document, page and excerpt.\n\nB is incorrect: The summaries no longer contain source details, so the synthesis step can only guess at citations.\n\nC is incorrect: The Citations feature cannot be combined with `output_config.format`; the request returns a 400, so this design does not work as described.\n\nD is incorrect: A bibliography shows which files were used but not which statement came from where.",
      "sources": [
        "https://platform.claude.com/docs/en/build-with-claude/citations",
        "https://platform.claude.com/docs/en/build-with-claude/structured-outputs"
      ]
    },
    {
      "id": "architect-foundations-codedevloper-1-22",
      "scenario": "Structured Data Extraction",
      "domain": 4,
      "stem": "Ashgrove Wholesale's invoice pipeline runs on Claude Haiku 5.5 with adaptive thinking and `tool_choice: {\"type\": \"tool\", \"name\": \"extract_invoice\"}`. Requests succeed, but on messy multi-currency invoices the extracted totals are often wrong, and the responses contain no thinking block at all.\n\nWhich two changes let the model reason before extracting while keeping schema-valid output? (Select 2)",
      "options": [
        "Use `tool_choice` auto with `strict: true` on the tool, and instruct the model to call extract_invoice once per document",
        "Drop the tool and request the invoice through structured outputs, with `output_config.format` set to the invoice schema",
        "Keep the forced tool choice and raise effort to `max`, so that the model spends more thinking on each forced extraction call",
        "Switch to `tool_choice: {\"type\": \"any\"}`, which lets the model think first and then choose a tool, unlike naming the tool",
        "Keep the forced tool choice and add an assistant prefill containing a worked reasoning step before the extract_invoice call"
      ],
      "answer": [
        0,
        1
      ],
      "explanation": "Claude Haiku 5.5 accepts forced tool choice, even with thinking on, but a forced call makes the response start with the tool call and skip thinking. Using `auto` with a clear instruction (and `strict: true` for schema-valid arguments) lets the model think before calling the tool; structured outputs via `output_config.format` also keep a schema guarantee while letting the model think before it writes the JSON.\n\nC is incorrect: Effort cannot add thinking to a forced call, because the response still opens directly with the tool call.\n\nD is incorrect: `any` is also forced tool use, so the response still starts with a tool call and skips thinking.\n\nE is incorrect: Assistant prefill returns a 400 on Claude Haiku 5.5, and it would not change how a forced call behaves.",
      "sources": [
        "https://platform.claude.com/docs/en/build-with-claude/structured-outputs",
        "https://platform.claude.com/docs/en/agents-and-tools/tool-use/implement-tool-use"
      ]
    },
    {
      "id": "architect-foundations-codedevloper-1-23",
      "scenario": "Structured Data Extraction",
      "domain": 4,
      "stem": "Cobaltline Clinical extracts adverse events from trial site notes into a safety database. The prompt says 'extract all adverse events'. Safety reviewers find that a third of extracted events are wrong: phrases such as 'denies chest pain', 'history of migraine' and 'mother had seizures' are all being recorded as events.\n\nWhich prompt change will most improve precision?",
      "options": [
        "Tell the model to extract only adverse events that it is sure about, and to leave out anything it is uncertain of",
        "Record an event only when the note says it occurred in the participant after first dose; exclude negated, historical and family mentions",
        "Ask the model to give each extracted event a confidence score and keep only events whose score is above 0.8",
        "Shorten each note to its assessment section before extraction so that fewer incidental mentions reach the model"
      ],
      "answer": 1,
      "explanation": "The errors fall into identifiable categories, so explicit inclusion and exclusion criteria fix them directly. Defining an adverse event as something that happened to the participant after dosing, and naming negation, history and family history as exclusions, removes the false positives without relying on vague confidence wording.\n\nA is incorrect: The model is confident that 'denies chest pain' mentions chest pain; without criteria, certainty does not filter these cases.\n\nC is incorrect: Uncalibrated confidence scores do not encode the negation and history rules, so the same errors can score highly.\n\nD is incorrect: Events are often recorded outside the assessment section, so truncation loses real events and still keeps negated ones.",
      "sources": [
        "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices",
        "https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations"
      ]
    },
    {
      "id": "architect-foundations-codedevloper-1-24",
      "scenario": "Structured Data Extraction",
      "domain": 4,
      "stem": "Ironbark Media's contract pipeline runs on Claude Haiku 5.5. Its first step uses `tool_choice: {\"type\": \"tool\", \"name\": \"extract_metadata\"}` so metadata is always extracted before enrichment, and it works. The team is moving this step to Claude Sonnet 5.5 for better accuracy on complex contracts.\n\nWhat must the team change in this step?",
      "options": [
        "Replace forced tool choice, for example with `output_config.format` using the metadata schema, since Sonnet 5.5 returns a 400",
        "Nothing, because forcing a named tool behaves the same on every current model, so the step moves over unchanged",
        "Add a beta header that re-enables forced tool choice on Sonnet 5.5, keeping the rest of the request as it is now",
        "Change `tool_choice` to `{\"type\": \"any\"}`, which still guarantees a tool call on Sonnet 5.5 where naming a tool does not"
      ],
      "answer": 0,
      "explanation": "Claude Haiku 5.5 accepts forced tool choice, but Claude Sonnet 5.5 returns a 400 for both `any` and a named `tool`. When the forced call only existed to get schema-shaped data, structured outputs with `output_config.format` is the direct replacement; `auto` plus a `strict: true` tool and an explicit instruction is another option.\n\nB is incorrect: Forced tool choice behaves differently across current models; Sonnet 5.5 rejects it.\n\nC is incorrect: No documented beta header restores forced tool choice on this model; the supported paths are auto with strict tools or structured outputs.\n\nD is incorrect: `any` is also rejected on Claude Sonnet 5.5, so the step would still fail.",
      "sources": [
        "https://platform.claude.com/docs/en/agents-and-tools/tool-use/implement-tool-use",
        "https://platform.claude.com/docs/en/build-with-claude/structured-outputs"
      ]
    },
    {
      "id": "architect-foundations-codedevloper-1-25",
      "scenario": "Structured Data Extraction",
      "domain": 4,
      "stem": "Larkspur Legal categorises expense lines from client disbursement reports into an enum: travel, court_fees, expert_fees, courier, printing. New kinds of expense keep appearing, such as translation and e-discovery hosting, and the model squeezes them into the closest category. Some lines are also too vague to classify.\n\nWhich schema design best handles this?",
      "options": [
        "Replace the enum with a free-text category string so the model can name any category it sees in the report",
        "Add every newly observed category to the enum each month, and re-run extraction on reports from the past month",
        "Add `other` with a `category_detail` string for new kinds, plus `unclear` for lines too vague to classify",
        "Keep the enum unchanged and instruct the model to pick the closest category whenever a line does not fit"
      ],
      "answer": 2,
      "explanation": "An `other` value with a detail string keeps the category set controlled while capturing new kinds of expense for later review, and an `unclear` value lets the model say a line is ambiguous instead of guessing. Both keep downstream reporting clean.\n\nA is incorrect: Free text produces many spellings of the same category and breaks reporting that relies on fixed values.\n\nB is incorrect: Constant enum churn and re-runs are costly, and lines arriving between updates are still miscategorised.\n\nD is incorrect: This is the current behaviour that silently miscategorises new expense types.",
      "sources": [
        "https://platform.claude.com/docs/en/build-with-claude/structured-outputs"
      ]
    },
    {
      "id": "architect-foundations-codedevloper-1-26",
      "scenario": "Structured Data Extraction",
      "domain": 4,
      "stem": "Saltmarsh Payments extracts obligations from 120-page merchant agreements in one request. Clauses in the middle of the document are often missed, and the output sometimes lists a fee that a later amendment schedule removed. Definitions in section 1 change the meaning of covenants in section 14.\n\nWhich extraction architecture best addresses these problems?",
      "options": [
        "Split the agreement into fixed 20-page chunks, extract each chunk independently, and append all of the results together",
        "Run one extraction pass but repeat the most important instructions at both the start and the end of the long prompt",
        "Extract section by section in focused passes, then run an integration pass that applies definitions and amendments",
        "Ask the model to self-review its single-pass output in the same conversation and add anything that it missed"
      ],
      "answer": 2,
      "explanation": "Focused per-section passes give each part of a long document full attention, which addresses missed middle clauses. A separate integration pass handles cross-section relationships such as definitions and amendments, which per-section passes cannot see on their own.\n\nA is incorrect: Fixed chunks cut through clauses and have no step that applies definitions or amendments across chunks.\n\nB is incorrect: Prompt placement helps a little but the single pass still spreads attention over 120 pages.\n\nD is incorrect: Self-review in the same context is anchored to the first pass and tends to repeat its omissions.",
      "sources": [
        "https://www.anthropic.com/engineering/building-effective-agents",
        "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/long-context-tips"
      ]
    },
    {
      "id": "architect-foundations-codedevloper-1-27",
      "scenario": "Structured Data Extraction",
      "domain": 5,
      "stem": "Tidewater Insurance uses a long-running extraction agent that works through a 300-page claim file over many turns, summarising history as it goes. By the end, its summary says 'several repair invoices of varying amounts', and the final report is missing invoice numbers, amounts and the date the claimant said repairs started.\n\nWhat is the best fix?",
      "options": [
        "Summarise history less often, so that each summary covers more turns and keeps more of the original wording",
        "Keep a structured case-facts block of invoice numbers, amounts and dates outside the summary, included in every turn",
        "Ask the summariser to be thorough and to keep every important detail whenever it condenses earlier turns",
        "Increase `max_tokens` on the final report request so the agent has room to list all of the invoices it saw"
      ],
      "answer": 1,
      "explanation": "Progressive summarisation tends to blur exact numbers, dates and stated expectations into vague prose. Extracting transactional facts into a persistent structured block that is included in every prompt, outside the summarised history, preserves them for the whole session.\n\nA is incorrect: Less frequent summarisation delays the loss but still compresses specifics into prose eventually.\n\nC is incorrect: A general instruction does not define which facts must survive, so compression still drops them.\n\nD is incorrect: Output length is not the problem; the facts are no longer in context when the report is written.",
      "sources": [
        "https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents"
      ]
    },
    {
      "id": "architect-foundations-codedevloper-1-28",
      "scenario": "Multi-Agent Research System",
      "domain": 2,
      "stem": "In Brackenfield Insights' research system, the synthesis subagent has only its drafting tools. While writing, it sends dozens of requests back through the coordinator to confirm single figures in sources the search subagents already collected. Each request starts a new search subagent, and report latency has tripled. Requests that need genuinely new research are rare.\n\nWhat tool distribution should the architect adopt?",
      "options": [
        "Give synthesis a read-only lookup tool over already-collected sources; keep new research with the coordinator",
        "Give the synthesis agent the full web-search and fetch toolset, so that it never needs to involve the coordinator again",
        "Have the synthesis agent queue its questions and send them to the coordinator in one batch at the end of each section",
        "Tell the synthesis agent in its system prompt to stop confirming figures and to trust the numbers in its own draft"
      ],
      "answer": 0,
      "explanation": "The frequent need is a cheap lookup in material the system already gathered, not new research. A narrowly scoped, read-only tool over the collected sources lets the synthesis agent resolve those checks itself without new searches, while anything that needs fresh sources still goes through the coordinator, which keeps control of scope and source quality.\n\nB is incorrect: A full search toolset invites the synthesis agent to start its own research, duplicating work and citing pages no other agent checked.\n\nC is incorrect: Batching cuts the number of round trips but still launches searches for facts that are already on hand, and it stalls drafting.\n\nD is incorrect: This trades latency for accuracy; figures go into the report unchecked.",
      "sources": [
        "https://code.claude.com/docs/en/agent-sdk/subagents",
        "https://www.anthropic.com/engineering/multi-agent-research-system"
      ]
    },
    {
      "id": "architect-foundations-codedevloper-1-29",
      "scenario": "Multi-Agent Research System",
      "domain": 5,
      "stem": "Brackenfield Insights' research pipeline extracts claims from sources and attaches a confidence score to each. Analysts have time to review about 15% of extracted claims before reports are published.\n\nWhich TWO practices make the best use of reviewer time? (Choose 2.)",
      "options": [
        "Calibrate the routing threshold against a labelled set of claims, so the score used for routing reflects observed accuracy",
        "Stop reviewing high-confidence claims entirely once the first month of reviews shows few errors among them",
        "Send low-confidence claims, and claims whose sources contradict each other, to analysts ahead of other claims",
        "Spread analyst time at random across all claims, ignoring confidence, so reviewers always see a representative mix",
        "Route claims to analysts only when the model's raw confidence is below 0.5, without checking how scores relate to accuracy"
      ],
      "answer": [
        0,
        2
      ],
      "explanation": "Confidence scores are useful for routing only once calibrated against labelled data. Limited reviewer capacity should go first to low-confidence items and items with ambiguous or contradictory sources, while a smaller random sample of high-confidence items keeps measuring error rates.\n\nB is incorrect: Without ongoing sampling, new error patterns in high-confidence claims would go unnoticed.\n\nD is incorrect: Random sampling is useful for measuring error rates, but as the main routing rule it wastes scarce reviewer time.\n\nE is incorrect: An uncalibrated score may not track real accuracy, so the threshold could miss many errors or waste review time.",
      "sources": [
        "https://platform.claude.com/docs/en/test-and-evaluate/develop-tests",
        "https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations"
      ]
    },
    {
      "id": "architect-foundations-codedevloper-1-30",
      "scenario": "Multi-Agent Research System",
      "domain": 5,
      "stem": "Halvard Policy Institute's research system finds two credible surveys on remote work in public agencies: one reports 31% of staff working remotely, the other 44%. The synthesis agent has been choosing one figure, or labelling the pair a contradiction. The surveys were collected in 2023 and 2025.\n\nHow should the system handle the two figures?",
      "options": [
        "Report only the more recent figure, since newer data always supersedes older data in any research report",
        "Report the figure from the source with higher domain authority, and drop the other one to avoid confusing readers",
        "Keep both figures with sources and dates, present the gap as a likely change over time, and note method differences",
        "Average the two figures and cite both sources, so the report gives its readers one single number they can use directly"
      ],
      "answer": 2,
      "explanation": "Subagents should carry publication or collection dates so temporal differences are not misread as contradictions. Here the 2023 and 2025 dates likely explain the gap, so the report should present both figures with attribution as a probable change over time. Dates often explain apparent contradictions, but comparability still has to be checked: differences in sampling, definitions of 'remote' or agency mix should be noted rather than hidden.\n\nA is incorrect: Dropping the earlier figure loses the trend and hides that a second credible source exists.\n\nB is incorrect: Picking one credible source arbitrarily discards evidence and may hide a real change over time.\n\nD is incorrect: Averaging measurements from different years produces a number that neither survey supports.",
      "sources": [
        "https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations"
      ]
    },
    {
      "id": "architect-foundations-codedevloper-1-31",
      "scenario": "Multi-Agent Research System",
      "domain": 2,
      "stem": "Sorrel Partners' coordinator has well-described tools for its internal document library and for web search. Its system prompt says 'Always search for the latest data before answering.' When users ask about reports already in the library, the coordinator still runs web searches and sometimes cites outdated press coverage instead of the report itself.\n\nWhat should the architect change first?",
      "options": [
        "Narrow the 'always search' instruction to questions that need current external data, so library questions go to the document tools",
        "Lengthen the document tools' descriptions further, so they outweigh the system prompt instruction about searching",
        "Remove the web-search tool from the coordinator, so the document tools become the only option for every question",
        "Add a PreToolUse hook that denies every web search whenever the user has uploaded at least one document to the library, for the rest of the session"
      ],
      "answer": 0,
      "explanation": "System prompt wording can override good tool descriptions. A broad, keyword-like instruction ('always search') creates an unintended association with the web-search tool. Reviewing and narrowing that instruction lets the tool descriptions do their job.\n\nB is incorrect: The descriptions are already good; the conflicting instruction remains and keeps pulling the model towards search.\n\nC is incorrect: This fixes library questions but breaks every question that genuinely needs current external information.\n\nD is incorrect: A blanket rule blocks legitimate searches for any user with documents, and hides the real cause in the prompt.",
      "sources": [
        "https://www.anthropic.com/engineering/writing-tools-for-agents",
        "https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview"
      ]
    },
    {
      "id": "architect-foundations-codedevloper-1-32",
      "scenario": "Multi-Agent Research System",
      "domain": 1,
      "stem": "Ashgrove Research finished a costly analysis session on regional energy prices. The director wants two drafts from it, a short policy brief and a technical appendix, explored independently, keeping the analysis intact for later questions. Both drafts are written to the project's working directory.\n\nHow should the team run the two drafts?",
      "options": [
        "Fork the analysis session once per draft and let both branches write report.md, since each fork has its own file snapshot",
        "Fork the analysis session once per draft and have each branch write to its own output file, because forks share the filesystem",
        "Start two new sessions and have each one repeat the full search and document analysis before it drafts its own version of the report",
        "Resume the analysis session, write the policy brief, then ask the same session to rewrite it as a technical appendix"
      ],
      "answer": 1,
      "explanation": "Forking creates a new session that starts with a copy of the original history; the original stays unchanged and each branch can be resumed separately. Forks do not branch the filesystem, though: file edits are real and shared, so parallel branches need separate output paths (or file checkpointing).\n\nA is incorrect: Forking branches the conversation, not the filesystem, so the two drafts would overwrite each other's file.\n\nC is incorrect: This throws away the costly analysis and may produce two inconsistent evidence bases.\n\nD is incorrect: The second draft is shaped by the first, and the original analysis session is changed instead of kept intact.",
      "sources": [
        "https://code.claude.com/docs/en/agent-sdk/sessions"
      ]
    },
    {
      "id": "architect-foundations-codedevloper-1-33",
      "scenario": "Multi-Agent Research System",
      "domain": 5,
      "stem": "Linwood Capital's document-analysis subagent uses an OCR service that intermittently returns HTTP 503. When 4 of 15 scanned filings fail, the subagent reports only {\"status\": \"analysis unavailable\"}, and the coordinator abandons the whole report.\n\nHow should the failure be handled?",
      "options": [
        "Return the eleven successful analyses marked as complete, and leave out any mention of the four filings that failed",
        "Abort the whole research run whenever any subagent fails, so no report is ever built on incomplete evidence",
        "Have the coordinator re-run the full document-analysis subagent from scratch up to five times whenever it reports any kind of failure",
        "Retry transient failures in the subagent, then return the failure type, files tried, partial results and alternatives for the rest"
      ],
      "answer": 3,
      "explanation": "Subagents should recover locally from transient faults, and propagate only what they cannot resolve, with structured context: what failed and why, what was attempted, the partial results, and possible alternatives. That lets the coordinator decide to retry, use another source or proceed with clear caveats, instead of seeing a generic status that hides everything.\n\nA is incorrect: Silently dropping failures makes the report look complete when a quarter of the evidence is missing.\n\nB is incorrect: Ending the whole workflow on one recoverable failure wastes the successful work and leaves the user with nothing.\n\nC is incorrect: Blind full retries repeat work that succeeded and ignore whether the failure is transient or not.",
      "sources": [
        "https://www.anthropic.com/engineering/multi-agent-research-system",
        "https://modelcontextprotocol.io/specification/latest/server/tools"
      ]
    },
    {
      "id": "architect-foundations-codedevloper-1-34",
      "scenario": "Multi-Agent Research System",
      "domain": 1,
      "stem": "Meridian Public Health Observatory has two workloads: a weekly digest that always fetches regulator feeds, extracts changes, summarises them and formats a bulletin; and ad hoc investigations such as 'Why did childhood vaccine uptake fall in one district this year?'\n\nWhich decomposition strategy fits these workloads?",
      "options": [
        "A fixed prompt chain for both, with each investigation's steps drafted in advance by an analyst before the run starts",
        "An adaptive coordinator for both, so the weekly digest can also add steps whenever a regulator publishes something unusual",
        "A fixed prompt chain for the weekly digest, and an adaptive plan for investigations that adds subtasks as findings emerge",
        "An adaptive plan for the digest, since the feeds change weekly, and a fixed chain for investigations to keep them auditable"
      ],
      "answer": 2,
      "explanation": "Prompt chaining suits predictable work whose steps are known in advance; it is cheap, testable and consistent. Dynamic decomposition suits open-ended investigation, where the next subtask depends on intermediate findings, so the plan must adapt as evidence comes in.\n\nA is incorrect: Open-ended investigations cannot be fully planned up front; what to look at next depends on what is found.\n\nB is incorrect: The digest's steps are known and stable; dynamic planning adds cost and variability without benefit.\n\nD is incorrect: This inverts the fit: changing content does not make the digest's steps change, and fixed chains suit the investigation least.",
      "sources": [
        "https://www.anthropic.com/engineering/building-effective-agents"
      ]
    },
    {
      "id": "architect-foundations-codedevloper-1-35",
      "scenario": "Multi-Agent Research System",
      "domain": 1,
      "stem": "For a market-entry study, Sorrel Partners' coordinator needs web research on five independent regions. Logs show it spawns the first regional search subagent, waits for its report, then spawns the next, so the study takes five times as long as one search.\n\nWhat change shortens the run most directly?",
      "options": [
        "Have the coordinator launch all five independent regional searches in one turn, then combine their reports",
        "Lower each search subagent's turn limit, so every sequential run finishes sooner and the total wall-clock time drops",
        "Move the regional searches into the coordinator itself, so no time is spent starting a subagent between regions",
        "Merge the five regions into one web-search subagent prompt, so a single subagent covers every region during one run"
      ],
      "answer": 0,
      "explanation": "Subagents can run concurrently, so independent subtasks finish in roughly the time of the slowest one rather than the sum. The coordinator should start all independent subagents together (multiple subagent calls in one response) and aggregate their reports, rather than serialising work that has no dependency between parts.\n\nB is incorrect: Shorter runs cut research depth and may end searches unfinished, while the serial structure that causes the delay remains.\n\nC is incorrect: Start-up time is not the bottleneck, and doing the searches inline floods the coordinator's context with raw results.\n\nD is incorrect: One subagent works through the regions serially in one context, so the run stays slow and the context fills with all five regions' material.",
      "sources": [
        "https://code.claude.com/docs/en/agent-sdk/subagents",
        "https://www.anthropic.com/engineering/multi-agent-research-system"
      ]
    },
    {
      "id": "architect-foundations-codedevloper-1-36",
      "scenario": "Multi-Agent Research System",
      "domain": 5,
      "stem": "Meridian Public Health Observatory's report on clinic waiting times draws on six regional data portals. Two portals were unavailable for the whole run, despite retries, and the subagents returned structured failure details for them.\n\nWhich TWO behaviours should the system show? (Choose 2.)",
      "options": [
        "Fill the two missing regions with estimates from neighbouring regions, so the published report has no visible gaps",
        "Annotate the report's coverage, marking which findings are well supported and which regions have gaps from unavailable sources",
        "Keep the gaps out of the report text, but list the failed portals in an internal log that engineers can review",
        "Withhold the whole report until every one of the six regional portals is available again, however long that outage turns out to last",
        "Have the coordinator decide from the failure details whether to try an alternative source for those regions or proceed with partial data"
      ],
      "answer": [
        1,
        4
      ],
      "explanation": "When some sources stay unavailable, the coordinator should use the structured error context to choose a recovery path, and the output should carry coverage annotations so readers can see which findings are solid and where gaps exist. Hiding gaps, inventing data or halting everything are all worse outcomes.\n\nA is incorrect: Invented estimates presented as findings mislead readers about what the evidence actually shows.\n\nC is incorrect: Readers then cannot tell which conclusions rest on complete evidence and which do not.\n\nD is incorrect: Blocking all output on a partial failure throws away well-supported findings for the other four regions.",
      "sources": [
        "https://www.anthropic.com/engineering/multi-agent-research-system"
      ]
    },
    {
      "id": "architect-foundations-codedevloper-1-37",
      "scenario": "Code Generation with Claude Code",
      "domain": 1,
      "stem": "Wren Retail asks Claude Code to 'add comprehensive tests' to a 200,000-line legacy order service with about 5% coverage. Some modules are heavily changed each sprint, others have not been touched in years, and dependencies between them are poorly documented.\n\nWhich decomposition strategy is most appropriate?",
      "options": [
        "Split the top-level directories evenly across parallel subagents straight away and merge whatever tests they return",
        "Issue a single prompt asking for tests across the whole service so that Claude can judge coverage holistically",
        "Map the structure and dependencies first, rank high-risk modules, then follow a prioritised plan that adapts as you learn",
        "Work through the source files in alphabetical order, writing one test file per source file in a fixed sequence"
      ],
      "answer": 2,
      "explanation": "An open-ended task with unknown dependencies calls for adaptive decomposition. Map the structure, find where tests reduce the most risk, and let the plan change as dependencies and test seams emerge.\n\nA is incorrect: Splitting before mapping assigns work blindly. Directory size says nothing about where coverage matters most.\n\nB is incorrect: One prompt over 200,000 lines cannot hold the detail needed and gives no way to prioritise or check progress.\n\nD is incorrect: A fixed order ignores risk and dependencies, so effort goes to stable code while fragile, high-churn modules wait.",
      "sources": [
        "https://www.anthropic.com/engineering/building-effective-agents",
        "https://www.anthropic.com/engineering/claude-code-best-practices"
      ]
    },
    {
      "id": "architect-foundations-codedevloper-1-38",
      "scenario": "Code Generation with Claude Code",
      "domain": 3,
      "stem": "Marlowe Publishing asks Claude to write a function that converts legacy citation strings into a structured record. After three rounds of prose explanation, the output still varies: sometimes the year is parsed as a volume number and sometimes editors are dropped.\n\nWhat is the most effective next step?",
      "options": [
        "Give two or three concrete input strings with the exact expected records, including one with editors and a volume",
        "Rewrite the explanation in more detail with the key rules in capitals so the requirements stand out more clearly",
        "Ask Claude to keep regenerating the function until two consecutive attempts produce the same parsed output",
        "Switch to plan mode so that Claude writes out its parsing approach in detail before it attempts the code again"
      ],
      "answer": 0,
      "explanation": "When prose descriptions are interpreted inconsistently, a few concrete input/output pairs remove the ambiguity. Pairs that cover the confusing cases (year versus volume, editors) pin down the transformation precisely and double as test cases.\n\nB is incorrect: More emphatic prose keeps the ambiguity that caused the variation. Examples state the expected mapping directly.\n\nC is incorrect: Two matching outputs show consistency, not correctness. Both attempts can share the same misreading.\n\nD is incorrect: A written plan restates the same prose understanding. Without examples the year and volume ambiguity remains.",
      "sources": [
        "https://www.anthropic.com/engineering/claude-code-best-practices"
      ]
    },
    {
      "id": "architect-foundations-codedevloper-1-39",
      "scenario": "Code Generation with Claude Code",
      "domain": 2,
      "stem": "Every Quillon Media engineer should get the team's error-tracking MCP server automatically in the web-platform repository. The server needs a per-user API token that must never be committed.\n\nWhich TWO configuration choices together meet these requirements? (Choose 2.)",
      "options": [
        "Define the server in a project-scoped .mcp.json at the repository root and commit that file",
        "Write the header as \"Authorization\": \"Bearer ${TRACKER_TOKEN}\" so each user's environment supplies it",
        "Commit .mcp.json with the token written in literally, given that the repository is private to the company",
        "Have every engineer run claude mcp add for the server with the default scope on their own machine",
        "Register the server at user scope through an onboarding script so it lands in each user's ~/.claude.json"
      ],
      "answer": [
        0,
        1
      ],
      "explanation": "Project scope (.mcp.json) is the version-controlled way to share a server with the team. Environment-variable expansion in fields such as headers lets each developer supply their own token without committing it.\n\nC is incorrect: Committing a secret exposes it to everyone with repository access and to its history, whether or not the repository is private.\n\nD is incorrect: The default scope is local, which is private to that user and project. Nothing is shared, so each engineer must repeat the setup.\n\nE is incorrect: User scope is stored outside the repository, so the setup is not versioned with the project and drifts across machines.",
      "sources": [
        "https://code.claude.com/docs/en/mcp"
      ]
    },
    {
      "id": "architect-foundations-codedevloper-1-40",
      "scenario": "Code Generation with Claude Code",
      "domain": 3,
      "stem": "Northgate Telecom's engineers are adding a cache in front of a pricing service. Nobody on the team has designed cache invalidation before, and they want Claude to improve the solution in steps rather than produce one big untested change.\n\nWhich TWO techniques best support this? (Choose 2.)",
      "options": [
        "Have Claude interview the engineer about invalidation triggers, acceptable staleness and failure modes before any code is written",
        "Fix each failing test in a brand-new session so that earlier attempts cannot bias how Claude approaches the next one",
        "Write tests for expected behaviour, edge cases and the latency budget first, then iterate by sharing the specific failures",
        "Ask for the complete implementation at once, then reply that it still does not feel right until the design settles down",
        "Let Claude pick an invalidation strategy on its own and document the assumptions it made after the code is merged"
      ],
      "answer": [
        0,
        2
      ],
      "explanation": "The interview pattern surfaces considerations the team has not anticipated, such as invalidation events and failure behaviour, before implementation. Test-first iteration then gives concrete, shareable failures that drive each refinement.\n\nB is incorrect: Fresh sessions throw away useful context about the design and earlier failures, which slows convergence.\n\nD is incorrect: Vague feedback gives Claude nothing specific to correct, so iterations wander instead of converging.\n\nE is incorrect: Unexamined assumptions in an unfamiliar domain are what lead to stale-data bugs. Documenting them after merge is too late.",
      "sources": [
        "https://www.anthropic.com/engineering/claude-code-best-practices"
      ]
    },
    {
      "id": "architect-foundations-codedevloper-1-41",
      "scenario": "Code Generation with Claude Code",
      "domain": 3,
      "stem": "Basalt Systems is moving its services from one message-queue client to another. There are two integration options with different infrastructure needs. On a previous attempt, the discovery of every producer and consumer filled the context window before any design was agreed.\n\nWhich TWO practices should the team combine? (Choose 2.)",
      "options": [
        "Skip planning and use acceptEdits so Claude can try both integrations in place and keep whichever passes tests",
        "Ask the Plan subagent to edit the files in parallel while the main session is still writing up the plan",
        "Use plan mode to investigate and choose the approach, then approve the plan and implement it in an editing mode",
        "Delegate the verbose producer and consumer discovery to the Explore subagent so only a summary returns",
        "Run all discovery in the main conversation in plan mode, which keeps tool output out of the context window"
      ],
      "answer": [
        2,
        3
      ],
      "explanation": "Plan mode handles the design decision before any edits, and the approved plan then drives implementation. Sending verbose discovery to the Explore subagent keeps the main context for the design work, because only a summary comes back.\n\nA is incorrect: Trying both integrations by editing in place is the costly rework that planning is meant to avoid, especially with infrastructure differences.\n\nB is incorrect: The built-in Plan subagent is read-only, with Write and Edit denied, so it cannot make edits.\n\nE is incorrect: Plan mode blocks edits, but tool output from exploration still accumulates in the main context, which is the problem seen last time.",
      "sources": [
        "https://code.claude.com/docs/en/permission-modes",
        "https://code.claude.com/docs/en/sub-agents"
      ]
    },
    {
      "id": "architect-foundations-codedevloper-1-42",
      "scenario": "Code Generation with Claude Code",
      "domain": 3,
      "stem": "Ashgrove Pharma's team has a dependency-audit skill that walks the lockfile and prints every transitive package with its licence. After an engineer runs it, the main conversation is full of package listings and Claude's later answers about the feature in progress get vaguer.\n\nWhich change to the skill best addresses this?",
      "options": [
        "Set disable-model-invocation: true so the skill runs only when an engineer types it, keeping the listings out of the session",
        "Add context: fork to the skill's frontmatter so it runs in a subagent and only its summary returns to the main conversation",
        "Add allowed-tools: Read so the skill cannot run shell commands, which keeps the size of each package listing much smaller",
        "Set user-invocable: false so the skill is hidden from the slash menu and can only be triggered when Claude judges it is needed"
      ],
      "answer": 1,
      "explanation": "context: fork runs the skill in an isolated subagent context. The verbose package walk stays inside that context and the main conversation receives only the result, so the working session is not crowded out.\n\nA is incorrect: This controls who can invoke the skill, not where its output goes. A manual run would still flood the main conversation.\n\nC is incorrect: allowed-tools pre-approves tools for the skill's turn; it does not shrink output. The listing would be just as long.\n\nD is incorrect: This changes who can invoke the skill, not where its output lands, so the main context still fills up.",
      "sources": [
        "https://code.claude.com/docs/en/skills"
      ]
    },
    {
      "id": "architect-foundations-codedevloper-1-43",
      "scenario": "Code Generation with Claude Code",
      "domain": 3,
      "stem": "A Fernhill Education developer added notes for her own setup (her local database port, her preferred test-watch command) to the repository's CLAUDE.md. Teammates complain that Claude now suggests her port and command in their sessions. She wants the notes to apply only to her, and only in this repository.\n\nWhat is the most effective fix?",
      "options": [
        "Move the notes to CLAUDE.local.md at the repository root and keep that file out of version control with .gitignore",
        "Move the notes to her ~/.claude/CLAUDE.md, so they load for her in every session on her laptop and nowhere else",
        "Move the notes from the root CLAUDE.md into .claude/CLAUDE.md, so they sit apart from the team's shared instructions",
        "Move the notes to a new CLAUDE.md inside the src/ directory, so they load only when Claude opens files under src/"
      ],
      "answer": 0,
      "explanation": "CLAUDE.local.md is the place for personal, project-specific instructions: it loads alongside the project's CLAUDE.md for her sessions in this repository, and because it is gitignored it never reaches teammates. The shared project CLAUDE.md should hold only what the whole team needs.\n\nB is incorrect: User-level memory applies to all of her projects, so a port and command specific to this repository would leak into unrelated work.\n\nC is incorrect: .claude/CLAUDE.md is still project memory that is committed and shared, so teammates keep getting her notes.\n\nD is incorrect: A subdirectory CLAUDE.md is still committed and shared, and it loads for anyone whose session touches src/.",
      "sources": [
        "https://code.claude.com/docs/en/memory"
      ]
    },
    {
      "id": "architect-foundations-codedevloper-1-44",
      "scenario": "Code Generation with Claude Code",
      "domain": 5,
      "stem": "Two hours into exploring a 3,000-file codebase at Meridian Freight, Claude's answers have become generic. It now refers to 'the typical repository pattern' instead of naming the specific classes it found earlier, and the context is full of search output.\n\nWhich TWO actions best restore precise answers while keeping the work done so far? (Choose 2.)",
      "options": [
        "Switch the session into plan mode, which drops earlier exploration output from the context window",
        "Have Claude record key findings such as class names, file paths and flows in a notes file it can refer back to",
        "Repeat each question with the instruction 'be specific' in capitals until the class names reappear",
        "Paste the earlier tool output back into the conversation so that the original details are fresh again",
        "Run /compact to shrink the accumulated search output and keep working from a condensed context"
      ],
      "answer": [
        1,
        4
      ],
      "explanation": "Context degradation in long exploration shows up as answers drifting to generic patterns. A scratchpad file keeps key findings outside the context window, and /compact reduces the verbose discovery output so the session can continue with the essentials.\n\nA is incorrect: Plan mode restricts edits. It does not remove existing tool output from the context.\n\nC is incorrect: Emphasis does not bring back details that have become hard to attend to in an overloaded context.\n\nD is incorrect: Re-pasting output makes the context problem worse, adding more tokens to an already crowded window.",
      "sources": [
        "https://code.claude.com/docs/en/context-window",
        "https://www.anthropic.com/engineering/claude-code-best-practices"
      ]
    },
    {
      "id": "architect-foundations-codedevloper-1-45",
      "scenario": "Code Generation with Claude Code",
      "domain": 2,
      "stem": "Claude is changing one return null; statement inside parseHeader() in a 2,400-line file. The Edit call fails because return null; appears seven times in the file.\n\nWhat should Claude do next?",
      "options": [
        "Retry Edit with replace_all: true so that every occurrence is updated and the uniqueness check is satisfied",
        "Read the file and then Write the full 2,400 lines back with the one change applied somewhere in the middle",
        "Use Bash to run sed -i with a regular expression that targets the statement by its approximate line number",
        "Retry Edit with an old_string that includes the surrounding lines of parseHeader() so that it matches once"
      ],
      "answer": 3,
      "explanation": "Edit requires old_string to match exactly once. Adding enough surrounding context from parseHeader() makes the match unique and keeps the change targeted. replace_all is only for changing every occurrence.\n\nA is incorrect: replace_all would change all seven statements when only one should change.\n\nB is incorrect: Rewriting a large file to change one line risks unintended changes. A full Write is a fallback when no unique anchor can be found, and here one can.\n\nC is incorrect: Line-number regex edits are fragile and skip the exact-match safety check that Edit provides.",
      "sources": [
        "https://code.claude.com/docs/en/tools-reference"
      ]
    },
    {
      "id": "architect-foundations-codedevloper-1-46",
      "scenario": "Code Generation with Claude Code",
      "domain": 3,
      "stem": "Larkspur Games' release manager finds that about a third of the changelog entries Claude Code drafts for the game-server repository have no ticket reference. Engineers paste an ad-hoc prompt from a wiki page into their sessions, and many skip its ticket field.\n\nWhat should the team set up?",
      "options": [
        "Copy the wiki prompt into each engineer's ~/.claude/CLAUDE.md, adding a line that says a ticket ID is always required",
        "Expose a changelog-entry prompt from an MCP server that each engineer registers with claude mcp add, using the default scope",
        "Add a CLAUDE.md section telling Claude that when someone types /changelog-entry it should ask for the ticket ID and draft",
        "Commit .claude/skills/changelog-entry/SKILL.md with argument-hint [ticket-id], $ARGUMENTS, and a rule to ask if none given"
      ],
      "answer": 3,
      "explanation": "A project skill in .claude/skills/ is shared through version control, replacing the copy-paste prompt with one versioned command. argument-hint shows the expected ticket ID in autocomplete, $ARGUMENTS places what the engineer typed into the instructions, and an explicit instruction to ask for the ID when none is given closes the gap that produced entries without a ticket.\n\nA is incorrect: Personal files drift between machines, need a manual copy for every engineer, and load into every unrelated session rather than defining a command.\n\nB is incorrect: The default scope of claude mcp add is local, which is private to one user and project, so it is not shared with the team. It also adds a server where a file would do.\n\nC is incorrect: CLAUDE.md is always-loaded guidance, not a command definition. Typing an undefined slash command does not invoke anything reliably.",
      "sources": [
        "https://code.claude.com/docs/en/skills"
      ]
    },
    {
      "id": "architect-foundations-codedevloper-1-47",
      "scenario": "Claude Code for Continuous Integration",
      "domain": 3,
      "stem": "Kestrel Robotics runs an automated Claude Code review on every push to an open pull request. Developers complain that after each push the bot posts the same nine comments again, including ones about code they have already fixed, so long pull requests fill with duplicates.\n\nWhich two changes best address this? (Select 2)",
      "options": [
        "Raise the severity threshold on later pushes so that only critical findings are posted after the first review",
        "Pass the findings from the previous review run, with their locations, into the context of the new review run",
        "Run the review only on the first push of each pull request and skip it for every push that comes after",
        "Instruct Claude to report only issues that are new or still unaddressed, and to mark earlier findings as resolved",
        "Delete every earlier bot comment before posting so that each pull request shows only the latest full set of findings"
      ],
      "answer": [
        1,
        3
      ],
      "explanation": "Each CI run starts without memory of earlier runs, so the reviewer cannot know what it already said. Supplying the prior findings and asking for only new or still-open issues lets it compare against history, which removes duplicates while still catching problems introduced by the new commits.\n\nA is incorrect: This hides important non-critical issues introduced later and does not stop critical findings from being repeated.\n\nC is incorrect: Later commits can introduce new defects, so skipping them removes review coverage exactly where the code is changing.\n\nE is incorrect: Deleting comments throws away discussion threads and still reposts fixed issues, so noise moves rather than disappears.",
      "sources": [
        "https://code.claude.com/docs/en/headless",
        "https://code.claude.com/docs/en/github-actions"
      ]
    },
    {
      "id": "architect-foundations-codedevloper-1-48",
      "scenario": "Claude Code for Continuous Integration",
      "domain": 4,
      "stem": "Kestrel Robotics' review job posts a markdown summary for human readers. The prompt already lists, in detail, that every finding needs a location, the issue, a severity and a suggested fix. Output still varies: some findings omit the location, and suggested fixes are often vague, such as 'consider refactoring this'.\n\nWhat is the most effective next step?",
      "options": [
        "Add two or three complete example findings that show a precise location, a clear issue, a severity and a concrete fix",
        "Restate the formatting rules in capital letters at both the start and the end of the prompt so they are harder to miss",
        "Filter out incomplete findings in a post-processing script so that only well-formed ones reach the pull request",
        "Move the review job to a larger model, on the basis that a stronger model follows long instructions more consistently"
      ],
      "answer": 0,
      "explanation": "When detailed instructions alone produce inconsistent results, a few well-chosen examples are the most effective way to show the exact output expected. Examples also demonstrate what an actionable fix looks like, which prose struggles to convey.\n\nB is incorrect: Emphasis repeats the same instructions the model already has without showing what a good finding looks like.\n\nC is incorrect: Dropping incomplete findings hides real issues rather than making the model produce complete ones.\n\nD is incorrect: A larger model costs more and may still vary in format; the gap is a missing demonstration, not model capability.",
      "sources": [
        "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/multishot-prompting"
      ]
    },
    {
      "id": "architect-foundations-codedevloper-1-49",
      "scenario": "Claude Code for Continuous Integration",
      "domain": 3,
      "stem": "Pinecrest University's research software team built a 'deep review' workflow that maps call graphs across the codebase before judging a change. They want developers to run it on demand from their sessions and the CI job to run the identical workflow. Developers complain that when they try it, the long call-graph output floods their working session.\n\nHow should the team package this workflow?",
      "options": [
        "As a personal skill under `~/.claude/skills/` on each developer laptop, with the CI job carrying its own copy of the steps",
        "As a project skill in `.claude/skills/` with `context: fork`, committed to the repo and run in CI by putting `/deep-review` in the `-p` prompt",
        "As a section of the root CLAUDE.md, so that the workflow is always loaded and available in every session and CI run",
        "As a project skill without forking, ending with an instruction to summarise the call graph once the review is complete"
      ],
      "answer": 1,
      "explanation": "A project skill is shared through version control, so developers and CI use the same definition. `context: fork` runs the skill in its own subagent context, keeping the verbose analysis out of the developer's main conversation. In print mode, putting `/skill-name` in the prompt invokes the skill.\n\nA is incorrect: Personal skills are not shared, so developers and CI would maintain separate copies that drift apart.\n\nC is incorrect: CLAUDE.md is for always-loaded standards; putting a long task workflow there spends context on every session that does not need it.\n\nD is incorrect: Without forking, the full call-graph output still lands in the main session before any summary is written.",
      "sources": [
        "https://code.claude.com/docs/en/skills",
        "https://code.claude.com/docs/en/headless"
      ]
    },
    {
      "id": "architect-foundations-codedevloper-1-50",
      "scenario": "Claude Code for Continuous Integration",
      "domain": 4,
      "stem": "Vellum Analytics' review bot has an instruction 'Check that code comments are accurate.' It now posts comment-related findings on 40% of pull requests, mostly about grammar, outdated TODO wording and stylistic phrasing. Developers have started ignoring the bot.\n\nWhich rewrite of the instruction will best reduce false positives?",
      "options": [
        "Be conservative with comment findings and report only the comment issues that you are highly confident about",
        "Flag a comment only when the behaviour it describes contradicts what the code does; skip grammar, wording and TODO style",
        "Rate every comment for accuracy on a scale of one to ten and report only those comments that score below four",
        "Check comment accuracy only on public API functions, because internal comments matter less to most readers"
      ],
      "answer": 1,
      "explanation": "Explicit categorical criteria tell the model exactly what to report and what to skip. 'Contradicts actual behaviour' targets the comments that mislead readers, and naming the excluded categories removes the noise. General instructions such as 'be conservative' do not improve precision because they do not define what counts as an issue.\n\nA is incorrect: Confidence wording does not define what an issue is, so the model remains confident about stylistic findings.\n\nC is incorrect: A numeric score without criteria just moves the same subjective judgment into a number with an arbitrary cut-off.\n\nD is incorrect: Narrowing scope cuts volume but still reports grammar and wording on public functions, and misses misleading internal comments.",
      "sources": [
        "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices"
      ]
    },
    {
      "id": "architect-foundations-codedevloper-1-51",
      "scenario": "Claude Code for Continuous Integration",
      "domain": 3,
      "stem": "Orchid Freight's pipeline uses one `claude -p` session to write a database migration, then runs `claude -p --continue` with 'Now review the changes you just made for bugs'. The review step almost never reports problems, yet human reviewers keep finding several issues per migration.\n\nWhich change is most likely to make the automated review catch more issues?",
      "options": [
        "Ask the continued session to review the migration twice in a row and merge the findings of both passes into one list",
        "Run the review as a separate `claude -p` invocation that receives the diff and review criteria but not the generator's history",
        "Keep `--continue` and raise the effort level for the review turn so that Claude reasons longer about its changes",
        "Keep `--continue` but add 'review critically, as if a different engineer wrote this code' to the review prompt"
      ],
      "answer": 1,
      "explanation": "A session that generated the code carries its own reasoning and assumptions, which makes it less likely to question its decisions. A fresh instance that sees only the diff and the review criteria has no such anchoring and catches more subtle problems. Session isolation between generation and review is the design principle.\n\nA is incorrect: Repeating the review in the same anchored context tends to repeat the same blind spots, while doubling cost.\n\nC is incorrect: Longer reasoning inside the same session still starts from the generator's own justification for each choice.\n\nD is incorrect: A role instruction does not remove the generator's reasoning from context, so the same assumptions still shape the review.",
      "sources": [
        "https://code.claude.com/docs/en/headless",
        "https://www.anthropic.com/engineering/building-effective-agents"
      ]
    },
    {
      "id": "architect-foundations-codedevloper-1-52",
      "scenario": "Claude Code for Continuous Integration",
      "domain": 3,
      "stem": "Quillfeather Labs runs Claude Code in its pipeline to review pull requests. A Python script turns the review into inline PR comments and needs the file, line, severity and message for every finding. Today the script runs a regular expression over Claude's free-text answer, and it breaks whenever the wording or layout of the review changes.\n\nWhich change gives the posting script reliable input?",
      "options": [
        "Keep text output, add a strict instruction to print one finding per line as file:line:severity:message, and harden the regular expression against stray whitespace",
        "Add `--output-format json` with a `--json-schema` describing the findings array, and read the findings from the `structured_output` field",
        "Use `--output-format stream-json` and rebuild the review by joining the text deltas, then parse the joined text once the final result event arrives",
        "Ask Claude to write its findings to a findings.json file in the workspace, and have the posting script load that file once the run exits"
      ],
      "answer": 1,
      "explanation": "In print mode, `--output-format json` together with `--json-schema` returns schema-conforming data in the `structured_output` field of the result, alongside session metadata. The posting script then reads typed fields instead of guessing at prose, so wording changes no longer break it. This is the documented way to get machine-parseable findings from a CI run.\n\nA is incorrect: A format instruction makes the layout more likely but not guaranteed, so the script still depends on a regular expression that fails on the next unexpected variation.\n\nC is incorrect: Streaming changes how the text arrives, not what it is; the script would still be parsing free text after reassembling it.\n\nD is incorrect: A file written by the model has no schema check, and needs file-write permission in the job; malformed or missing files remain possible.",
      "sources": [
        "https://code.claude.com/docs/en/headless",
        "https://code.claude.com/docs/en/cli-reference"
      ]
    },
    {
      "id": "architect-foundations-codedevloper-1-53",
      "scenario": "Claude Code for Continuous Integration",
      "domain": 4,
      "stem": "Ferngrove Pharma lets Claude Code open pull requests for routine dependency and lint fixes. Leadership wants automated review of these AI-generated pull requests to catch subtle problems before a human looks at them.\n\nWhich two architectural choices most improve detection of subtle issues? (Select 2)",
      "options": [
        "For large changes, run per-file passes for local issues and a separate pass for cross-file interactions",
        "Review with a second, independent Claude instance that sees the diff but not the generator's reasoning",
        "Have the generator write a detailed rationale into the pull request description for reviewers to trust",
        "Run the generating session at maximum effort and ask it to double-check every change that it makes",
        "Instruct the generating session to critique its own work thoroughly before it opens the pull request"
      ],
      "answer": [
        0,
        1
      ],
      "explanation": "Independent review without the generator's context avoids the anchoring that makes self-review weak, and splitting large reviews into local and integration passes avoids attention dilution. Together they catch more subtle issues than self-critique within the generating session.\n\nC is incorrect: A rationale may help humans, but it can make reviewers more likely to accept flawed reasoning rather than detect it.\n\nD is incorrect: More effort in the generator improves generation somewhat, but its checking remains anchored to its own reasoning.\n\nE is incorrect: Self-critique in the same session inherits the generator's assumptions and is less likely to question them.",
      "sources": [
        "https://www.anthropic.com/engineering/building-effective-agents"
      ]
    },
    {
      "id": "architect-foundations-codedevloper-1-54",
      "scenario": "Claude Code for Continuous Integration",
      "domain": 3,
      "stem": "Vellum Analytics uses Claude Code in CI to generate tests for a utility that parses user-entered durations. The prompt says the tests should 'cover edge cases properly'. Each run picks different cases, and none of them so far has checked empty strings, null input or values such as '1h 90m'.\n\nWhat is the most effective refinement?",
      "options": [
        "Expand the prose description of edge cases into a longer paragraph that explains why careful edge-case testing matters",
        "Run test generation three times per change and keep only the test cases that appear in at least two of the three runs",
        "Raise the effort level so Claude reasons more carefully about which edge cases deserve tests before writing any of them",
        "Give two or three concrete inputs with their expected outputs, including empty, null and overflowing minute values"
      ],
      "answer": 3,
      "explanation": "When prose is interpreted inconsistently, concrete input and expected-output examples communicate the requirement far more precisely. Naming the exact edge cases with their expected results removes guesswork and makes later runs consistent.\n\nA is incorrect: More prose about importance still leaves the actual cases unspecified, so different runs keep making different choices.\n\nB is incorrect: Voting across runs triples cost and still cannot produce cases that none of the runs thought of.\n\nC is incorrect: Deeper reasoning does not tell Claude which specific behaviours the team expects for these inputs.",
      "sources": [
        "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/multishot-prompting",
        "https://code.claude.com/docs/en/headless"
      ]
    },
    {
      "id": "architect-foundations-codedevloper-1-55",
      "scenario": "Claude Code for Continuous Integration",
      "domain": 3,
      "stem": "Halcyon Grid keeps a payments service and embedded firmware in one monorepo. Its root CLAUDE.md has grown to about 1,800 lines mixing payments rules (idempotency keys, PCI logging limits) with firmware rules (no heap allocation in interrupt handlers). CI reviews of firmware pull requests sometimes cite payments rules, and the maintainers of each area want to own their own standards.\n\nWhich organisation of project memory best fits these needs?",
      "options": [
        "Keep a short root CLAUDE.md with repo-wide rules, and give each package a CLAUDE.md that uses `@import` to pull in its own standards files",
        "Keep the single root file but add a line at the top telling Claude to ignore any rules that do not apply to the package being reviewed",
        "Move every standard into one large review skill that the CI job invokes on each run, and delete the root CLAUDE.md entirely",
        "Split the monorepo into two repositories so that each one has its own root CLAUDE.md, owned by the relevant team"
      ],
      "answer": 0,
      "explanation": "A modular hierarchy keeps universal standards at the root and lets each package's CLAUDE.md import the standards files its maintainers choose. Package-level files load when Claude works in that directory, so firmware reviews see firmware rules, and each team can own its imported files.\n\nB is incorrect: All 1,800 lines still load on every run, and an instruction to ignore some of them does not reliably stop cross-contamination.\n\nC is incorrect: A single skill bundles both domains again and drops the always-loaded repository-wide conventions that belong in CLAUDE.md.\n\nD is incorrect: Restructuring repositories is a large, disruptive change to solve what memory organisation already handles.",
      "sources": [
        "https://code.claude.com/docs/en/memory"
      ]
    },
    {
      "id": "architect-foundations-codedevloper-1-56",
      "scenario": "Customer Support Resolution Agent",
      "domain": 2,
      "stem": "Brightwater Outfitters' support agent calls a create_return tool whose input schema declares reason and items as plain strings with no further detail. The warehouse API rejects about one call in ten because the reason is free text such as 'too small' instead of a known code, or the items are not in the SKU:quantity format it expects.\n\nWhat is the best fix?",
      "options": [
        "Add a few-shot example of a correct return to the system prompt, and leave the tool's input schema as it is today",
        "Retry each rejected call with the API's error message appended, until the warehouse API finally accepts the request",
        "Make reason an enum of the API's codes, items an array of {sku, quantity} objects, and set strict: true on the tool",
        "Add a system prompt line listing the valid return codes, and keep the reason field in the schema as a free-text string"
      ],
      "answer": 2,
      "explanation": "The schema is the tool's input contract. Declaring the allowed reason codes as an enum, giving items a typed structure, and setting strict: true (with required fields and additionalProperties: false) means every tool_use input validates against that contract, so malformed calls stop at the source instead of reaching the warehouse API.\n\nA is incorrect: One example helps on similar cases, but the loose schema still permits any string, so malformed calls continue.\n\nB is incorrect: Retries treat the symptom, add latency and cost, and may still fail; the schema keeps allowing invalid input.\n\nD is incorrect: Prompt guidance lowers the error rate, but a free-text field still lets invalid codes through some of the time.",
      "sources": [
        "https://www.anthropic.com/engineering/writing-tools-for-agents",
        "https://platform.claude.com/docs/en/agents-and-tools/tool-use/implement-tool-use"
      ]
    },
    {
      "id": "architect-foundations-codedevloper-1-57",
      "scenario": "Customer Support Resolution Agent",
      "domain": 1,
      "stem": "Lumenwise Telecom's support service, built on the Agent SDK, handles thousands of customers at once. When a customer returns the next day to the same open ticket, the agent should continue with full knowledge of the earlier conversation.\n\nHow should the service continue the conversation?",
      "options": [
        "Start a new session and replay the stored transcript as one large user message containing the entire earlier conversation",
        "Use the continue option, which returns to the most recent session, so the returning customer picks up where they left off",
        "Store each ticket's session ID when the result arrives, and pass it to the resume option when that customer comes back",
        "Fork the most recent session for every returning customer, so the original history stays unchanged for auditors"
      ],
      "answer": 2,
      "explanation": "Resume takes a specific session ID and restores that session's full context. Continue finds the most recent session in the current directory, which only works when one conversation runs at a time. Multi-user services should capture session_id from the result message and store it against the ticket.\n\nA is incorrect: This loses the structure of the earlier tool calls and results and costs more than resuming the existing session.\n\nB is incorrect: Continue picks the most recent session in the directory, which in a multi-user service is probably someone else's conversation.\n\nD is incorrect: Forking the most recent session copies the wrong conversation, and forking is for exploring alternatives, not routine continuation.",
      "sources": [
        "https://code.claude.com/docs/en/agent-sdk/sessions"
      ]
    },
    {
      "id": "architect-foundations-codedevloper-1-58",
      "scenario": "Customer Support Resolution Agent",
      "domain": 1,
      "stem": "Thornbury Telecom's account-lookup MCP tool (on a server configured as 'billing') returns full card numbers that the model never needs. Compliance also wants an audit record of every MCP tool call the support agent makes.\n\nWhich TWO hook configurations meet these needs? (Choose 2.)",
      "options": [
        "A PreToolUse hook with a matcher such as \"^mcp__\" that logs each MCP tool call's name and input to the audit store",
        "A hook whose matcher is just \"billing\", relying on the server's name matching the full names of its tools",
        "A PreToolUse hook matched to the account-lookup tool that removes card numbers from the result before the model sees it",
        "A PostToolUse hook matched to the account-lookup tool that returns a redacted replacement of the tool output",
        "A UserPromptSubmit hook that strips card numbers from customer messages, which also covers data returned by tools"
      ],
      "answer": [
        0,
        3
      ],
      "explanation": "PostToolUse hooks can replace a tool's output before Claude processes it, which makes them the right place to redact sensitive fields. PreToolUse hooks see every outgoing call with its input, and a matcher like ^mcp__ selects all MCP tools, so they suit audit logging. Hook matchers compare against tool names, and MCP tools are named mcp____.\n\nB is incorrect: MCP tool names follow the mcp____ pattern, so a bare server name does not match them as an exact name.\n\nC is incorrect: PreToolUse runs before the tool executes, so there is no result yet to redact.\n\nE is incorrect: UserPromptSubmit sees submitted prompts, not tool results, so card numbers from the lookup would still reach the model.",
      "sources": [
        "https://code.claude.com/docs/en/agent-sdk/hooks"
      ]
    },
    {
      "id": "architect-foundations-codedevloper-1-59",
      "scenario": "Customer Support Resolution Agent",
      "domain": 1,
      "stem": "Brightwater Outfitters' support agent reads customer records through a vendor's MCP server, which returns full card numbers and dates of birth. Compliance requires that these values never enter the model's context or the stored transcripts. The team cannot change the vendor's server.\n\nWhat is the most reliable way to meet this requirement?",
      "options": [
        "A PostToolUse hook on the CRM tools that masks card numbers and birth dates in each result before the model reads it",
        "A PreToolUse hook that blocks any CRM lookup until the customer has confirmed their identity earlier in the chat",
        "A system prompt rule telling the agent never to repeat card numbers or birth dates it sees in tool results to customers",
        "A Stop hook that scans each final reply and removes any card numbers or birth dates before the customer sees the message"
      ],
      "answer": 0,
      "explanation": "A PostToolUse hook runs in the application after a tool returns and can replace an MCP tool's output before Claude sees it. Masking sensitive fields there is deterministic: the full values never reach the model's context or the transcript, regardless of what the model would do with them.\n\nB is incorrect: Identity checks control who can trigger a lookup, but the full values still flow into context once the lookup runs.\n\nC is incorrect: The data is already in context and the transcript; the rule only limits what the model repeats, and only probabilistically.\n\nD is incorrect: By the time the reply is checked, the values have been in context and stored in the transcript, which is what compliance forbids.",
      "sources": [
        "https://code.claude.com/docs/en/agent-sdk/hooks"
      ]
    },
    {
      "id": "architect-foundations-codedevloper-1-60",
      "scenario": "Customer Support Resolution Agent",
      "domain": 2,
      "stem": "Kestrel Home Goods' MCP tool issue_store_credit returns isError true with the text 'Operation failed' for every failure: backend timeouts, malformed order IDs, orders past the 90-day credit window and agents lacking permission. The support agent retries policy failures again and again and tells customers to 'try again later'.\n\nHow should the tool report failures?",
      "options": [
        "Keep the generic message but add a system prompt rule capping retries at three, so repeated attempts on the same failure stop sooner",
        "Raise a JSON-RPC protocol error for every failure, so the client stops the call before the model ever sees the failure",
        "Return isError with a category (transient, validation, business, permission), a retryable flag and a short explanation to relay",
        "Return policy failures as successful results with an empty body, so the agent stops retrying and moves on to the next step"
      ],
      "answer": 2,
      "explanation": "MCP tool execution errors are reported in the result with isError true so the model can act on them. A uniform message stops the agent from choosing the right recovery. Structured metadata (error category, whether retrying can help, and a human-readable explanation) lets it retry transient faults, fix bad input, and explain policy limits instead of retrying them.\n\nA is incorrect: The agent still cannot tell retryable failures from final ones or explain the actual rule to the customer.\n\nB is incorrect: MCP treats business and validation failures as tool execution errors that the model should see so it can respond.\n\nD is incorrect: Reporting a failure as success hides it; the agent may tell the customer the credit was issued.",
      "sources": [
        "https://modelcontextprotocol.io/specification/latest/server/tools"
      ]
    }
  ]
};
