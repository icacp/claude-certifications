// Claude Certified Architect – Foundations · Zero to Hero mock 2
// Source: codedevloper (Claude Certification Zero to Hero), https://github.com/codedevloper/claude-certification-zero-to-hero (unofficial practice material)
window.EXAM_DATA = {
  "id": "architect-foundations/codedevloper-2",
  "name": "Zero to Hero mock 2",
  "kind": "mock",
  "title": "Claude Certified Architect – Foundations",
  "subtitle": "Zero to Hero mock 2 · 60 questions",
  "timeLimitSec": 7200,
  "passScaled": 720,
  "note": "Unofficial CCAR-F practice by codedevloper (Claude Certification Zero to Hero): 60 questions in 120 minutes, like the real exam, weighted by the exam guide's domains. 22 are multiple response: the question says how many answers to select, and it scores only when every pick is right.",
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
      "id": "architect-foundations-codedevloper-2-1",
      "scenario": "Code Generation with Claude Code",
      "domain": 3,
      "stem": "Saltmarsh Robotics' root CLAUDE.md has grown to 900 lines, a third of it SQL migration conventions (reversible steps, no column renames in place). Migrations live in services/*/db/migrations/, and few sessions touch them. The team reports that Claude follows the general rules less reliably as the file grows.\n\nWhat is the best way to restructure these conventions?",
      "options": [
        "Move them to .claude/rules/migrations.md with paths: [\"services/*/db/migrations/**\"] in its frontmatter",
        "Move them to a separate file and reference it with an @import from the root CLAUDE.md, so that the root file reads shorter",
        "Move them into a CLAUDE.md inside services/, so they load only when Claude works on files somewhere under that directory",
        "Package them as a skill whose description says to use it for database work, and rely on Claude to invoke it when needed"
      ],
      "answer": 0,
      "explanation": "A path-scoped rule in .claude/rules/ with a glob loads only when Claude works with matching files. That takes the migration conventions out of every session's context, which shortens the always-loaded instructions, while still applying them every time a migration file is touched.\n\nB is incorrect: Imported files are expanded and loaded at launch, so the conventions still use context in every session.\n\nC is incorrect: A subdirectory CLAUDE.md loads for any file under services/, which is most service work, not only migrations.\n\nD is incorrect: Auto-invocation depends on Claude judging the skill relevant. A path-scoped rule loads automatically when a matching file is touched.",
      "sources": [
        "https://code.claude.com/docs/en/memory"
      ]
    },
    {
      "id": "architect-foundations-codedevloper-2-2",
      "scenario": "Code Generation with Claude Code",
      "domain": 3,
      "stem": "At Tidewell Insurance, payments/CLAUDE.md holds conventions for the payments package. A developer starts Claude Code at the repository root, asks a general design question about payments, and the answer ignores those conventions. Running /context lists the root CLAUDE.md under Memory files but not payments/CLAUDE.md. Teammates say the conventions apply once Claude edits payment code.\n\nWhat is the most accurate diagnosis?",
      "options": [
        "The external-import approval dialog was declined earlier, which disables every nested CLAUDE.md file in the project for this user",
        "Nested CLAUDE.md files are honoured only when Claude Code is started from inside that directory, so she must relaunch from payments/",
        "The file needs YAML frontmatter with a paths field before Claude Code will recognise it as an instruction file for that directory",
        "Subdirectory CLAUDE.md files load on demand, when Claude reads or edits a file in that directory, so the file is not listed at launch"
      ],
      "answer": 3,
      "explanation": "CLAUDE.md files above the working directory load at launch. Files in subdirectories load only when Claude reads, writes or edits a file in that subdirectory, so they do not appear under Memory files in /context at startup. Having Claude open a payments file first, or moving conventions that apply everywhere up a level, fixes the gap.\n\nA is incorrect: The approval dialog covers imports that resolve outside the working directory. It does not switch off nested CLAUDE.md files.\n\nB is incorrect: Launching from payments/ would load the file at startup, but it is not required. The file already loads on demand during a root-level session.\n\nC is incorrect: Only rule files in .claude/rules/ use paths frontmatter. CLAUDE.md files need none, and teammates already see the file take effect.",
      "sources": [
        "https://code.claude.com/docs/en/memory"
      ]
    },
    {
      "id": "architect-foundations-codedevloper-2-3",
      "scenario": "Code Generation with Claude Code",
      "domain": 2,
      "stem": "Claude needs to create a new file config/feature-flags.ts and add one import line to the import block of an existing 1,500-line module, src/app.ts, which it has already read.\n\nWhich TWO tool choices are most appropriate? (Choose 2.)",
      "options": [
        "Use Write on src/app.ts, regenerating all 1,500 lines with the import added in place",
        "Use Write to create config/feature-flags.ts with its full contents",
        "Use Edit with replace_all: true on the word import to add the line after each import",
        "Use Edit on src/app.ts with an old_string that uniquely anchors the import block",
        "Use Bash to append the import with echo >> src/app.ts after the module's last line"
      ],
      "answer": [
        1,
        3
      ],
      "explanation": "Write creates new files or replaces whole files. Edit makes targeted changes to existing files by exact, unique string replacement, which suits a one-line insertion into a large module.\n\nA is incorrect: Regenerating a 1,500-line file for a one-line change risks accidental changes. Edit is designed for partial changes.\n\nC is incorrect: replace_all would insert the line after every occurrence of import, corrupting the module.\n\nE is incorrect: Appending puts the import at the end of the file rather than in the import block, and it bypasses Edit's exact-match checks.",
      "sources": [
        "https://code.claude.com/docs/en/tools-reference"
      ]
    },
    {
      "id": "architect-foundations-codedevloper-2-4",
      "scenario": "Code Generation with Claude Code",
      "domain": 3,
      "stem": "Juniper Rail wants to retire a home-grown date library used in about 60 files. Two approaches are on the table: wrap the new library behind an adapter, or replace calls directly. Each has different testing and rollout costs.\n\nHow should the engineer run this task in Claude Code?",
      "options": [
        "Start in plan mode so Claude explores call sites and compares both approaches, review and edit the plan, then approve it to begin editing",
        "Use acceptEdits from the start, since the change is mechanical and Claude can correct mistakes as it moves from one file to the next",
        "Have Claude convert one file directly, then ask it to repeat the same edit across the remaining files using that file as the pattern",
        "Open about 60 short direct-execution sessions, one per file, so that each change stays small and the history is easy to review"
      ],
      "answer": 0,
      "explanation": "Large, multi-file changes with more than one valid approach and an architectural choice are where plan mode pays off. Claude explores read-only, proposes a plan you can edit (Ctrl+G opens it in your editor), and edits begin only after approval, which avoids costly rework.\n\nB is incorrect: Editing immediately commits to an approach before the call sites and trade-offs are understood, which is the rework plan mode prevents.\n\nC is incorrect: One file is not a representative sample. Edge cases in other call sites, and the adapter-versus-direct decision, stay unexamined.\n\nD is incorrect: Per-file sessions lose the shared view needed to choose between approaches and keep the migration consistent.",
      "sources": [
        "https://code.claude.com/docs/en/permission-modes",
        "https://www.anthropic.com/engineering/claude-code-best-practices"
      ]
    },
    {
      "id": "architect-foundations-codedevloper-2-5",
      "scenario": "Code Generation with Claude Code",
      "domain": 1,
      "stem": "Quillon Media used Claude Code to review a 30-file refactoring pull request in one pass. The review left shallow comments on each file and missed that two files now disagree on a shared event payload's field names.\n\nWhich restructuring of the review is most likely to fix both problems?",
      "options": [
        "Review the files twice in different random orders and keep the union of the comments from both runs",
        "Run the same single-pass review again with a longer, more detailed checklist so that nothing gets skipped",
        "Skip per-file analysis and run one integration pass over a summary of the diff, since that is where the bugs are",
        "Run a focused pass per file, then a separate integration pass over each file's interfaces and shared contracts"
      ],
      "answer": 3,
      "explanation": "Splitting the review into per-file passes gives each file full attention. A separate integration pass that compares interfaces and contracts across files then catches mismatches that a diluted single pass misses.\n\nA is incorrect: Repeating a diluted pass in another order does not deepen per-file analysis or make cross-file checks systematic.\n\nB is incorrect: A longer checklist adds to the same attention dilution across 30 files and does not create a cross-file comparison step.\n\nC is incorrect: Dropping per-file analysis gives up the local defects, and a diff summary may leave out the field names that conflict.",
      "sources": [
        "https://www.anthropic.com/engineering/building-effective-agents"
      ]
    },
    {
      "id": "architect-foundations-codedevloper-2-6",
      "scenario": "Code Generation with Claude Code",
      "domain": 3,
      "stem": "Corvid Labs added .claude/rules/terraform.md. Its frontmatter is the single line paths: [terraform/**/*.tf, with the closing bracket missing, between --- markers. Engineers notice the Terraform conventions are in context even while Claude edits Python services.\n\nWhat explains this behaviour?",
      "options": [
        "Path-scoped rules load at launch for every session and only become active once a matching file is opened",
        "The root CLAUDE.md mentions `terraform.md` inside backticks, which imports the rule file for every session",
        "Path scoping applies only to the Edit tool, so Read calls on any file still bring every rule into the context",
        "The YAML does not parse, so Claude Code ignores the frontmatter and loads the rule as though it had no paths"
      ],
      "answer": 3,
      "explanation": "When the frontmatter YAML fails to parse, Claude Code ignores it and treats the file as an unconditional rule, which loads at launch. Fixing the list syntax restores path scoping, and claude --debug shows the parse error.\n\nA is incorrect: A correctly scoped rule is not loaded at launch at all. It loads when Claude reads, writes or edits a matching file.\n\nB is incorrect: Import parsing skips Markdown code spans, so a path wrapped in backticks stays literal text and imports nothing.\n\nC is incorrect: Path-scoped rules load on Read as well as Write and Edit of a matching file. Reading Python files would not match terraform/**/*.tf.",
      "sources": [
        "https://code.claude.com/docs/en/memory"
      ]
    },
    {
      "id": "architect-foundations-codedevloper-2-7",
      "scenario": "Code Generation with Claude Code",
      "domain": 3,
      "stem": "Orchard Analytics wants SQL migration conventions to load only when Claude works on files matching db/migrations/**/*.sql. The rule lives in the project's .claude/rules/migrations.md.\n\nWhich TWO statements about how this rule behaves are correct? (Choose 2.)",
      "options": [
        "The rule loads at session start whenever at least one matching file exists anywhere in the repository, so it is present from the first prompt",
        "The rule loads when Claude uses Read, Write or Edit on a matching file, and when it views one with a single-file command such as cat",
        "Scoping is declared with an applies_to key, because paths is reserved for skill frontmatter and is ignored inside rule files",
        "Adding a description field to the rule's frontmatter helps Claude decide when the rule is relevant enough to load",
        "The rule's patterns resolve relative to the directory that contains the project's .claude folder, so they target the repository's migrations"
      ],
      "answer": [
        1,
        4
      ],
      "explanation": "A path-scoped rule loads when Claude reads, writes or edits a matching file, including a single-file view through Bash that counts as a read. Patterns in project rules resolve relative to the directory containing the rule's .claude folder.\n\nA is incorrect: Loading depends on Claude touching a matching file, not on matching files existing somewhere in the repository.\n\nC is incorrect: paths is the documented field for rules. Claude Code reads no other frontmatter field in a rule file.\n\nD is incorrect: paths is the only field Claude Code reads from a rule. Other fields, description included, are ignored.",
      "sources": [
        "https://code.claude.com/docs/en/memory",
        "https://code.claude.com/docs/en/tools-reference"
      ]
    },
    {
      "id": "architect-foundations-codedevloper-2-8",
      "scenario": "Code Generation with Claude Code",
      "domain": 3,
      "stem": "A failing test at Wren Retail produces a stack trace pointing to an off-by-one error in a single paginate() function. The fix is clearly confined to that function and its test file.\n\nWhich way of working is most appropriate?",
      "options": [
        "Enter plan mode and have Claude produce a written plan for approval before it changes paginate()",
        "Ask Claude directly to fix the off-by-one using the stack trace, then run the failing test to confirm",
        "Spawn an Explore subagent to map the codebase's pagination patterns before any fix is attempted",
        "Set defaultMode to plan in the project settings so that every bug fix goes through a reviewed plan"
      ],
      "answer": 1,
      "explanation": "Direct execution suits a small, well-scoped change with a clear diagnosis. Planning or wide exploration adds overhead without lowering risk, and the test gives immediate verification.\n\nA is incorrect: A formal plan for a one-function fix with a known cause adds a step without reducing any meaningful risk.\n\nC is incorrect: The stack trace has already located the defect. Mapping the wider codebase spends time and context on nothing.\n\nD is incorrect: Making plan mode the project default slows every small fix, which is the wrong trade-off for well-understood changes.",
      "sources": [
        "https://code.claude.com/docs/en/permission-modes",
        "https://www.anthropic.com/engineering/claude-code-best-practices"
      ]
    },
    {
      "id": "architect-foundations-codedevloper-2-9",
      "scenario": "Code Generation with Claude Code",
      "domain": 1,
      "stem": "Yesterday an engineer at Tallis Travel started a session with claude -n ledger-refactor and spent hours analysing the ledger module. Overnight a colleague merged changes to two of the files that session had read.\n\nWhat is the best way to continue today?",
      "options": [
        "Start a new unnamed session and repeat the full analysis of the ledger module from scratch to be completely safe",
        "Run claude --resume ledger-refactor, then name the two changed files and ask Claude to re-read them before continuing",
        "Run claude --continue so the most recent conversation in the directory reloads, and carry on from the last step",
        "Resume the named session and carry on as before, since a resumed session re-reads the files it used automatically"
      ],
      "answer": 1,
      "explanation": "Resuming the named session keeps the still-valid analysis. Because sessions persist the conversation, not the filesystem, Claude must be told which files changed so it re-reads only those instead of relying on stale tool results.\n\nA is incorrect: Repeating hours of analysis throws away context that is mostly still valid. Targeted re-reading is enough here.\n\nC is incorrect: --continue picks the most recent conversation in the directory, which may not be ledger-refactor, and it still leaves the stale file contents unaddressed.\n\nD is incorrect: A resumed session restores the conversation, including old tool results. Files are not re-read automatically.",
      "sources": [
        "https://code.claude.com/docs/en/cli-reference",
        "https://code.claude.com/docs/en/agent-sdk/sessions"
      ]
    },
    {
      "id": "architect-foundations-codedevloper-2-10",
      "scenario": "Customer Support Resolution Agent",
      "domain": 1,
      "stem": "Pinecrest Pharmacy Online's support agent can book routine refills with schedule_refill, but policy says refills of controlled medicines must go to a pharmacist through escalate_to_pharmacist. The system prompt states this. Reviews show the agent occasionally books a controlled refill itself when a customer pushes hard for speed.\n\nWhat should the team implement?",
      "options": [
        "A PreToolUse hook on schedule_refill that denies controlled drugs and points the model to escalate_to_pharmacist",
        "Removal of schedule_refill from the agent, so that a pharmacist has to handle every refill request, routine or controlled",
        "A nightly job that cancels any controlled refill booked without pharmacist sign-off and emails the affected customers",
        "Few-shot examples of pushy customers being escalated, placed at the very top of the system prompt in capital letters"
      ],
      "answer": 0,
      "explanation": "A policy that must hold every time needs a deterministic gate, not stronger wording. A PreToolUse hook can check the requested drug against the formulary and return a deny decision with a reason that points the model to escalate_to_pharmacist, so controlled refills are blocked and handed off correctly while routine refills still flow.\n\nB is incorrect: This enforces the rule by removing a capability routine refills legitimately need, pushing every request onto pharmacists.\n\nC is incorrect: After-the-fact cancellation lets the wrong booking happen first and creates a worse customer experience than prevention.\n\nD is incorrect: Prompt changes may lower the failure rate, but compliance stays probabilistic for a rule that must hold every time.",
      "sources": [
        "https://code.claude.com/docs/en/agent-sdk/hooks"
      ]
    },
    {
      "id": "architect-foundations-codedevloper-2-11",
      "scenario": "Customer Support Resolution Agent",
      "domain": 5,
      "stem": "Kestrel Home Goods is writing explicit escalation criteria, with examples, for its support agent's system prompt.\n\nWhich TWO situations should lead the agent to escalate to a human? (Choose 2.)",
      "options": [
        "The customer wants a refund paid to another retailer's gift card, and the refund policy says nothing about third-party cards",
        "The agent's self-rated confidence in its own answer falls below 0.7 on a routine customer question about delivery tracking",
        "A name lookup returns three possible accounts, so the agent escalates rather than asking for a postcode or order number",
        "The customer writes in capitals and uses angry language about a late delivery that the agent is able to rebook",
        "After several attempts the order system keeps returning conflicting statuses, and the agent cannot make further progress"
      ],
      "answer": [
        0,
        4
      ],
      "explanation": "Good escalation triggers include explicit requests for a human, policy gaps or exceptions (the policy is silent on the request), and being unable to make meaningful progress. Sentiment and self-rated confidence are unreliable proxies, and ambiguous matches should be resolved by asking for more identifiers.\n\nB is incorrect: Self-reported confidence is a poor proxy for real complexity, and a routine tracking question does not need a human.\n\nC is incorrect: Several matches call for more identifiers from the customer, not escalation or a guess.\n\nD is incorrect: Anger alone is not a trigger when the issue is within the agent's ability; it should acknowledge the frustration and offer the fix.",
      "sources": [
        "https://www.anthropic.com/engineering/building-effective-agents"
      ]
    },
    {
      "id": "architect-foundations-codedevloper-2-12",
      "scenario": "Customer Support Resolution Agent",
      "domain": 5,
      "stem": "Brightwater Outfitters' fetch_order_history tool returns about 45 fields per order, and a typical returns conversation loads 20 orders. Context fills quickly, cost per conversation has doubled, and the agent sometimes overlooks the delivery date it needs for return eligibility.\n\nWhat is the most effective change?",
      "options": [
        "Return order results as compressed base64, so each lookup uses fewer tokens while still keeping every field",
        "Ask the agent in the system prompt to ignore irrelevant fields whenever it reads an order lookup result",
        "Move to a model with a larger context window, so all 45 fields of every order fit in context comfortably",
        "Trim each order result to the fields the returns flow uses, such as status, delivery date and amount, before it enters context"
      ],
      "answer": 3,
      "explanation": "Tool results accumulate in context and can use tokens far out of proportion to their relevance. Trimming verbose outputs to the fields the task needs (in the tool itself or with a PostToolUse hook) cuts cost and keeps the key facts easy for the model to find.\n\nA is incorrect: Encoded data is hard for the model to read reliably and does not remove the irrelevant content.\n\nB is incorrect: The tokens are still consumed, and the relevant fields remain buried among the irrelevant ones.\n\nC is incorrect: More room does not make irrelevant fields less distracting, and cost keeps rising with every lookup.",
      "sources": [
        "https://platform.claude.com/docs/en/build-with-claude/context-windows",
        "https://code.claude.com/docs/en/agent-sdk/hooks"
      ]
    },
    {
      "id": "architect-foundations-codedevloper-2-13",
      "scenario": "Customer Support Resolution Agent",
      "domain": 1,
      "stem": "Fernvale Mobile's support agent escalates billing disputes to a human queue. Human agents work in a separate ticketing tool and cannot see the AI conversation. Today's handoff note usually reads 'Customer unhappy about bill, please assist', and humans spend several minutes re-asking questions.\n\nWhat should the handoff contain?",
      "options": [
        "The agent's confidence score and the customer's sentiment rating, so the human queue can sort incoming tickets by urgency and by doubt",
        "A short note in the customer's own words, so the human hears the complaint without the agent's interpretation",
        "A structured summary with account ID, disputed charges, root cause found, actions already taken and a recommended resolution",
        "The full raw transcript attached to the ticket, so the human can read everything the customer and agent said"
      ],
      "answer": 2,
      "explanation": "Because the human cannot see the conversation, the handoff must carry what they need to act at once: identifiers, the verified facts and root cause, what the agent has done, and its recommended next step. A structured summary avoids repeated questions and gives the human a clear place to start.\n\nA is incorrect: Scores may help sorting but tell the human nothing about the account, the charges or what has been tried.\n\nB is incorrect: It omits the IDs, findings and actions the agent already has, so the human still has to repeat the investigation.\n\nD is incorrect: The transcript has the facts but makes the human dig for them, and it gives no verified root cause or recommendation.",
      "sources": [
        "https://www.anthropic.com/engineering/building-effective-agents"
      ]
    },
    {
      "id": "architect-foundations-codedevloper-2-14",
      "scenario": "Customer Support Resolution Agent",
      "domain": 2,
      "stem": "Larchmont Utilities' triage step ran on Claude Haiku 5.5 with tool_choice {\"type\": \"tool\", \"name\": \"classify_ticket\"} so classification always came first. After moving the step to Claude Sonnet 5.5, every request fails with a 400 error about tool_choice.\n\nWhich TWO changes restore reliable classification on Claude Sonnet 5.5? (Choose 2.)",
      "options": [
        "Switch to tool_choice any, which still guarantees a tool call on Claude Sonnet 5.5 without naming one particular tool",
        "Keep the forced tool_choice and add an assistant prefill that begins the classify_ticket call on the model's behalf",
        "If the forced call only existed to get JSON back, drop the tool and request the classification through structured outputs",
        "Keep the forced tool_choice and catch the 400 error, retrying the same request until the model accepts the call",
        "Use tool_choice auto, tell the model in the prompt to call classify_ticket first, and set strict true on that tool"
      ],
      "answer": [
        2,
        4
      ],
      "explanation": "On Claude Opus 5.5, Claude Sonnet 5.5, Claude Fable 5.1 and Claude Mythos 5.1, forced tool use (tool_choice \"any\" or \"tool\") returns a 400; Claude Haiku 5.5 still accepts it. The replacements are tool_choice auto with a clear instruction naming the tool (plus strict true for schema-valid arguments), or structured outputs when the call only existed to obtain JSON.\n\nA is incorrect: Claude Sonnet 5.5 rejects both forced forms, \"any\" and \"tool\", with a 400.\n\nB is incorrect: The forced tool_choice still returns a 400, and assistant prefill is also rejected on this model family.\n\nD is incorrect: The rejection is deterministic for this model, so retries fail every time and only add latency.",
      "sources": [
        "https://platform.claude.com/docs/en/agents-and-tools/tool-use/implement-tool-use",
        "https://platform.claude.com/docs/en/build-with-claude/structured-outputs"
      ]
    },
    {
      "id": "architect-foundations-codedevloper-2-15",
      "scenario": "Customer Support Resolution Agent",
      "domain": 1,
      "stem": "Thornbury Telecom's policy says any account credit above $300 needs human approval. The support agent's prompt states the limit, but last month it issued four credits above $300 while trying to calm angry customers.\n\nWhich control best enforces the policy?",
      "options": [
        "A system prompt rule stating the $300 limit, backed by few-shot examples of the agent escalating larger requests",
        "A Stop hook that scans the finished conversation and alerts a supervisor whenever a credit above $300 was issued",
        "A PreToolUse hook on the credit tool that denies amounts above $300 and gives a reason telling the agent to open a handoff instead",
        "A PostToolUse hook on the credit tool that flags any credit above $300 for a supervisor to review and reverse the next day"
      ],
      "answer": 2,
      "explanation": "A PreToolUse hook intercepts the outgoing call before it runs. Returning a deny decision blocks the credit deterministically, and the reason text lets the model redirect to the escalation workflow. Prompt rules and after-the-fact checks cannot guarantee compliance.\n\nA is incorrect: This is what failed already: prompt guidance is probabilistic, and the rule must hold every time.\n\nB is incorrect: It detects violations only after the conversation ends, when the money has already moved.\n\nD is incorrect: PostToolUse runs after the credit is issued, so the policy is breached first and fixed later.",
      "sources": [
        "https://code.claude.com/docs/en/agent-sdk/hooks"
      ]
    },
    {
      "id": "architect-foundations-codedevloper-2-16",
      "scenario": "Customer Support Resolution Agent",
      "domain": 2,
      "stem": "Thornbury Telecom's support agent now has 22 tools covering billing, shipping, loyalty points and internal admin tasks such as bulk account merges. Since the last few tools were added, the agent picks the wrong tool more often.\n\nWhich TWO changes are most likely to improve tool selection? (Choose 2.)",
      "options": [
        "Split the work so a billing agent and a shipping agent each get only the handful of tools their role needs",
        "Combine all 22 tools into one generic action tool that takes an operation name and a free-form payload",
        "Remove admin tools that support never needs, such as bulk account merges, from the agent's tool set entirely",
        "Keep all 22 tools and reorder them so the most frequently used ones appear first in the list sent to the model",
        "Keep all 22 tools and set tool_choice to any, so the model always picks a tool instead of replying with text"
      ],
      "answer": [
        0,
        2
      ],
      "explanation": "Selection reliability drops as the number of tools grows. Scoping each agent to the few tools its role needs, and removing tools that the role should never use, cuts decision complexity and also limits the damage a wrong choice can do.\n\nB is incorrect: This hides the choice inside an argument, removes per-tool schemas and makes misuse harder to detect.\n\nD is incorrect: Order does not reduce the number of similar options the model must choose between.\n\nE is incorrect: Forcing some tool call does not help the model pick the right one, and many current models reject forced tool_choice.",
      "sources": [
        "https://www.anthropic.com/engineering/writing-tools-for-agents",
        "https://code.claude.com/docs/en/agent-sdk/subagents"
      ]
    },
    {
      "id": "architect-foundations-codedevloper-2-17",
      "scenario": "Customer Support Resolution Agent",
      "domain": 1,
      "stem": "Larchmont Utilities is building a billing-support agent on the Messages API with its own loop. The model often requests two or three lookups in one response (meter reads, payment history, tariff), and the payments backend occasionally throws exceptions.\n\nWhich TWO loop behaviours should the team implement? (Choose 2.)",
      "options": [
        "Send each parallel tool result back in its own user message, in completion order, so the model reasons about one result at a time",
        "When a tool throws, return a tool_result with is_error set and the failure detail, so the model can decide what to do next",
        "When a tool throws, remove that tool_use block from the history and resend the request, so the model can try again from a clean state",
        "Return each result as a tool_result block that references its tool_use_id, with all results from one turn in a single user message",
        "Use a hard cap of three iterations as the main stopping rule, because most billing questions are answered in a few tool calls"
      ],
      "answer": [
        1,
        3
      ],
      "explanation": "Tool results are how the model learns what happened, so each requested call needs a matching tool_result (linked by tool_use_id), and all results for one assistant turn go back together in a single user message. A failed tool should still produce a result, flagged with is_error and a useful message, so the model can retry, choose another route or tell the customer. Hiding failures or capping iterations removes information the model needs.\n\nA is incorrect: Results from one turn belong in one user message; splitting them breaks the expected structure and discourages the model from making parallel calls.\n\nC is incorrect: Editing the model's own turn out of history hides the failure from the model and leaves it unable to reason about or explain what went wrong.\n\nE is incorrect: A fixed cap is a safety net, not the stopping mechanism; it cuts off legitimate longer investigations and says nothing about whether the model finished.",
      "sources": [
        "https://platform.claude.com/docs/en/agents-and-tools/tool-use/implement-tool-use",
        "https://platform.claude.com/docs/en/build-with-claude/handling-stop-reasons"
      ]
    },
    {
      "id": "architect-foundations-codedevloper-2-18",
      "scenario": "Customer Support Resolution Agent",
      "domain": 1,
      "stem": "A Lumenwise Telecom customer paused a chat for twenty minutes to find the serial number on her router. Nothing on the account changed in that time. The saved session holds the order and line-status lookups and the troubleshooting steps already agreed with her.\n\nWhat is the best way to continue the case?",
      "options": [
        "Start a new session seeded with a summary of the case, and have the agent re-fetch all order and line data first",
        "Fork the saved session so the original is kept as a backup, then add the customer's reply only in the new fork",
        "Resume the saved session and carry on, since its lookups and the agreed troubleshooting steps are still current",
        "Start an empty session and ask the customer to describe the problem again, so the agent works only from fresh input"
      ],
      "answer": 2,
      "explanation": "Resuming is the right choice when the prior context is still valid: the session restores the full history, including tool results and agreed steps, at no extra cost. A fresh start with a summary is worth it when earlier tool results have gone stale; forking suits exploring an alternative approach while keeping the original line intact.\n\nA is incorrect: Nothing has changed, so re-fetching and summarising adds cost and can drop detail from the agreed steps for no benefit.\n\nB is incorrect: There is no alternative path to explore; forking only creates a second copy of the same valid conversation.\n\nD is incorrect: Discarding valid context makes the customer repeat herself and throws away lookups that are still correct.",
      "sources": [
        "https://code.claude.com/docs/en/agent-sdk/sessions"
      ]
    },
    {
      "id": "architect-foundations-codedevloper-2-19",
      "scenario": "Customer Support Resolution Agent",
      "domain": 5,
      "stem": "Pinecrest Pharmacy Online is adding a case-facts block to its support agent. The block is kept outside the summarised history and sent with every request, so that long chats do not lose what was agreed with the customer.\n\nWhat should the case-facts block contain?",
      "options": [
        "The verbatim transcript of the latest twenty turns, so that nothing the customer said recently can be lost again",
        "The model's running notes on the customer's mood and likely intent, refreshed after every turn of the conversation",
        "A prose recap of the whole conversation so far, rewritten by the summariser in full each time history is condensed",
        "Order numbers, agreed amounts, promised dates and open commitments, each stored as an exact, labelled value"
      ],
      "answer": 3,
      "explanation": "The case-facts block exists to keep transactional facts exact while the narrative history is condensed. It should hold compact, structured values such as identifiers, amounts, dates and commitments, updated as they change, rather than prose or raw transcript, which is exactly what summarisation blurs or what grows without limit.\n\nA is incorrect: Raw turns grow the block without limit and bury the few exact facts among everything else said.\n\nB is incorrect: Impressions are interpretive and change often; they do not protect the exact figures and promises that were lost.\n\nC is incorrect: A prose recap is another summary, so exact amounts and dates get blurred in the same way as the history.",
      "sources": [
        "https://platform.claude.com/docs/en/build-with-claude/context-windows"
      ]
    },
    {
      "id": "architect-foundations-codedevloper-2-20",
      "scenario": "Customer Support Resolution Agent",
      "domain": 2,
      "stem": "Fernvale Mobile's find_account MCP tool looks up customers by email. Two situations keep causing confusion: the CRM sometimes times out, and some emails genuinely match no account.\n\nWhich TWO responses should the tool return? (Choose 2.)",
      "options": [
        "When an email matches no account, return isError true marked transient, so the agent retries the same lookup a few more times before giving up",
        "When an email matches no account, return a normal result stating zero matches, so the agent can ask for another identifier",
        "When the agent sends a malformed email, return a JSON-RPC protocol error, so the model never has to see the failure",
        "When the CRM times out, return isError true marked transient and retryable, so the agent can retry before telling the customer",
        "When the CRM times out, return an empty result list, so the agent's flow continues without needing an error branch"
      ],
      "answer": [
        1,
        3
      ],
      "explanation": "An access failure (timeout) and a valid empty result mean different things and need different recovery: the first may be retried, the second means the lookup worked and the agent should ask for a different identifier. Returning each honestly, with retryability metadata on the error, prevents both wasted retries and false 'no account' answers.\n\nA is incorrect: A query that ran and found nothing is a valid result; retrying it wastes calls and delays asking for another identifier.\n\nC is incorrect: Input validation problems should come back as tool execution errors so the model can correct the argument and retry.\n\nE is incorrect: This makes a failed lookup look like 'no such customer', so the agent may wrongly tell a real customer they have no account.",
      "sources": [
        "https://modelcontextprotocol.io/specification/latest/server/tools"
      ]
    },
    {
      "id": "architect-foundations-codedevloper-2-21",
      "scenario": "Customer Support Resolution Agent",
      "domain": 5,
      "stem": "A Fernvale Mobile customer opens a chat with: 'I just want to speak to a person, please.' Their underlying request is a simple billing address change that the agent could complete in seconds.\n\nHow should the agent respond?",
      "options": [
        "Check the customer's sentiment score and hand off only if it shows strong frustration rather than a mild preference",
        "Hand off to a person straight away with a structured summary, without first trying to resolve the address change",
        "Make the address change first, since it takes seconds, then offer a human if the customer still wants to speak to one",
        "Acknowledge the request, explain that the agent can do it faster, and escalate only if the customer asks a second time"
      ],
      "answer": 1,
      "explanation": "An explicit request for a human is an escalation trigger in its own right and should be honoured immediately, with a handoff summary so the person does not start from scratch. Offering to resolve first is appropriate when a customer is frustrated but has not asked for a human.\n\nA is incorrect: Sentiment is an unreliable escalation proxy, and the customer's explicit request already settles the question.\n\nC is incorrect: This overrides an explicit request; customers who ask for a person should not be made to go through the agent first.\n\nD is incorrect: Offering to help first suits a frustrated customer who has not asked for a person; an explicit request should be honoured at once.",
      "sources": [
        "https://www.anthropic.com/engineering/building-effective-agents"
      ]
    },
    {
      "id": "architect-foundations-codedevloper-2-22",
      "scenario": "Multi-Agent Research System",
      "domain": 1,
      "stem": "Ashgrove Research's coordinator spawns a synthesis subagent with the prompt 'Synthesise the findings from the analysis we just did into a cited summary.' The summary that comes back is generic and cites none of the twelve documents the analysis subagent processed earlier in the run.\n\nWhat is the most effective fix?",
      "options": [
        "Set the synthesis subagent's model to 'inherit', so it shares the coordinator's context and sees the earlier analysis",
        "Move the synthesis instructions into the coordinator's system prompt, so the subagent picks them up when it is spawned",
        "Pass the analysis and search findings, with their source metadata, in the prompt used to spawn the synthesis subagent",
        "Give the synthesis subagent web-search tools, so it can find the sources again when the earlier findings are missing"
      ],
      "answer": 2,
      "explanation": "A (non-fork) subagent starts with a fresh context: its own system prompt plus the prompt string the parent passes when spawning it. It does not see the parent's conversation history or earlier tool results, so 'the analysis we just did' refers to nothing. The coordinator must pass the findings, ideally structured with source URLs and document names, directly in that prompt.\n\nA is incorrect: The model setting only chooses which model runs; it does not give the subagent the parent's conversation history.\n\nB is incorrect: Subagents do not receive the parent's system prompt, and instructions are not the missing piece; the findings are.\n\nD is incorrect: This repeats work, may find different sources, and gives the synthesis role tools outside its specialisation.",
      "sources": [
        "https://code.claude.com/docs/en/agent-sdk/subagents"
      ]
    },
    {
      "id": "architect-foundations-codedevloper-2-23",
      "scenario": "Multi-Agent Research System",
      "domain": 1,
      "stem": "The Meridian Public Health Observatory's research coordinator sends every query through web search, document analysis, synthesis and report subagents. Many queries are simple, such as 'Which year does our stored regional survey cover?', and the answer is already in one indexed document. Cost per query is three times the budget.\n\nWhat change best reduces cost without weakening complex research?",
      "options": [
        "Keep the full pipeline for every query but move each subagent to the cheapest model tier, so simple questions cost less",
        "Merge the four subagents into one generalist agent with every tool, so simple questions finish inside a single context",
        "Put a keyword router in front of the coordinator that sends questions containing 'year' or 'who' down a cheap single-call answer path",
        "Have the coordinator judge what each query needs and invoke only those subagents, with descriptions that say when each one applies"
      ],
      "answer": 3,
      "explanation": "A coordinator should analyse each request and decide which subagents to invoke, rather than always running the whole pipeline. Clear subagent descriptions help it match tasks to agents. Simple lookups then use one subagent (or none), while complex questions still get the full decomposition.\n\nA is incorrect: This still pays for four agents on trivial questions and degrades the quality of the complex research that needs stronger models.\n\nB is incorrect: Collapsing roles removes the context isolation and specialised tool sets that keep complex research reliable.\n\nC is incorrect: Keyword routing misclassifies easily and bypasses the coordinator's judgement about what a question actually needs.",
      "sources": [
        "https://www.anthropic.com/engineering/multi-agent-research-system",
        "https://code.claude.com/docs/en/agent-sdk/subagents"
      ]
    },
    {
      "id": "architect-foundations-codedevloper-2-24",
      "scenario": "Multi-Agent Research System",
      "domain": 1,
      "stem": "Halvard Policy Institute's clients send a written scope checklist with each research request, for example costs, staffing impact, legal constraints and international comparisons. The coordinator fans the work out and passes subagent results to synthesis. A client audit finds that about a third of briefings silently omit one checklist item, usually one where a subagent came back with nothing useful.\n\nWhich TWO changes address the root cause? (Choose 2.)",
      "options": [
        "Have the coordinator check results against the checklist before synthesis and re-delegate any item with no findings",
        "Raise every subagent's turn limit, so each one is more likely to find at least something for every checklist item",
        "Ask the synthesis agent for a longer report, so that each section of the client's checklist has more room in the text",
        "Have the briefing mark each checklist item as covered, partial or not found, so gaps are stated, not dropped",
        "Let subagents message one another directly to divide up the checklist items among themselves without the coordinator"
      ],
      "answer": [
        0,
        3
      ],
      "explanation": "The coordinator holds the client's checklist, so it is the place to evaluate coverage: comparing returned results with each item before synthesis and re-delegating targeted work for empty items catches the gap early. Where a gap remains after a retry, the briefing should state it explicitly per item rather than leave it out, so the client sees what was not found instead of an incomplete report that looks complete.\n\nB is incorrect: More turns do not make anyone check coverage; an item can still come back empty and be dropped without notice.\n\nC is incorrect: Length does not create findings. An item with no results still has nothing to say, and the omission stays silent.\n\nE is incorrect: Peer-to-peer coordination bypasses the hub that holds the checklist and weakens observability, so no one owns the coverage check.",
      "sources": [
        "https://www.anthropic.com/engineering/multi-agent-research-system"
      ]
    },
    {
      "id": "architect-foundations-codedevloper-2-25",
      "scenario": "Multi-Agent Research System",
      "domain": 2,
      "stem": "Orrin Analytics' research system has one generic analyze_document tool that is used to extract figures, summarise sections and check whether a source supports a claim. Its output shape varies with how the model phrases the request, and the synthesis step often cannot tell which kind of result it received.\n\nWhat should the team do?",
      "options": [
        "Keep one tool and add a free-text 'mode' string, with no output schema, that the model fills in itself",
        "Split it into tools for extracting data points, summarising content and checking a claim against a source, each with an output schema",
        "Keep one tool and lengthen its description with a paragraph covering each of the three uses and the output shape that each one returns",
        "Keep one tool and have the synthesis agent post-process its output with patterns that guess which task was run"
      ],
      "answer": 1,
      "explanation": "Splitting a generic tool into purpose-specific tools gives each a clear purpose and a defined input/output contract. Selection gets easier, and downstream agents receive predictable, typed results they can rely on. Consolidating into one tool with an enum action parameter can also work, but the distractor's free-text mode and missing output contract keep results unpredictable; separate tools with defined output schemas give the synthesis step typed results.\n\nA is incorrect: A free-text mode recreates the ambiguity inside an argument, and with no output schema the result shape still varies from call to call.\n\nC is incorrect: Better text helps selection, but one tool still returns differently shaped results that downstream steps must guess at.\n\nD is incorrect: Guessing after the fact is brittle and pushes a tool-design problem onto every consumer.",
      "sources": [
        "https://www.anthropic.com/engineering/writing-tools-for-agents"
      ]
    },
    {
      "id": "architect-foundations-codedevloper-2-26",
      "scenario": "Multi-Agent Research System",
      "domain": 1,
      "stem": "Linwood Capital's document-analysis subagent receives forty quarterly filings, about 300 pages in total, in one request and is asked to extract key metrics and flag inconsistencies between filings. Reviewers find missed per-filing details and missed cross-filing contradictions.\n\nHow should the task be decomposed?",
      "options": [
        "Send all forty filings in one request with a longer instruction that lists every field and every comparison to be made",
        "Analyse each filing in its own pass with a fixed checklist, then run a separate pass comparing the per-filing results",
        "Split the filings into four batches of ten and join the four batch summaries by concatenation at the end of the run",
        "Analyse only the twelve most-cited filings in depth and sample the rest, because those filings drive most conclusions"
      ],
      "answer": 1,
      "explanation": "Large multi-document reviews benefit from a local pass per document (focused attention, consistent checklist) followed by a separate integration pass over the structured per-document results to find cross-document issues. That avoids attention dilution while still catching contradictions between documents.\n\nA is incorrect: More instructions do not fix attention spread across 300 pages; the same details and comparisons will still be missed.\n\nC is incorrect: Batching helps local detail, but concatenating summaries never compares filings across batches, so cross-filing contradictions are lost.\n\nD is incorrect: Sampling leaves most filings unexamined and cannot find inconsistencies involving the ones that were skipped.",
      "sources": [
        "https://www.anthropic.com/engineering/building-effective-agents"
      ]
    },
    {
      "id": "architect-foundations-codedevloper-2-27",
      "scenario": "Multi-Agent Research System",
      "domain": 5,
      "stem": "Ashgrove Research's subagents return polished prose summaries. By the time the synthesis and report steps finish, many statements in the final report carry no citation, and some citations point to the wrong source.\n\nWhich TWO changes best preserve provenance through the pipeline? (Choose 2.)",
      "options": [
        "Have the synthesis agent cite the subagent that supplied each claim, since that subagent's logs show where it came from",
        "Keep prose summaries but list every source consulted in a bibliography at the end of the final report",
        "Require synthesis to keep those claim-source links when merging, combining sources when several subagents report the same claim",
        "Have subagents return each claim with its source URL, a supporting excerpt and the publication date, as structured records",
        "Have the report agent add citations at the end by searching the web for pages that appear to support each sentence of the draft"
      ],
      "answer": [
        2,
        3
      ],
      "explanation": "Attribution is lost when findings are compressed into prose without claim-to-source mappings. Structured claim records (claim, URL or document, excerpt, date) from subagents, preserved and merged through synthesis, keep every statement traceable to the evidence behind it.\n\nA is incorrect: An internal agent name is not a source; readers need the original document, and logs are not part of the report.\n\nB is incorrect: A bibliography does not show which source supports which claim, so readers cannot check individual statements.\n\nE is incorrect: Retrofitting citations may attach sources that were never consulted and do not support the claim as stated.",
      "sources": [
        "https://platform.claude.com/docs/en/build-with-claude/citations",
        "https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations"
      ]
    },
    {
      "id": "architect-foundations-codedevloper-2-28",
      "scenario": "Multi-Agent Research System",
      "domain": 1,
      "stem": "In Brackenfield Insights' research system, the document-analysis subagent sends its findings straight to the report subagent, and the report subagent asks the web-search subagent for extra sources directly. When a hand-off fails, the coordinator never learns of it, and engineers cannot trace which findings reached the report.\n\nWhat should the architect change?",
      "options": [
        "Route every hand-off through the coordinator, which receives each result, handles failures and decides what to pass on next",
        "Add a shared message bus that every subagent writes to and reads from, so hand-offs stay direct but leave a trace",
        "Keep the direct calls between subagents but require each one to append its outgoing payload to a central log file for later audit",
        "Merge document analysis and report writing into one subagent, so the particular hand-off that loses errors disappears"
      ],
      "answer": 0,
      "explanation": "A hub-and-spoke design makes the coordinator the only route between subagents. That gives one place for observability, consistent error handling and controlled information flow, and it lets the coordinator decide what each subagent receives.\n\nB is incorrect: A bus adds logging but still lets subagents act on each other's output with no single place handling errors or deciding routing.\n\nC is incorrect: After-the-fact logs help forensics but do not let anything react to failures or control what information flows where.\n\nD is incorrect: This removes one failure point but leaves the other direct links and loses the separation between analysis and writing.",
      "sources": [
        "https://www.anthropic.com/engineering/multi-agent-research-system",
        "https://www.anthropic.com/engineering/building-effective-agents"
      ]
    },
    {
      "id": "architect-foundations-codedevloper-2-29",
      "scenario": "Multi-Agent Research System",
      "domain": 1,
      "stem": "Orrin Analytics runs its research coordinator with the Agent SDK's query() function. An engineer proposes ending the run when the coordinator writes 'REPORT COMPLETE' in its text, so the service can return quickly. Runs sometimes stop because of the configured turn or spend limits.\n\nHow should the service decide that a run has ended and whether it succeeded?",
      "options": [
        "Treat the run as ended when the SDK yields the ResultMessage, and branch on its subtype to tell success from a turn or budget limit",
        "Set maxTurns to ten and treat reaching that limit as completion, since a cited report rarely needs more than ten tool-use turns to finish",
        "Watch the output directory and treat the run as complete once a report file appears, then cancel the query to save tokens",
        "Tell the coordinator to finish with 'REPORT COMPLETE', and stop reading the stream as soon as that phrase appears in its text"
      ],
      "answer": 0,
      "explanation": "In the Agent SDK the loop runs until Claude produces a response with no tool calls, then the SDK yields a ResultMessage. Its subtype says whether the run succeeded or stopped on error_max_turns, error_max_budget_usd or an execution error, and it carries cost and session_id for resumption. Text markers, iteration counts and side effects are unreliable proxies for that signal.\n\nB is incorrect: Hitting maxTurns ends the run with an error_max_turns result; it signals an unfinished task, not a completed one.\n\nC is incorrect: A file can appear before the agent has finished revising it, and cancelling loses the final result, its status and the session ID needed to resume.\n\nD is incorrect: Parsing natural-language markers is fragile, and stopping early discards the ResultMessage with its subtype, cost and session ID.",
      "sources": [
        "https://code.claude.com/docs/en/agent-sdk/agent-loop"
      ]
    },
    {
      "id": "architect-foundations-codedevloper-2-30",
      "scenario": "Multi-Agent Research System",
      "domain": 1,
      "stem": "Orrin Analytics is defining AgentDefinition entries for its document-analysis, web-search and synthesis subagents. Shared citation rules apply to all three, and the document-analysis subagent must never reach the web.\n\nWhich TWO configuration choices are correct? (Choose 2.)",
      "options": [
        "Give the document-analysis subagent a tools list with only its document tools; tools left out are simply not in its session",
        "Omit the tools field on the synthesis subagent to make it read-only, because a subagent with no tools listed gets none",
        "Rely on subagents inheriting the coordinator's system prompt, so the shared citation rules only need to be written once there",
        "Put the current research brief in each subagent's prompt field, so every run automatically receives the user's latest query",
        "Write each subagent's description to say when to use it, because the coordinator matches tasks to subagents using those descriptions"
      ],
      "answer": [
        0,
        4
      ],
      "explanation": "AgentDefinition's description tells the coordinator when to delegate to that subagent, and the tools list restricts what it can do: a tool not listed is not in its session at all. Omitting tools gives broad access, the prompt field is a fixed system prompt rather than a per-task brief, and the parent's system prompt is not inherited.\n\nB is incorrect: Omitting tools gives the subagent every tool available to subagents; restriction requires an explicit list.\n\nC is incorrect: Subagents do not receive the parent's system prompt, so the citation rules must be in each subagent's own prompt or another loaded source.\n\nD is incorrect: The prompt field is the subagent's standing system prompt; per-task details are passed in the prompt string when it is spawned.",
      "sources": [
        "https://code.claude.com/docs/en/agent-sdk/subagents"
      ]
    },
    {
      "id": "architect-foundations-codedevloper-2-31",
      "scenario": "Multi-Agent Research System",
      "domain": 2,
      "stem": "Ashgrove Research's document-store MCP server exposes load_filings, which takes a filing_date. The analysis subagent sometimes sends '14/03/2026' instead of the required YYYY-MM-DD format.\n\nHow should the server respond to this input?",
      "options": [
        "Silently convert the date to the nearest valid value and return the filings, noting nothing about the change",
        "Return a JSON-RPC invalid-params error, since protocol errors are the intended channel for any problem with a tool call's arguments",
        "Return a tool result with isError true that names the bad field and the expected date format, so the model can fix it and retry",
        "Return an empty filing list with isError false, so the coordinator treats the request as a query with no matches"
      ],
      "answer": 2,
      "explanation": "The MCP specification separates protocol errors (unknown tool, request that does not match the call schema, server errors) from tool execution errors (API failures, input validation errors such as a wrongly formatted date, business logic errors). Tool execution errors are returned with isError true and actionable text so the model can self-correct.\n\nA is incorrect: Silent coercion can return the wrong filings while the agent believes it got exactly what it asked for.\n\nB is incorrect: The specification reserves protocol errors for unknown tools and malformed requests; argument validation failures belong in tool results.\n\nD is incorrect: This disguises a bad request as a valid empty result and misleads the coordinator about the evidence.",
      "sources": [
        "https://modelcontextprotocol.io/specification/latest/server/tools"
      ]
    },
    {
      "id": "architect-foundations-codedevloper-2-32",
      "scenario": "Structured Data Extraction",
      "domain": 5,
      "stem": "Orchid Freight auto-approves customs declarations when the extractor's field-level confidence is high, and sends the rest to a small review team. It wants to keep measuring the error rate of auto-approved records and to notice new kinds of error early.\n\nWhich two practices should it adopt? (Select 2)",
      "options": [
        "Audit the first 100 records processed each day, as a simple and consistent sample of the day's extraction traffic",
        "Audit only low-confidence records, since high-confidence records are by design the ones least likely to be wrong",
        "Audit a stratified random sample of high-confidence records across document types and fields on an ongoing basis",
        "Calibrate the confidence thresholds against a labelled validation set, and recalibrate as the document mix changes",
        "Use 0.9 as the auto-approval threshold for every field, since it is a widely used default in extraction systems"
      ],
      "answer": [
        2,
        3
      ],
      "explanation": "Stratified random sampling of high-confidence output measures the real error rate of auto-approved records and surfaces new error patterns across segments. Confidence scores are only useful for routing when thresholds are calibrated against labelled data and kept current.\n\nA is incorrect: The first records of each day are not representative of document types or later traffic, so the sample is biased.\n\nB is incorrect: Low-confidence records already get review; auditing only them never measures errors in what is auto-approved.\n\nE is incorrect: An uncalibrated default threshold may be far too lenient or strict for particular fields.",
      "sources": [
        "https://platform.claude.com/docs/en/test-and-evaluate/develop-tests"
      ]
    },
    {
      "id": "architect-foundations-codedevloper-2-33",
      "scenario": "Structured Data Extraction",
      "domain": 4,
      "stem": "Tidewater Insurance extracts policy data with structured outputs. The schema marks `policy_end_date` as a required string. Auditors find that open-ended rolling policies, which have no end date, come back with plausible but invented dates such as the first anniversary of the start date.\n\nWhat is the best schema change?",
      "options": [
        "Keep the field required and add a prompt rule that rolling policies should use the end date 9999-12-31",
        "Make `policy_end_date` nullable, and instruct the model to return null when the document gives no end date",
        "Remove `policy_end_date` from the schema and compute it later in code from the start date and policy type",
        "Keep the field required but add a `format: date` constraint so that any value returned must at least be a valid date"
      ],
      "answer": 1,
      "explanation": "Required fields pressure the model to produce a value even when the source has none. Making the field nullable and stating when to use null gives the model an honest option, which prevents fabrication while keeping the field for policies that do have an end date.\n\nA is incorrect: A sentinel date is easy to mistake for real data downstream, and it hides missing information in a date field.\n\nC is incorrect: Fixed-term policies state their end dates; deriving them in code ignores the document and can be wrong.\n\nD is incorrect: A date format constraint still requires a value, so invented dates remain valid output.",
      "sources": [
        "https://platform.claude.com/docs/en/build-with-claude/structured-outputs"
      ]
    },
    {
      "id": "architect-foundations-codedevloper-2-34",
      "scenario": "Structured Data Extraction",
      "domain": 4,
      "stem": "Cobaltline Clinical moved its lab-invoice extraction from free-text JSON to structured outputs with a strict schema. JSON parse errors dropped to zero. A manager now proposes removing the downstream checks that compare line items with the invoice total, arguing that the schema guarantees correct data.\n\nWhich statement about this proposal is accurate?",
      "options": [
        "The proposal is sound, because strict schemas stop the model from returning numbers that are inconsistent with each other",
        "Keep the checks, because the schema guarantees shape and types, not that values are correct or consistent",
        "The checks are needed only on models without strict mode, so they can be removed once the current model is in use",
        "Keep the checks only for invoices above a value threshold, since low-value invoices are rarely extracted wrongly"
      ],
      "answer": 1,
      "explanation": "Structured outputs and strict tools guarantee that output matches the schema, which removes syntax errors. They do not guarantee semantic correctness: line items can still fail to sum to the total, or values can land in the wrong field. Business-rule validation stays necessary.\n\nA is incorrect: A schema cannot express that line items must sum to a total, so inconsistent numbers remain possible.\n\nC is incorrect: Semantic errors are independent of model or strict mode; constrained decoding governs shape only.\n\nD is incorrect: Error rates are not known to depend on invoice value, and the checks are cheap compared with silent bad data.",
      "sources": [
        "https://platform.claude.com/docs/en/build-with-claude/structured-outputs"
      ]
    },
    {
      "id": "architect-foundations-codedevloper-2-35",
      "scenario": "Structured Data Extraction",
      "domain": 4,
      "stem": "Halcyon Grid extracts supply contracts. For about 8% of purchase orders, `payment_terms` fails validation three times in a row. Each of these orders says only 'terms as per Master Supply Agreement MSA-2291', and the agreement itself is not part of the input.\n\nWhich two actions are most appropriate? (Select 2)",
      "options": [
        "Route the record to fetch the referenced agreement, or to a reviewer, with the reason and the reference recorded",
        "Retry at a higher effort level, since deeper reasoning may let the model infer the most likely terms in the agreement",
        "Append the validation error to the prompt and retry up to three more times, since error feedback fixes most failures",
        "Make `payment_terms` required so that the model has to produce terms rather than returning null for these orders",
        "Classify these as information-absent failures and stop retrying them once the external reference is detected"
      ],
      "answer": [
        0,
        4
      ],
      "explanation": "Retries help with format and structural errors, but not when the information is missing from the input. Recognising that case stops wasted retries, and routing the record to obtain the referenced document, or to a person with the reason, is the only way to get correct terms.\n\nB is incorrect: More reasoning produces a better guess at most, and a guess about contract terms is not acceptable data.\n\nC is incorrect: Error feedback cannot supply terms that exist only in a document the model has not seen.\n\nD is incorrect: Requiring the field pushes the model to fabricate plausible terms, which is worse than an honest null.",
      "sources": [
        "https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations"
      ]
    },
    {
      "id": "architect-foundations-codedevloper-2-36",
      "scenario": "Structured Data Extraction",
      "domain": 5,
      "stem": "Ashgrove Wholesale extracts 60 supplier contracts separately, then sends all 60 full extraction records, each with about 45 fields, to a final step that reconciles pricing terms. The reconciliation reliably covers the first and last contracts but often omits contracts from the middle of the input.\n\nWhich two changes best improve coverage in the reconciliation step? (Select 2)",
      "options": [
        "Move the contracts with the highest annual spend into the middle of the input where attention is lowest",
        "Raise `max_tokens` on the reconciliation request so the model has room to write about every contract",
        "Sort the contracts alphabetically by supplier name so the order of the input is predictable for the model",
        "Put a summary of the key findings at the start of the input and give each contract its own labelled section",
        "Trim each extraction record to the pricing fields the reconciliation needs before combining all of them"
      ],
      "answer": [
        3,
        4
      ],
      "explanation": "Long aggregated inputs suffer from position effects, with middle sections more likely to be missed. A key-findings summary at the start and clear section headers make every contract easy to locate, and trimming records to relevant fields cuts the volume that dilutes attention.\n\nA is incorrect: Putting the most important contracts where attention is weakest would make the most costly omissions more likely.\n\nB is incorrect: The model is omitting content it was given, not running out of output space.\n\nC is incorrect: Alphabetical order does not change the length or structure that causes the middle to be missed.",
      "sources": [
        "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/long-context-tips",
        "https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents"
      ]
    },
    {
      "id": "architect-foundations-codedevloper-2-37",
      "scenario": "Structured Data Extraction",
      "domain": 4,
      "stem": "Cobaltline Clinical extracts lab invoices where the printed total sometimes does not match the line items, because of supplier errors or unprinted surcharges. In testing, the model sometimes 'fixes' the total to match the lines, and finance loses the evidence of supplier errors.\n\nWhich extraction design best supports self-correction while preserving evidence?",
      "options": [
        "Reject any invoice whose total does not match its lines and ask the supplier to send a corrected document",
        "Instruct the model to always trust the printed total and adjust line items as needed so that both agree",
        "Extract the printed total as `stated_total`, the line sum as `calculated_total`, and a `conflict_detected` flag",
        "Extract only the line items and compute the total in code, discarding the printed total entirely from the record"
      ],
      "answer": 2,
      "explanation": "Capturing both the stated and calculated totals, plus an explicit conflict flag, lets validation detect discrepancies without the model silently resolving them. Finance keeps the evidence and can route conflicts for review.\n\nA is incorrect: Many mismatches have legitimate explanations; blanket rejection delays payment and does not record the conflict.\n\nB is incorrect: Adjusting line items to fit the total fabricates data and hides real discrepancies.\n\nD is incorrect: Discarding the printed total removes exactly the evidence finance needs to detect supplier errors.",
      "sources": [
        "https://platform.claude.com/docs/en/build-with-claude/structured-outputs",
        "https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations"
      ]
    },
    {
      "id": "architect-foundations-codedevloper-2-38",
      "scenario": "Structured Data Extraction",
      "domain": 5,
      "stem": "Kestrel Robotics builds supplier risk profiles by extracting facts from filings and press releases. For one supplier, an annual report gives a headcount of 4,200 and an investor presentation gives 3,650. The current pipeline keeps whichever value it extracted last.\n\nWhich two changes best handle this? (Select 2)",
      "options": [
        "Require each extracted figure to carry its publication or data-collection date along with the source document",
        "Keep both values in the profile, each annotated with its source, and flag the conflict for the reconciliation step",
        "Keep the more recent document's value and discard the other, since newer documents supersede older ones",
        "Store the average of the two values as the supplier's headcount, since the true figure is probably between them",
        "Keep the value from the source with the higher authority and drop the other one so that the profile stays clean"
      ],
      "answer": [
        0,
        1
      ],
      "explanation": "Conflicting figures from credible sources should be preserved with attribution and flagged so a later step or person decides how to reconcile them. Recording dates matters because many apparent contradictions are just figures from different periods.\n\nC is incorrect: Newer documents can report older periods; without collection dates, recency of publication is an unreliable tiebreaker.\n\nD is incorrect: An average is a number no source reported and loses both originals.\n\nE is incorrect: Dropping a credible value hides the conflict and the evidence a reviewer needs to judge it.",
      "sources": [
        "https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations",
        "https://www.anthropic.com/engineering/multi-agent-research-system"
      ]
    },
    {
      "id": "architect-foundations-codedevloper-2-39",
      "scenario": "Structured Data Extraction",
      "domain": 4,
      "stem": "Larkspur Legal submitted a batch of 40,000 discovery documents for extraction. When it ended, 39,620 had succeeded, 310 had errored (many because the document exceeded the context limit) and 70 had expired. The team's loader currently writes results into the database by their position in the results stream.\n\nWhich two changes should the team make? (Select 2)",
      "options": [
        "Resubmit only the errored and expired `custom_id`s, chunking the oversized documents before resubmission",
        "Match every result to its document by `custom_id`, because results can come back in any order",
        "Keep position-based loading but sort the submitted requests first so that results come back sorted too",
        "Resubmit the entire batch of 40,000 so that every result comes from the same run and the same prompt",
        "Send the 380 failed documents unchanged through the synchronous API, one at a time, to get faster results"
      ],
      "answer": [
        0,
        1
      ],
      "explanation": "Batch results are returned in any order, so `custom_id` is the only reliable link back to the source document. Failures should be handled by resubmitting just those IDs, with fixes such as chunking where the cause was size, rather than reprocessing everything.\n\nC is incorrect: Sorting requests does not make results arrive in order; position-based matching stays unsafe.\n\nD is incorrect: Reprocessing 39,620 successful documents doubles cost for no benefit.\n\nE is incorrect: Oversized documents will fail again unchanged, and synchronous calls give up the batch discount.",
      "sources": [
        "https://platform.claude.com/docs/en/build-with-claude/batch-processing"
      ]
    },
    {
      "id": "architect-foundations-codedevloper-2-40",
      "scenario": "Structured Data Extraction",
      "domain": 4,
      "stem": "Orchid Freight extracts cargo quantities from shippers' free-text booking emails. Many quantities are informal, such as 'roughly half a container', 'approx 3t' or 'two pallets-ish'. The current extraction returns exact-looking numbers like 14,500 kg for 'half a container', which then drive load planning.\n\nWhich two changes best reduce these fabricated values? (Select 2)",
      "options": [
        "Add few-shot examples showing informal quantities recorded with the original wording, an approximate flag and a value only when stated",
        "Give the schema a nullable normalised value plus fields for the raw phrase and whether the quantity is approximate",
        "Add a lookup table that converts every informal phrase into kilograms using the average weight of past shipments",
        "Make the quantity field a required number, so that every booking yields a value usable by the load planner",
        "Tell the model to round informal quantities to the nearest thousand kilograms so that false precision is avoided"
      ],
      "answer": [
        0,
        1
      ],
      "explanation": "Few-shot examples are effective at reducing hallucination for informal measurements because they demonstrate exactly how to treat them. A schema that keeps the raw phrase, marks approximation and allows a null normalised value gives the model a valid place to put uncertainty instead of inventing a precise figure.\n\nC is incorrect: Average-based conversions manufacture precision from history and can be badly wrong for a specific booking.\n\nD is incorrect: A required number forces a value even when the email only implies one, which is the cause of the fabrication.\n\nE is incorrect: Rounding a guessed number still presents a guess as data, and hides that the source was informal.",
      "sources": [
        "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/multishot-prompting",
        "https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations"
      ]
    },
    {
      "id": "architect-foundations-codedevloper-2-41",
      "scenario": "Developer Productivity with Claude",
      "domain": 1,
      "stem": "Kestrel Payments' boilerplate-generator agent writes scaffolding files. The team wants every Write to land under ./generated/, and wants every MCP tool call logged to an audit service without slowing the agent.\n\nWhich TWO hook designs are correct? (Choose 2.)",
      "options": [
        "A PostToolUse hook on Write returns updatedInput, which moves the file into ./generated/ after it has been written",
        "An audit hook with matcher ^mcp__ returns an async output, so the agent continues without waiting for the logging call",
        "A PreToolUse hook on Write returns updatedInput with the rewritten file_path, with an allow decision or normal permission checks",
        "The audit hook returns a systemMessage for each call, because that field is how hooks give Claude context",
        "When PreToolUse hooks disagree the first registered decision wins, so register the audit hook after the others"
      ],
      "answer": [
        1,
        2
      ],
      "explanation": "PreToolUse can modify a tool's input through updatedInput before execution, either auto-approved with allow or passed through normal permission evaluation. Hooks used only for side effects such as logging can return async output so the agent does not wait for them.\n\nA is incorrect: updatedInput applies to PreToolUse, before the call runs. A PostToolUse hook cannot change where a file was already written.\n\nD is incorrect: systemMessage is shown to the user, not the model. additionalContext is the field that passes context to Claude.\n\nE is incorrect: Matching hooks run in parallel and the most restrictive decision applies (deny before defer, ask and allow). Registration order does not decide it.",
      "sources": [
        "https://code.claude.com/docs/en/agent-sdk/hooks"
      ]
    },
    {
      "id": "architect-foundations-codedevloper-2-42",
      "scenario": "Developer Productivity with Claude",
      "domain": 2,
      "stem": "Silvergate Utilities' data-explorer agent connects to an MCP server for a warehouse with about 400 tables. Before answering most questions, the agent makes dozens of list_tables and describe_table calls just to find out what data exists.\n\nWhich change most directly reduces these exploratory calls?",
      "options": [
        "Add a PostToolUse hook that caches describe_table results so that repeated calls return immediately",
        "Paste the definitions of all 400 tables into the system prompt so the agent never needs to discover them",
        "Have the server expose its schema catalog as MCP resources so the agent can see what data is available",
        "Raise MAX_MCP_OUTPUT_TOKENS so that list_tables can return every table definition in a single call"
      ],
      "answer": 2,
      "explanation": "MCP resources let a server expose content catalogs, such as schemas, that the client can list and read. This gives the agent visibility into the available data without probing through repeated tool calls.\n\nA is incorrect: Caching speeds up repeated calls, but the agent still makes the same exploratory calls to learn what exists.\n\nB is incorrect: Loading every definition up front spends a large share of context on every request, including those that touch two tables.\n\nD is incorrect: A larger output limit allows bigger responses but still relies on exploratory tool calls, and it adds bulk to the context.",
      "sources": [
        "https://code.claude.com/docs/en/mcp"
      ]
    },
    {
      "id": "architect-foundations-codedevloper-2-43",
      "scenario": "Developer Productivity with Claude",
      "domain": 2,
      "stem": "An engineer at Pinecrest Freight asks the codebase assistant (Read, Write, Edit, Bash, Grep and Glob enabled) to list every place that calls computeLateFee( so she can judge the impact of a signature change.\n\nWhich tool is the best first choice?",
      "options": [
        "Write, saving a list of likely callers to review",
        "Read, opening every file under billing/ one by one",
        "Glob, with the pattern **/*computeLateFee*",
        "Grep, searching file contents for computeLateFee\\("
      ],
      "answer": 3,
      "explanation": "Finding call sites is a content search, which is what Grep does. Content mode returns the matching lines with file paths and line numbers. Because Grep uses ripgrep regex syntax, the parenthesis is escaped.\n\nA is incorrect: Writing a guessed list produces no evidence. The callers have to be found in the code.\n\nB is incorrect: Reading files one by one is slow and spends context, and callers outside billing/ would be missed.\n\nC is incorrect: Glob matches file names, not file contents. Callers live in files with unrelated names.",
      "sources": [
        "https://code.claude.com/docs/en/tools-reference"
      ]
    },
    {
      "id": "architect-foundations-codedevloper-2-44",
      "scenario": "Developer Productivity with Claude",
      "domain": 1,
      "stem": "An exploration agent at Fernhill Education needs four independent analyses of a legacy repository: HTTP endpoints, database access, feature flags and scheduled jobs. Today the coordinator spawns one subagent, waits, then spawns the next. The subagents also follow rigid step lists and fail when a directory layout is unusual.\n\nWhich TWO changes improve this design? (Choose 2.)",
      "options": [
        "Give each subagent the goal and what a complete answer must contain, instead of a fixed step list",
        "Merge the four analyses into one general-purpose subagent with a combined checklist to cut overhead",
        "Emit all four Agent tool calls in a single coordinator response so the subagents run concurrently",
        "Fork the coordinator's conversation into each subagent so that every one can watch the others' progress",
        "Specify exact search commands and directory order in each prompt so that the results are deterministic"
      ],
      "answer": [
        0,
        2
      ],
      "explanation": "Independent subtasks should be launched together, as multiple Agent calls in one response, so they run in parallel. Prompts that state goals and quality criteria let each subagent adapt to the repository's real layout.\n\nB is incorrect: One combined subagent loses both parallelism and context isolation, and its context fills with four unrelated investigations.\n\nD is incorrect: A fork copies the conversation at that moment. It does not give live visibility into sibling subagents, and it adds context each analysis does not need.\n\nE is incorrect: More rigid procedures make the layout-sensitivity problem worse rather than better.",
      "sources": [
        "https://code.claude.com/docs/en/agent-sdk/subagents",
        "https://code.claude.com/docs/en/sub-agents"
      ]
    },
    {
      "id": "architect-foundations-codedevloper-2-45",
      "scenario": "Developer Productivity with Claude",
      "domain": 2,
      "stem": "An Agent SDK tool at Orchard Analytics has Read, Write, Edit, Bash, Grep and Glob enabled. An engineer asks it to find every Gherkin file in the repository; they are all named *.feature.yaml and spread across many directories.\n\nWhich tool should the agent use first?",
      "options": [
        "Grep, searching file contents for the word Feature",
        "Bash, running ls -R and reading through the listing",
        "Glob, with the pattern **/*.feature.yaml",
        "Read, pointed at the repository root directory"
      ],
      "answer": 2,
      "explanation": "Glob finds files by name pattern, and ** matches at any depth. That is exactly a search by naming convention.\n\nA is incorrect: Grep searches inside files. It would match unrelated files that contain the word and could miss feature files that do not.\n\nB is incorrect: A recursive listing returns a large volume of irrelevant output that the agent must then filter.\n\nD is incorrect: Read reads files, not directories, so it cannot list the repository.",
      "sources": [
        "https://code.claude.com/docs/en/tools-reference"
      ]
    },
    {
      "id": "architect-foundations-codedevloper-2-46",
      "scenario": "Developer Productivity with Claude",
      "domain": 2,
      "stem": "Tallis Travel's engineering agent has a code-search MCP tool, search_symbols, that resolves symbols across 30 repositories using a semantic index. Its description reads only 'Searches code.' The agent almost always uses Grep in the local checkout instead and misses cross-repository callers.\n\nWhat is the most effective first fix?",
      "options": [
        "Expand the MCP tool's description to explain cross-repo coverage, inputs, outputs and when to prefer it",
        "Remove Grep from the agent's tools so that the MCP search tool is the only search option left to use",
        "Rename the MCP tool to grep_all_repos so that its name looks like a more capable version of Grep",
        "Add a system-prompt line telling the agent to use the MCP tools whenever it would otherwise search code"
      ],
      "answer": 0,
      "explanation": "Tool descriptions are the main signal Claude uses to choose between tools. A two-word description cannot compete with a familiar built-in. Stating the tool's unique coverage, its inputs and outputs, and when to choose it over Grep fixes the selection problem at its source.\n\nB is incorrect: Grep is still the right tool for literal text in the local checkout. Removing it trades one blind spot for another.\n\nC is incorrect: A new name alone gives little information about capabilities and may suggest the tool behaves like Grep.\n\nD is incorrect: A blanket instruction pushes all searches to the MCP tool, including the local literal searches that Grep handles better.",
      "sources": [
        "https://code.claude.com/docs/en/mcp",
        "https://www.anthropic.com/engineering/writing-tools-for-agents"
      ]
    },
    {
      "id": "architect-foundations-codedevloper-2-47",
      "scenario": "Developer Productivity with Claude",
      "domain": 5,
      "stem": "Ashgrove Pharma's Agent SDK explorer maps 14 services using one subagent per service. Halfway through a run the process crashed. Restarting began from zero, and the coordinator's context had already been close to full before the crash.\n\nWhich TWO design changes best address recovery and context pressure? (Choose 2.)",
      "options": [
        "On restart, resume the crashed session's ID and ask the coordinator to work out where it left off from history",
        "Have each subagent write its findings to a known per-service state file, with a manifest tracking which services are done",
        "Return every subagent's full exploration transcript to the coordinator so that nothing is lost if a crash recurs",
        "On restart, have the coordinator load the manifest and pass the relevant summaries into new subagents' prompts",
        "Raise maxTurns on every subagent so each service is mapped in one longer run that is less likely to stop early"
      ],
      "answer": [
        1,
        3
      ],
      "explanation": "Structured state exports to a known location, tracked by a manifest, let the coordinator see what is done after a crash. Loading the manifest and injecting only the needed summaries into new subagent prompts recovers progress without refilling the coordinator's context.\n\nA is incorrect: Resuming relies on a transcript that may end mid-operation and brings the near-full context straight back.\n\nC is incorrect: Full transcripts in the coordinator are what crowd its context. Summaries and state files are the point of delegation.\n\nE is incorrect: Longer runs do not prevent process crashes and make each lost run more expensive.",
      "sources": [
        "https://code.claude.com/docs/en/agent-sdk/subagents",
        "https://code.claude.com/docs/en/agent-sdk/sessions"
      ]
    },
    {
      "id": "architect-foundations-codedevloper-2-48",
      "scenario": "Developer Productivity with Claude",
      "domain": 2,
      "stem": "A new engineer at Juniper Rail asks the onboarding agent (Read, Grep, Glob and Bash available) to explain how a ticket-refund request travels through an unfamiliar 1,800-file service.\n\nWhich exploration strategy should the agent follow?",
      "options": [
        "Read every file in the service first, so that its explanation rests on complete knowledge of the code",
        "Glob all source files and infer the request flow from the directory names and the file names alone",
        "Grep for the refund route registration, Read that handler, then follow its imports step by step",
        "Ask the engineer to point out the relevant files first, since the agent cannot rank them on its own"
      ],
      "answer": 2,
      "explanation": "Incremental exploration scales. Use Grep to find an entry point, Read it, then follow imports and calls only as far as the flow requires. This builds an accurate picture without filling the context.\n\nA is incorrect: Reading 1,800 files up front exhausts context and buries the relevant path among unrelated code.\n\nB is incorrect: Names suggest structure but do not show the actual call flow, so the explanation would be guesswork.\n\nD is incorrect: The agent's search tools exist precisely to locate entry points. Handing that back to a newcomer defeats the purpose.",
      "sources": [
        "https://code.claude.com/docs/en/tools-reference",
        "https://www.anthropic.com/engineering/claude-code-best-practices"
      ]
    },
    {
      "id": "architect-foundations-codedevloper-2-49",
      "scenario": "Claude Code for Continuous Integration",
      "domain": 3,
      "stem": "Saltmarsh Payments added `--bare` to its `claude -p` review step so runs behave the same on every runner. Since the change, reviews no longer enforce the rules in the repository's root CLAUDE.md, such as 'monetary amounts must use Decimal, never float'. Nothing else in the job changed.\n\nWhat explains the change, and what is the best fix?",
      "options": [
        "Bare mode removes the file read tool, so Claude cannot open CLAUDE.md; add `--allowedTools \"Read\"` to restore access to the file",
        "Bare mode skips CLAUDE.md discovery, so pass the review rules explicitly, for example with `--append-system-prompt-file`",
        "CLAUDE.md is only read in interactive sessions, so move the review rules into `.claude/settings.json` where print mode reads them",
        "Bare mode switches to a smaller default model that follows instructions less closely, so pin a larger model with `--model`"
      ],
      "answer": 1,
      "explanation": "`--bare` skips auto-discovery of hooks, skills, plugins, MCP servers, auto memory and CLAUDE.md, which is what makes runs reproducible. Context the job needs must then be passed explicitly, for example with `--append-system-prompt-file` pointing at a committed rules file. Without `--bare`, `claude -p` does load CLAUDE.md as an interactive session would.\n\nA is incorrect: In bare mode Claude still has the Bash, file read and file edit tools; the rules are missing because CLAUDE.md is not auto-loaded, not because files cannot be read.\n\nC is incorrect: Print mode without `--bare` does load CLAUDE.md, and settings.json holds configuration such as permissions, not review instructions.\n\nD is incorrect: The documented effect of bare mode is on what is discovered and loaded, not on model selection, so pinning a model leaves the rules missing.",
      "sources": [
        "https://code.claude.com/docs/en/headless",
        "https://code.claude.com/docs/en/cli-reference"
      ]
    },
    {
      "id": "architect-foundations-codedevloper-2-50",
      "scenario": "Claude Code for Continuous Integration",
      "domain": 3,
      "stem": "Larkspur Legal added `anthropics/claude-code-action@v1` to a workflow triggered on pull_request events. The workflow passes a plain-text `prompt` input asking Claude to run `npm ls --all` and flag dependencies with disallowed licences. Every run finishes with Claude explaining that it was not able to run the command.\n\nWhat is the most likely cause?",
      "options": [
        "With a plain-text prompt, Claude has no shell access until the needed tools are granted with `--allowedTools` in `claude_args`",
        "The action only responds to @claude mentions in comments, so a `prompt` input on a pull_request event is ignored",
        "Shell access needs a Claude subscription token, so the workflow must use `claude_code_oauth_token` instead of an API key",
        "The checkout step must run after the action, because the action resets the working directory when it starts up"
      ],
      "answer": 0,
      "explanation": "With a `prompt` input the action runs in automation mode on any event. For a plain-text prompt, Claude has no shell or GitHub API access until the workflow grants the tools it needs, through `--allowedTools` in `claude_args` or a `permissions.allow` rule in the `settings` input. Adding a scoped rule such as `Bash(npm ls *)` fixes the run.\n\nB is incorrect: Interactive @claude mode applies when no `prompt` is given; with a prompt, the action runs automatically on the configured event.\n\nC is incorrect: Both authentication methods are supported, and the choice of credential does not control which tools Claude may use.\n\nD is incorrect: Checkout has to happen before the action so the code is present; moving it after would make things worse, not fix tool access.",
      "sources": [
        "https://code.claude.com/docs/en/github-actions"
      ]
    },
    {
      "id": "architect-foundations-codedevloper-2-51",
      "scenario": "Claude Code for Continuous Integration",
      "domain": 4,
      "stem": "Ironbark Media's reviewer posts structured findings, and developers can dismiss each one. About a quarter are dismissed. The team wants to learn systematically which code constructs cause false positives so it can fix the prompt rather than guess.\n\nWhich change gives the team the data it needs?",
      "options": [
        "Replace dismissals with a thumbs-up or thumbs-down vote, and track the overall approval rate of the bot over time",
        "Add a `detected_pattern` field to each finding and log dismissals against it, then compare dismissal rates by pattern",
        "Lower the number of findings posted per pull request until the dismissal rate drops below ten percent",
        "Ask developers to type a free-text reason whenever they dismiss a finding, and read through those reasons each month"
      ],
      "answer": 1,
      "explanation": "Recording which construct triggered each finding turns dismissals into analysable data: dismissal rates per pattern show exactly which detections are noisy. That points prompt changes at specific patterns instead of overall volume.\n\nA is incorrect: An overall approval rate says the bot is noisy but not which detections are responsible.\n\nC is incorrect: Cutting volume hides the symptom without showing which constructs cause the false positives.\n\nD is incorrect: Free-text reasons are inconsistent and patchy, so systematic analysis by construct is hard.",
      "sources": [
        "https://platform.claude.com/docs/en/test-and-evaluate/develop-tests"
      ]
    },
    {
      "id": "architect-foundations-codedevloper-2-52",
      "scenario": "Claude Code for Continuous Integration",
      "domain": 3,
      "stem": "Tidewater Insurance is hardening its `claude -p` pull-request review job. The job should only read the code and the diff and report findings. It must never edit files or run arbitrary commands, and finance wants a hard ceiling on what a single run can spend.\n\nWhich two configuration choices best meet these requirements? (Select 2)",
      "options": [
        "Pass `--allowedTools \"Bash\"` so git commands and any helper scripts run without prompting in the unattended job",
        "Set `--max-budget-usd` on the review step so the run stops once its estimated spend reaches the agreed cap",
        "Rely on a prompt line saying 'do not modify files or run commands' as the main control, since review prompts are trusted",
        "Pass `--permission-mode acceptEdits` so the job never stalls on an edit approval while it is running unattended",
        "List only the needed tools, such as `Read` and `Bash(git diff *)`, and run with `--permission-mode dontAsk` so other calls are denied"
      ],
      "answer": [
        1,
        4
      ],
      "explanation": "Scoped `--allowedTools` entries pre-approve only what the review needs, and `dontAsk` denies every call that would otherwise need approval, which suits locked-down CI. `--max-budget-usd` stops a print-mode run once estimated spend reaches the cap; it is an estimate and can be slightly exceeded, so leave headroom.\n\nA is incorrect: A bare `Bash` allow rule approves any shell command, including destructive ones, which breaks the never-run-arbitrary-commands requirement.\n\nC is incorrect: Prompt instructions guide behaviour but are not an enforcement boundary; permission settings are what actually block disallowed calls.\n\nD is incorrect: acceptEdits auto-approves file writes, which is the opposite of what a read-only review job needs.",
      "sources": [
        "https://code.claude.com/docs/en/headless",
        "https://code.claude.com/docs/en/cli-reference",
        "https://code.claude.com/docs/en/permission-modes"
      ]
    },
    {
      "id": "architect-foundations-codedevloper-2-53",
      "scenario": "Claude Code for Continuous Integration",
      "domain": 4,
      "stem": "Brackenridge Logistics' codebase wraps raw SQL in helpers named `unsafe_query_*`, but every call site validates inputs with a shared guard first. The review bot flags each of these calls as SQL injection. The team wants these false positives to stop while the bot still catches genuinely unsafe queries, including new patterns no one has listed.\n\nWhich two prompt changes best achieve this? (Select 2)",
      "options": [
        "State the criterion: flag raw SQL only when untrusted input can reach it without passing the shared guard",
        "Add examples contrasting a guarded `unsafe_query_*` call with an unguarded variant, each with a short rationale",
        "Add dozens of examples, one for each helper name in the codebase, so the model memorises every acceptable call",
        "Add a list of file paths where SQL injection findings are suppressed, covering every file that uses these helpers",
        "Instruct the model not to raise security findings on any code that calls an internal helper function"
      ],
      "answer": [
        0,
        1
      ],
      "explanation": "Two changes work together but each stands on its own. An explicit reporting criterion tells the model what actually makes a call unsafe (untrusted input reaching the query without the guard), so it can judge new patterns no one has listed. Few-shot examples that contrast a guarded call with an unguarded one, with a short rationale, show that distinction in practice. Both teach the model to reason about the guard rather than react to the helper's name.\n\nC is incorrect: Exhaustive name lists encourage pattern matching on names instead of reasoning about guards, and cost context on every run.\n\nD is incorrect: Path suppression hides every injection finding in those files, including a future call that skips the guard.\n\nE is incorrect: A blanket exemption removes coverage for exactly the helpers that execute raw SQL.",
      "sources": [
        "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/multishot-prompting"
      ]
    },
    {
      "id": "architect-foundations-codedevloper-2-54",
      "scenario": "Claude Code for Continuous Integration",
      "domain": 3,
      "stem": "Ferngrove Pharma's nightly job asks Claude Code to propose unit tests for recently changed modules. Reviewers reject most proposals: many repeat scenarios already in the test suite, others test trivial getters, and several build their own fake database instead of using the shared fixtures the team maintains.\n\nWhich two changes would most improve the generated tests? (Select 2)",
      "options": [
        "Add the sentence 'generate only high-quality tests that do not duplicate existing ones' to the start of the prompt",
        "Document the testing standards, what makes a test valuable, and the available fixtures in the project CLAUDE.md",
        "Ask for twice as many tests per run and keep only the ones that raise line coverage when the suite is executed",
        "Raise `--max-turns` so Claude has more turns to explore the repository before it writes any new tests",
        "Include the module's existing test files in the context so Claude can see which scenarios are already covered"
      ],
      "answer": [
        1,
        4
      ],
      "explanation": "Duplicate scenarios come from Claude not seeing the existing tests, so putting them in context fixes that directly. Low-value tests and home-made fakes come from missing team knowledge; CLAUDE.md is the mechanism for giving CI-invoked Claude Code persistent project context such as testing standards and fixture conventions.\n\nA is incorrect: A general quality instruction gives no information about which tests exist or which fixtures to use, so the same failures recur.\n\nC is incorrect: Coverage gain rewards tests that touch lines, not tests that check meaningful behaviour, and doubling output doubles cost and review load.\n\nD is incorrect: More turns may help exploration, but nothing tells Claude what counts as valuable or which fixtures are expected, so output quality does not reliably improve.",
      "sources": [
        "https://code.claude.com/docs/en/memory",
        "https://code.claude.com/docs/en/headless"
      ]
    },
    {
      "id": "architect-foundations-codedevloper-2-55",
      "scenario": "Claude Code for Continuous Integration",
      "domain": 4,
      "stem": "Ironbark Media reviews a 38-file refactor of its subscription billing code in a single Claude pass. The output contradicts itself: one comment says `prorate_credit` is now unused, another flags a bug in a caller of that function. Files near the end of the diff get only superficial comments.\n\nWhich review architecture best addresses these problems?",
      "options": [
        "Keep a single pass but first ask Claude to summarise the whole diff, then review all 38 files with that summary in context",
        "Split the files into random groups of ten and review each group independently, then concatenate all of the findings",
        "Run focused per-file passes for local issues, then a separate integration pass that checks data flow across files",
        "Move to a model with a larger context window so the whole diff fits comfortably in a single review pass"
      ],
      "answer": 2,
      "explanation": "Attention dilutes across a very large review, producing shallow coverage and contradictions. Per-file passes give each file focused attention, and a dedicated integration pass handles cross-file questions such as whether a function is still called, so local and cross-file findings stay consistent.\n\nA is incorrect: A summary helps orientation but the review is still one diluted pass over all files.\n\nB is incorrect: Random grouping splits related files apart and has no step that reasons about interactions across groups.\n\nD is incorrect: Fitting in the context window is not the problem; attention spread across many files is, and it persists in a larger window.",
      "sources": [
        "https://www.anthropic.com/engineering/building-effective-agents"
      ]
    },
    {
      "id": "architect-foundations-codedevloper-2-56",
      "scenario": "Claude Code for Continuous Integration",
      "domain": 3,
      "stem": "Brackenridge Logistics posts review findings with `jq '.structured_output.findings[]'` after a `claude -p --output-format json --json-schema ...` step. Most runs work, but a few each week end with a jq error about iterating over null, and the job then reports 'no findings' on the pull request. In one failing run the result text shows Claude declined part of the request.\n\nWhat is the most appropriate fix in the pipeline?",
      "options": [
        "Check that `structured_output` exists before posting, and report a missing field as a failed review instead of as zero findings",
        "Make every property in the findings schema optional so that whatever Claude returns always validates and the field is filled",
        "Raise `--max-turns` for the review step so that Claude has enough turns left to produce output that matches the schema",
        "When the field is missing, fall back to scanning the `result` text with a regular expression and post whatever findings it can recover"
      ],
      "answer": 0,
      "explanation": "When a run ends without valid structured output, for example because Claude declined, the JSON result has no `structured_output` field. Scripts should check for the field before using it. Treating its absence as success is the real defect: a pull request is told it is clean when no review happened. Surfacing it as a failed review keeps the signal honest.\n\nB is incorrect: Loosening the schema does not make the field appear when the run produced no structured output, and it weakens the guarantees the posting script relies on.\n\nC is incorrect: Nothing indicates the run hit a turn limit; the evidence points to a declined request, which more turns would not change.\n\nD is incorrect: This reintroduces the fragile text parsing the schema was meant to remove, and may post partial or garbled findings from a run that did not finish properly.",
      "sources": [
        "https://code.claude.com/docs/en/headless"
      ]
    },
    {
      "id": "architect-foundations-codedevloper-2-57",
      "scenario": "Claude Code for Continuous Integration",
      "domain": 4,
      "stem": "Saltmarsh Payments' review bot classifies findings as critical, major or minor. The same unchecked null dereference in a refund handler was rated critical on Monday and minor on Thursday. The prompt currently says 'assign an appropriate severity to each finding'.\n\nWhat change will most improve severity consistency?",
      "options": [
        "Have the model output a confidence score for each finding and derive the severity level from that score in code",
        "Run each review three times and keep the severity that appears most often across the three runs for each finding",
        "Define each severity level with explicit criteria and a concrete code example of a finding that belongs at that level",
        "Add a reminder to the prompt that severity ratings must be consistent across pull requests and over time"
      ],
      "answer": 2,
      "explanation": "Inconsistent classification comes from undefined criteria. Spelling out what makes a finding critical, major or minor, and anchoring each level with a concrete code example, gives the model a stable rubric to apply across reviews.\n\nA is incorrect: Confidence measures how sure the model is that something is a problem, not how severe the problem is, so it cannot stand in for severity.\n\nB is incorrect: Majority voting triples cost and can still be inconsistent, because the underlying rubric is unchanged.\n\nD is incorrect: Asking for consistency without saying what each level means leaves the same subjective judgment in place.",
      "sources": [
        "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices"
      ]
    },
    {
      "id": "architect-foundations-codedevloper-2-58",
      "scenario": "Claude Code for Continuous Integration",
      "domain": 4,
      "stem": "Norvale Health Records now reviews pull requests with an independent Claude instance. Precision is better, but some findings are still wrong, and the team does not want to drop real issues just to cut noise. Reviewers have six months of history showing which findings were accepted or dismissed.\n\nWhich design best routes reviewer attention?",
      "options": [
        "Have the reviewing instance post only its first five findings per pull request, ordered by the severity it assigns them",
        "Add a verification pass that rechecks each finding against the code and reports confidence, with thresholds tuned on the history",
        "Have the generating session confirm or reject each finding before posting, since it knows the intent behind the code",
        "Post every finding inline but sort them so that the ones the reviewer rated as most severe appear at the top of the thread"
      ],
      "answer": 1,
      "explanation": "A verification pass that reports confidence per finding enables routing: high-confidence findings go inline, low-confidence ones to a summary for triage. Calibrating the thresholds against labelled outcomes (accepted versus dismissed) makes the confidence values meaningful rather than raw self-assessment.\n\nA is incorrect: A fixed cap drops real issues on large pull requests and does nothing about wrong findings in the top five.\n\nC is incorrect: The generator is anchored by its own reasoning and is likely to reject valid criticism of its choices.\n\nD is incorrect: Sorting changes order but every wrong finding is still posted inline, so noise remains.",
      "sources": [
        "https://platform.claude.com/docs/en/test-and-evaluate/develop-tests",
        "https://www.anthropic.com/engineering/building-effective-agents"
      ]
    },
    {
      "id": "architect-foundations-codedevloper-2-59",
      "scenario": "Claude Code for Continuous Integration",
      "domain": 4,
      "stem": "Quillfeather Labs runs a nightly test-gap analysis with `claude -p`, letting Claude read source and test files with tools as it goes. To halve the cost, the team plans to move the job to the Message Batches API, one request per module, with results needed by the next morning.\n\nWhat must the team change for the batch version to work?",
      "options": [
        "Order the requests by module name so results come back in the same order and can be matched to modules by position",
        "Split the work into batches of one module each so every request completes within a few minutes of submission",
        "Nothing structural; batch requests run the same agentic tool loop as Claude Code, only at a lower price per token",
        "Put each module's source and existing tests in the request itself, since a batch cannot run your own file tools"
      ],
      "answer": 3,
      "explanation": "A batch request is processed as a single Messages call: it cannot pause to run your client-side tools (such as reading source files) and feed their results back to the model. Server tools such as code execution can still run inside a request, but they cannot see Quillfeather's repository, so everything the model needs, here each module's source and tests, has to be included up front. Batches cost 50% less, complete within 24 hours, and return results in any order keyed by `custom_id`.\n\nA is incorrect: Batch results can arrive in any order and must be matched by `custom_id`, never by position.\n\nB is incorrect: Batch latency is not guaranteed for small batches, and many tiny batches add overhead without solving the tool issue.\n\nC is incorrect: A batch request cannot pause to run client-side tools such as Claude Code's file reads and feed the results back, so a job that depends on them will not work unchanged.",
      "sources": [
        "https://platform.claude.com/docs/en/build-with-claude/batch-processing"
      ]
    },
    {
      "id": "architect-foundations-codedevloper-2-60",
      "scenario": "Claude Code for Continuous Integration",
      "domain": 3,
      "stem": "At Marrowstone Bank, the platform lead wrote the team's review rules (no raw SQL in handlers, every endpoint needs an audit log call) into `~/.claude/CLAUDE.md` on her laptop. Her local reviews follow the rules, but reviews from the CI job and from teammates' machines ignore them.\n\nWhat is the best fix?",
      "options": [
        "Bake a copy of her `~/.claude/CLAUDE.md` into the CI runner image so that pipeline runs pick up the same rules",
        "Move the rules into the project's CLAUDE.md and commit it, so every clone and the CI checkout load them",
        "Paste the rules into the prompt string of the CI workflow and ask teammates to paste them into their sessions",
        "Ask each teammate to add an `@import` in their own user file pointing to the path of the lead's personal file"
      ],
      "answer": 1,
      "explanation": "User-level CLAUDE.md applies only to that user on that machine and is not shared through version control. Rules the whole team and CI must follow belong in project-level memory (root CLAUDE.md or .claude/CLAUDE.md), committed with the code so every checkout gets them.\n\nA is incorrect: This covers CI only, leaves teammates without the rules, and creates a second copy that drifts from the lead's file.\n\nC is incorrect: Duplicating rules into prompts and manual pastes is error-prone and leaves no single versioned source of truth.\n\nD is incorrect: The lead's home-directory path does not exist on other machines or runners, so the import cannot resolve there.",
      "sources": [
        "https://code.claude.com/docs/en/memory"
      ]
    }
  ]
};
