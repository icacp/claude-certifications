// Claude Certified Architect – Foundations · Timo Labs mock · 60 questions
// Source: Timo Labs, https://www.timolabs.dev/mock-exams/ccar-f (unofficial practice material)
window.EXAM_DATA = {
  "id": "architect-foundations/timo",
  "name": "Timo Labs mock",
  "kind": "mock",
  "title": "Claude Certified Architect – Foundations",
  "subtitle": "Timo Labs mock · 60 questions",
  "timeLimitSec": 7200,
  "passScaled": 720,
  "note": "Unofficial CCAR-F practice by Timo Labs: 60 original questions written from the exam guide, with an explanation for every option. 15 are multiple response: the question says how many answers to select, and it scores only when every pick is right.",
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
    "name": "Timo Labs",
    "url": "https://www.timolabs.dev/mock-exams/ccar-f"
  },
  "questions": [
    {
      "id": "timo-ccar-f-1",
      "scenario": "",
      "domain": 1,
      "stem": "Northline Ferries' customer assistant is built on the Claude Messages API with a schedule lookup tool. Logs show two failures. In some conversations the application runs the first lookup Claude requests, then ends the conversation without sending the result back, and the customer sees nothing. In others, the request sent after a lookup holds only the customer's messages and Claude's text, and Claude asks again for the lookup that already ran. The tool never fails, and every response finishes normally. Which two changes fix both failures? Select two. Each change fixes a separate problem.",
      "options": [
        "End the loop when the schedule tool returns without an error, and show its result to the customer.",
        "Check `stop_reason` on each response, run the requested tools on `tool_use`, and finish on `end_turn`.",
        "Keep Claude's `tool_use` message in the history and add a `tool_result` for each call, matched by `tool_use_id`.",
        "Replace each earlier tool call and its result with a short prose summary before sending the next request.",
        "End the loop as soon as a response contains text from Claude, and show that text to the customer."
      ],
      "answer": [
        1,
        2
      ],
      "explanation": "Reasoning. The stop reason tells the application whether to run tools or finish; the preserved call and result tell Claude what has already been done. Each fixes one of the two symptoms.\n\nWhy A is incorrect. A successful lookup does not mean the customer's question is answered. Claude may need another lookup or still has to write its reply, so the loop ends too early.\n\nWhy B is correct. `tool_use` means Claude is waiting for the application to run tools, while `end_turn` means Claude ended its turn naturally. Checking this value stops the application from quitting after the first tool call. An `end_turn` response can still be empty, so the application should also check that it holds a usable reply.\n\nWhy C is correct. The next request must include the assistant's tool call and a matching user result. An unmatched call can cause a request error. Returning the result gives Claude the completed lookup to use.\n\nWhy D is incorrect. Summaries can help with old context, but replacing the latest call and result with prose removes the structured link between them that Claude needs to continue from the finished lookup.\n\nWhy E is incorrect. A response can hold text and a tool request together, so text alone does not mean Claude has finished; `stop_reason` is the signal that says whether to run tools or stop.",
      "sources": [
        "https://platform.claude.com/docs/en/agents-and-tools/tool-use/handle-tool-calls"
      ]
    },
    {
      "id": "timo-ccar-f-2",
      "scenario": "",
      "domain": 3,
      "stem": "Clearwater Utilities keeps its code-review conventions for Claude Code in one senior engineer's `~/.claude/CLAUDE.md`. A new engineer has joined, and Claude Code does not apply the conventions in her sessions; `/context all` in her session lists her own user file under Memory files and no project instruction file. The team wants every contributor to get the same conventions automatically, with changes tracked in the repository. Where should the conventions go?",
      "options": [
        "In a `.claude/CLAUDE.md` file in the repository, alongside the code it covers.",
        "In each engineer's user-level `~/.claude/CLAUDE.md` file, copied from the original.",
        "In a `CLAUDE.local.md` file at the repository root, which each engineer creates for themselves.",
        "In an `--append-system-prompt` flag that each engineer adds to a personal shell alias."
      ],
      "answer": 0,
      "explanation": "Reasoning. A project-level `.claude/CLAUDE.md` sits in the repository, so every contributor who clones it gets the same conventions and changes go through version control. The `/context all` output shows that no project instruction file loaded at startup.\n\nWhy A is correct. A project-level `.claude/CLAUDE.md` sits in the repository, so every contributor who clones it gets the same conventions and changes go through version control. The `/context all` output shows that no project instruction file loaded at startup.\n\nWhy B is incorrect. User-level files are personal. Each copy lives outside the repository and drifts as soon as someone edits one.\n\nWhy C is incorrect. `CLAUDE.local.md` is for personal project instructions and is normally git-ignored, so each engineer keeps a separate copy that is neither shared automatically nor tracked in the repository.\n\nWhy D is incorrect. A shell alias is set up separately on each machine, so the conventions are neither applied automatically for new engineers nor tracked in the repository.",
      "sources": [
        "https://code.claude.com/docs/en/memory"
      ]
    },
    {
      "id": "timo-ccar-f-3",
      "scenario": "",
      "domain": 4,
      "stem": "Rivermark Council uses Claude to review building-permit applications. The prompt says 'flag anything risky'. Last month Claude flagged the council's approved indemnity clause on 212 of 240 applications, and staff dismissed every one of those flags. It also flagged a clause that moved all site liability onto the council, and the reviewing lawyers escalated it. The lawyers agree on how they tell the two kinds of clause apart. How should the team change the prompt?",
      "options": [
        "Tell Claude to flag a clause only when it is highly confident that the clause is risky.",
        "Ask Claude to score each clause's risk from 1 to 10 and report only scores of 7 or higher.",
        "List the risk categories to report and the routine clauses to skip, with an example of each.",
        "Replace the instruction with a list of the risk types to report, such as indemnities and liability transfers."
      ],
      "answer": 2,
      "explanation": "Reasoning. The lawyers' criteria can be written into the prompt. Naming what to report and what to skip, with an example of each, gives Claude a clear boundary for reporting the liability transfer and skipping the approved indemnity clause.\n\nWhy C is correct. The lawyers' criteria can be written into the prompt. Naming what to report and what to skip, with an example of each, gives Claude a clear boundary for reporting the liability transfer and skipping the approved indemnity clause.\n\nWhy A is incorrect. Claude can be highly confident that boilerplate looks risky. A confidence bar cuts findings without saying which clauses belong in or out.\n\nWhy B is incorrect. A numeric cut-off only moves the threshold. Without saying which clauses are routine, Claude still has no basis for scoring the approved clause low.\n\nWhy D is incorrect. The approved wording is itself an indemnity clause, so a list that names indemnities still matches it. Without the routine clauses to skip and an example of each, the approved clause is likely to keep being flagged.",
      "sources": [
        "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/overview"
      ]
    },
    {
      "id": "timo-ccar-f-4",
      "scenario": "",
      "domain": 2,
      "stem": "Heritage Seed Bank gives its research agent two tools, `search_catalogue` and `lookup_catalogue`, and both have the one-line description 'Searches the seed catalogue'. One takes a species name and returns a list of matches; the other takes an accession number and returns one full record. Traces show the agent calling either tool for the same kind of question. The bank's inventory agent loads the same two tools and makes the same mix-ups. What should the tool owners change first?",
      "options": [
        "Add few-shot examples to the research agent's system prompt showing species and accession questions each routed to the right tool.",
        "Rewrite each tool's description to state the input it accepts, what it returns and when to pick it over the other tool.",
        "Set `tool_choice` to force `search_catalogue` on every turn, so that the agent stops having to choose between the two tools.",
        "Put a routing step in front of the agent that sends each question to one of the two tools by matching keywords in it."
      ],
      "answer": 1,
      "explanation": "Reasoning. Claude chooses between tools mainly from their descriptions, and Anthropic names detailed descriptions as the most important factor in tool performance. Two identical one-line descriptions give no basis for telling a species search from an accession lookup, and a fix in the descriptions reaches every agent that loads the tools.\n\nWhy B is correct. Claude chooses between tools mainly from their descriptions, and Anthropic names detailed descriptions as the most important factor in tool performance. Two identical one-line descriptions give no basis for telling a species search from an accession lookup, and a fix in the descriptions reaches every agent that loads the tools.\n\nWhy A is incorrect. Examples can improve the research agent's choices, but they live in one agent's prompt. The inventory agent loads the same tools and would keep making the same mix-ups.\n\nWhy C is incorrect. Where forced tool use is available at all, forcing one tool ends the mix-ups only by sending accession-number questions to the species search, which returns a list of matches instead of the one full record.\n\nWhy D is incorrect. A keyword router replaces the model's choice with brittle matching, and it leaves the identical descriptions that every agent still reads.",
      "sources": [
        "https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools"
      ]
    },
    {
      "id": "timo-ccar-f-5",
      "scenario": "",
      "domain": 5,
      "stem": "Harbour Mutual's claims assistant takes insurance claims in long chat sessions, and to save space the application summarises older messages. In one traced chat, the customer claimed £4,200, later confirmed a corrected £3,850, and near the end asked what would change if the claim were £5,000, without confirming it. The summary written after the correction recorded only \"claim amount discussed\", and the assistant's final decision quoted £4,200. Which design keeps the latest confirmed amount available for every later decision?",
      "options": [
        "Ask Claude to carry the amount forward in each summary, and keep only the summaries as the record.",
        "Store the confirmed amount in application state, update it on each correction, and send it with every request.",
        "Keep more recent messages in full before summarising, so that corrections stay in the window longer.",
        "Before each decision, retrieve the most recent message in the chat that states an amount, and send it with the request."
      ],
      "answer": 1,
      "explanation": "Reasoning. Application state holds the latest confirmed amount outside the summarised conversation and changes only when the customer confirms a correction, and sending it with each request puts it in front of Claude for every decision.\n\nWhy B is correct. Application state holds the latest confirmed amount outside the summarised conversation and changes only when the customer confirms a correction, and sending it with each request puts it in front of Claude for every decision.\n\nWhy A is incorrect. Even when asked to carry the amount forward, summarisation can still drop or blur an exact figure, and with only summaries kept there is no other record to recover the confirmed amount from.\n\nWhy C is incorrect. A larger window only delays the problem. In a long enough chat the correction still gets summarised away.\n\nWhy D is incorrect. In the traced chat the most recent message that states an amount is the unconfirmed £5,000 question, so the decision would rest on an amount the customer never confirmed.",
      "sources": [
        "https://platform.claude.com/docs/en/build-with-claude/context-windows"
      ]
    },
    {
      "id": "timo-ccar-f-6",
      "scenario": "",
      "domain": 1,
      "stem": "Prairie Grain's inventory assistant uses the Claude Messages API with a warehouse stock tool. Claude often requests two warehouses' stock in the same turn. The application runs both lookups, keeps Claude's turn with the two tool requests in the history, and then appends a user message reading 'Stock results: North 120, South 0'. Every such request is rejected with a 400 invalid_request_error, and the customer gets no reply. What must the application change before sending the next request?",
      "options": [
        "Send both warehouses' figures in a single `tool_result` block that carries the first call's `tool_use_id`.",
        "Replace the text message with one `tool_result` block per stock call, each carrying the `tool_use_id` of its call.",
        "Send the stock figures as a JSON object in the user message, so that Claude can read each warehouse's count reliably.",
        "Retry the rejected request with exponential backoff, so that a temporary API fault can clear before the customer waits longer."
      ],
      "answer": 1,
      "explanation": "Reasoning. Every `tool_use` block in Claude's turn must be answered by a `tool_result` block with the matching `tool_use_id`, in the user message that immediately follows. A plain text message leaves both calls unanswered, so the API rejects the request before Claude ever sees the figures.\n\nWhy B is correct. Every `tool_use` block in Claude's turn must be answered by a `tool_result` block with the matching `tool_use_id`, in the user message that immediately follows. A plain text message leaves both calls unanswered, so the API rejects the request before Claude ever sees the figures.\n\nWhy A is incorrect. One result answers only the first call. The second call's `tool_use_id` still has no `tool_result`, so the request is rejected again.\n\nWhy C is incorrect. JSON in an ordinary text message is still not a `tool_result`, so neither call has a matching result and the request is still rejected.\n\nWhy D is incorrect. Here the 400 invalid_request_error reports a problem with the request's format or content, not a temporary fault, so resending the same history fails the same way every time.",
      "sources": [
        "https://platform.claude.com/docs/en/agents-and-tools/tool-use/handle-tool-calls"
      ]
    },
    {
      "id": "timo-ccar-f-7",
      "scenario": "",
      "domain": 3,
      "stem": "Crestline Hotels' CLAUDE.md at the repository root has grown past 900 lines covering testing, security, API design and deployment. Each topic has a different owner, and their edits to the file keep ending in merge conflicts. All four standards apply to every directory in the repository. Which layout lets each owner edit independently while Claude Code still applies every standard?",
      "options": [
        "Keep one CLAUDE.md divided into owned sections, and require each owner to approve changes to their section.",
        "Move each topic into a CLAUDE.md in the directory it mostly concerns, such as `services/api/CLAUDE.md`.",
        "Move each topic to its own file under `docs/standards/`, and list each file's path in CLAUDE.md as a reference.",
        "Move each topic to its own file under `docs/standards/`, and import each file with `@docs/standards/<topic>.md`."
      ],
      "answer": 3,
      "explanation": "Reasoning. An `@path` import loads the imported file's content together with CLAUDE.md. Each owner edits a separate file, and every standard still applies in every directory.\n\nWhy D is correct. An `@path` import loads the imported file's content together with CLAUDE.md. Each owner edits a separate file, and every standard still applies in every directory.\n\nWhy A is incorrect. Approval controls who may change a section, but every owner still edits the same file, so the merge conflicts continue.\n\nWhy B is incorrect. A CLAUDE.md in a subdirectory loads when Claude Code works with files in that directory. These standards apply across the whole repository, so they would be missing elsewhere.\n\nWhy C is incorrect. A path written as plain text in CLAUDE.md is only a reference, and Claude Code does not load that file into context. An `@path` import does, so a listed path leaves the standards out unless Claude chooses to open the file.",
      "sources": [
        "https://code.claude.com/docs/en/memory"
      ]
    },
    {
      "id": "timo-ccar-f-8",
      "scenario": "",
      "domain": 4,
      "stem": "Orchid Dental Labs uses Claude to label problems in incoming lab orders as low, medium or high severity, using a prompt that lists the three level names. The same order gets 'medium' on one run and 'high' on the next, and the technicians who act on the labels disagree about what separates 'medium' from 'high'. Which change addresses both problems?",
      "options": [
        "Send several orders in each request so that Claude can grade the problems against each other.",
        "Run each order three times and keep the severity label that appears in the majority of the runs.",
        "Ask Claude to explain its reasoning before each label so that technicians can see why it chose it.",
        "Write a definition for each severity level, with one real order problem as an example of each level."
      ],
      "answer": 3,
      "explanation": "Reasoning. Both problems come from one gap: nothing says what each level means. Definitions with an anchored example for each level give Claude and the technicians one standard. Labels become more consistent across runs, although individual labels can still vary.\n\nWhy D is correct. Both problems come from one gap: nothing says what each level means. Definitions with an anchored example for each level give Claude and the technicians one standard. Labels become more consistent across runs, although individual labels can still vary.\n\nWhy A is incorrect. Relative grading makes a label depend on which other orders share the request, so the same problem can be labelled differently.\n\nWhy B is incorrect. Majority voting makes repeat runs agree more often, but it still does not define the levels, so technicians keep disagreeing about what a label means.\n\nWhy C is incorrect. Reasoning shows how Claude decided, but without defined levels each explanation can apply a different standard.",
      "sources": [
        "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/overview"
      ]
    },
    {
      "id": "timo-ccar-f-9",
      "scenario": "",
      "domain": 2,
      "stem": "Seaway Freight has one document tool that extracts fields, classifies documents and compares two documents. Its input schema is a single flat list of many optional fields. Logs show that about 1 in 9 calls mixes fields from different operations, such as a comparison target sent with an extraction request, and each of those calls fails and is retried. The team wants Claude to stop composing mixed calls, rather than having them rejected after they are sent. Which redesign best meets that requirement?",
      "options": [
        "Keep the flat schema and add a worked example of each operation to the tool description.",
        "Split it into extract_fields, classify_document and compare_documents, each taking only its own inputs.",
        "Keep the optional fields and have the tool reject invalid combinations with an error message.",
        "Keep the flat schema and add a required `operation` field naming which of the three operations is meant."
      ],
      "answer": 1,
      "explanation": "Reasoning. Separate tools give each operation its own input schema and description. The schema specifies that operation's accepted inputs, while the description explains its expected result. Fields belonging only to other operations are no longer offered in that tool's input schema.\n\nWhy B is correct. Separate tools give each operation its own input schema and description. The schema specifies that operation's accepted inputs, while the description explains its expected result. Fields belonging only to other operations are no longer offered in that tool's input schema.\n\nWhy A is incorrect. Examples can help Claude, but the schema still offers every field to every operation, so a mixed call remains possible.\n\nWhy C is incorrect. Server-side checks are still worth having, but they reject mixed calls after Claude sends them, so the failed calls and retries continue.\n\nWhy D is incorrect. Naming the operation does not change which fields are required or allowed, so Claude can still send incompatible fields.",
      "sources": [
        "https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview",
        "https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools"
      ]
    },
    {
      "id": "timo-ccar-f-10",
      "scenario": "",
      "domain": 1,
      "stem": "Orbital Lens Imaging's satellite-tasking agent uses the Claude Messages API with tools for cloud forecasts, orbit windows and order booking. In production, about a third of runs end after Claude's first response, which reads 'Let me check the cloud forecast for that area first.' Logs show that response also contained a tool_use block. The loop's exit check treats any response that contains a text block as the final answer. What should the team change?",
      "options": [
        "Run the requested tools and loop while stop_reason is tool_use, and accept the answer as final on end_turn.",
        "Set tool_choice to any on every request, so that Claude's responses start with a tool call and contain no leading text.",
        "End the run only when Claude's text contains a closing phrase such as 'Your order is booked', and loop otherwise.",
        "Add a system prompt instruction telling Claude not to write any text in a response that also requests a tool call."
      ],
      "answer": 0,
      "explanation": "Reasoning. A single response can carry a text block and a tool_use block together; when stop_reason is tool_use, Claude is requesting tool execution rather than marking the turn complete. The presence of text says nothing about whether the turn is complete. Driving the loop from stop_reason, running tools on tool_use and finishing on end_turn, follows the signal the API provides for exactly this decision; other stop reasons, such as max_tokens, need their own handling.\n\nWhy A is correct. stop_reason is the API's own signal for whether Claude is waiting for tool results or has finished, so it is correct whether or not the response also contains text.\n\nWhy B is incorrect. Where forced tool use is accepted, this removes the leading text but forces a tool call on every turn, so Claude can never return its final answer as text and the loop has no proper end. Some models and thinking settings reject forced tool use with an error.\n\nWhy C is incorrect. Parsing natural-language phrases is fragile: wording varies, and a run that ends without that phrase would loop when it should stop.\n\nWhy D is incorrect. A prompt instruction makes the mixed responses rarer but cannot guarantee them away, and the exit check would still misread any response that has text.",
      "sources": [
        "https://platform.claude.com/docs/en/agents-and-tools/tool-use/handle-tool-calls",
        "https://platform.claude.com/docs/en/build-with-claude/handling-stop-reasons"
      ]
    },
    {
      "id": "timo-ccar-f-11",
      "scenario": "",
      "domain": 5,
      "stem": "Alpine Resorts' maintenance assistant calls an asset lookup tool that returns more than 40 fields for each ski-lift component. Repair decisions use only the fault code and the last inspection date. Most sessions need three or four lookups, and by the second one the context is full of unused fields and answers become slower and less focused. Which change reduces context use while keeping what repair decisions need?",
      "options": [
        "Trim each lookup result in the application to the fault code and inspection date before it is added.",
        "Summarise the lookups every five calls, keeping only the fault code and inspection date for each component.",
        "Have Claude write a note after each lookup that restates the fault code and inspection date to work from.",
        "Add a system prompt line telling Claude to use only the fault code and inspection date from each result."
      ],
      "answer": 0,
      "explanation": "Reasoning. Trimming in application code before the result is added means the unused fields never enter the context, while the two fields that drive the decision are kept.\n\nWhy A is correct. Trimming in application code before the result is added means the unused fields never enter the context, while the two fields that drive the decision are kept.\n\nWhy B is incorrect. Most sessions end before a fifth call, so the summary rarely runs and the unused fields stay in the context; summarising can also drop details that matter.\n\nWhy C is incorrect. The full result has already entered the context before Claude writes its note, so the unused fields still take up space.\n\nWhy D is incorrect. An instruction changes what Claude uses, not what it receives. Every returned field still arrives in the context.",
      "sources": [
        "https://platform.claude.com/docs/en/build-with-claude/context-windows"
      ]
    },
    {
      "id": "timo-ccar-f-12",
      "scenario": "",
      "domain": 3,
      "stem": "Morrow Bakeries' lead developer wrote a `/release-notes` command for Claude Code that drafts release notes from recent commits, and saved it as `~/.claude/commands/release-notes.md` on her own machine. Teammates who clone the repository cannot run `/release-notes`. The team wants every contributor to have the command, with later changes to it going through code review. Where should the command definition live?",
      "options": [
        "As a Markdown file in the project's `.claude/commands/` directory, committed with the code.",
        "As a Markdown file in each contributor's `~/.claude/commands/` directory, copied from her file.",
        "As a command entry in the project's `.claude/settings.json`, holding the command's prompt.",
        "As a section in the project's `CLAUDE.md` that explains how to write the release notes."
      ],
      "answer": 0,
      "explanation": "Reasoning. Command files in the project's `.claude/commands/` directory are committed with the repository, so every contributor who clones it gets `/release-notes` and changes are reviewed like code. The current file sits in the developer's home directory, which is why teammates cannot run it.\n\nWhy A is correct. Command files in the project's `.claude/commands/` directory are committed with the repository, so every contributor who clones it gets `/release-notes` and changes are reviewed like code. The current file sits in the developer's home directory, which is why teammates cannot run it.\n\nWhy B is incorrect. The home-directory location is personal, so each contributor would keep a separate copy outside the repository and later changes would skip code review.\n\nWhy C is incorrect. `.claude/settings.json` holds settings such as permissions, hooks and environment variables; it has no entry that defines a slash command.\n\nWhy D is incorrect. A section in CLAUDE.md is a standing instruction, not a command that contributors can run as `/release-notes`.",
      "sources": [
        "https://code.claude.com/docs/en/skills"
      ]
    },
    {
      "id": "timo-ccar-f-13",
      "scenario": "",
      "domain": 4,
      "stem": "LoomWorks Textile Mill uses Claude to classify fabric defect reports and return a JSON object with a defect type and severity. Two pages of prose already specify every field's name, nesting, type and allowed values, yet fields are renamed, nested differently or added between reports. Reports that fit two defect types, such as a snag that also left a hole, get different labels from run to run. The team has several past reports with checked classifications, some of them two-type cases. What should it add to the prompt?",
      "options": [
        "A stricter prose rule stating which defect type to choose when a report fits two of them.",
        "An empty JSON template showing the required field names and nesting, with no values filled in.",
        "Two to four past reports, including one that fits two types, each with its correct output.",
        "One fully worked past report of a common, clear-cut defect, shown with its correct output."
      ],
      "answer": 2,
      "explanation": "Reasoning. A few checked examples show the exact output shape, and including a report that fits two types shows how such cases are labelled. The prose has achieved neither.\n\nWhy C is correct. A few checked examples show the exact output shape, and including a report that fits two types shows how such cases are labelled. The prose has achieved neither.\n\nWhy A is incorrect. A tie-break rule may steady the two-type labels, but the prose already specifies the output shape and has not stopped fields being renamed or moved, so more prose leaves that problem in place.\n\nWhy B is incorrect. A template shows the shape but no classification, so reports that could fit two defect types still get different labels.\n\nWhy D is incorrect. One clear-cut example shows the shape but not how to label a report that fits two defect types, and a single example invites Claude to copy its specifics.",
      "sources": [
        "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices"
      ]
    },
    {
      "id": "timo-ccar-f-14",
      "scenario": "",
      "domain": 1,
      "stem": "The Lantern Museum's archive research system has a coordinator and specialists for letters, photographs and exhibition records. A specialist passed a finding to a colleague, who started follow-up work the coordinator had never approved, and the finding was missing at sign-off. The curator holds the coordinator accountable for commissioning all work and reconciling all evidence. Which communication pattern meets the curator's requirement?",
      "options": [
        "After each result, the specialist that produced it picks the next specialist to work, and copies the coordinator on the choice.",
        "Specialists send findings to the coordinator, and may also start follow-up work with a colleague and report it afterwards.",
        "Specialists return findings only to the coordinator, which assigns any follow-up work and passes on the context it needs.",
        "Specialists post findings to a shared store that the coordinator reads before sign-off, and take up each other's leads from it."
      ],
      "answer": 2,
      "explanation": "Reasoning. When every finding returns to the coordinator and only the coordinator assigns follow-up, one component commissions all work and sees every finding when it reconciles the evidence before sign-off. That closes the gap the incident shows: work started without approval and a finding that bypassed the coordinator.\n\nWhy C is correct. When every finding returns to the coordinator and only the coordinator assigns follow-up, one component commissions all work and sees every finding when it reconciles the evidence before sign-off. That closes the gap the incident shows: work started without approval and a finding that bypassed the coordinator.\n\nWhy A is incorrect. Copying the coordinator keeps it informed, but the specialist still makes the assignment decision the curator wants the coordinator to own.\n\nWhy B is incorrect. The coordinator receives findings, but specialists still start follow-up work before approval, which is exactly how the unapproved work began.\n\nWhy D is incorrect. A shared store can coexist with coordinator control, but here specialists take up leads from it with no approval step, so the coordinator does not commission that work.",
      "sources": [
        "https://code.claude.com/docs/en/sub-agents"
      ]
    },
    {
      "id": "timo-ccar-f-15",
      "scenario": "",
      "domain": 2,
      "stem": "Valley Voice Radio's producer assistant has three tools. `archive_search` is described as 'Searches the archive', `music_library` as 'Finds recordings', and `ad_schedule` as 'Lists ad slots'. The archive holds past broadcasts, and the music library holds licensed tracks. When producers ask for something like last spring's interview with the mayor, Claude sometimes calls `music_library`, and the arguments it sends always match that tool's input schema. Producers word these requests in many different ways. Which change addresses why Claude picks the wrong tool?",
      "options": [
        "Rewrite each description to say what the tool contains, when to use it and when to use another tool.",
        "Add a system prompt rule that sends any request mentioning an interview to the `archive_search` tool.",
        "Make each input schema stricter, with required fields and a list of allowed values for every parameter.",
        "Have `music_library` return an error when nothing matches, so that Claude then tries another tool."
      ],
      "answer": 0,
      "explanation": "Reasoning. Claude chooses tools mainly from their descriptions. 'Searches the archive' and 'Finds recordings' both fit a request for an old interview, and neither says what its source holds. Descriptions that state contents and boundaries fix the choice itself.\n\nWhy A is correct. Claude chooses tools mainly from their descriptions. 'Searches the archive' and 'Finds recordings' both fit a request for an old interview, and neither says what its source holds. Descriptions that state contents and boundaries fix the choice itself.\n\nWhy B is incorrect. A keyword rule catches one phrasing. Producers word these requests in many ways, so other requests still go to the wrong tool.\n\nWhy C is incorrect. The arguments already match the schema. A stricter schema validates arguments but does not tell Claude which tool fits the request.\n\nWhy D is incorrect. The wrong tool is still called first. The error adds a wasted call and does nothing to prevent the next wrong choice.",
      "sources": [
        "https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview"
      ]
    },
    {
      "id": "timo-ccar-f-16",
      "scenario": "",
      "domain": 5,
      "stem": "Pawswell Veterinary's support agent answers pet owners' billing questions. Its system prompt tells it to escalate cases it cannot resolve. A transcript review found 38 conversations in which the customer asked to speak to a person. In 31 of them the agent first asked for invoice details or checked policy, and the handoff came three to six turns later. Most were questions the agent could have resolved, and survey comments on those conversations name the wait as the main complaint. Which change to the agent's escalation design should the team make?",
      "options": [
        "Add a rule, with example chats, to hand off as soon as a customer asks for a human, passing on the details already given.",
        "Add a rule to collect the invoice number and payment date before any handoff, so that staff receive complete billing details.",
        "Have the agent offer one attempt at resolving billing questions it can handle, and hand off only if the customer asks again.",
        "Escalate when a sentiment check scores the customer's messages as strongly negative, since frustration marks a case to pass on."
      ],
      "answer": 0,
      "explanation": "Reasoning. The current rule ties escalation to the agent's own view of whether it can resolve the case, so when a customer asks outright for a person, the agent keeps gathering details or checking policy. A direct request for a human is a reason to escalate on its own, whatever the agent could resolve. A rule with example conversations that shows an immediate handoff on such a request, carrying any details the customer has already given, removes the wait and keeps the context already collected.\n\nWhy A is correct. It makes the customer's request itself the trigger and shows the agent what that looks like, so the handoff happens at once with whatever details the customer has already given.\n\nWhy B is incorrect. Collecting invoice details first is the delay the transcripts show; staff can ask for those details after the handoff.\n\nWhy C is incorrect. Offering to resolve first suits a frustrated customer who has not asked for a person; these customers asked outright, and the wait was their main complaint.\n\nWhy D is incorrect. Sentiment is an unreliable signal for escalation, and a customer can ask for a person calmly, so calm requests would still wait.",
      "sources": [
        "https://platform.claude.com/docs/en/about-claude/use-case-guides/customer-support-chat"
      ]
    },
    {
      "id": "timo-ccar-f-17",
      "scenario": "",
      "domain": 1,
      "stem": "Harbourgate Port Authority's coordinator agent is drafting a report on a planned container terminal. The commissioning brief weights its seven topics differently, and the draft has usable evidence on four. The task log shows no specialist was ever assigned the other three. Every single-topic assignment has returned usable evidence; one earlier assignment covering two topics at once returned only general background and had to be redone. The budget allows two more subagent assignments. Which two coordinator actions, taken together, make the best use of that budget? Select two. The two actions work together.",
      "options": [
        "Rank the three missing topics by the brief's weights, so that the two highest get the remaining assignments.",
        "Give both remaining assignments one broad brief covering all three missing topics, so that the report omits none.",
        "Give each remaining assignment a single missing topic, then revise the report with what the two return.",
        "Spend one assignment deepening the highest-weighted covered topic and the other on the top missing topic.",
        "Choose the two missing topics that have the most published material available for specialists to search."
      ],
      "answer": [
        0,
        2
      ],
      "explanation": "Reasoning. The ranking decides which two topics get the assignments; the single-topic assignments and the revision produce and use the missing evidence. Neither does the job alone.\n\nWhy A is correct. Three topics have no findings and only two assignments remain, so the brief's weights have to decide which two topics get covered.\n\nWhy B is incorrect. The one assignment that covered two topics at once returned only general background, so one brief spread across three topics, sent twice, is likely to leave all three thin and duplicates the work.\n\nWhy C is correct. Single-topic assignments are the ones that returned usable evidence, and revising the report brings the new evidence into the deliverable.\n\nWhy D is incorrect. The covered topics already have usable evidence, so spending one of only two assignments on one of them leaves two weighted topics with no evidence instead of one.\n\nWhy E is incorrect. The brief weights the topics differently, so choosing by how much material exists can leave the highest-weighted missing topic uncovered.",
      "sources": [
        "https://code.claude.com/docs/en/sub-agents"
      ]
    },
    {
      "id": "timo-ccar-f-18",
      "scenario": "",
      "domain": 3,
      "stem": "At Stonebridge Brewery, developers use a Claude Code skill for occasional deep investigations of the codebase. The skill's many search results fill the main conversation, although the developer needs only a short report of the findings. The same step-by-step investigation procedure is also copied into CLAUDE.md, so it loads during unrelated work. Which two changes reduce both sources of context use? Select two. Each change fixes a separate problem.",
      "options": [
        "Limit the skill's searches by pre-approving only Grep and Read in its `allowed-tools` field.",
        "Keep the investigation procedure only in the skill body, and delete its copy from CLAUDE.md.",
        "Keep the skill in the main conversation, and tell it to leave search results out of its answer.",
        "Set `context: fork` on the skill, and have it finish with a short findings report that cites files.",
        "Move the procedure out of CLAUDE.md into a separate file that CLAUDE.md imports with `@path`."
      ],
      "answer": [
        1,
        3
      ],
      "explanation": "Reasoning. Forking keeps the search results out of the main conversation, and removing the duplicate stops the standing cost of CLAUDE.md. Each change addresses a different source.\n\nWhy A is incorrect. `allowed-tools` pre-approves tools so they run without a permission prompt; it does not limit the searches or move the work out of the main conversation, so the search results still land there.\n\nWhy B is correct. The skill body loads only when the skill is used. Removing the copy from CLAUDE.md stops the procedure loading in every unrelated session.\n\nWhy C is incorrect. The search results are already in the main conversation by the time the final answer is written, so a shorter answer does not remove them.\n\nWhy D is correct. With `context: fork`, the skill runs in a separate subagent context and only its result returns. A short report with file references keeps that result useful and small.\n\nWhy E is incorrect. Files imported with `@path` are expanded and loaded alongside the CLAUDE.md that imports them, so the procedure still loads in every session that loads this CLAUDE.md, including unrelated work.",
      "sources": [
        "https://code.claude.com/docs/en/skills"
      ]
    },
    {
      "id": "timo-ccar-f-19",
      "scenario": "",
      "domain": 4,
      "stem": "Northbridge Admissions uses Claude to extract applicant details from school transcripts. The team's prompt-length budget allows three examples, and all three slots are used: two come from the same common layout and one from the second common layout. Extraction is accurate on both common layouts. On a layout that puts grades in a side table, Claude misses fields. New partner schools join every term, each with its own layout. How should the team revise the examples?",
      "options": [
        "Replace one of the two same-layout examples with a side-table transcript, keeping one of each common layout.",
        "Replace the second-layout example with another from the most common layout, so that each field appears more often.",
        "Keep all three examples, and add a note to each one stating exactly where the grades sit on that layout.",
        "Add a fourth example from the side-table layout, and keep all three current examples exactly as they are now."
      ],
      "answer": 0,
      "explanation": "Reasoning. Examples that differ in structure show Claude what each field is rather than where it sits in one layout, which is what helps with layouts it has not seen. Within a fixed limit of three, the duplicate example of one layout adds the least, so swapping it for the side-table layout widens coverage without losing either working layout.\n\nWhy A is correct. Examples that differ in structure show Claude what each field is rather than where it sits in one layout, which is what helps with layouts it has not seen. Within a fixed limit of three, the duplicate example of one layout adds the least, so swapping it for the side-table layout widens coverage without losing either working layout.\n\nWhy B is incorrect. More copies of one layout narrow the range Claude has seen and drop the second common layout, which currently works.\n\nWhy C is incorrect. Notes tied to familiar layouts do not demonstrate extraction from the side-table layout. Replacing a redundant example addresses that gap directly while keeping to the three-example budget.\n\nWhy D is incorrect. A fourth example would cover the side-table layout, but it breaks the three-example budget the team has set.",
      "sources": [
        "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices"
      ]
    },
    {
      "id": "timo-ccar-f-20",
      "scenario": "",
      "domain": 2,
      "stem": "Pinewatch Forestry's MCP server has a permit lookup tool. It returns the same text, 'Request failed', when the arguments are invalid, when the permit database is briefly down, and when the lookup is refused for lack of access. The client agent needs to decide whether to retry, fix its request or stop. What should the server return for these failures?",
      "options": [
        "An empty result for any lookup that cannot be completed, whatever the reason for it.",
        "An `isError` result whose content gives a failure category and says whether a retry can help.",
        "An error that tells the client to retry up to three times before it reports the failure.",
        "An error message with the full stack trace and the database's own error text for each failure."
      ],
      "answer": 1,
      "explanation": "Reasoning. The `isError` flag tells the client the call failed, and a category plus a retry indication in the content tell it what kind of failure happened and whether retrying can help. An MCP tool result has the `isError` flag but no standard fields for a failure category or retry advice, so those details are the server's own convention.\n\nWhy B is correct. The `isError` flag tells the client the call failed, and a category plus a retry indication in the content tell it what kind of failure happened and whether retrying can help. An MCP tool result has the `isError` flag but no standard fields for a failure category or retry advice, so those details are the server's own convention.\n\nWhy A is incorrect. An empty result looks like a successful lookup that found nothing and hides that the operation failed.\n\nWhy C is incorrect. Retrying helps with a brief outage but not with invalid arguments or missing access, which need a different response.\n\nWhy D is incorrect. Raw technical detail is not organised by recovery action, so the client still has to guess whether to retry or fix the request.",
      "sources": [
        "https://code.claude.com/docs/en/mcp",
        "https://code.claude.com/docs/en/agent-sdk/custom-tools"
      ]
    },
    {
      "id": "timo-ccar-f-21",
      "scenario": "",
      "domain": 1,
      "stem": "Penny Black Auctions runs a provenance research system for rare stamps. Three research subagents search different archives and send their findings to a synthesis subagent as paragraphs of prose. The final reports read well, but when a buyer asks which archive supports a claim, nobody can tell. The research subagents record the archive, document and page for each finding as they work. The synthesis subagent's context is already close to full on large lots. What should the team change?",
      "options": [
        "Combine the three research subagents and the synthesis subagent into a single agent that also writes the final report.",
        "Have the research subagents append a bibliography of every archive document they used to the end of their prose findings.",
        "Have each research subagent return its findings as structured records, with each claim carrying its own source fields.",
        "Pass the full working transcripts of all three research subagents to the synthesis subagent, so that it can find each source itself."
      ],
      "answer": 2,
      "explanation": "Reasoning. The handoff does not preserve dependable claim-to-source links: the research subagents know the archive, document and page, but prose findings do not carry those details in a form the synthesis subagent can rely on. Structured records that keep each claim's source fields attached to it let the synthesis subagent carry every claim's source into the report without receiving the full research transcripts.\n\nWhy A is incorrect. Combining the agents does not by itself create the claim-to-source mappings the report needs.\n\nWhy B is incorrect. A bibliography lists which documents were used but links no single claim to its source, so a buyer's question about one claim still cannot be answered.\n\nWhy C is correct. Keeping the source fields separate from the claim text means the synthesis subagent receives claim-level attribution it can carry into the report, at little extra context cost.\n\nWhy D is incorrect. The transcripts do contain the sources, but the synthesis subagent's context is already close to full, and unstructured transcripts would crowd it further.",
      "sources": [
        "https://code.claude.com/docs/en/agent-sdk/subagents",
        "https://www.anthropic.com/research/multi-agent-research-system"
      ]
    },
    {
      "id": "timo-ccar-f-22",
      "scenario": "",
      "domain": 3,
      "stem": "Silverframe Studios' render-pipeline repository has .shader files in more than 30 directories, mixed with native engine code and Python tools. The shader conventions now sit in the root CLAUDE.md, and session logs show them loaded while developers edited only Python tools. The team wants the conventions to apply whenever Claude Code edits a shader file, and not to load in sessions that touch only engine or Python code. A new directory containing shader files is added most months. What should the team do?",
      "options": [
        "Put a CLAUDE.md with the shader conventions in each directory that contains shader files, and add one to every new directory.",
        "Keep the shader conventions in the root CLAUDE.md under a heading telling Claude to apply them only to shader files.",
        "Move the shader conventions into a file in .claude/rules/ whose paths frontmatter is set to the glob pattern **/*.shader.",
        "Package the shader conventions as a skill, and ask developers to invoke it each time before they edit a shader file."
      ],
      "answer": 2,
      "explanation": "Reasoning. The conventions follow a file type, not a directory. A rule file in .claude/rules/ with a paths field loads into context only when Claude Code works with files matching its glob, so **/*.shader reaches every shader file in any directory, including directories added later, and stays out of sessions that never touch a shader file.\n\nWhy A is incorrect. A directory-level CLAUDE.md also loads when Claude reads or edits engine or Python files in that directory, so it does not meet the shader-only loading requirement; the copies also need ongoing maintenance.\n\nWhy B is incorrect. The root CLAUDE.md loads in every session, so the conventions would still load when developers touch only engine or Python code.\n\nWhy C is correct. A path-scoped rule loads only when Claude works with matching files, wherever they sit, so new directories are covered without any extra step.\n\nWhy D is incorrect. Invoking the skill by hand depends on each developer remembering it before every shader edit, so the conventions are not applied reliably; a path-scoped rule loads from the file being edited instead.",
      "sources": [
        "https://code.claude.com/docs/en/memory"
      ]
    },
    {
      "id": "timo-ccar-f-23",
      "scenario": "",
      "domain": 4,
      "stem": "Goldkey Pawnbrokers extracts item details from customer photos through a tool whose schema has a required condition field with the enum values excellent, good, fair and poor. Valuers find that items photographed inside their boxes, or with one side hidden, still receive a grade, most often good. The prompt already says to grade only what the photos show. Valuers want those items marked so that they can inspect them in person. What should the team change?",
      "options": [
        "Make condition a free-text field, so that Claude can describe in its own words what the photos show.",
        "Add unclear to the condition enum, so that Claude has a valid value when the photos do not show condition.",
        "Add a confidence field beside condition, and accept the grade only when Claude reports high confidence.",
        "Remove the condition field from the schema, and have valuers grade every item in person once extraction has run."
      ],
      "answer": 1,
      "explanation": "Reasoning. The required enum offers only real grades, so a response that follows the schema has no value for a condition the photos do not show, and Claude picks the most plausible grade. The prompt instruction does not change the values the schema allows. Adding an unclear value gives Claude a valid way to report missing evidence and gives valuers a value they can filter on to queue items for inspection.\n\nWhy A is incorrect. Free text loses the fixed values that keep grades consistent, so valuers could not filter reliably for items to inspect.\n\nWhy B is correct. This gives Claude a valid value for photos that do not show the condition, and gives valuers a value they can filter on.\n\nWhy C is incorrect. A confidence score needs validation before it can support an acceptance threshold, and it adds no value that marks the condition as impossible to assess.\n\nWhy D is incorrect. This stops the false grades but discards automated grading even for items whose photos show their condition clearly, so valuers must grade every item.",
      "sources": [
        "https://platform.claude.com/docs/en/agents-and-tools/tool-use/strict-tool-use",
        "https://platform.claude.com/docs/en/build-with-claude/structured-outputs"
      ]
    },
    {
      "id": "timo-ccar-f-24",
      "scenario": "",
      "domain": 5,
      "stem": "Pawswell Veterinary's support agent handles refund requests using policy documents that cover grooming and vet-visit cancellations but say nothing about boarding. An audit of 120 boarding refund conversations found that the agent applied the grooming cancellation rule in 54, refused in 41 because no policy allowed a refund, and offered goodwill credits in 25. Staff later refunded several of the refused customers. Managers have not yet set a boarding refund rule. Which change should the team make to the agent's handling of these requests?",
      "options": [
        "Add the grooming cancellation rule to the boarding section of the policy documents, so that every boarding refund is decided alike.",
        "Instruct the agent to decline any refund that no written policy allows, since a refusal does not commit the business to a payout.",
        "Allow goodwill credits only when the agent's self-reported confidence in the outcome is high, and route the rest to staff.",
        "Route refund requests that fall outside the written policies to a staff member, with a summary of the request and the gap."
      ],
      "answer": 3,
      "explanation": "Reasoning. The policy is silent on boarding, and each of the agent's three responses fills that silence with a rule nobody set: borrowing the grooming rule, treating silence as a refusal, or inventing a credit. Staff refunding refused customers shows the refusals did not reflect the business's position. When policy does not cover a request, the decision belongs to a person; routing those requests to staff with the case summarised stops the agent inventing policy, while refunds the written rules cover stay with the agent.\n\nWhy A is incorrect. Managers have not set a boarding rule, and copying the grooming rule into the documents makes that decision for them.\n\nWhy B is incorrect. Silence is not a refusal; staff later refunded some refused customers, so declining still applies a rule the business does not hold.\n\nWhy C is incorrect. Self-reported confidence does not show whether a credit is allowed, and the agent would still decide payouts that no policy covers.\n\nWhy D is correct. It sends exactly the uncovered requests to someone with authority to decide them, while grooming and vet-visit refunds stay with the agent.",
      "sources": [
        "https://platform.claude.com/docs/en/about-claude/use-case-guides/customer-support-chat"
      ]
    },
    {
      "id": "timo-ccar-f-25",
      "scenario": "",
      "domain": 1,
      "stem": "Ironvale Mining's geology research system, built with the Claude Agent SDK, has a coordinator that runs core-sample analysis subagents and then starts a new synthesis subagent with a fresh context. The synthesis subagent's reports are generic. The coordinator's prompt to it holds a 12-step procedure and the sample ID, and none of the findings the analysis subagents returned. When a sample contains a mineral the steps do not cover, it stops at the step that fails. Which two changes should the team make? Select two. Each change fixes a separate problem.",
      "options": [
        "Extend the procedure with extra steps for each unusual mineral the team has seen in past core samples.",
        "Give the synthesis subagent the analysis tools and have it repeat the core-sample analysis itself.",
        "Replace the 12-step procedure with the goal of the report and the quality criteria a finished report must meet.",
        "Have the coordinator put the analysis subagents' complete findings into the prompt it writes for the synthesis subagent.",
        "Add the analysis findings to the coordinator's system prompt, since each subagent reads that prompt when it starts."
      ],
      "answer": [
        2,
        3
      ],
      "explanation": "Reasoning. The two symptoms have two causes. The generic reports come from missing input: this synthesis subagent starts with a fresh context, so it does not inherit the coordinator's conversation or the tool results the analysis subagents returned, and the prompt it receives holds no findings, so it has nothing specific to report. The failures on unusual samples come from the form of the instructions: a rigid procedure has no path for cases its author did not foresee. Passing the complete findings and stating goals and quality criteria fix the two problems.\n\nWhy A is incorrect. More steps cover the minerals already seen, but the next unfamiliar sample would stop the subagent again.\n\nWhy B is incorrect. This duplicates work the analysis subagents already did and gives the synthesis subagent tools outside its role.\n\nWhy C is correct. Goals and quality criteria let the subagent adapt to an unusual sample instead of stopping when a fixed step does not fit.\n\nWhy D is correct. This subagent starts fresh and does not inherit the coordinator's conversation or tool results, so the findings must be written into the prompt it is given for the report to use them.\n\nWhy E is incorrect. This fresh subagent receives its own system prompt and the prompt it is invoked with, not the coordinator's system prompt, so findings placed there never reach it.",
      "sources": [
        "https://code.claude.com/docs/en/agent-sdk/subagents",
        "https://www.anthropic.com/research/multi-agent-research-system"
      ]
    },
    {
      "id": "timo-ccar-f-26",
      "scenario": "",
      "domain": 2,
      "stem": "Keelson Shipyard's coordinator agent uses a parts-lookup subagent that queries three supplier catalogues through MCP tools. Logs show the coordinator receives every supplier timeout as an error, although a second attempt a few seconds later succeeds 90% of the time. Timed-out requests are dropped by the supplier, not answered late. The subagent also returns the same 'No parts found' text whether a catalogue had no match or could not be reached. Which two changes should the team make? Select two. Each change fixes a separate problem.",
      "options": [
        "Return 'Operation failed' with isError set for every problem, so that the coordinator handles all failures the same way.",
        "Have the coordinator rerun the whole parts lookup whenever any one of the three catalogues reports an error.",
        "Raise each catalogue tool's timeout limit, so that slow suppliers have longer to answer before the subagent gives up.",
        "Return a successful empty result for a search with no hits, and a categorised access error for a lookup that fails.",
        "Retry timeouts within the subagent, and escalate only persistent failures with what was tried and any partial results."
      ],
      "answer": [
        3,
        4
      ],
      "explanation": "Reasoning. Two separate reporting faults are visible. Transient timeouts that a quick retry would fix are escalated straight away, which spends the coordinator's attention on failures the subagent could resolve itself. And the subagent reports a successful search with no matches in the same way as a catalogue that could not be reached, so the coordinator cannot tell a real absence of parts from a failed lookup. Local retry with escalation of only unresolved failures fixes the first; distinguishing valid empty results from access failures fixes the second.\n\nWhy A is incorrect. A uniform 'Operation failed' error separates failures from no-match results but hides whether each failure is transient or permanent, and it leaves every timeout for the coordinator instead of retrying it locally.\n\nWhy B is incorrect. This repeats the searches that already succeeded and still sends every transient timeout up to the coordinator first.\n\nWhy C is incorrect. The supplier drops timed-out requests rather than answering late, so waiting longer does not produce an answer.\n\nWhy D is correct. This lets the coordinator tell a real absence of parts from a failed search and decide whether a retry is worth making.\n\nWhy E is correct. Most timeouts clear on a second attempt, so handling them locally keeps the coordinator free of failures that resolve themselves.",
      "sources": [
        "https://platform.claude.com/docs/en/agents-and-tools/tool-use/handle-tool-calls",
        "https://platform.claude.com/docs/en/api/errors"
      ]
    },
    {
      "id": "timo-ccar-f-27",
      "scenario": "",
      "domain": 3,
      "stem": "Riverbend Kayak Tours' booking repository has a root CLAUDE.md with 200 lines of Terraform conventions for infra/, and /context all lists it under Memory files in every session, including front-end work. Test conventions sit in tests/CLAUDE.md, but most *.spec.ts files live beside the code they test, across 40 directories, and Claude Code ignores the test conventions when it edits them. The team wants each set of conventions to load only when Claude works with the files it covers. Which two changes should the team make? Select two. Each change fixes a separate problem.",
      "options": [
        "Move the Terraform conventions into .claude/rules/terraform.md, with paths frontmatter matching infra/**/*.",
        "Move the test conventions into .claude/rules/tests.md, with paths frontmatter matching tests/**/*.spec.ts.",
        "Move the test conventions into .claude/rules/tests.md, with paths frontmatter matching **/*.spec.ts.",
        "Move the infra/ Terraform conventions into .claude/rules/terraform.md, as a file without paths frontmatter.",
        "Import tests/CLAUDE.md into the root CLAUDE.md by adding an @tests/CLAUDE.md line to the root file."
      ],
      "answer": [
        0,
        2
      ],
      "explanation": "Reasoning. Both problems come from tying conventions to the wrong scope. Content in the root CLAUDE.md loads in every session, so infrastructure rules occupy context during front-end work. Editing a spec file outside tests/ does not itself trigger loading tests/CLAUDE.md. Rule files in .claude/rules/ with a paths glob in their frontmatter load only when Claude works with matching files, which is the loading the team asked for, and the glob has to match where the files actually sit: infra/**/* narrows the Terraform conventions to infra/, and **/*.spec.ts widens the test conventions to every spec file.\n\nWhy A is correct. The conventions then load only when Claude works with infrastructure files, so other sessions stop carrying them.\n\nWhy B is incorrect. This glob matches only spec files under tests/, but most spec files sit beside their code in 40 other directories, so they still get no test conventions.\n\nWhy C is correct. A glob on the file type, with no fixed directory, reaches spec files in all 40 directories, wherever they sit.\n\nWhy D is incorrect. A rule file without paths frontmatter loads at launch like the root CLAUDE.md, so the Terraform conventions would still load in every session.\n\nWhy E is incorrect. An imported file loads alongside the CLAUDE.md that imports it. Imported into the root CLAUDE.md, the test conventions would load at launch in every session, which the team's requirement rules out.",
      "sources": [
        "https://code.claude.com/docs/en/memory"
      ]
    },
    {
      "id": "timo-ccar-f-28",
      "scenario": "",
      "domain": 4,
      "stem": "Grovestone Olive Press extracts lab-certificate data through an extract_certificate tool with a JSON schema, its only tool. The tool sets strict to true and tool_choice is auto. Extended thinking is off, and the model in use accepts every tool_choice setting. About 4% of responses contain a prose summary and no tool call. Separately, the schema declares harvest_date as a required string that does not allow null, and for certificates that show no harvest date, the output still contains one, usually the lab's test date. Which two changes should the team make? Select two. Each change fixes a separate problem.",
      "options": [
        "Keep tool_choice at auto, and parse JSON out of any prose reply that has no extract_certificate call.",
        "Make harvest_date optional and nullable, so that a certificate without the date can be extracted as it is.",
        "Change tool_choice from auto to type tool, naming extract_certificate as the tool to call.",
        "Add a prompt instruction telling Claude to always answer by calling extract_certificate and never in prose.",
        "Reject outputs whose harvest_date equals the test date, and retry with that validation error in the prompt."
      ],
      "answer": [
        1,
        2
      ],
      "explanation": "Reasoning. The two faults have separate remedies. With tool_choice at auto, Claude may answer in text instead of calling the tool; a tool_choice that names the tool makes the API start the response with that call, which the stated model and settings allow. The required, non-nullable harvest_date field gives a valid response no way to mark the value as missing, which can encourage Claude to fill it with another date from the certificate. Allowing the field to be omitted or null lets the output represent absent information. Strict mode enforces schema compliance, not factual accuracy.\n\nWhy A is incorrect. Prose summaries are not schema-checked and may hold no JSON at all, so parsing them brings back the format errors that strict tool use removes.\n\nWhy B is correct. When the schema allows a null, Claude can report the date as absent instead of filling the field with another date.\n\nWhy C is correct. In the stated configuration, a tool_choice that names extract_certificate makes the API start the response with that tool call, so the prose-only replies stop.\n\nWhy D is incorrect. An instruction can lower the 4% but cannot enforce a tool call; a tool_choice that names the tool can, with this model and settings.\n\nWhy E is incorrect. The certificate has no harvest date, so a retry cannot find one and may produce another invented date.",
      "sources": [
        "https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools",
        "https://platform.claude.com/docs/en/agents-and-tools/tool-use/strict-tool-use"
      ]
    },
    {
      "id": "timo-ccar-f-29",
      "scenario": "",
      "domain": 1,
      "stem": "Stridewell Physiotherapy's patient-support agent has tools for billing, appointments and referrals. A patient writes that they were charged twice for one session, that a missed-appointment fee was added although the clinic cancelled, and asks whether their GP referral has arrived. The agent refunds the double charge and ends its reply. Transcripts show the same pattern on most multi-issue messages, and the agent stops well before its tool-call limit. In a trial, a final check before sending made the agent list the open issues at the end of its reply, but it made no further tool calls. What should the team change?",
      "options": [
        "Route every message that raises more than one issue straight to a receptionist, who handles all of it by hand.",
        "Add a closing step in which the agent compares its draft reply with the patient's message and names each open issue it finds.",
        "Raise the agent's tool-call limit per turn, so that it has room to keep working after it has fixed the first issue.",
        "Have the agent split the message into separate issues, check each with the same patient details, then reply once to all."
      ],
      "answer": 3,
      "explanation": "Reasoning. The agent treats a message as one request, so once the first issue is resolved it considers the job done. The limit is not the cause, since it stops well short of it, and the trial shows that a closing check spots the gaps without investigating them. Breaking the message into distinct items first, investigating each with the same patient context, and then giving one combined reply gives every concern its own investigation instead of stopping after the first fix.\n\nWhy A is incorrect. The agent has tools for billing, appointments and referrals, so routing every multi-issue message to a receptionist escalates on the number of issues alone instead of letting the agent work through concerns its tools cover.\n\nWhy B is incorrect. The trial shows that a check at the end names the open issues without investigating them, so the patient gets a list of unanswered questions instead of answers.\n\nWhy C is incorrect. The agent stops well before the existing limit, so a higher limit changes nothing.\n\nWhy D is correct. Splitting the message into its issues makes each concern an explicit item to investigate with the shared patient details, and the single reply then brings the findings together.",
      "sources": [
        "https://www.anthropic.com/research/building-effective-agents",
        "https://platform.claude.com/docs/en/agents-and-tools/tool-use/handle-tool-calls"
      ]
    },
    {
      "id": "timo-ccar-f-30",
      "scenario": "",
      "domain": 2,
      "stem": "Lingua Bridge Translations runs a coordinator with a terminology subagent and a synthesis subagent that assembles translated documents. Traces show the synthesis subagent asks the coordinator to check a client's approved term on almost every paragraph, and each round trip adds about 20 seconds. About one check in 50 needs the terminology subagent's nine research tools to resolve conflicting glossaries. A trial that also gave the synthesis subagent those nine tools made it pick the wrong assembly tool more often. Client glossaries run to tens of thousands of entries. What should the team change?",
      "options": [
        "Merge the terminology and synthesis subagents into one agent that checks terms itself while it assembles documents.",
        "Have the coordinator place the client's full glossary in each synthesis prompt, so that the synthesis subagent need not ask.",
        "Give the synthesis subagent the terminology subagent's research tools, and let it settle terminology questions itself.",
        "Give the synthesis subagent one tool that returns a client's agreed term, and route glossary conflicts via the coordinator."
      ],
      "answer": 3,
      "explanation": "Reasoning. Most of the delay comes from a simple, frequent need being routed through the coordinator. A narrow look-up tool gives the synthesis subagent direct access to a client's terms without the nine research tools, which the trial showed make it choose its assembly tools less reliably. The rare conflicting-glossary case still goes through the coordinator to the specialist, so the role boundaries stay in place.\n\nWhy A is incorrect. This removes the delay, but the merged agent holds the research tools and the assembly tools together, the combination the trial showed leads to wrong assembly-tool choices.\n\nWhy B is incorrect. Glossaries of tens of thousands of entries would fill much of the synthesis subagent's context on every task.\n\nWhy C is incorrect. This is the setup the trial tested, and the synthesis subagent then picked the wrong assembly tool more often, all to serve one case in 50.\n\nWhy D is correct. The frequent, simple lookup happens directly through one added tool, and the rare complex case still reaches the specialist through the coordinator.",
      "sources": [
        "https://code.claude.com/docs/en/agent-sdk/subagents",
        "https://www.anthropic.com/research/multi-agent-research-system"
      ]
    },
    {
      "id": "timo-ccar-f-31",
      "scenario": "",
      "domain": 5,
      "stem": "Moorland Ambulance Service's incident-review system has a coordinator that asks three subagents for prior incidents at an address. Last week the dispatch-records database timed out during one query, the records subagent returned an empty list marked as a success, and the final report stated that the address had no prior incidents. It had four. The other two sources answered normally. What should the records subagent return when its source times out?",
      "options": [
        "A generic 'records unavailable' status, so that the coordinator knows this source failed without extra detail to process.",
        "An empty list with a text note that the database was slow, so that the review continues without interruption.",
        "A timeout error giving the attempted query and any partial records, so that the coordinator can retry or note the gap.",
        "An error that stops the whole incident review, so that it waits until the dispatch-records database responds."
      ],
      "answer": 2,
      "explanation": "Reasoning. A timeout and a search with no matches are different events, but returning an empty list as a success made them look the same, and the coordinator reported a fact it never had. A structured error with the failure type, the attempted query and any partial results lets the coordinator choose a recovery step, and if it proceeds, mark the incident history as incomplete instead of presenting it as empty.\n\nWhy A is incorrect. It shows a failure but hides the failure type, the attempted query and any partial results, so the coordinator cannot judge whether a retry would help or what was already retrieved.\n\nWhy B is incorrect. An empty list with a free-text note still looks like a valid empty answer, and the coordinator gets no structured signal that the lookup failed, so it can repeat the error.\n\nWhy C is correct. The coordinator learns that the source failed, what was asked and what came back, and can retry or note the gap in the report.\n\nWhy D is incorrect. Stopping the whole review discards the two sources that answered and takes the recovery choice, such as retrying the query or reporting with the gap marked, away from the coordinator.",
      "sources": [
        "https://platform.claude.com/docs/en/api/errors",
        "https://platform.claude.com/docs/en/agents-and-tools/tool-use/handle-tool-calls"
      ]
    },
    {
      "id": "timo-ccar-f-32",
      "scenario": "",
      "domain": 1,
      "stem": "Liftwise Elevator Services' maintenance agent closes work orders with a close_work_order tool. Regulations require a safety sign-off, recorded through record_safety_signoff, before any work order closes. The system prompt states this rule, and the team has rewritten it twice in stronger terms. Audits still find about 1 in 150 orders closed without a sign-off. What should the team change?",
      "options": [
        "Move the sign-off rule to the start of the system prompt and repeat it at the end, so that it carries more weight.",
        "Have the application reject close_work_order calls for an order that has no successful record_safety_signoff result.",
        "Add a few-shot example showing a sign-off followed by a close, so that Claude learns the order the two steps must follow.",
        "Run a nightly audit that reopens orders closed without a sign-off and alerts the supervising engineer."
      ],
      "answer": 1,
      "explanation": "Reasoning. Instructions in a prompt shape behaviour probabilistically, so even strong wording leaves a small failure rate, which is what the audits show after two rewrites. When a rule must hold every time, the ordering has to be enforced outside the model: a prerequisite check that blocks the closing tool until the sign-off step has returned successfully makes the violation impossible rather than rarer.\n\nWhy A is incorrect. Moving and repeating the rule is still prompt guidance, so like the two rewrites it may lower the rate but cannot guarantee a sign-off before every close.\n\nWhy B is correct. A check in code runs on every close attempt, so an order without a sign-off cannot close.\n\nWhy C is incorrect. Examples improve consistency but are still guidance, so the failure rate stays above zero for a regulatory rule.\n\nWhy D is incorrect. This finds violations after they have happened instead of preventing them.",
      "sources": [
        "https://code.claude.com/docs/en/agent-sdk/hooks",
        "https://platform.claude.com/docs/en/agents-and-tools/tool-use/handle-tool-calls"
      ]
    },
    {
      "id": "timo-ccar-f-33",
      "scenario": "",
      "domain": 3,
      "stem": "Eastwater Rowing Club's membership app must move from its current payments library to a new provider's library. The change touches renewals, one-off fees and refunds in about 25 files; refund amounts are calculated from renewal records, and the new library offers two different ways to handle renewals. The club's treasurer must approve the renewal design before any code changes. How should the developer use Claude Code?",
      "options": [
        "Ask Claude Code to make the full migration with direct edits, then show the treasurer the finished diff for approval.",
        "Use plan mode to list the files that call the payments library, get that list approved, then migrate them with direct edits.",
        "Use plan mode to explore the code and propose an approach, then switch out of it to carry out the approved plan.",
        "Use plan mode for both the design and the code changes, so that every file edit happens inside plan mode."
      ],
      "answer": 2,
      "explanation": "Reasoning. The work has two stages with different needs. Choosing between two renewal designs, which also decides how refunds are calculated, across 25 files needs exploration and a proposal that the treasurer can approve before any code changes, which is what plan mode provides: Claude reads and plans but does not edit. Once the treasurer approves, the agreed changes are well defined, and direct execution can apply them.\n\nWhy A is incorrect. This changes code before the approach is approved, and a rejected design means reworking 25 files.\n\nWhy B is incorrect. The treasurer approves a file list, not a renewal design, so the choice between the two renewal designs, and with it the refund logic, is made only during the edits.\n\nWhy C is correct. Plan mode explores the code and proposes a plan without editing source files, which gives the treasurer a design to approve; leaving plan mode then lets Claude apply the approved edits.\n\nWhy D is incorrect. Plan mode is for exploring and proposing a plan, and in a standard session edits stay blocked until the plan is approved; once it is approved, Claude leaves plan mode to make the migration edits.",
      "sources": [
        "https://code.claude.com/docs/en/common-workflows",
        "https://code.claude.com/docs/en/best-practices"
      ]
    },
    {
      "id": "timo-ccar-f-34",
      "scenario": "",
      "domain": 4,
      "stem": "Starburst Fireworks uses Claude to review pull requests to its ignition-control firmware. Each finding has file, line, severity and message fields. Developers dismiss about 40% of findings, and the team wants to improve the review prompt, but the messages of dismissed findings are worded differently each time, which makes consistent grouping difficult. What should the team add to each finding?",
      "options": [
        "A free-text box where developers explain each dismissal, so that the team can read the reasons behind them.",
        "A rationale field where Claude explains in its own words why the finding matters, so developers can judge it.",
        "A detected_pattern field naming the triggering code construct from a fixed list, so dismissals can be counted.",
        "A confidence score from Claude on each finding, which developers can use to sort the weekly list of findings."
      ],
      "answer": 2,
      "explanation": "Reasoning. To improve the prompt, the team needs to know which kinds of code produce findings that developers reject. The existing messages lack consistent labels, so grouping them automatically is unreliable. A detected_pattern field that names the construct behind each finding from a fixed list, such as a retry loop or a pin-mapping table, turns dismissals into data that can be counted, so the team can see which constructs draw the most dismissals, investigate them as possible false-positive patterns and rewrite the criteria for those.\n\nWhy A is incorrect. Free-text reasons can be categorised later, but they do not themselves provide consistent labels for grouping dismissals by the code that triggered them.\n\nWhy B is incorrect. A free-text explanation adds more varied wording; it helps a developer read one finding but gives no consistent key for counting dismissals.\n\nWhy C is correct. A label from a fixed list for the triggering construct makes dismissals countable by type, which shows where the prompt needs work.\n\nWhy D is incorrect. Sorting by confidence does not show which code constructs produce the dismissed findings.",
      "sources": [
        "https://platform.claude.com/docs/en/build-with-claude/structured-outputs",
        "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices"
      ]
    },
    {
      "id": "timo-ccar-f-35",
      "scenario": "",
      "domain": 2,
      "stem": "Fairway Hills Golf Club's booking agent has 22 tools covering tee times, lessons, memberships, staff rotas and other club areas, though members use it only to book tee times and lessons. Logs show it often calls membership and staff-rota tools when a member asks for a tee time. On about 8% of booking turns, it replies in text promising to book and makes no tool call. The agent runs without extended thinking, with tool_choice set to auto. Which two changes should the team make? Select two. Each change fixes a separate problem.",
      "options": [
        "Add a system prompt line telling the agent to confirm a tool ran before it promises a booking.",
        "Limit the agent to the few tee-time and lesson tools its role needs, and remove the others.",
        "Set tool_choice to any during the booking-action step, so that the agent has to call a tool.",
        "Move the agent to a larger, more capable model tier that can choose better among its 22 tools.",
        "Set tool_choice to the tee-time booking tool on booking turns, so that those turns make a booking call."
      ],
      "answer": [
        1,
        2
      ],
      "explanation": "Reasoning. Two separate faults appear. The agent picks tools outside its role, and selection becomes less reliable as the number of tools grows, so trimming the set to what bookings need removes the wrong choices it is making. Text-only replies happen because tool_choice auto lets Claude choose plain text; setting tool_choice to any on booking turns requires a tool call while still letting the agent pick which one, which the stated settings allow.\n\nWhy A is incorrect. An instruction can lower the 8% but cannot guarantee a tool call the way tool_choice any can with these settings.\n\nWhy B is correct. With only the booking tools available, the membership and staff-rota tools it now calls by mistake are no longer options.\n\nWhy C is correct. With any, the API makes the response start with a tool call, so a promise in text alone cannot happen on the booking step, and the agent still picks which booking tool to call.\n\nWhy D is incorrect. A larger model may choose better but leaves the unneeded tools in place and does nothing to guarantee a tool call.\n\nWhy E is incorrect. Forcing the tee-time tool on booking turns makes a lesson booking call the tee-time tool as well, so lesson requests are booked with the wrong tool.",
      "sources": [
        "https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools"
      ]
    },
    {
      "id": "timo-ccar-f-36",
      "scenario": "",
      "domain": 1,
      "stem": "FreshFold Laundry's support agent issues refunds for damaged garments. Its prompt says to call verify_order before issue_refund, but logs show 11 refunds last month on orders that were never verified, two of them for orders that did not exist. On escalation, staff receive only the words 'Escalated by agent', and company policy keeps chat transcripts out of the staff ticketing tool, so staff ask customers to explain everything again. Which two changes should the team make? Select two. Each change fixes a separate problem.",
      "options": [
        "Have the agent try three more ways to resolve each case before it escalates, so that fewer cases reach staff.",
        "Give staff the full chat transcript in the ticketing tool, and have them read it before they contact the customer.",
        "Repeat the verification rule at the start and at the end of the prompt, so that the agent follows it on every refund.",
        "Block issue_refund in code until verify_order confirms that the order exists and belongs to the customer asking.",
        "Send staff a structured summary on escalation with the customer ID, the cause found, the amount and a recommended action."
      ],
      "answer": [
        3,
        4
      ],
      "explanation": "Reasoning. There are two independent workflow gaps. The verification step is only requested in the prompt, so the agent sometimes skips it; a prerequisite enforced in code keeps the refund tool blocked until verification has confirmed that the order exists and belongs to that customer, and a failed or unmatched result keeps it blocked. Separately, escalations carry no information, and staff cannot see the chat; a structured handoff with the customer ID, root cause, amount and recommended action gives staff the context they need to act without asking the customer to explain everything again.\n\nWhy A is incorrect. Fewer escalations do not help staff with the cases that still arrive with no context.\n\nWhy B is incorrect. Company policy keeps transcripts out of the ticketing tool, so this option is not available.\n\nWhy C is incorrect. The rule is already in the prompt and is being skipped; repeating it can reduce but not remove the failures.\n\nWhy D is correct. The refund tool cannot run until verification succeeds for that customer's order, so unverified and nonexistent orders cannot be refunded.\n\nWhy E is correct. Staff get what they need to act without the transcript, so customers do not have to repeat themselves.",
      "sources": [
        "https://code.claude.com/docs/en/agent-sdk/hooks",
        "https://platform.claude.com/docs/en/agents-and-tools/tool-use/handle-tool-calls"
      ]
    },
    {
      "id": "timo-ccar-f-37",
      "scenario": "",
      "domain": 5,
      "stem": "Lucky Ridge Lottery is mapping a legacy draw-engine codebase with Claude. In phase one, subagents traced how draws are seeded, scheduled and audited. In phase two, new subagents map the payout logic; their prompts describe only the payout task, and their transcripts show each one first re-tracing the seeding and scheduling code. The phase-one transcripts together are far larger than a subagent's context window. What should the team do before starting the phase-two subagents?",
      "options": [
        "Run /compact in the coordinator's session first, so that the coordinator has room for the payout findings.",
        "Summarise phase one's key findings and file locations, and include that summary in each phase-two prompt.",
        "Tell the phase-two subagents in their prompts not to explore the seeding and scheduling code again.",
        "List the files phase one read, without its findings, in each phase-two prompt, so that subagents know where to look."
      ],
      "answer": 1,
      "explanation": "Reasoning. These phase-two subagents received no phase-one findings in their prompts, so they rebuild that knowledge themselves. Passing raw transcripts is not possible at this size, and file locations alone say where the code is but not how it works. Condensing phase one into a summary of key findings and locations, and injecting it into the initial prompt of each phase-two subagent, carries the knowledge forward at a size that fits.\n\nWhy A is incorrect. This frees the coordinator's context, but the new subagents still start without the phase-one findings.\n\nWhy B is correct. A compact summary gives each new subagent what phase one learned, so it can start on the payout logic directly.\n\nWhy C is incorrect. Without the phase-one findings, a subagent that needs those flows would have to guess how they work.\n\nWhy D is incorrect. File locations point the subagents to the right code, but without the findings each one still has to re-trace that code to learn how seeding and scheduling work.",
      "sources": [
        "https://code.claude.com/docs/en/agent-sdk/subagents",
        "https://code.claude.com/docs/en/best-practices"
      ]
    },
    {
      "id": "timo-ccar-f-38",
      "scenario": "",
      "domain": 3,
      "stem": "A Maison Ambre Perfumes developer asks Claude Code for a quick direct change: let shop customers sign in with a one-time email code. While reading the code, Claude finds that login handling is spread across 20 files, that the loyalty service validates the session tokens the orders service issues, and that the feature could either extend the current session tokens or add a separate token service. The developer's manager wants the feature this week. What should the developer do next?",
      "options": [
        "Pick whichever design changes the fewest files and apply it directly, then let code review find any problems.",
        "Switch to plan mode and compare the two token designs across the affected files before any file is edited.",
        "Switch to plan mode for the orders service only, then apply the design that suits the orders service to the other files.",
        "Continue with direct edits as first requested, since the manager wants the feature this week and planning adds time."
      ],
      "answer": 1,
      "explanation": "Reasoning. The request looked like a small change, but the reading showed a multi-file change to login handling with two workable designs. Those are the conditions plan mode is meant for: Claude can explore the affected code and compare the designs without editing, so the developer chooses before any file changes. The deadline makes avoiding rework more important, not less.\n\nWhy A is incorrect. The fewest files is not the same as the right design, and review finds problems only after the work is done.\n\nWhy B is correct. Plan mode explores and designs without editing, so the design choice is made before changes spread across 20 files.\n\nWhy C is incorrect. The loyalty service validates the tokens the orders service issues, so a design chosen from the orders service alone can break loyalty; the comparison needs every affected service.\n\nWhy D is incorrect. Editing 20 files before choosing a design risks rework that costs more time than a planning step.",
      "sources": [
        "https://code.claude.com/docs/en/common-workflows",
        "https://code.claude.com/docs/en/best-practices"
      ]
    },
    {
      "id": "timo-ccar-f-39",
      "scenario": "",
      "domain": 4,
      "stem": "Coral Moon Pearl Farm extracts export invoices with Claude. About 6% fail validation because the export certificate number, which every export record must carry, is missing, and each is retried up to five times with the error; logs show every retry fails the same way. That number appears only on a separate export permit that is not sent with the invoice. Separately, auditors found invoices whose stated total did not match the sum of the line items, and the extraction passed them. Which two changes should the team make? Select two. Each change fixes a separate problem.",
      "options": [
        "Make the certificate number nullable in the schema and let these invoices pass validation without it.",
        "Stop retrying when the value is missing from the document sent, and route the invoice to staff to obtain the permit.",
        "Extract a calculated line-item total next to the stated total, and have code flag invoices where they differ.",
        "Require the certificate number as a non-null string in the schema, so that Claude must supply one for every invoice.",
        "Ask Claude to check its own arithmetic and confirm in its response that the stated total is correct."
      ],
      "answer": [
        1,
        2
      ],
      "explanation": "Reasoning. The failures have two causes. Retrying with error feedback works when the value is in the source but was extracted badly; here the number exists only on a separate permit that was never sent, so a retry cannot recover the real value and either fails again or risks an invented one. And a schema check accepts any well-formed total, so a stated total that disagrees with its line items passes. Stopping retries for absent data and comparing a calculated total with the stated total in code fix the two problems independently.\n\nWhy A is incorrect. A nullable field lets the invoice pass without a number every export record must carry, so the gap is hidden instead of resolved and the permit is still never obtained.\n\nWhy B is correct. A retry cannot recover a value the source does not contain, so routing the invoice ends the wasted attempts.\n\nWhy C is correct. Comparing the two totals in code catches invoices whose figures do not agree, which a schema check alone does not; the code can also recompute the sum from the extracted line items.\n\nWhy D is incorrect. Requiring a non-null certificate number when no document sent contains it cannot produce a correct value and pushes Claude to invent one.\n\nWhy E is incorrect. Claude's confirmation is an assurance in free text, not a value that code can compare, and the stated total it would confirm comes from the invoice itself. Extracting both totals as separate fields is what allows an explicit check.",
      "sources": [
        "https://platform.claude.com/docs/en/agents-and-tools/tool-use/strict-tool-use",
        "https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations"
      ]
    },
    {
      "id": "timo-ccar-f-40",
      "scenario": "",
      "domain": 1,
      "stem": "Redforge Steel Foundry's furnace-monitoring agent, built with the Claude Agent SDK, reads temperatures from three MCP tools. One reports Celsius, one Fahrenheit, and one raw sensor counts that convert to Celsius at 0.25 degrees per count. Logs show the agent ranking a 1,200 Fahrenheit reading as hotter than a 900 Celsius one. A system prompt note listing each tool's unit has not changed the results. The tools come from equipment vendors and cannot be modified. What should the team do?",
      "options": [
        "Ask the vendors to change their tools to report Celsius, and pause the agent until they do.",
        "Add a few-shot example to the system prompt that converts a Fahrenheit reading to Celsius.",
        "Add a PreToolUse hook that checks each temperature request and stops any invalid ones before they run.",
        "Add a PostToolUse hook that converts each tool's result to Celsius before the agent reads it."
      ],
      "answer": 3,
      "explanation": "Reasoning. The agent receives the same quantity in three units and compares the raw numbers, and a prompt note has not changed that. A PostToolUse hook runs after each tool returns and can replace the result before Claude processes it, so converting every reading to Celsius there gives the agent consistent data deterministically, without depending on the model to convert correctly each time and without changing the vendors' tools.\n\nWhy A is incorrect. The tools cannot be modified, so this leaves the agent paused with no fix in sight.\n\nWhy B is incorrect. This is still prompt guidance like the unit note that already failed; examples may help, but they do not enforce conversion on every returned reading.\n\nWhy C is incorrect. PreToolUse runs before the tool, on the request, so it never sees the readings that need converting.\n\nWhy D is correct. The conversion runs in code on every result before the agent reads it, so the agent compares values in one unit instead of relying on its own conversions.",
      "sources": [
        "https://code.claude.com/docs/en/agent-sdk/hooks"
      ]
    },
    {
      "id": "timo-ccar-f-41",
      "scenario": "",
      "domain": 2,
      "stem": "A Wordsmith Language School developer has a Claude Code agent connected to an MCP server for course schedules and adds a second MCP server for student records. Both servers show as connected. The developer asks how to make the agent switch from the schedule server to the records server when a question is about a student. What should the developer do?",
      "options": [
        "Disconnect the schedule server before each student question, and reconnect it once that question is answered.",
        "Start a separate Claude Code session for student questions, since one session can use only one MCP server at a time.",
        "Keep both servers configured, since the agent already has both servers' tools and picks what each question needs.",
        "Add a system prompt line naming the active server, and change that line whenever the topic moves to students."
      ],
      "answer": 2,
      "explanation": "Reasoning. Claude Code makes the tools of every connected MCP server available in the same session. There is no notion of an active server to switch between: the agent picks the tool that fits each request from the combined set, guided by each tool's name and description.\n\nWhy A is incorrect. Disconnecting removes tools the agent may still need and adds manual steps for no benefit.\n\nWhy B is incorrect. A session is not limited to one MCP server; the tools of every connected server are available in it at once.\n\nWhy C is correct. Tools from every connected server are available together, so the agent chooses among them per question.\n\nWhy D is incorrect. There is no active server to name; both sets of tools are already available, so the manual switch adds nothing.",
      "sources": [
        "https://code.claude.com/docs/en/mcp"
      ]
    },
    {
      "id": "timo-ccar-f-42",
      "scenario": "",
      "domain": 3,
      "stem": "A Greystone Quarry developer asks Claude Code to add caching to the blast-scheduling service, which reads weather forecasts, crew rosters and regulatory blast windows. The developer has never built a cache. Claude's first version served the previous day's blast windows after a regulator update, and the developer has not yet worked out how often each source changes. Which step should the developer take before Claude writes the next version?",
      "options": [
        "Ask Claude to clear the whole cache whenever a new weather forecast arrives, so that all sources refresh together.",
        "Ask Claude to copy a caching design from a popular open-source project and adapt it to this service.",
        "Ask Claude to give every cached item a short expiry time, so that stale data clears within a few minutes.",
        "Ask Claude to question the developer on how fresh each data feed must be and what to do when one fails."
      ],
      "answer": 3,
      "explanation": "Reasoning. The first version served stale data because the developer had not yet worked out how often each source changes, and the developer lacks the experience to know which questions a cache design must answer. Having Claude interview the developer before implementing brings those questions up, such as how regulator updates arrive, how stale a forecast may be and what to do when a source is unavailable, so the developer can find the answers and the next version is built on stated requirements.\n\nWhy A is incorrect. This ties every refresh to the forecast schedule before anyone has established how often regulatory windows change, so an update between forecasts can still be served stale.\n\nWhy B is incorrect. A borrowed design does not know when regulatory windows change, which is the problem the first version had.\n\nWhy C is incorrect. A blanket expiry guesses at the freshness requirement and may still serve outdated regulatory windows between refreshes; how each source changes and what to do on failure have to be established first.\n\nWhy D is correct. Being questioned brings out the refresh and failure requirements that neither the developer nor the first version addressed, before any more code is written.",
      "sources": [
        "https://code.claude.com/docs/en/best-practices"
      ]
    },
    {
      "id": "timo-ccar-f-43",
      "scenario": "",
      "domain": 4,
      "stem": "Verbatim Court Transcription summarises hearing transcripts through the Message Batches API and has committed to deliver all summaries within 30 hours of receiving the transcripts. The job's budget covers batch rates only. The team submitted a batch of 12,000 requests as soon as the transcripts arrived, and it ended 3 hours later. Results show 11,100 succeeded and 900 returned an input-length error; each of those 900 transcripts is two to three times longer than the longest that succeeded. What should the team do next?",
      "options": [
        "Find the 900 failures by custom_id, split each transcript into chunks, and submit only those in a new batch.",
        "Resubmit all 12,000 requests with a shorter prompt in one new batch that returns every result together.",
        "Split the 900 failed transcripts into chunks and send them as synchronous requests, so they finish in minutes.",
        "Resubmit the 900 failed requests unchanged in a new batch, since batch errors are often only temporary."
      ],
      "answer": 0,
      "explanation": "Reasoning. Batch results report each request's outcome against its custom_id, so the failed requests can be picked out without touching the successful ones. The failures have a clear cause, input that is too long, so resubmitting them needs a change: splitting each long transcript into chunks and combining the chunk summaries. The budget rules out standard-rate requests, and with 27 hours left and batches processed within a 24-hour window, a new batch of only the chunked requests is the step that fits both the budget and the remaining time. Completion is not guaranteed, so the team should monitor the batch and leave time to handle any request that fails or expires.\n\nWhy A is correct. Only the failed work is redone, with the change that removes the cause of the error, at batch rates; a new batch's processing window fits the remaining time, although it does not guarantee delivery.\n\nWhy B is incorrect. This pays again for 11,100 results the team already has and does not shorten the long transcripts.\n\nWhy C is incorrect. Chunking fixes the length problem, but synchronous requests are billed at standard rates, which the job's budget does not cover.\n\nWhy D is incorrect. The requests failed because of their length, so the same requests would fail again.",
      "sources": [
        "https://platform.claude.com/docs/en/build-with-claude/batch-processing"
      ]
    },
    {
      "id": "timo-ccar-f-44",
      "scenario": "",
      "domain": 1,
      "stem": "SnackPoint Vending's service agent, built with the Claude Agent SDK, issues refund credits through an issue_credit tool and checks machines through three stock tools. The system prompt says credits above £20 need a supervisor's approval, but logs show the agent issued a £35 credit after a customer insisted. The stock tools return Unix timestamps, ISO 8601 strings and text such as '3 Dec 14:05', each with a documented timezone and year, and the agent puts restock events in the wrong order. Which two changes should the team make? Select two. Each change fixes a separate problem.",
      "options": [
        "State the £20 limit in bold in the system prompt, with an example of the agent refusing a larger credit.",
        "Tell the agent in its system prompt to convert each stock-tool time to ISO 8601 before ordering restock events.",
        "Add a PreToolUse hook that denies issue_credit calls above £20 and routes each one to human review.",
        "Add a PostToolUse hook that reverses any credit above £20 after issue_credit completes and alerts a supervisor.",
        "Add a PostToolUse hook that converts every stock-tool time to UTC ISO 8601 before the agent reads it."
      ],
      "answer": [
        2,
        4
      ],
      "explanation": "Reasoning. Each problem needs a hook at a different point. The credit limit is a business rule that must hold every time, so it belongs in a PreToolUse hook that inspects the outgoing call and denies it above the limit, sending the case to human review instead. The ordering errors come from three time formats with different conventions, so a PostToolUse hook that applies each tool's documented timezone and year and converts the results to one unambiguous form gives the agent consistent data before it reasons about it.\n\nWhy A is incorrect. Prompt guidance can be argued past, as the £35 credit shows, so it cannot guarantee the limit.\n\nWhy B is incorrect. The model may still convert some formats wrongly, while a hook converts them the same way every time.\n\nWhy C is correct. The check runs in code before issue_credit executes, so an over-limit credit is stopped and sent for human review however hard the customer insists.\n\nWhy D is incorrect. The credit has already been issued when this runs, so the policy is broken before the reversal, and alerting a supervisor afterwards does not restore the approval step.\n\nWhy E is correct. Times converted to UTC using each tool's documented conventions reach the agent in one format, so ordering restock events no longer depends on the agent reading three formats correctly.",
      "sources": [
        "https://code.claude.com/docs/en/agent-sdk/hooks"
      ]
    },
    {
      "id": "timo-ccar-f-45",
      "scenario": "",
      "domain": 5,
      "stem": "Hearthstone Mortgages extracts applicant income from payslips and bank statements, and extractions with a confidence above 0.9 are approved without review. An audit of 2,000 approved files found errors in 60. Of those, 52 had confidence above 0.97, and 55 came from applications where payslip income and bank deposits differed by more than 10%, which is about 5% of applications. Extractions at or below 0.9 already send about 4% of applications to review. The four reviewers can check about 10% of applications, and the lender cannot add more. What should the team change?",
      "options": [
        "Have Claude choose the more reliable income source when the two disagree, and then approve the result automatically.",
        "Raise the auto-approval threshold to 0.97, so that only the most certain extractions skip human review.",
        "Send every application to a reviewer until the error rate falls, then return to approval above 0.9.",
        "Route applications whose two income sources disagree by more than the 10% margin to a reviewer, whatever the score."
      ],
      "answer": 3,
      "explanation": "Reasoning. The audit shows that the model's confidence did not reflect the real risk: most errors scored above 0.97, and nearly all came from applications whose source documents contradict each other. A routing rule based on the contradiction itself catches those files regardless of the score, while extractions above 0.9 with consistent sources continue through automatic approval. That segment is about 5% of applications, so together with the 4% already sent for review the load stays within the reviewers' capacity of about 10%.\n\nWhy A is incorrect. Applications whose sources disagree hold 55 of the 60 audited errors, and this leaves exactly those files to the model's own judgement with no human check, although its confidence scores did not flag them.\n\nWhy B is incorrect. 52 of the 60 errors scored above 0.97, so a higher threshold would still approve most of them.\n\nWhy C is incorrect. The reviewers can check about 10% of applications, so reviewing every one is beyond their capacity, and returning to the old rule brings back the same errors.\n\nWhy D is correct. Those applications hold 55 of the 60 errors and make up about 5% of volume; with the existing 4% of reviews, the load stays within what four reviewers can check.",
      "sources": [
        "https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations",
        "https://platform.claude.com/docs/en/build-with-claude/structured-outputs"
      ]
    },
    {
      "id": "timo-ccar-f-46",
      "scenario": "",
      "domain": 2,
      "stem": "ExpoHall Events' developers all need Claude Code connected to the company's exhibitor-database MCP server, which requires an API token. Today each new hire sets the server up by hand from a wiki page, and setup mistakes cost most of their first day. The token must not appear in the repository, and new hires should get the server when they clone the repository. One developer also wants to try an experimental floor-plan MCP server without it appearing for teammates. Which two configurations should the team use? Select two. Each configuration meets a separate need.",
      "options": [
        "Add the floor-plan server at user scope, so that it is stored only in that developer's ~/.claude.json.",
        "Add the exhibitor-database server to the project .mcp.json, with the token written as ${EXHIBITOR_TOKEN}.",
        "Have each developer add the exhibitor-database server to their own ~/.claude.json, following a wiki page.",
        "Add the floor-plan server to the project .mcp.json, and ask teammates to decline it when Claude Code asks.",
        "Add the exhibitor-database server, token included, to a project .mcp.json that is listed in .gitignore."
      ],
      "answer": [
        0,
        1
      ],
      "explanation": "Reasoning. The two servers have different audiences. A server the whole team needs belongs in the project-scoped .mcp.json, which is committed and shared with everyone who clones the repository (each developer approves it once in an interactive session), and environment variable expansion lets that file refer to the token without containing it. A server one developer is trying alone belongs in that developer's own configuration, stored in ~/.claude.json, where teammates never see it.\n\nWhy A is correct. User-scoped servers live in the developer's own configuration and are not shared through the repository.\n\nWhy B is correct. The shared file reaches everyone who clones the repository, and the token is read from each developer's environment.\n\nWhy C is incorrect. Adding the server by hand from a wiki page is still manual setup for each new hire: it keeps the token out of the repository, but new hires do not get the server when they clone it.\n\nWhy D is incorrect. This puts the experimental server in front of every teammate, which the developer wants to avoid.\n\nWhy E is incorrect. An ignored file keeps the token out of the repository, but it is never committed either, so new hires who clone the repository get no server.",
      "sources": [
        "https://code.claude.com/docs/en/mcp"
      ]
    },
    {
      "id": "timo-ccar-f-47",
      "scenario": "",
      "domain": 1,
      "stem": "Harvest Table Food Bank's donations fell 30% last quarter, and an analyst asks Claude to find out why, using donor, campaign and regional data. Last year a similar drop was investigated with a fixed plan of donor, then campaign, then regional analysis. All three analyses ran in full without finding the cause; cancelled local events in two regions surfaced only from a follow-up question written after reading the regional result. This year nobody yet knows whether the drop is regional, campaign-driven or donor-driven. How should the investigation be structured?",
      "options": [
        "Have a coordinator run one broad first analysis, then write each next subtask from the findings it returns.",
        "Reorder last year's plan to analyse regions first, then campaigns, then donors, and run all three steps.",
        "Run the donor, campaign and regional analyses in parallel subagents, then merge their results into one summary.",
        "Give Claude all three data sets in one request and ask for a ranked list of likely causes with evidence."
      ],
      "answer": 0,
      "explanation": "Reasoning. This is an open-ended investigation in which the next question depends on what the data shows. Last year all three fixed analyses ran in full without finding the cause, which came from a follow-up question that no plan set in advance contained. Adaptive decomposition creates each subtask from the findings of the step before, which is the pattern for investigations whose path cannot be known in advance.\n\nWhy A is correct. The first analysis narrows the search, and each later subtask is chosen from what it found, so effort goes where the data points.\n\nWhy B is incorrect. Regions first would have suited last year's drop, but this year's cause is unknown, and last year even the regional analysis needed a follow-up question to reach the cause.\n\nWhy C is incorrect. Running the same three fixed analyses side by side changes when they finish, not what they ask; last year all three ran in full without finding the cause, which needed a follow-up question written from one result.\n\nWhy D is incorrect. One pass gives no chance to follow what the data shows before deciding where to look next, and the ranking rests on a single unchecked reading of all three data sets.",
      "sources": [
        "https://www.anthropic.com/research/building-effective-agents"
      ]
    },
    {
      "id": "timo-ccar-f-48",
      "scenario": "",
      "domain": 3,
      "stem": "Big Top Touring Circus uses Claude Code to build its seat-allocation code. Each time the developer reports a broken case in prose, such as a group booking that spans two seating sections, Claude fixes it but breaks an earlier case, such as wheelchair spaces beside companion seats. The developer has already described all the seating rules in detail twice. What should the developer do?",
      "options": [
        "Fix each broken case in a new Claude Code session, so that earlier attempts do not confuse later ones.",
        "Describe all the seating rules again in one longer message, so that Claude keeps every rule in mind at once.",
        "Write tests for the expected seating behaviour and known edge cases, then iterate by sharing the failures.",
        "Ask Claude to review its own code for broken edge cases after each fix, before handing the code back."
      ],
      "answer": 2,
      "explanation": "Reasoning. Prose bug reports give Claude no repeatable check on the earlier cases, so a fix for one case can break another before anything catches it. Executable tests for expected behaviour and the known edge cases give Claude objective feedback, and sharing the failing tests tells it exactly what broke. Running the suite after each change reveals regressions in the cases the tests cover.\n\nWhy A is incorrect. A new session drops the rules already described and still gives Claude no automated check on the earlier cases, so each fix can still break another.\n\nWhy B is incorrect. The rules have already been described in detail twice, and a third description is not a check.\n\nWhy C is correct. Tests check the known cases on every change, so a fix that breaks one of them shows up as soon as the suite runs.\n\nWhy D is incorrect. A self-review from the same session has no objective check and tends to repeat its earlier reasoning.",
      "sources": [
        "https://code.claude.com/docs/en/best-practices",
        "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices"
      ]
    },
    {
      "id": "timo-ccar-f-49",
      "scenario": "",
      "domain": 4,
      "stem": "Meridian Motor Group runs two Claude workloads. One reviews each pull request to its dealer-management system; the merge stays blocked until the review finishes, and developers expect it within minutes. The other writes a daily inventory report from 14 dealerships' sales, which managers review at a meeting two days later. In a pilot that sent both through the Message Batches API, most reviews returned within an hour but one merge waited nine hours, and every report arrived in time. Finance wants to lower the cost of both. Which approach should the team use?",
      "options": [
        "Use synchronous requests for the pull-request review and the Message Batches API for the daily report.",
        "Use the Message Batches API for both, and resend any review still waiting after an hour as a synchronous request.",
        "Use standard synchronous requests for both workloads, keeping both of them on the same fast path.",
        "Use the Message Batches API for both workloads, since it costs less than standard requests for the same work."
      ],
      "answer": 0,
      "explanation": "Reasoning. The Message Batches API costs less but processes requests asynchronously with no latency guarantee, and a batch can take up to 24 hours, after which unprocessed requests expire; the pilot shows most reviews back within an hour and one taking nine. A report reviewed two days later has room for that, including time to resubmit any expired request; a review that blocks a merge and is expected within minutes does not. Matching each workload to its latency need saves cost where waiting is acceptable and keeps developers unblocked where it is not.\n\nWhy A is correct. The blocking review gets a prompt answer, and the daily report gets the lower batch cost with time to spare before the meeting.\n\nWhy B is incorrect. Developers expect the review within minutes, so waiting up to an hour before the fallback still blocks merges far longer than that.\n\nWhy C is incorrect. The daily report is not needed for two days, so this gives up the batch saving for no benefit.\n\nWhy D is incorrect. The pilot shows that a batched review can keep a merge blocked for hours.",
      "sources": [
        "https://platform.claude.com/docs/en/build-with-claude/batch-processing"
      ]
    },
    {
      "id": "timo-ccar-f-50",
      "scenario": "",
      "domain": 5,
      "stem": "Keystone Property Management extracts rent, dates and break clauses from leases, and every extraction is reviewed by staff. It wants to stop reviewing most of them. Each extraction comes with one confidence score for the whole lease, and nobody has checked whether high scores match correct extractions. Staff have already checked every field of 2,000 past leases and found errors in 9% of break clauses but fewer than 1% of rent amounts. Which two changes should the team make before reducing review? Select two. The two changes work together.",
      "options": [
        "Run the model on 300 new leases with full review still in place, and compare its results with staff before any change.",
        "Calibrate one threshold for the lease score against the 2,000 checked leases, with all fields pooled together.",
        "Have the model give a confidence score for each extracted field instead of one score per lease.",
        "Ask the model to explain its confidence for each lease, so that reviewers can decide whether to trust it.",
        "Set the review thresholds by comparing the model's confidence scores with the staff-checked fields in the 2,000 leases."
      ],
      "answer": [
        2,
        4
      ],
      "explanation": "Reasoning. A single score per lease cannot show which field might be wrong, and the checked leases show error rates that differ sharply by field. Field-level confidence gives a signal fine enough to route individual fields, and calibrating thresholds against the 2,000 checked leases turns that signal into a measured accuracy. Only the two together support a safe decision about which extractions can skip review.\n\nWhy A is incorrect. Running 300 more leases repeats a comparison the 2,000 staff-checked leases already provide, and it still leaves one score per lease and no calibrated threshold.\n\nWhy B is incorrect. Calibrating the lease score pools fields with very different error rates, so a lease with a correct rent and a wrong break clause gets one score that cannot single out the break clause.\n\nWhy C is correct. Field-level scores let review target the fields that are likely wrong instead of whole leases.\n\nWhy D is incorrect. An explanation is still the model's own view and does not measure accuracy against known answers.\n\nWhy E is correct. Comparing scores with known answers shows which score levels are actually reliable.",
      "sources": [
        "https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations",
        "https://platform.claude.com/docs/en/build-with-claude/structured-outputs"
      ]
    },
    {
      "id": "timo-ccar-f-51",
      "scenario": "",
      "domain": 1,
      "stem": "Brightbrick Toys asks Claude to review a 28-file change to the firmware of its talking robot. A single review of all 28 files returns a few general comments for most files, some repeated word for word. It misses that the motor module now sends speed in metres per second while the sound module still reads it as centimetres per second. What review structure should the team use?",
      "options": [
        "Run the single review with extended thinking enabled, giving Claude more reasoning across all 28 files.",
        "Review each file in its own pass for local issues, then run a separate pass on data passed between modules.",
        "Run the same single review three times, and keep only the comments that appear in at least two of the three runs.",
        "Review only the files with the most changed lines, since those are the most likely to contain defects."
      ],
      "answer": 1,
      "explanation": "Reasoning. One pass over 28 files spreads attention thinly, giving shallow, repeated comments and missing problems that only show when two modules are read together. Splitting the review into a pass for each file catches local issues in depth, and a separate integration pass that follows data between modules is where a unit mismatch between sender and receiver gets found.\n\nWhy A is incorrect. More reasoning on one large pass does not stop attention spreading thinly across 28 files.\n\nWhy B is correct. Per-file passes give each file full attention, and the integration pass looks specifically at data crossing modules.\n\nWhy C is incorrect. Repeating a shallow review repeats its gaps; agreement between runs does not add depth.\n\nWhy D is incorrect. The unit mismatch sits between two modules and may involve small edits, so this could skip it entirely.",
      "sources": [
        "https://www.anthropic.com/research/building-effective-agents",
        "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices"
      ]
    },
    {
      "id": "timo-ccar-f-52",
      "scenario": "",
      "domain": 2,
      "stem": "In a Claude Code session with Glob, Grep, Read and Bash enabled, a Saltmarsh Sea Salt developer asks Claude Code to list every batch configuration file in the repository. There are about 40 of these files, named like harvest.batch.yaml, in many different directories, and some of them contain no text that marks them as batch files. Claude's first attempt searched file contents for the word batch and listed 23 files. Which tool should Claude use instead?",
      "options": [
        "Grep again, with a wider content pattern that also matches the settings batch files use.",
        "Glob, with the pattern **/*.batch.yaml, to match file names in every directory.",
        "Read, opening each YAML file in the repository in turn to check whether it is a batch file.",
        "Bash, running a script that opens each directory and prints the YAML files it contains."
      ],
      "answer": 1,
      "explanation": "Reasoning. The request is about file names, not file contents. Glob finds files whose paths match a pattern, and **/*.batch.yaml matches that name ending at any depth. Grep searches inside files, which fails for the batch files that contain no identifying text.\n\nWhy A is incorrect. Grep searches file contents, and some of these files contain no text marking them as batch files, so even a wider content pattern would still miss them.\n\nWhy B is correct. Glob matches file paths against a pattern, so **/*.batch.yaml finds files with that name ending in any directory, whatever they contain.\n\nWhy C is incorrect. Reading every YAML file is slow and still relies on contents that may not identify the file.\n\nWhy D is incorrect. This lists every YAML file, not only the batch files, and Glob already matches by name.",
      "sources": [
        "https://code.claude.com/docs/en/tools-reference"
      ]
    },
    {
      "id": "timo-ccar-f-53",
      "scenario": "",
      "domain": 3,
      "stem": "Splash Valley Water Park's CI pipeline runs Claude Code with -p to write a change to the ticketing service and then, in the same session, asks Claude to review that change before a person merges it. The review has approved three changes in a row that a developer later found to contain defects, including an unhandled refund state, although the review criteria already require every refund state to be handled. Each approval restates the reasoning Claude gave while writing the change. What should the team change?",
      "options": [
        "Add the three missed defects to the review criteria, so that the review looks for those cases on every later change.",
        "Ask Claude at the end of the session to check its change again, more critically, before approving it.",
        "Run the review as a separate Claude Code invocation given the diff, the affected code and the criteria.",
        "Enable extended thinking in the generating session, so that its review step reasons more carefully."
      ],
      "answer": 2,
      "explanation": "Reasoning. A session that wrote the code still holds the reasoning that led to each decision, so when it reviews the change it tends to confirm those decisions instead of questioning them, as the approvals show. The criteria already cover the missed case, so the gap is not in what to check but in who checks. An independent invocation that receives the diff, the code around it and the criteria, without the generation reasoning, reviews the change fresh and is more likely to catch defects such as an unhandled state.\n\nWhy A is incorrect. The criteria already require every refund state to be handled, and adding known defect cases does not remove the generation context that biases the session's review of its own code.\n\nWhy B is incorrect. This is the same session reviewing again, with the same reasoning that produced the defects still in context.\n\nWhy C is correct. A reviewer that did not write the change has no generation reasoning to defend and reads the diff fresh.\n\nWhy D is incorrect. More reasoning in the same session still starts from the assumptions that produced the defects.",
      "sources": [
        "https://code.claude.com/docs/en/best-practices",
        "https://code.claude.com/docs/en/headless"
      ]
    },
    {
      "id": "timo-ccar-f-54",
      "scenario": "",
      "domain": 4,
      "stem": "Peak Fitness Gyms' app team gets about 60 automated review findings a week, each with a severity label and a self-reported confidence score. Developers closely examine about 15, highest severity first, and about half prove false. Confirmed and rejected findings had almost the same average confidence. In a trial, findings that two identical review runs both reported were confirmed 52% of the time. Which routing policy should the team adopt for close review?",
      "options": [
        "Keep the current severity order, and cap close review at the 15 highest-severity findings each week.",
        "Order close review by the confidence score that the review model reports with each finding, highest score first.",
        "Give close review first to findings that two identical review runs both report, then order the remaining findings by severity.",
        "Re-rate findings in an independent pass over the code, calibrated on checked findings, then review top-rated first."
      ],
      "answer": 3,
      "explanation": "Reasoning. Severity says how much a finding would matter if it were real, not whether it is real, and the self-reported confidence did not separate confirmed findings from rejected ones. Two identical runs share the same blind spots, so their agreement (52% confirmed) barely improved on the roughly half confirmed among the findings developers already examine. A separate pass that re-checks each finding against the code, without the reasoning that produced it, gives an independent rating that the team can calibrate against developer confirmations to direct limited review time toward findings more likely to be real.\n\nWhy A is incorrect. Developers already start with the highest severity and about half of those findings prove false, so capping the list keeps the same problem.\n\nWhy B is incorrect. Confirmed and rejected findings had almost the same average self-reported confidence, so the score gives no basis for ordering real findings ahead of false ones.\n\nWhy C is incorrect. Findings reported by both runs were confirmed 52% of the time, barely above the roughly half confirmed among the findings developers already examine, because identical runs can repeat the same false positive.\n\nWhy D is correct. A pass that checks each finding against the code apart from the run that produced it gives an independent rating, and calibrating it on findings already checked lets close review start with the findings more likely to be real.",
      "sources": [
        "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices",
        "https://code.claude.com/docs/en/best-practices"
      ]
    },
    {
      "id": "timo-ccar-f-55",
      "scenario": "",
      "domain": 1,
      "stem": "A Skyline Drone Surveys engineer paused an Agent SDK investigation into mislabelled survey tiles three weeks ago. The saved session holds dozens of query results from the survey database, which has since been fully re-imported with new record IDs. The engineer's notes show that the two conclusions reached still hold: the error starts in the tiling step, and only coastal tiles are affected. What should the engineer do to continue the investigation?",
      "options": [
        "Fork the saved session, so that the new branch keeps the earlier results while the original session stays unchanged.",
        "Start a new session with no earlier context, and have Claude investigate the mislabelled tiles from the start.",
        "Resume the saved session by its ID, and tell Claude that the survey database has been re-imported since then.",
        "Start a new session whose first prompt summarises the two findings and the open questions in a set structure."
      ],
      "answer": 3,
      "explanation": "Reasoning. Resuming makes sense when most of the stored context is still valid. Here the conclusions hold, but every stored query result refers to records that no longer exist under those IDs, so a resumed session risks reasoning from stale data. Starting fresh with a structured summary of the conclusions and the open questions carries forward what is still true and leaves the old tool results behind.\n\nWhy A is incorrect. A fork copies the full history, so it carries the same out-of-date query results.\n\nWhy B is incorrect. Starting with no context drops the two conclusions the engineer's notes show still hold, so the work that reached them is repeated.\n\nWhy C is incorrect. Telling Claude about the re-import leaves every stored query result in its context, so it can keep reasoning from, and citing, the old record IDs.\n\nWhy D is correct. The new session keeps what still holds and has no out-of-date results to mislead it.",
      "sources": [
        "https://code.claude.com/docs/en/agent-sdk/sessions"
      ]
    },
    {
      "id": "timo-ccar-f-56",
      "scenario": "",
      "domain": 5,
      "stem": "The Civic Housing Institute's research system combines studies on rent control into a policy report. Four studies find that rent control reduced displacement, and none disagree. On rental supply, three studies find a fall and two find no change, and two of the three describe their own results as preliminary. The draft report presents both effects as settled and drops the word 'preliminary'. What should the team change in how the synthesis agent writes the report?",
      "options": [
        "Separate agreed findings from contested ones, and keep each study's own description of its results and methods.",
        "Leave out the two preliminary studies, and base the report only on studies that present final results.",
        "Report only the finding that most of the studies support on each question, so that readers get one clear conclusion.",
        "Average the supply effects across all five studies, and report that average as the institute's estimate."
      ],
      "answer": 0,
      "explanation": "Reasoning. The evidence differs in strength: the displacement finding is consistent across the supplied studies, while the supply finding is disputed and partly preliminary. Presenting both as settled erases that difference. Organising the report into findings consistent across the supplied studies and findings that remain contested, and keeping each study's own characterisation and method context, lets readers judge the supply question on the actual state of the evidence.\n\nWhy A is correct. Readers can tell the finding that is consistent across the supplied studies from the disputed one, and each study keeps its own qualifications and method context.\n\nWhy B is incorrect. Dropping them removes evidence instead of showing how strong it is, and still leaves the supply question disputed.\n\nWhy C is incorrect. Picking the majority on supply hides a live disagreement and the preliminary status of the evidence.\n\nWhy D is incorrect. Averaging hides the disagreement between the studies and drops the preliminary qualifications, so a contested question appears as one settled number.",
      "sources": [
        "https://www.anthropic.com/research/multi-agent-research-system",
        "https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations"
      ]
    },
    {
      "id": "timo-ccar-f-57",
      "scenario": "",
      "domain": 2,
      "stem": "Anchor Bay Marinas' berth-fee module has 70 files that nobody on the current team wrote, and no file name mentions extensions or surcharges. A customer was charged twice for a berth extension, and the fee summary shows the line 'extension surcharge applied' twice. In a session with Grep, Glob and Read enabled, Claude Code began by reading all 70 files in turn, and the session ran short of context before reaching the surcharge logic. How should Claude Code approach the next attempt?",
      "options": [
        "Glob for files with surcharge or extension in their names, then read each matching file before tracing.",
        "Grep for the 'extension surcharge applied' text, then read only the one file where that text is produced.",
        "Read the largest files in the module first, since the main fee calculation most likely sits in one of them.",
        "Grep for the 'extension surcharge applied' text, then read that file and follow the code that calls it."
      ],
      "answer": 3,
      "explanation": "Reasoning. Reading every file first fills context with code unrelated to the fault. A known string in the output gives a precise entry point: Grep finds where that text is produced. The duplicate line does not show where the defect sits; it could be in that file or in code that calls it. Reading the matching file and then following its callers and dependencies as needed traces the surcharge path step by step and keeps the context focused on files along that path rather than all 70.\n\nWhy A is incorrect. No file name mentions extensions or surcharges, so a name pattern finds nothing to read.\n\nWhy B is incorrect. Stopping at the matching file may miss repeated calls, retries or other logic elsewhere; the match is an entry point, not proof that all the relevant code is in that file.\n\nWhy C is incorrect. File size is a guess about where the logic sits, and it still fills context with unrelated code.\n\nWhy D is correct. The search finds an entry point, and following callers from it investigates the charging path without reading the whole module upfront.",
      "sources": [
        "https://code.claude.com/docs/en/tools-reference",
        "https://code.claude.com/docs/en/best-practices"
      ]
    },
    {
      "id": "timo-ccar-f-58",
      "scenario": "",
      "domain": 3,
      "stem": "Countyroad Highway Maintenance runs Claude Code in CI on every push to a pull request. Developers report that each run posts the same review comments again after every new commit, so pull requests fill with duplicates, including comments on issues already fixed. The same job generates tests for changed code, and reviewers reject about half because the suite already covers those cases. The job's logs show each run receives only the pull request diff. Which two changes should the team make? Select two. Each change fixes a separate problem.",
      "options": [
        "Post one summary comment per run instead of inline comments, so that duplicate findings are easier to ignore.",
        "Skip posting any review comment whose file and line number match a comment already on the pull request.",
        "Give the review run its earlier findings and their comment IDs, so it updates or resolves those and posts only new ones.",
        "Include the existing test files for the changed code in the context of the test-generation run.",
        "Add a CLAUDE.md line asking Claude to avoid repeating itself in its review comments and generated tests."
      ],
      "answer": [
        2,
        3
      ],
      "explanation": "Reasoning. Both problems come from missing context: each run receives only the diff. The review cannot know what it already reported, so it reports everything again; giving it the earlier findings and their comment IDs lets it update unresolved comments, resolve fixed ones and post only new issues. Test generation cannot avoid duplicating tests it has never seen; including the existing test files fixes that independently.\n\nWhy A is incorrect. This changes how duplicates look without stopping them, and reviewers still have to sort old from new.\n\nWhy B is incorrect. New commits shift line numbers, so the same finding reappears at a new line and is posted again, while comments on fixed issues stay in place.\n\nWhy C is correct. With earlier findings and comment IDs, the review updates or resolves what it already raised instead of posting it again, and posts only new issues.\n\nWhy D is correct. Seeing the current tests lets generation avoid cases the suite already covers.\n\nWhy E is incorrect. Each run receives only the diff, so Claude cannot avoid repeating findings and tests it cannot see.",
      "sources": [
        "https://code.claude.com/docs/en/github-actions",
        "https://code.claude.com/docs/en/headless"
      ]
    },
    {
      "id": "timo-ccar-f-59",
      "scenario": "",
      "domain": 4,
      "stem": "Terminal Park Airport Parking has Claude Code write a 30-file change to its pricing engine and then, in the same session, review it. The review calls the discount rounding correct in one file and flags the same rounding as a bug in another. Testers later found that the booking service sends prices in pence while the invoice service reads pounds. Asked about a weekend-surcharge defect, the session restated the reasoning it used when writing that code. Which two changes should the team make? Select two. Each change fixes a separate problem.",
      "options": [
        "Ask the same session to review the change again with extended thinking, so that it reasons longer about each file.",
        "Run the review in a new Claude instance, and give it the full generating-session transcript as context.",
        "Review all 30 files together in one pass on a more capable model tier, so that it sees every file at once.",
        "Run the review in a separate Claude instance that has not seen the reasoning used to write the change.",
        "Split the review into a pass for each file plus a separate pass that checks data passed between files."
      ],
      "answer": [
        3,
        4
      ],
      "explanation": "Reasoning. Two separate weaknesses show. One large pass spreads attention thinly, so the same rounding gets opposite verdicts and data crossing services goes unchecked; per-file passes plus an integration pass address that. Separately, the session that wrote the code defends its own reasoning when asked about defects; an independent instance without that context reduces that risk.\n\nWhy A is incorrect. Longer reasoning in the same session still starts from the reasoning that wrote the code.\n\nWhy B is incorrect. A new instance that reads the generating transcript takes on the reasoning it is meant to check, so it can still defend the earlier decisions.\n\nWhy C is incorrect. A more capable model reviewing all 30 files in one pass still spreads its attention across every file, so contradictory verdicts and unchecked data between services remain likely.\n\nWhy D is correct. A reviewer without the generation context is less likely to defend earlier decisions and reads the code as written.\n\nWhy E is correct. Focused passes reduce contradictions caused by thin attention, and the integration pass checks data crossing services.",
      "sources": [
        "https://code.claude.com/docs/en/best-practices",
        "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices"
      ]
    },
    {
      "id": "timo-ccar-f-60",
      "scenario": "",
      "domain": 1,
      "stem": "A Pampered Paws Grooming developer has an Agent SDK session in which Claude analysed the booking code and mapped how appointments, groomers and reminders interact; the analysis took most of a day, and nothing else has run in that session since. The team wants to try two refactoring approaches from that analysis, one splitting the booking service and one adding an event queue, each in its own git worktree, and neither should be influenced by the other's reasoning. How should the developer set up the two attempts?",
      "options": [
        "Create two forks of the analysis session, one per approach, each with its own session ID and the analysis history.",
        "Start two new sessions, and have each one repeat the full analysis of the booking code before refactoring.",
        "Resume the analysis session in each worktree in turn, and ask Claude to disregard the first approach before the second.",
        "Run both approaches in the analysis session at the same time, keeping their notes in separate sections."
      ],
      "answer": 0,
      "explanation": "Reasoning. Resuming continues one history, so a second approach tried in the same session carries the first approach's reasoning. Forking creates a new session that starts with a copy of the original history and then diverges, with its own session ID, while the original stays unchanged. Two forks from the analysis session, in which nothing else has run, give both approaches the day's analysis while keeping their reasoning apart; forking branches the conversation, not the files, so each fork still runs in its own worktree.\n\nWhy A is correct. Each fork starts from the full analysis and then keeps its own separate history.\n\nWhy B is incorrect. This keeps the attempts apart but spends another day on each repeated analysis.\n\nWhy C is incorrect. Resuming one session in turn means the second attempt carries the first attempt's reasoning in its history, and an instruction to disregard it does not remove it.\n\nWhy D is incorrect. One shared history means each approach can see and be influenced by the other.",
      "sources": [
        "https://code.claude.com/docs/en/agent-sdk/sessions"
      ]
    }
  ]
};
