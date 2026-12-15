// Claude Certified Architect – Foundations · Community mix 2
// Source: Cred Farmer, Claude Mock Exams, CertSafari, CCA-F Practice, Your AI Department, Preporato, Zero to Hero, https://credfarmer.com/ (unofficial practice material)
window.EXAM_DATA = {
  "id": "architect-foundations/community-mix-2",
  "name": "Community mix 2",
  "kind": "mock",
  "title": "Claude Certified Architect – Foundations",
  "subtitle": "Community mix 2 · 60 questions",
  "timeLimitSec": 7200,
  "passScaled": 720,
  "note": "Unofficial CCAR-F practice by Cred Farmer, Claude Mock Exams, CertSafari, CCA-F Practice, Your AI Department, Preporato, Zero to Hero: 60 questions in 120 minutes, like the real exam, weighted by the exam guide's domains. 4 are multiple response: the question says how many answers to select, and it scores only when every pick is right.",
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
    "name": "Cred Farmer, Claude Mock Exams, CertSafari, CCA-F Practice, Your AI Department, Preporato, Zero to Hero",
    "url": "https://credfarmer.com/"
  },
  "questions": [
    {
      "id": "architect-foundations-community-mix-2-1",
      "scenario": "",
      "domain": 4,
      "stem": "A prompt for summarizing meeting notes should also flag decisions and owners. Where do those requirements go?",
      "options": [
        "Stated explicitly as required output sections, with an example",
        "Implicitly, since a well-written summary includes decisions and owners",
        "In the system prompt as a general instruction to 'capture action items'",
        "In a second call after the summary, so each call has one job"
      ],
      "answer": 0,
      "explanation": "Required elements are stated, structured, and shown, not assumed. A second call is decomposition, which can be fine, but the requirement still has to be stated somewhere; a vague 'action items' line is not a required section.",
      "sources": []
    },
    {
      "id": "architect-foundations-community-mix-2-2",
      "scenario": "",
      "domain": 3,
      "stem": "Which is a sensible use of a Claude Code skill?",
      "options": [
        "A packaged procedure like 'write a release note from merged PRs' with its own instructions and helper files",
        "A per-task override that switches the session to a different model for that procedure",
        "A place to store the API keys and tokens the procedure needs, loaded only when invoked",
        "A replacement for CLAUDE.md that holds all project conventions and commands in a single file loaded on demand"
      ],
      "answer": 0,
      "explanation": "Skills package reusable procedures with their supporting files. Project conventions belong in CLAUDE.md, and secrets belong in environment configuration, not in a skill.",
      "sources": []
    },
    {
      "id": "architect-foundations-community-mix-2-3",
      "scenario": "",
      "domain": 5,
      "stem": "What goes in a memory file that an agent maintains across sessions?",
      "options": [
        "Every tool result, so the agent can avoid repeating calls it already made",
        "Decisions, open items, and pointers to sources, kept short and current",
        "Full transcripts of each session so nothing is lost between runs",
        "Credentials and endpoints the agent needs, so it can start without setup"
      ],
      "answer": 1,
      "explanation": "Durable, compact state. Transcripts and tool results bloat the file, and credentials belong in secure configuration.",
      "sources": []
    },
    {
      "id": "architect-foundations-community-mix-2-4",
      "scenario": "",
      "domain": 3,
      "stem": "A frontend repo's checked-in `CLAUDE.md` mixes team-wide conventions (component naming, the test runner to use) with one engineer's personal preferences (\"respond tersely\", \"show diffs vim-style\"). Teammates complain that their sessions now pick up the personal preferences. Which two changes should you make? Select TWO.",
      "options": [
        "Move the entire file into that engineer's `~/.claude/CLAUDE.md` so the repository stays clean.",
        "Relocate the personal preferences into the engineer's own user-level `~/.claude/CLAUDE.md`.",
        "Convert the personal preferences into a project slash command that teammates simply avoid running.",
        "Keep the team-wide conventions in the project `CLAUDE.md` so every teammate's sessions load them.",
        "Duplicate the team conventions into a `CLAUDE.md` in each subdirectory so they take precedence."
      ],
      "answer": [
        1,
        3
      ],
      "explanation": "The memory hierarchy separates audiences: user-level `~/.claude/CLAUDE.md` follows one person across their projects, which is exactly where individual style preferences belong, while the version-controlled project `CLAUDE.md` is the shared home for conventions every teammate should inherit. Splitting the content along that line gives each instruction the scope it was written for.",
      "sources": []
    },
    {
      "id": "architect-foundations-community-mix-2-5",
      "scenario": "",
      "domain": 3,
      "stem": "A CI pipeline needs to parse Claude's response programmatically to decide whether a build step should fail. The team wants the reply to always match a specific JSON shape, for example an object with a boolean `passed` field and an array of `issues` strings, regardless of how Claude phrases its reasoning. Which invocation achieves this?",
      "options": [
        "claude -p \"review this diff\" --output-format json --json-schema '{\"type\":\"object\",\"properties\":{\"passed\":{\"type\":\"boolean\"},\"issues\":{\"type\":\"array\",\"items\":{\"type\":\"string\"}}},\"required\":[\"passed\",\"issues\"]}'",
        "claude -p \"review this diff and reply with a boolean passed and a list of issues\" --output-format json --max-turns 1",
        "claude -p \"review this diff\" --output-format stream-json --verbose --include-partial-messages --max-turns 1",
        "claude -p \"review this diff\" --append-system-prompt \"Reply only with a JSON object: {passed: boolean, issues: string[]}\""
      ],
      "answer": 0,
      "explanation": "A. Correct. Combining --output-format json with --json-schema validates the model's structured output against the supplied schema and returns it in the structured_output field, giving a guaranteed machine-parseable shape.\n\nB. --output-format json only wraps the run in a JSON envelope. Claude's answer still sits in the result field as free-form text, so passed and issues are not guaranteed to appear in a fixed shape.\n\nC. stream-json with --verbose and partial messages emits a stream of turn-by-turn events for live display. Nothing in it validates or constrains the final answer to a passed/issues object, and the event stream is harder to parse.\n\nD. Putting the JSON shape in the system prompt is only an instruction. Nothing validates the reply against a schema, so Claude can still add prose, drop a field or change a type, and the CI step cannot rely on the shape.",
      "sources": []
    },
    {
      "id": "architect-foundations-community-mix-2-6",
      "scenario": "",
      "domain": 5,
      "stem": "Which is a symptom of too little context rather than too much?",
      "options": [
        "Responses slow down and cost per turn rises as the conversation grows longer",
        "Cache misses increase because the shared prompt prefix changes from one turn to the next as history grows",
        "The model asks for information it should have, or guesses at details that were never provided",
        "Instructions from early in the conversation are contradicted late in the conversation"
      ],
      "answer": 2,
      "explanation": "Missing inputs show as guessing or asking. Contradictions late in a conversation are the overflow symptom.",
      "sources": []
    },
    {
      "id": "architect-foundations-community-mix-2-7",
      "scenario": "",
      "domain": 1,
      "stem": "Your coordinator passes the analysis subagent's findings to the synthesis subagent as one block of prose, with sources mentioned along the way. Every subagent completes without error, yet reviewers find that many claims in the final reports cite the wrong paper. Which change best preserves attribution?",
      "options": [
        "Tell the synthesis subagent to read the coordinator's conversation history to find each claim's source.",
        "Give the synthesis subagent web search tools to look up any citation it is unsure of.",
        "Raise max_tokens for the synthesis subagent and ask it for a citation after every claim.",
        "Pass each finding with its source URL, document and page as separate fields."
      ],
      "answer": 3,
      "explanation": "Pass content and source metadata as separate fields.\n\nThe guide's context-passing skills include structured data formats that separate content from metadata, such as source URLs, document names and page numbers, so attribution survives the handoff between agents. Prose that mixes claims and sources invites the synthesis subagent to pair them wrongly. A fresh synthesis subagent receives the brief passed to it. Neither a wider search nor a larger output budget restores the missing links between claims and sources.\n\nA. This instruction leaves the source attached only in the original prose. Even a fork with the earlier turns would still have to reconstruct each link.\n\nB. The guide warns that agents with tools outside their specialization tend to misuse them, and searching again does not fix the mapping lost in prose.\n\nC. The citations are wrong, not missing for lack of space. More output room repeats the same pairing errors at greater length.\n\nD. Separate fields for the claim and its source, document and page keep each mapping intact, and synthesis can cite the right paper.",
      "sources": [
        "guide:ccar-f"
      ]
    },
    {
      "id": "architect-foundations-community-mix-2-8",
      "scenario": "",
      "domain": 1,
      "stem": "A coordinator receives conflicting answers from two subagents. Sound handling?",
      "options": [
        "Take the answer from whichever subagent used more tool calls, since it did more research",
        "Merge both answers into one combined response and let the downstream consumer decide which parts to trust",
        "Detect the conflict, resolve it with a defined rule or a verification step, and record the decision",
        "Rerun both subagents with the same brief and accept the answer that appears more often"
      ],
      "answer": 2,
      "explanation": "Conflicts need explicit resolution and a record, not a silent choice. Tool-call count is not evidence of correctness, and majority reruns can repeat the same error.",
      "sources": []
    },
    {
      "id": "architect-foundations-community-mix-2-9",
      "scenario": "",
      "domain": 2,
      "stem": "A team's MCP server should (1) let Claude create Jira tickets, (2) expose the team's API schema files so a user can attach them as context, and (3) provide a reusable 'triage this incident' template with the team's severity rubric. Which MCP primitives fit, in that order?",
      "options": [
        "Tool, tool, tool",
        "Resource, tool, prompt",
        "Prompt, resource, tool",
        "Tool, resource, prompt"
      ],
      "answer": 3,
      "explanation": "Creating a ticket is an action, so it's a tool. Schema files are read-only data for the client to browse and attach, so they're a resource. The packaged triage template is a prompt. D matches action, data and know-how in that order. A turns data and a template into callable functions. B and C put the action in the wrong primitive.",
      "sources": []
    },
    {
      "id": "architect-foundations-community-mix-2-10",
      "scenario": "",
      "domain": 1,
      "stem": "The agent resolves refunds and shipping questions correctly, but in 40% of billing disputes it invents account credit balances that do not exist instead of reading them. What is the best way to fix this?",
      "options": [
        "Add a `fetch_account` tool call so the agent reads the customer's real credit balance before responding to any billing dispute.",
        "Lower the model temperature toward zero so its decoding becomes near-deterministic and it stops sampling fabricated numeric balance values during billing replies.",
        "Append a strongly worded system-prompt line that explicitly forbids inventing balances and instructs the agent to never state a credit figure it is unsure about.",
        "Route every billing dispute through `hand_off_to_agent` so a human pulls the real balance and the agent never answers credit questions on its own."
      ],
      "answer": 0,
      "explanation": "The agent lacks grounded data, so it confabulates. Giving it a tool that returns the real balance lets it answer from ground truth rather than guessing. Grounding agent answers in tool output is the standard remedy for fabricated facts the system already owns.",
      "sources": []
    },
    {
      "id": "architect-foundations-community-mix-2-11",
      "scenario": "",
      "domain": 1,
      "stem": "Scenario: Retail support coordinator. A retailer's support system uses a coordinator agent that receives each customer conversation and delegates to three subagents: an order-lookup agent with read-only order tools, a refund agent that can issue refunds, and a policy agent that searches the returns-policy knowledge base. Company policy: refunds above $250 need a human's approval, and customers can come back to an open conversation within 7 days.\n\nA customer returns four days later to continue a conversation about a pending refund. Separately, a supervisor wants to test a different resolution on a copy of that conversation without changing what the customer sees. Which pairing fits?",
      "options": [
        "Start fresh sessions for both, and paste the last assistant message into each one's system prompt to carry the context",
        "Fork the session for the customer, and resume the original session for the supervisor's experiment",
        "Resume the same session for both, so that the customer and the supervisor see the same history",
        "Resume the customer's session to restore the full history, and fork a separate copy for the supervisor"
      ],
      "answer": 3,
      "explanation": "Resuming continues a session with its history intact, which is what the returning customer needs. Forking creates an independent branch from the same history, and changes in the fork never flow back, which is what the supervisor needs. D matches both. B swaps the two. C lets the supervisor's experiment change the customer's conversation. A throws away most of the context and relies on one message to carry it.",
      "sources": []
    },
    {
      "id": "architect-foundations-community-mix-2-12",
      "scenario": "",
      "domain": 4,
      "stem": "Output format keeps drifting despite detailed instructions. What usually fixes it fastest?",
      "options": [
        "Remove the system prompt and put the instructions in the user turn, closer to the task",
        "Add two or three high-quality examples of the exact format, wrapped in clearly labeled tags",
        "Reduce max_tokens so the model has no room to add anything beyond the required format",
        "Restate the format instruction at both the start and the end of the prompt so it is harder for the model to miss"
      ],
      "answer": 1,
      "explanation": "A small number of good examples steers format more reliably than longer descriptions. Repeating the instruction adds emphasis, not clarity; cutting max_tokens truncates output rather than shaping it.",
      "sources": []
    },
    {
      "id": "architect-foundations-community-mix-2-13",
      "scenario": "",
      "domain": 4,
      "stem": "An extraction fails validation because `invoice_date` came back as 2026-04-31, a date that doesn't exist. What should the retry request contain?",
      "options": [
        "The failed output and the words 'try again', so the model knows its first answer was rejected",
        "The original document again with no other changes, since the model gets the date right on most of its other attempts",
        "The original document, the failed output, and the specific error, with an instruction to correct only that field",
        "The same request sent to a more capable model, which is less likely to produce an invalid date"
      ],
      "answer": 2,
      "explanation": "A useful retry tells the model exactly what failed ('`invoice_date` 2026-04-31 is not a valid date') and gives it the source to fix it against (C). B repeats the conditions that produced the error. A removes the source the model needs to correct the date. D changes the model without telling it what went wrong.",
      "sources": []
    },
    {
      "id": "architect-foundations-community-mix-2-14",
      "scenario": "",
      "domain": 5,
      "stem": "A research coordinator concatenates eight sub-agent reports into a single unbroken block before synthesis, and reviewers keep finding that findings from the third through sixth reports never appear in the final brief. Which two changes address this? Select TWO.",
      "options": [
        "Open the aggregated input with a key-findings digest that surfaces each report's main conclusions up front.",
        "Append a brief recap at the end of the input and rely on it alone, leaving the reports unlabeled in arrival order.",
        "Insert explicit section headers marking where each report begins and which sub-agent produced it.",
        "Add an instruction telling the synthesis model to pay equal attention to every report regardless of its position in the input.",
        "Randomize report order on each run so no report is permanently stuck in the middle."
      ],
      "answer": [
        0,
        2
      ],
      "explanation": "Long-context models process the beginning and end of an input most reliably, so leading with a digest of every report's main conclusions puts the essential findings where attention is strongest. Explicit section headers then demarcate the middle reports so each one is a labeled unit rather than an anonymous stretch of a continuous wall of text.",
      "sources": []
    },
    {
      "id": "architect-foundations-community-mix-2-15",
      "scenario": "",
      "domain": 4,
      "stem": "Per-file passes on two interdependent files each recommend a different fix for what turns out to be the same underlying data-flow issue, and the two recommendations conflict. What architectural step should resolve this rather than picking one per-file recommendation at random?",
      "options": [
        "A separate cross-file integration pass that examines both files together and produces one recommendation based on the actual data flow",
        "Re-running each per-file pass a second time and keeping whichever recommendation is worded with higher confidence language",
        "Merging the two files into one before review so a single per-file pass can cover both without needing an integration step",
        "Asking the original generator to arbitrate between the two recommendations, since it has full context on why it wrote the code that way"
      ],
      "answer": 0,
      "explanation": "A. Correct. A cross-file integration pass is designed to resolve exactly this kind of conflict by examining how data flows between the interdependent files together, rather than in separate isolated passes.\n\nB. Incorrect. Confidence-sounding wording doesn't reflect which recommendation actually accounts for the real cross-file data flow.\n\nC. Incorrect. Merging files together is not the designed mechanism and doesn't generalize; the intended fix is a dedicated integration pass, not restructuring the files under review.\n\nD. Incorrect. Letting the original generator arbitrate reintroduces the same retained-reasoning bias that independent review is meant to avoid.",
      "sources": []
    },
    {
      "id": "architect-foundations-community-mix-2-16",
      "scenario": "",
      "domain": 3,
      "stem": "Your team wants every file Claude edits to be formatted with Prettier immediately after each edit, for everyone working in the repository. Which configuration does that?",
      "options": [
        "A `PostToolUse` hook in each developer's own `~/.claude/settings.json` that runs Prettier",
        "A `CLAUDE.md` line, 'Run Prettier after every edit', committed so the whole team gets it",
        "A `PostToolUse` hook matching `Edit|Write` in the committed `.claude/settings.json`, running Prettier",
        "A `PreToolUse` hook on `Edit` in the committed `.claude/settings.json` that runs Prettier on the file"
      ],
      "answer": 2,
      "explanation": "Formatting has to run after the file changes, which is `PostToolUse`, and the committed project settings file shares the hook with the whole team, so C covers both requirements. D runs before the edit exists. B is guidance Claude may skip, while a hook runs every time. A works only for developers who set it up themselves.",
      "sources": []
    },
    {
      "id": "architect-foundations-community-mix-2-17",
      "scenario": "",
      "domain": 4,
      "stem": "A developer calls Claude with an `extract_invoice` tool and `tool_choice` set to `{\"type\": \"auto\"}`, then runs `json.loads(response.content[0].text)`. It fails intermittently: sometimes the first content block is a sentence such as \"I'll extract that now\", and sometimes there is no `text` attribute at all. What is the correct way to retrieve the structured data?",
      "options": [
        "Run a regular expression over the text blocks of `response.content` to find the first JSON object, pass the match to `json.loads`, and return the parsed dict.",
        "Index the final block with `response.content[-1]`, read its `input` dict, and return that dict to the caller as the extracted invoice data.",
        "Add a system prompt line forbidding text before tool calls, then read `response.content[0].input` and return that dict to the caller as the invoice data.",
        "Loop over `response.content`, pick the `tool_use` block named `extract_invoice`, read its `input` dict, and raise an error if no such block exists."
      ],
      "answer": 3,
      "explanation": "A. Wrong because with a tool call the structured data is not JSON text. It is the already-parsed `input` dict of a `tool_use` block. Text blocks hold at most a short preamble such as \"I'll extract that now\", so a regular expression finds no JSON there, and the `tool_use` block itself has no `text` attribute to search.\n\nB. Wrong because block position is not guaranteed. Under `auto` Claude can reply with text only, so the last block would have no `input`. Text can also follow the tool call, and several tool calls can occur, so the final index does not reliably point to the `extract_invoice` block.\n\nC. Wrong because a system prompt line only influences Claude; under `auto` it can still answer in plain text. The first block would then be a text block with no `input`, so reading index zero stays unreliable.\n\nD. Correct because the structured data is the parsed `input` dict of the `tool_use` block for `extract_invoice`, so no `json.loads` call is needed. Selecting by block type and name works wherever that block sits and whatever text precedes it. If Claude replies in text only, the missing block becomes an explicit error instead of a crash.",
      "sources": []
    },
    {
      "id": "architect-foundations-community-mix-2-18",
      "scenario": "",
      "domain": 1,
      "stem": "A refund workflow requires that process_refund always be called with the exact customer_id captured by an earlier verified get_customer call, never a value the model retypes from the conversation. A PreToolUse hook already blocks the call when no verified ID exists in session state. What should the hook do once a verified ID is present, to prevent the model from substituting a different ID string?",
      "options": [
        "Return permissionDecision \"allow\" with no updatedInput, so the refund runs with the customer_id the model supplied once session state holds a verified ID",
        "Return permissionDecision \"allow\" with updatedInput that replaces customer_id with the verified ID from session state, so the refund runs with the stored value",
        "Return permissionDecision \"ask\" with a prompt showing the verified ID, so a reviewer compares it with the model's customer_id and approves each refund call",
        "Return permissionDecision \"deny\" with a reason giving the verified ID, so the model retries process_refund and passes the customer_id from that message"
      ],
      "answer": 1,
      "explanation": "A. Incorrect. Allowing the call without updatedInput lets the model's own customer_id reach process_refund. Having a verified ID in session state does not show the model used it, so a substituted string would still get through.\n\nB. Correct. With \"allow\", updatedInput rewrites the tool arguments before execution. The hook can overwrite customer_id with the verified value from session state, so the model's own string never reaches process_refund.\n\nC. Incorrect. \"ask\" only hands the model's arguments to a person for approval, and the hook does not change customer_id. Enforcement then depends on a reviewer spotting a mismatch on every refund, which does not guarantee the verified ID is used.\n\nD. Incorrect. A deny reason is text fed back to the model, so the model has to retype the ID from that message. That is the retyped value the workflow forbids, and nothing guarantees the retry carries the exact verified string.",
      "sources": []
    },
    {
      "id": "architect-foundations-community-mix-2-19",
      "scenario": "",
      "domain": 4,
      "stem": "One prompt asks Claude to extract 30 fields from a contract, normalize every currency, classify the risk clauses and write an executive summary. Results vary from run to run, and errors are hard to trace. What is the best restructuring?",
      "options": [
        "A chain of focused prompts (extract, validate, normalize, classify, summarize), each with its own checks",
        "The same single prompt on a more capable model, which can hold all four jobs in mind at once",
        "Ask for the executive summary first, then the fields, so the summary frames the extraction",
        "The same single prompt with each requirement marked IMPORTANT in capitals, so that none of the four jobs is skipped"
      ],
      "answer": 0,
      "explanation": "Prompt chaining gives each stage one job and a validation point, so a failure shows up in the stage that caused it (A). Emphasis (D) doesn't reduce the number of jobs in one prompt. A stronger model (B) may help a little and leaves errors untraceable. Reordering (C) builds the summary on fields nobody has checked yet.",
      "sources": []
    },
    {
      "id": "architect-foundations-community-mix-2-20",
      "scenario": "",
      "domain": 1,
      "stem": "A coordinator prompt for a \"research-assistant\" subagent currently reads: \"Step 1: search for the top 5 articles. Step 2: open each one. Step 3: extract the publish date. Step 4: return a table.\" Reviewers find the subagent produces a table even when the most useful sources have no clear publish date, or when six sources would answer the question better than five. What change to the coordinator prompt would improve outcomes here?",
      "options": [
        "Replace the numbered list with a brief stating the research goal and the quality bar for sources, and let the subagent decide how many to read and what to report",
        "Keep the numbered list but add a branch to step 3: skip articles without a clear date and open the next search result until five dated articles are collected",
        "Keep the numbered list but add a fifth step that re-reads each article's byline and metadata to confirm the extracted publish date before the table is returned",
        "Expand the four steps into ten, spelling out search query wording, click order and date field extraction so each decision point is fixed in advance"
      ],
      "answer": 0,
      "explanation": "A. Correct. The failures come from a fixed procedure that cannot adapt. A brief that states the goal and the quality bar lets the subagent read more or fewer sources and handle a missing date sensibly. It also lets the subagent report what it could verify rather than filling in a table.\n\nB. Incorrect. The branch discards credible sources just because they have no clear date, even though those can be the most useful ones. The count also stays fixed at five, so a case where six sources would answer the question better is still not handled.\n\nC. Incorrect. Re-checking a date that was extracted only polishes the existing procedure. It does nothing when an article has no clear publish date to confirm, and it leaves the fixed five-article count and the mandatory table unchanged.\n\nD. Incorrect. A longer script fixes more decisions in advance, so it adds rigidity. The subagent would still produce a table when sources lack dates and would still stop at a preset number of sources, which are the problems reviewers reported.",
      "sources": []
    },
    {
      "id": "architect-foundations-community-mix-2-21",
      "scenario": "",
      "domain": 4,
      "stem": "A security review assistant extracts structured findings from source code and developers frequently dismiss a large share of the findings tied to one particular helper function used for input sanitization. The team wants to analyze this dismissal trend systematically over time. What should be added to the structured finding schema to support this analysis?",
      "options": [
        "Add a detected_pattern field that names the code construct behind each finding, so dismissal rates can be compared per construct",
        "Add a dismissal_reason field with preset categories like false_positive or wont_fix, so dismissal rates can be compared per reason",
        "Add a confidence_score field that rates how certain the model is about each finding, so dismissal rates can be compared per score band",
        "Add a severity field that ranks the impact of each finding from low to critical, so dismissal rates can be compared per tier"
      ],
      "answer": 0,
      "explanation": "A. Correct. Dismissals cluster around findings tied to one helper function, so each finding must record which code construct triggered it. A detected_pattern field gives a stable grouping key, so dismissal rates can be aggregated per construct over time and the noisy detection can be isolated.\n\nB. Incorrect. Preset dismissal categories are structured, but they describe why a reviewer rejected a finding, not what produced it. Many constructs would share the same category, so the helper-function pattern cannot be separated out and tracked.\n\nC. Incorrect. A confidence score reflects how certain the model is, and it is not tied to a particular construct. Bucketing dismissals by score band shows nothing about which helper function's findings are being rejected, so the trend stays unattributed.\n\nD. Incorrect. Severity describes impact, so dismissals grouped by tier mix findings from many different constructs. The tier does not identify the sanitization helper that keeps triggering rejected findings, so the pattern-specific trend cannot be isolated.",
      "sources": []
    },
    {
      "id": "architect-foundations-community-mix-2-22",
      "scenario": "",
      "domain": 2,
      "stem": "A single tool, `analyze_document`, extracts data points, produces summaries, and verifies claims against a source. Users report it inconsistently performs only one of these behaviors for ambiguous requests. Which redesign best addresses this?",
      "options": [
        "Keep the tool as is and have the system prompt tell the model to call it once per behavior on each request.",
        "Fold it into a broader `process_document` tool covering the full set of document tasks, with a detailed description.",
        "Replace it with three tools for extraction, summarization and claim checking, each with a description of its own.",
        "Add a required `mode` parameter (extract, summarize, verify) to the tool, sharing one general description across modes."
      ],
      "answer": 2,
      "explanation": "A. Incorrect. Calling the tool once per behavior on every request wastes invocations when a request needs only one behavior. The tool is still a single generic one, so nothing tells it which behavior each call should perform, and the ambiguity remains.\n\nB. Incorrect. Folding the tool into a broader one gives a single tool even more responsibilities. A longer description does not tell the model which behavior a call should trigger, so the overlap that causes the inconsistency gets worse.\n\nC. Correct. Separate tools for extraction, summarization and claim verification, each with its own description, make the intended behavior explicit at selection time. This removes the ambiguity in a single multi-purpose tool.\n\nD. Incorrect. A mode parameter helps only if the model knows when each mode applies. With one shared general description, an ambiguous request still leaves the model guessing the purpose, so it may pick the wrong mode or the same one every time.",
      "sources": []
    },
    {
      "id": "architect-foundations-community-mix-2-23",
      "scenario": "",
      "domain": 1,
      "stem": "An architect reviews a multi-agent research assistant and finds that each subagent independently implements its own retry logic, logging format, and rate-limit backoff, leading to inconsistent behavior across the system. Which change best aligns this design with the hub-and-spoke coordinator pattern's intended benefits?",
      "options": [
        "Paste one shared retry and backoff routine into each subagent's system prompt, leaving each subagent to apply it on its own",
        "Move retry handling into the coordinator and keep logging and backoff in each subagent, leaving them tuned to their own tools",
        "Add a dedicated subagent that applies the retry, logging and backoff policy for the others, leaving the coordinator to route work",
        "Move the retry, logging and backoff policy into the coordinator, leaving subagents to report failures and results back to it"
      ],
      "answer": 3,
      "explanation": "A. Pasting the same routine into each prompt keeps the policy inside the subagents, so every copy is still run and interpreted independently. Copies drift as they are edited, and a prompt cannot enforce identical behavior. The coordinator gains no central control over errors.\n\nB. Centralizing only retries leaves logging format and rate-limit backoff defined separately in each subagent, so two of the three reported inconsistencies remain. The coordinator still cannot see or control how failures are logged or throttled.\n\nC. A dedicated policy subagent adds a peer that must see the others' failures. In hub-and-spoke, the coordinator is the single point through which subagent communication and error handling pass, so this adds a hop and moves control away from the hub. The coordinator also loses direct visibility into failures.\n\nD. Correct. In hub-and-spoke, subagents communicate only through the coordinator, so it is the natural place for retry, logging and backoff policy. Subagents then report outcomes, and behavior is uniform and observable in one place.",
      "sources": []
    },
    {
      "id": "architect-foundations-community-mix-2-24",
      "scenario": "",
      "domain": 2,
      "stem": "A tool has a 'delete' action and a 'read' action behind one parameter. Why is that a design problem?",
      "options": [
        "Enum parameters are poorly supported in JSON Schema, so the model will often pass an invalid value",
        "The model will default to the first enum value, so reads will be attempted as deletes",
        "One parameter cannot carry two verbs, so the schema will fail validation on the API",
        "Read-only and destructive actions need different gating; split them so the destructive one can be permissioned separately"
      ],
      "answer": 3,
      "explanation": "Separating safe and dangerous operations lets you gate the dangerous one. Enums are well supported and the schema is valid; the problem is not the schema but the fact that a permission rule cannot tell a read from a delete.",
      "sources": []
    },
    {
      "id": "architect-foundations-community-mix-2-25",
      "scenario": "",
      "domain": 1,
      "stem": "A support desk needs incoming tickets sorted into five fixed categories and routed to the matching queue. Which design fits best?",
      "options": [
        "An evaluator-optimizer loop that proposes a category and revises it until a second judge call agrees",
        "A single autonomous agent with the queue tools attached, deciding per ticket where it should go",
        "A routing workflow with one classification call, then a fixed handoff to the queue for that category",
        "An orchestrator that spawns five subagents and lets each one claim the tickets it judges to be in scope"
      ],
      "answer": 2,
      "explanation": "The control flow is known in advance and the output space is fixed, so a routing workflow (classify, then hand off) is cheaper, faster, and easier to test. The evaluator-optimizer loop adds iterations to a decision that has nothing to refine, and an orchestrator with five subagents spends five calls to make one choice.",
      "sources": []
    },
    {
      "id": "architect-foundations-community-mix-2-26",
      "scenario": "",
      "domain": 3,
      "stem": "A `PostToolUse` hook on `Write` scans each file Claude writes. It finds an API key in a file Claude just wrote and exits with code 2. What happens?",
      "options": [
        "The file is already written; Claude receives the hook's stderr message and can act on it",
        "Claude Code shuts down the session, because a secret was written to the repository",
        "Nothing happens, because exit code 2 is ignored for `PostToolUse` hooks on `Write`",
        "The write is cancelled and the file is never created, and Claude receives the hook's message"
      ],
      "answer": 0,
      "explanation": "`PostToolUse` fires after the tool has run, so it can't undo the write; exit code 2 shows its stderr to Claude (A). To stop the write itself, the check belongs in a `PreToolUse` hook, where exit code 2 blocks the call, which is the behavior D describes. B and C describe behaviors that don't exist.",
      "sources": []
    },
    {
      "id": "architect-foundations-community-mix-2-27",
      "scenario": "",
      "domain": 2,
      "stem": "A support agent's `issue_refund` MCP tool is described in one line: \"Handles refunds.\" Transcripts show the agent omitting the required `order_id` in a third of calls, and also invoking the tool when customers ask for exchanges, which it does not support. Which two changes to the tool definition should you make? Select TWO.",
      "options": [
        "Add a system-prompt instruction reminding the agent to include an order ID with every refund call.",
        "Document each parameter in the description and mark `order_id` as required.",
        "Have the server default a missing `order_id` to the customer's most recent order so incomplete calls succeed.",
        "Split the tool into separate `request_refund` and `approve_refund` tools so every refund takes two calls.",
        "State in the description when the tool applies — refunds only — and that exchanges are out of scope."
      ],
      "answer": [
        1,
        4
      ],
      "explanation": "Both defects trace to an under-specified interface, so both fixes belong in the tool definition itself. Documenting the parameters and marking `order_id` required tells the model what inputs every call needs, while stating the tool's applicability conditions stops it from being selected for exchanges it cannot handle. Descriptions are the primary mechanism the model uses to decide when and how to call a tool.",
      "sources": []
    },
    {
      "id": "architect-foundations-community-mix-2-28",
      "scenario": "",
      "domain": 4,
      "stem": "A team is building a pipeline that asks Claude to read free-form support tickets and return a JSON object with fields like priority, category, and summary. Early prototypes used a prompt asking Claude to \"reply with only JSON\", but downstream parsing occasionally failed on malformed brackets and stray commentary text. Which approach most reliably eliminates these JSON syntax failures?",
      "options": [
        "Define an extraction tool with an input_schema for the ticket fields, then read the arguments from its tool_use block instead of the text reply",
        "Prefill the assistant turn with an opening brace so the reply starts directly as an object, then parse the text Claude returns with a JSON parser",
        "Set temperature to 0 and raise max_tokens above the expected object size, then parse the text completion with a standard library JSON parser",
        "Ask Claude to put its reply inside <json> tags, then extract the tag contents with a regular expression and parse the extracted text"
      ],
      "answer": 0,
      "explanation": "A. Correct. With a tool and an input_schema, Claude returns the fields as structured arguments in a tool_use block, so the application reads them directly. It no longer depends on Claude formatting free text as valid JSON, which removes the bracket and commentary failures.\n\nB. A prefilled opening brace removes leading commentary, but the rest of the reply is still free text that Claude formats itself. Unbalanced brackets, trailing remarks or truncated output can still occur, so syntax failures are reduced rather than eliminated.\n\nC. Temperature 0 makes output more consistent, and a larger max_tokens avoids truncation. Neither enforces a schema or valid syntax, so the reply can still contain malformed brackets or surrounding commentary that breaks parsing.\n\nD. Tags make the JSON easier to locate, but they only delimit the text. The content between them is still free-form output that can contain malformed brackets or extra commentary, so the parser can still fail.",
      "sources": []
    },
    {
      "id": "architect-foundations-community-mix-2-29",
      "scenario": "",
      "domain": 1,
      "stem": "You are building the agentic loop for a support assistant that answers order questions with `find_order` and `check_shipping`. The current loop ends whenever the assistant's reply text contains the phrase \"all set\", and tool outputs are pasted back into the conversation as plain narrative text. Transcripts show premature endings and misread tool data. Which two changes should you make? Select TWO.",
      "options": [
        "Continue the loop when the API returns a `stop_reason` of `tool_use` and end it only on `end_turn`.",
        "Cap the loop at a fixed ten iterations and treat hitting that ceiling as the normal, expected completion signal.",
        "Append each tool's output to the conversation as a `tool_result` block paired with the call that produced it.",
        "Tighten the phrase-based completion check so \"all set\" only terminates the loop when it appears in the final sentence.",
        "Inject each tool's output back into the conversation as a JSON-formatted user message so the model reads structured data."
      ],
      "answer": [
        0,
        2
      ],
      "explanation": "The API states completion explicitly: a `stop_reason` of `tool_use` means the model is waiting on tool execution, while `end_turn` means it has finished, so the loop should key off those values. Returning outputs as structured `tool_result` blocks paired with each call keeps the history well-formed and lets the model read the data reliably instead of reparsing narrative text.",
      "sources": []
    },
    {
      "id": "architect-foundations-community-mix-2-30",
      "scenario": "",
      "domain": 2,
      "stem": "Scenario: Retail support coordinator. A retailer's support system uses a coordinator agent that receives each customer conversation and delegates to three subagents: an order-lookup agent with read-only order tools, a refund agent that can issue refunds, and a policy agent that searches the returns-policy knowledge base. Company policy: refunds above $250 need a human's approval, and customers can come back to an open conversation within 7 days.\n\nThe policy agent's knowledge-base search sometimes fails because the search service times out, and sometimes finds nothing because no policy covers the case. Both situations currently return an empty list. How should the tool respond instead?",
      "options": [
        "Keep returning an empty list in both cases, and let the agent keep retrying the search until a result finally comes back",
        "A structured error for the timeout (type, retryable: true, what was tried), and a successful empty result for no match",
        "Return the closest-matching policy in both cases, so that the agent always has something it can cite",
        "Raise an exception in both cases, so that the coordinator ends the conversation and a person follows up"
      ],
      "answer": 1,
      "explanation": "B separates a transient failure from a valid empty result, and the two need different recovery: retry the search, or tell the customer no policy applies. With A, the agent can't tell an outage from a real answer and may report that no policy covers the case during an outage. D ends conversations over a recoverable timeout. C invents relevance, which leads the agent to cite a policy that doesn't apply.",
      "sources": []
    },
    {
      "id": "architect-foundations-community-mix-2-31",
      "scenario": "",
      "domain": 5,
      "stem": "A coordinator dispatches a pricing-lookup subagent against an internal catalog API. The subagent's HTTP call hangs and exceeds its timeout budget before any response arrives. A separate subagent queries the same catalog for a discontinued SKU and receives a 200 response with zero matching rows. How should the two outcomes be reported to the coordinator?",
      "options": [
        "Report the timeout as a retryable access failure, and the zero-row 200 as a valid empty result that needs no retry",
        "Report both as valid empty results, adding a note about the timeout, so neither outcome triggers a retry from the coordinator",
        "Report both as retryable access failures, so the coordinator re-queries the discontinued SKU and the timed-out lookup",
        "Report the timeout as a valid empty result, and the zero-row 200 as a retryable access failure that needs a new query"
      ],
      "answer": 0,
      "explanation": "A. The hung call never received a response, so the catalog's answer is unknown and a retry may succeed. That makes it a transient access failure. The 200 with zero rows is a real answer: the discontinued SKU has no matching records. It is a valid empty result, and repeating the query would return the same thing.\n\nB. A timeout is not an answer from the catalog. Reporting it as a valid empty result tells the coordinator the pricing lookup completed and found nothing, so it would not retry a call that never finished. A note in the message does not fix this, because the failure type is what drives the coordinator's recovery.\n\nC. Only the timeout is an access failure worth retrying. The zero-row 200 shows the catalog was reached and answered that the discontinued SKU has no records, so re-querying it gives the same empty result and wastes calls.\n\nD. This swaps the two classifications. The timeout means no response was received and the outcome is unknown, so it is a retryable access failure. The zero-row 200 is a completed, successful lookup with an empty result, so a new query for it is unnecessary.",
      "sources": []
    },
    {
      "id": "architect-foundations-community-mix-2-32",
      "scenario": "",
      "domain": 3,
      "stem": "A monorepo has several services with different test commands. Where should that live for Claude Code?",
      "options": [
        "A subagent per service that carries that service's commands in its own prompt",
        "The first message of each session, restated whenever the service changes",
        "CLAUDE.md, with a short per-service map of test commands and conventions",
        "The repository README, which Claude Code reads automatically at session start"
      ],
      "answer": 2,
      "explanation": "Project memory holds per-area commands and loads on every session. The README is not loaded automatically, and restating commands in chat is manual and easy to forget.",
      "sources": []
    },
    {
      "id": "architect-foundations-community-mix-2-33",
      "scenario": "",
      "domain": 3,
      "stem": "Your Python service keeps each test file beside the module it tests, across about thirty packages under src/. Only test file names start with test. You want the testing conventions loaded when Claude Code edits a test file, but not when it edits the module next to it. Which setup fits best?",
      "options": [
        "A .claude/rules/ file for the testing conventions whose paths pattern is \"**/*_test.py\".",
        "A .claude/rules/ file for the testing conventions whose paths pattern is \"src/**/*.py\".",
        "A CLAUDE.md file inside each package folder under src/ that holds the testing conventions.",
        "A .claude/rules/ file for the testing conventions whose paths pattern is \"**/test*.py\"."
      ],
      "answer": 3,
      "explanation": "Scope by file type when files share folders.\n\nThe guide uses glob patterns in path-specific rules to apply conventions to files by type regardless of directory location. Here tests and modules share every package folder, so only a pattern on the file name separates them, and that pattern must match how the names are built. Test names start with test, so a rule for names that start with test, in any folder, loads for each test file and stays out of module edits. A pattern on every Python file, a pattern on a suffix, or a CLAUDE.md per package misses that. Today's Claude Code also brings in a path-scoped rule once Claude opens a file it matches.\n\nA. A suffix pattern fits a project whose test names end with _test. Here test names start with test, so this pattern matches none of them and the conventions never load.\n\nB. A pattern on every Python file under src/ matches each module as well as each test, so the testing conventions load for module edits. It fits conventions for all code in one tree.\n\nC. A CLAUDE.md in a package folder loads for any file in that folder, so module edits carry the testing conventions too. It fits conventions that differ by package, not by file type.\n\nD. Correct. A pattern on the start of the test file name matches each test in any package and no module beside it, so the testing conventions load only with test files.",
      "sources": [
        "https://code.claude.com/docs/en/memory"
      ]
    },
    {
      "id": "architect-foundations-community-mix-2-34",
      "scenario": "",
      "domain": 5,
      "stem": "Your synthesis agent answers from the source documents passed to it and names a source after each claim. Fact-checkers say the names are usually right, but they spend most of their time hunting through 80-page documents for the passage behind each claim. What change best gives them that passage?",
      "options": [
        "Ask the agent to quote a sentence from the source after each claim it makes.",
        "Add a reference list at the end of the answer, with page numbers for each source.",
        "Have a second agent read only the answer, without the documents, and name a likely page for each claim.",
        "Pass the documents with citations enabled, returning each claim with its exact cited passage."
      ],
      "answer": 3,
      "explanation": "Let the API attach the supporting passage.\n\nUnder the guide, subagents hand on claim-source mappings with relevant excerpts, and those mappings must survive into the final output. When the agent answers from documents in the request, the API's citations feature does this directly: with citations enabled on each document, the response returns the exact passages that support each claim, tied to that claim and its document. Fact-checkers then read the passage instead of searching for it. A quote the agent writes itself can be paraphrased or wrong, a reference list loses which claim used which passage, and a reader without the documents only guesses.\n\nA. A quoted sentence helps when nothing better is available. The agent writes it from memory of the document, so it can be paraphrased or come from the wrong place.\n\nB. A reference list says which documents were used, not which passage supports which claim, so the hunt through each document remains.\n\nC. A second reader without the documents can only guess at pages, and its guesses still do not return the passage that supports each claim.\n\nD. Correct. With citations enabled, each claim in the response carries the exact passage it rests on, so a fact-checker can read the support at once.",
      "sources": [
        "guide:ccar-f",
        "https://platform.claude.com/docs/en/build-with-claude/citations"
      ]
    },
    {
      "id": "architect-foundations-community-mix-2-35",
      "scenario": "",
      "domain": 1,
      "stem": "Your assistant drafts incident reviews. Each has the same four sections in a fixed order, and leadership compares them across incidents. Two sections, impact and actions, depend on the root cause, and finding it is open-ended: last month it was an expired certificate that no planned check covered. How should the work be decomposed?",
      "options": [
        "Keep a fixed chain for the four sections, and give the root-cause step a longer list of planned checks.",
        "Chain the four sections in their fixed order, and let the root-cause step pick each next check from the last result.",
        "Let the coordinator plan each review adaptively, picking its sections and their order from the incident.",
        "Draft the four sections in parallel subagents while a fifth traces the root cause, then reconcile all five in one pass."
      ],
      "answer": 1,
      "explanation": "Chain the fixed parts and adapt the open part.\n\nThe guide matches prompt chaining to predictable, multi-aspect work and dynamic decomposition to open-ended investigation. An incident review holds both. The four sections never change and must compare across incidents, so a fixed chain keeps them consistent. The root cause is open: the expired certificate shows that planned checks can miss it, so that step needs a plan that sets each next check from what the last one found. A longer planned list can still miss the next cause, planning each review from scratch loses comparable sections, and parallel drafting writes impact and actions before the cause is known.\n\nA. A longer list of planned checks helps when causes come from a known set. Last month's cause was outside every planned check, and a longer list can miss the next one too.\n\nB. Correct. The fixed chain keeps the four sections consistent for comparison, and the root-cause step follows what each check finds instead of a set list.\n\nC. Planning from scratch suits work whose output shape can change. Leadership compares the same four sections, and a free plan lets their order and content drift.\n\nD. Parallel drafting with one reconciling pass suits independent sections. Here impact and actions depend on the root cause, which has to be found before they can be written.",
      "sources": [
        "guide:ccar-f"
      ]
    },
    {
      "id": "architect-foundations-community-mix-2-36",
      "scenario": "",
      "domain": 1,
      "stem": "Your support agent's PreToolUse hook, matched to process_refund, denies refunds over $500 and tells the agent to escalate. Last month the team added issue_goodwill_credit, a billing MCP server tool that pays out money too. Logs now show $800 goodwill credits issued with no escalation. What is the most reliable fix?",
      "options": [
        "Add a line to issue_goodwill_credit's description saying amounts over $500 need a person's approval.",
        "Extend the hook's matcher to mcp__billing__issue_goodwill_credit, with the same $500 check.",
        "Remove issue_goodwill_credit, leaving credits to staff.",
        "Add a PostToolUse hook on issue_goodwill_credit that alerts staff about each credit over $500."
      ],
      "answer": 1,
      "explanation": "A hook checks only the tools it matches.\n\nThe guide has you intercept outgoing tool calls with hooks that block policy-violating actions, such as refunds over $500, and redirect them to human escalation. A hook runs only for the tools its matcher names, and an MCP tool is matched as mcp__<server>__<action>. The new credit tool pays out money but sits outside the matcher, so nothing checks it. Adding it to the matcher applies the same deterministic check before each call. A description line leaves compliance to the model, and a PostToolUse alert fires after the credit is paid.\n\nA. A description helps the model pick the right tool. The $500 limit must hold on every call, and a line of text still leaves compliance to the model.\n\nB. Correct. With the credit tool in the matcher, the hook checks each credit before it runs and sends those over $500 to escalation, as it already does for refunds.\n\nC. Taking the tool away fits when no credit should be automated. Small credits are within policy, so this moves routine work to staff to close a gap in one hook.\n\nD. PostToolUse fires only once the credit tool has returned. The credit is paid by the time the alert goes out, so it reports the breach without preventing it.",
      "sources": [
        "guide:ccar-f",
        "https://code.claude.com/docs/en/agent-sdk/hooks"
      ]
    },
    {
      "id": "architect-foundations-community-mix-2-37",
      "scenario": "",
      "domain": 3,
      "stem": "The root CLAUDE.md says to use two-space indentation. A teammate's newer packages/api/CLAUDE.md says to use four spaces for all files. Claude Code now switches between the two styles in api files from one session to the next. Neither engineer wants Claude to guess. What should you do?",
      "options": [
        "Settle on one rule for api files, keep it in one file, and remove the line that contradicts it.",
        "Add 'follow the most specific file' to the root CLAUDE.md, keeping both rules as written.",
        "Move both rules into a .claude/rules/ file, keeping both of their wordings unchanged.",
        "Ask Claude Code to name the file it followed."
      ],
      "answer": 0,
      "explanation": "Contradicting files leave Claude to pick one.\n\nThe guide has you configure CLAUDE.md files at the right level of the hierarchy. Claude Code's memory docs warn that when two instructions contradict each other, Claude may pick one arbitrarily, and they advise reviewing root, nested and rules files to remove conflicting ones. Here the root and package files disagree about the same files, which matches the switching. Deciding one rule and keeping it in a single place ends the guess. A precedence line keeps the contradiction in context, moving both rules keeps both, and a report of the choice still leaves Claude guessing.\n\nA. Correct. With one indentation rule for api files kept in one place, Claude has nothing to choose between, and every session formats those files the same way.\n\nB. A precedence line asks Claude to settle the conflict itself. Both rules stay loaded, and the docs say contradicting instructions can be resolved either way.\n\nC. A rules file helps organize topics. Moving both lines into it keeps the same two contradicting instructions, now in one file instead of two.\n\nD. A report of the chosen file helps you see the problem. It does not stop the switching, as both rules are still loaded and still disagree.",
      "sources": [
        "guide:ccar-f",
        "https://code.claude.com/docs/en/memory"
      ]
    },
    {
      "id": "architect-foundations-community-mix-2-38",
      "scenario": "",
      "domain": 1,
      "stem": "Your coordinator checks each synthesis draft for gaps and sends targeted queries to the search subagent. It then appends the new findings to the end of the existing draft. Reviewers find later paragraphs contradicting earlier ones, and the summary never reflects what the follow-up searches found. Which change best fits?",
      "options": [
        "Run every likely follow-up query before the first synthesis, and write the draft once from the complete findings.",
        "Re-invoke the synthesis subagent on all findings after each round, then check the new draft.",
        "Add a final editing subagent that smooths the wording and tone of the appended draft before it goes out.",
        "Have the synthesis subagent flag each contradiction in its draft, and send the flagged draft to reviewers."
      ],
      "answer": 1,
      "explanation": "Rerun synthesis after each refinement round.\n\nIn the guide, the coordinator of a refinement loop finds gaps in the synthesis, sends targeted follow-up queries to search and analysis, and runs synthesis again until coverage is enough. This loop stops short of that last step: new findings are appended, so nothing reconciles them with the earlier text or the summary. A fresh synthesis over all findings produces one consistent draft, and checking it again keeps the loop going. Planning every query up front assumes the gaps are known, a final editor smooths the wording over stale claims, and flagging contradictions hands people a problem the loop created.\n\nA. Up-front queries suit a topic whose gaps are known before writing. Here the gaps come from checking each draft, so they cannot all be planned first.\n\nB. Correct. Synthesis runs again over the original and follow-up findings together, so the claims and the summary agree, and the new draft gets its own gap check.\n\nC. An editing pass fits a draft whose only problem is uneven style. Smoothing the wording leaves the contradicting claims and the stale summary in place.\n\nD. Flagging conflicts for people fits a real disagreement between sources. These contradictions come from stale text left in place, which another synthesis run removes.",
      "sources": [
        "guide:ccar-f"
      ]
    },
    {
      "id": "architect-foundations-community-mix-2-39",
      "scenario": "",
      "domain": 1,
      "stem": "An agent loop generating a long report hits a response where stop_reason comes back as \"max_tokens\" rather than \"tool_use\" or \"end_turn\", because the output was truncated before Claude could finish. The loop's control flow only branches on those two familiar values and falls through to the \"end_turn\" branch by default. What is the risk of that fallback behavior?",
      "options": [
        "The loop handles the cut-off response as a normal completion, so a partial report is returned as the final result and the run ends normally",
        "The loop re-sends the same request with a larger max_tokens value, so the report is regenerated from the beginning and the run continues normally",
        "The loop reads the response as a pending tool call, so it runs the tool handler with empty input and the conversation continues with a bad result",
        "The loop raises an error on the unrecognised stop_reason, so the run aborts with an unhandled exception and the partial report is lost"
      ],
      "answer": 0,
      "explanation": "A. Correct. The default branch is the completion branch, so a response that was cut off mid-generation is handled like a finished one. The partial report is returned as final and the loop stops without asking Claude to continue.\n\nB. Incorrect. Raising max_tokens and retrying is a reasonable way to handle truncation, but this loop has no such logic. Its default branch is the completion branch, which stops the run, and nothing in the API changes max_tokens or resends a request on its own.\n\nC. Incorrect. A tool handler runs only when stop_reason is \"tool_use\". A truncated response carries \"max_tokens\", which falls through to the completion branch, so no tool is invoked and no bad tool result is produced.\n\nD. Incorrect. \"max_tokens\" is a documented stop_reason value, and this loop has a default branch that catches any value it does not list. No exception is raised. The loop ends quietly with the partial report treated as complete.",
      "sources": []
    },
    {
      "id": "architect-foundations-community-mix-2-40",
      "scenario": "",
      "domain": 4,
      "stem": "A team's automated PR-review prompt currently instructs Claude to \"check that comments are accurate.\" The category produces a high volume of false positives on trivial phrasing nitpicks, and developers have started ignoring its output. An architect is rewriting the instruction to raise precision. Which replacement instruction best applies the principle of explicit criteria over vague instructions?",
      "options": [
        "Flag a comment only when you are highly confident it is wrong, such as one describing a method that appears to be missing from the codebase, and drop borderline cases rather than reporting them with a lower confidence rating.",
        "Flag a comment only when it departs from the team's style guide or leaves out detail a reader needs, such as a docstring with no description of its parameters, and propose a rewritten version that fixes the gap.",
        "Flag a comment only when the problem is significant enough to deserve developer attention, such as wording that could mislead a maintainer into introducing a bug, and skip minor differences in how things are phrased.",
        "Flag a comment only when it states a specific behavior that the code contradicts, such as a docstring saying a function returns None when the function returns a value on each path, and cite the line of code that conflicts with it."
      ],
      "answer": 3,
      "explanation": "A. Incorrect. The filter is the model's own confidence that something is wrong, which is a self-assessed feeling and not a rule it can check against the code. 'Wrong' is never defined, so the model still decides case by case what counts, and the false positives that led developers to ignore the output persist.\n\nB. Incorrect. Style-guide conformance and missing detail are the clarity and completeness concerns that produce phrasing nitpicks. They do not test whether a comment's claim is accurate. Adding them gives the reviewer more reasons to comment, so false positives rise instead of falling.\n\nC. Incorrect. 'Significant enough to deserve attention' is a subjective judgment the model must make on its own, with no checkable condition behind it. It repeats the weakness of the original vague instruction and is likely to keep producing the same inconsistent flags that developers have learned to ignore.\n\nD. Correct. It names a concrete, checkable condition: a specific behavioral claim in the comment that the code contradicts. The docstring example shows what qualifies, and citing the conflicting line makes each flag verifiable. This explicit criterion replaces the vague 'check that comments are accurate' and cuts false positives.",
      "sources": []
    },
    {
      "id": "architect-foundations-community-mix-2-41",
      "scenario": "",
      "domain": 2,
      "stem": "When is parallel tool use appropriate?",
      "options": [
        "When latency matters, regardless of whether one call's input comes from another",
        "When the model is confident about all the arguments before the first result returns",
        "When the calls are independent and the results do not depend on one another",
        "When the tools belong to the same MCP server, so one connection can batch them"
      ],
      "answer": 2,
      "explanation": "Independent calls can run concurrently; dependent ones cannot. Latency is the motivation, not the condition; if one call needs another's output, it has to wait. The server they belong to is irrelevant.",
      "sources": []
    },
    {
      "id": "architect-foundations-community-mix-2-42",
      "scenario": "",
      "domain": 1,
      "stem": "Which statement about tools in agent loops is correct?",
      "options": [
        "Tools must be called in the order they are listed, so ordering in the tools array matters",
        "Tool results are data the model reasons over; instructions come from the system prompt and user",
        "Tool results can only carry text, so binary or structured data must be described in the prompt",
        "Tool results should be passed back as a user turn so that the model treats them as fresh instructions to follow"
      ],
      "answer": 1,
      "explanation": "Treating tool output as data rather than instructions is the basis of injection resistance and clean reasoning. Tool results do travel in a user turn as tool_result blocks, but that is a transport detail; it does not make them instructions.",
      "sources": []
    },
    {
      "id": "architect-foundations-community-mix-2-43",
      "scenario": "Structured Data Extraction",
      "domain": 4,
      "stem": "A structured data extraction system is extracting contract clauses from legal documents. The model handles standard clauses well but consistently misclassifies ambiguous clauses that could fit two or more categories, such as a clause that contains both termination conditions and force majeure language. What few-shot prompting approach is most effective for improving accuracy on these edge cases?",
      "options": [
        "Add more few-shot examples of standard, unambiguous clauses to reinforce the classification schema and its category boundaries.",
        "Add targeted few-shot examples of ambiguous clauses, like termination plus force majeure, showing why one category wins over the other.",
        "Switch from classification to extraction: ask Claude to extract the clause text without categorizing it, then apply a rule-based classifier.",
        "Add a confidence score field and route all low-confidence classifications to human review without attempting to improve the model's judgment."
      ],
      "answer": 1,
      "explanation": "Targeted few-shot examples for ambiguous scenarios that show the reasoning behind the classification decision are the most effective technique for improving handling of edge cases. Standard examples do not teach the model how to handle cases that span category boundaries. More standard examples reinforce behavior that already works rather than addressing the gap. Switching to extraction plus rules sidesteps the classification problem rather than solving it. Routing low-confidence cases to humans is a reasonable operational safeguard but does not improve model accuracy.",
      "sources": []
    },
    {
      "id": "architect-foundations-community-mix-2-44",
      "scenario": "Structured Data Extraction",
      "domain": 2,
      "stem": "Your extraction service sometimes returns conversational prose instead of calling the extraction tool. You have multiple extraction schemas and don't know in advance which applies. How do you guarantee the model calls a tool?",
      "options": [
        "Set tool_choice to \"any\", so the model must call a tool but can choose which one.",
        "Set tool_choice to \"auto\", which lets the model decide whether a tool is needed.",
        "Force one named tool with tool_choice {\"type\":\"tool\",\"name\":\"...\"} even without knowing the schema.",
        "Lower max_tokens until the model has no room left to produce a prose reply."
      ],
      "answer": 0,
      "explanation": "tool_choice \"any\" forces the model to call a tool while letting it pick which one — exactly right when multiple extraction schemas exist and the correct one is unknown. \"auto\" permits a text-only reply; forcing one named tool is wrong when you don't know which schema applies.",
      "sources": []
    },
    {
      "id": "architect-foundations-community-mix-2-45",
      "scenario": "Structured Data Extraction",
      "domain": 4,
      "stem": "You need guaranteed, schema-compliant JSON output from extraction with no syntax errors. What's the most reliable approach?",
      "options": [
        "Define an extraction tool with a JSON schema and read the structured data from the tool_use block.",
        "Ask the model to \"respond only in valid JSON\" in the system prompt and parse the text reply.",
        "Post-process the text output with a JSON-repair library to fix any syntax errors before parsing.",
        "Lower max_tokens so the model has no room to wrap prose around the JSON object it returns."
      ],
      "answer": 0,
      "explanation": "Tool use with a JSON schema is the most reliable approach for guaranteed schema-compliant structured output, eliminating JSON syntax errors. Asking for \"valid JSON\" in prose, repairing output post-hoc, or trimming tokens are all less reliable workarounds.",
      "sources": []
    },
    {
      "id": "architect-foundations-community-mix-2-46",
      "scenario": "Multi-Agent Research System",
      "domain": 5,
      "stem": "For a question on battery-recycling patents, Sorrel Partners' web-search subagent queried a patent database that returned no matches, while a trade-news archive returned HTTP 403. Both were reported as 'no results', and the report concluded that there was 'no evidence of recent activity'.\n\nHow should the subagent report these two outcomes?",
      "options": [
        "Report both as errors, so the coordinator re-runs every query that came back without any matching documents",
        "Drop both sources from the subagent's output, so the coordinator only sees the sources that returned documents",
        "Report both as successful empty results, so the report is not delayed by sources that turned up nothing useful",
        "Report the query that ran and found nothing as a successful empty result, and the 403 as an access failure with what was attempted"
      ],
      "answer": 3,
      "explanation": "An access failure and a valid empty result mean different things. A successful query with no matches is evidence; a 403 means that source was never searched. Reporting them distinctly, with what was attempted, lets the coordinator retry or substitute the inaccessible source and avoid claiming absence of evidence.\n\nA is incorrect: A query that ran correctly and found nothing is valid evidence; treating it as an error wastes retries.\n\nB is incorrect: Hiding both outcomes removes the coordinator's ability to judge coverage or try another route into the archive.\n\nC is incorrect: This is what produced the false conclusion: an unread source is not evidence of absence.",
      "sources": [
        "https://www.anthropic.com/engineering/multi-agent-research-system"
      ]
    },
    {
      "id": "architect-foundations-community-mix-2-47",
      "scenario": "Multi-Agent Research System",
      "domain": 5,
      "stem": "A multi-agent research pipeline aggregates findings from six subagents, each returning 800-1,200 tokens of raw tool output and reasoning. The synthesis agent receives all results in a single large message. The final report consistently omits or contradicts findings that appeared in the middle sections of the aggregated input. What is the most likely cause and the most effective mitigation?",
      "options": [
        "The subagents are returning conflicting information that the synthesizer resolves by dropping; add a deduplication step before synthesis.",
        "The synthesis agent is hitting its output token limit and truncating its coverage; increase `max_tokens` to allow a longer response.",
        "The \"lost in the middle\" effect: models miss mid-input content. Put key findings summaries first and organize sections with explicit headers.",
        "The synthesis agent's context window is exhausted; route some subagent outputs through a secondary summarization agent before passing to synthesis."
      ],
      "answer": 2,
      "explanation": "The \"lost in the middle\" effect is a well-documented limitation where models attend less reliably to content in the middle of long inputs. Placing key findings at the beginning and using explicit section headers to organize the aggregated input significantly mitigates this effect. Deduplication addresses data consistency but not the positional attention problem. Raising `max_tokens` addresses output length, not input attention. A secondary summarization agent adds pipeline complexity and may help with context length, but does not address the positional attention issue on its own.",
      "sources": []
    },
    {
      "id": "architect-foundations-community-mix-2-48",
      "scenario": "Multi-Agent Research System",
      "domain": 1,
      "stem": "Your coordinator delegates to four independent subagents (search, analyze, two distinct subtopics). Sequential execution is too slow. How do you run them in parallel within the Agent SDK?",
      "options": [
        "Emit multiple Task tool calls within a single coordinator response.",
        "Issue each Task call in its own turn and let the SDK batch them.",
        "Set tool_choice to \"any\" so the model fires all four tools at once.",
        "Increase max_tokens so all four tool calls fit in one completion."
      ],
      "answer": 0,
      "explanation": "Parallel subagent execution is achieved by emitting multiple Task tool calls in a single coordinator response, rather than spreading them across separate turns. Separate turns serialize execution; tool_choice and max_tokens don't control parallelism.",
      "sources": []
    },
    {
      "id": "architect-foundations-community-mix-2-49",
      "scenario": "Code Generation with Claude Code",
      "domain": 3,
      "stem": "A development team is using Claude Code to implement a new authentication module. Before any implementation begins, the team lead wants to ensure Claude surfaces potential security considerations, edge cases, and design tradeoffs that the team may not have anticipated. Which iterative refinement technique is most appropriate here?",
      "options": [
        "Write a detailed specification document covering the auth flows and pass it to Claude for direct implementation.",
        "Use the interview pattern: have Claude question the team about requirements, constraints, and assumptions before designing.",
        "Start with a minimal implementation and iterate by describing the security issues found during each round of code review.",
        "Provide a complete test suite for the auth module first and ask Claude to write code that passes all tests."
      ],
      "answer": 1,
      "explanation": "The interview pattern is designed to surface design considerations and uncover assumptions the developer may not have anticipated before any implementation begins. It is particularly valuable in domains like security where overlooked edge cases carry high risk. Passing a detailed specification bypasses the opportunity to surface gaps before implementation is locked in. Starting with a minimal implementation defers the discovery of design issues until after implementation, when the cost of changes is higher. Providing a test suite first (test-driven iteration) is effective for well-defined behavior but cannot surface considerations the team has not yet thought of.",
      "sources": []
    },
    {
      "id": "architect-foundations-community-mix-2-50",
      "scenario": "Code Generation with Claude Code",
      "domain": 2,
      "stem": "An Edit operation keeps failing because the anchor text you're matching appears multiple times in the file and isn't unique. What is the recommended fallback?",
      "options": [
        "Use Read to load the full file, then Write the modified contents back.",
        "Retry Edit repeatedly until one of the duplicate matches happens to take.",
        "Delete the file and recreate it from memory with the intended change.",
        "Switch to Glob to locate a uniquely named copy of the file and edit that."
      ],
      "answer": 0,
      "explanation": "When Edit fails due to non-unique text matches, the reliable fallback is Read + Write: load the full file contents, then write back the modified version. Retrying Edit on ambiguous text won't resolve the ambiguity.",
      "sources": []
    },
    {
      "id": "architect-foundations-community-mix-2-51",
      "scenario": "Code Generation with Claude Code",
      "domain": 3,
      "stem": "A new team member reports that Claude isn't following the team's coding standards, even though those standards work for everyone else. You discover their standards are configured in ~/.claude/CLAUDE.md. Why is this the problem?",
      "options": [
        "User-level ~/.claude/CLAUDE.md isn't shared via version control, so team standards belong in project-level configuration.",
        "User-level CLAUDE.md is ignored entirely once a repo is opened; only the project root CLAUDE.md is ever read at startup.",
        "~/.claude/CLAUDE.md is always overridden by directory-level CLAUDE.md files, so its rules never take effect.",
        "The new member must run /compact once after setup so the user-level memory file is loaded into the session."
      ],
      "answer": 0,
      "explanation": "User-level settings in ~/.claude/CLAUDE.md apply only to that individual and are not shared via version control. For team-wide standards, the instructions belong in project-level configuration (.claude/CLAUDE.md or root CLAUDE.md) so every teammate receives them. This is a classic configuration-hierarchy diagnosis.",
      "sources": []
    },
    {
      "id": "architect-foundations-community-mix-2-52",
      "scenario": "Code Generation with Claude Code",
      "domain": 3,
      "stem": "Your monorepo has a root `CLAUDE.md` that has grown to over 400 lines, covering Python conventions, TypeScript conventions, infrastructure rules, and testing standards. Developers report that Claude sometimes applies the wrong conventions to the wrong files, and the file is difficult to maintain. What is the best approach to reorganize this configuration?",
      "options": [
        "Split the content into focused topic files in `.claude/rules/`, using path-scoped YAML frontmatter so each loads only for relevant files.",
        "Create a separate `CLAUDE.md` in each top-level package directory and delete the root file entirely so no global rules remain.",
        "Add inline section headers to the monolithic file and use the `/memory` command to tell Claude which section to prioritize for each task.",
        "Break the root `CLAUDE.md` into topic files and use `@import` directives in the root file to pull them all in unconditionally at startup."
      ],
      "answer": 0,
      "explanation": "The `.claude/rules/` directory is designed for exactly this scenario: organizing topic-specific rule files with YAML frontmatter path scoping so each rule set activates only when editing relevant files. This reduces irrelevant context and token usage. Per-package files with the root deleted would require duplicating shared rules across package directories. The section-headers-with-`/memory` option relies on manual intervention each session and is not maintainable. Unconditional `@import` addresses the maintenance concern but not the wrong-conventions problem, since all rules would still load regardless of context.",
      "sources": []
    },
    {
      "id": "architect-foundations-community-mix-2-53",
      "scenario": "Code Generation with Claude Code",
      "domain": 3,
      "stem": "A team is adding a caching layer to an existing microservice. The service was written two years ago by engineers who are no longer on the team, and its internal patterns for dependency injection and lifecycle management are unfamiliar to the current developer. Before writing any code, the developer wants to ensure Claude surfaces all relevant design considerations. Which iterative refinement technique is most appropriate?",
      "options": [
        "Ask Claude to implement a generic Redis-based caching layer using standard patterns for the framework, then review its output for compatibility issues.",
        "Use the interview pattern: have Claude ask you about the service's architecture, lifecycle hooks, and caching needs before designing.",
        "Provide the service's entry point files to Claude and ask it to generate a complete caching design document for the team to review.",
        "Start with a minimal proof-of-concept cache for one endpoint and iterate by describing any failures encountered during testing."
      ],
      "answer": 1,
      "explanation": "The interview pattern is specifically designed for situations where the developer may not have anticipated all relevant design considerations. By asking Claude to question the developer about the service's patterns and constraints before implementing, it surfaces assumptions about lifecycle management, cache invalidation strategy, and dependency injection that the developer may not have known to specify upfront. Implementing a generic Redis layer proceeds with generic patterns that may be incompatible with the unfamiliar service. Generating a design document produces a design document but does not interactively surface considerations the developer has not yet thought of. A proof-of-concept for one endpoint defers discovery to runtime failures rather than surfacing design issues before any code is written.",
      "sources": []
    },
    {
      "id": "architect-foundations-community-mix-2-54",
      "scenario": "Claude Code for Continuous Integration",
      "domain": 4,
      "stem": "A CI code review prompt flags 60% of pull requests for \"potential security vulnerabilities.\" Developers have stopped reading the reports because nearly all flags are false positives on standard input validation patterns they consider acceptable. Adding \"only report high-confidence findings\" to the prompt has had no measurable effect. What is the most effective next step?",
      "options": [
        "Replace the security review prompt with a rule-based static analysis tool configured to report zero false positives.",
        "Temporarily disable the security category and add explicit criteria with code examples for what is reportable versus acceptable.",
        "Move the review to a larger model tier so its stronger judgment filters out the acceptable input validation patterns on its own.",
        "Add a post-processing confidence threshold that discards any finding where Claude rates its own confidence below 80%."
      ],
      "answer": 1,
      "explanation": "General instructions like \"only report high-confidence findings\" fail to reduce false positives because they do not define what counts as a positive. Temporarily disabling the noisy category restores developer trust immediately while explicit criteria with examples give Claude the specificity needed to distinguish real issues from acceptable patterns. Replacing the prompt with static analysis abandons the AI-based review entirely rather than fixing it. Using a larger model tier is unlikely to change false positive rates when the root cause is imprecise criteria. A self-rated confidence threshold relies on self-reported confidence scores, which are poorly calibrated for LLMs.",
      "sources": []
    },
    {
      "id": "architect-foundations-community-mix-2-55",
      "scenario": "Claude Code for Continuous Integration",
      "domain": 5,
      "stem": "Marrowstone Bank's CI job asks Claude Code to generate tests for changed functions. For `close_account`, the docstring says it returns None when the account has a pending transfer, but the code raises `PendingTransferError`. The job runs unattended and posts its tests as a pull request.\n\nHow should the job be instructed to handle cases like this?",
      "options": [
        "Treat the code as the source of truth and write tests that expect the exception, since the code is what runs in production",
        "Test the unambiguous behaviour, and flag the contradiction in the pull request as a question rather than encoding either answer",
        "Skip any function whose documentation and code disagree, so that the generated suite only contains reliable tests",
        "Treat the docstring as the specification and write tests expecting None, letting the failing tests reveal the bug"
      ],
      "answer": 1,
      "explanation": "When the specification is ambiguous, the agent should not resolve it by guessing. Encoding either behaviour as the expected result either locks in a possible bug or breaks the build. Testing what is clear and surfacing the conflict to a human gets the decision made by someone who knows the intent.\n\nA is incorrect: If the code is the bug, the tests now lock it in and make the wrong behaviour harder to change.\n\nC is incorrect: Silently skipping hides the discrepancy, so nobody learns that the docs or the code need fixing.\n\nD is incorrect: Deliberately failing tests break the pipeline on a guess about intent that may be wrong.",
      "sources": [
        "https://www.anthropic.com/engineering/building-effective-agents"
      ]
    },
    {
      "id": "architect-foundations-community-mix-2-56",
      "scenario": "Developer Productivity with Claude",
      "domain": 2,
      "stem": "A developer productivity agent needs to find all TypeScript files in a project that import from a deprecated module named `legacy-auth`. The project has thousands of files across many directories. Which combination of built-in tools is most appropriate for this task?",
      "options": [
        "Use `Bash` to run `find . -name \"*.ts\"` and then `Bash` again to run `grep` on each file found.",
        "Use `Glob` to find all `.ts` files, then use `Read` to open each file and check whether it contains the import.",
        "Use `Grep` to search for the `legacy-auth` import pattern across all TypeScript files in the codebase.",
        "Use `Read` on the project root directory to get a file listing, then recursively `Read` each subdirectory."
      ],
      "answer": 2,
      "explanation": "`Grep` is the correct built-in tool for searching file contents across a codebase. It efficiently searches all TypeScript files for the import pattern without requiring separate file enumeration. The Bash `find` plus `grep` option uses Bash shell commands that should be replaced by dedicated tools when those tools are available. The `Glob`-then-`Read` option uses `Glob` for enumeration and then `Read` on each file, which is far less efficient than `Grep` for a content search. Reading directories recursively uses `Read` for directory traversal, which is not a supported use of that tool.",
      "sources": []
    },
    {
      "id": "architect-foundations-community-mix-2-57",
      "scenario": "Developer Productivity with Claude",
      "domain": 1,
      "stem": "You are leading a research investigation using Claude Code. You have completed an initial analysis of a competitor's public API documentation and want to explore two divergent architectural approaches for your response strategy: one focused on feature parity, one focused on differentiation. You want both explorations to start from the same analysis baseline. Which session management approach best fits this scenario?",
      "options": [
        "Run two separate new sessions, each with a copy of the analysis findings injected as context in the initial prompt.",
        "Use `--resume` to resume the current session twice in parallel, once for each exploration direction, from two terminal windows.",
        "Use `fork_session` to create two independent branches from the current session, then explore each approach in its own branch.",
        "Continue in the same session, exploring one approach, then using `/compact` to clear context before exploring the second approach."
      ],
      "answer": 2,
      "explanation": "`fork_session` is designed precisely for this scenario: creating independent branches from a shared analysis baseline to explore divergent approaches. Each branch inherits the common findings and can be explored independently without contaminating the other. Running two new sessions requires duplicating context and does not preserve the live session state. Resuming twice in parallel describes a mechanism that does not work this way: `--resume` continues a single session sequentially, not in parallel branches. Compacting between explorations uses `/compact` destructively, losing the baseline context needed for the second exploration.",
      "sources": []
    },
    {
      "id": "architect-foundations-community-mix-2-58",
      "scenario": "Developer Productivity with Claude",
      "domain": 2,
      "stem": "A developer productivity agent needs to update a configuration value in a file. The value appears in a block of code that contains several nearly identical lines. When the agent uses `Edit`, the tool returns an error: \"Match not unique: found 3 occurrences of the target text.\" What is the correct fallback approach?",
      "options": [
        "Use `Bash` to run a `sed` command to replace all occurrences of the target text simultaneously, then review the diff afterwards.",
        "Use `Read` to load the file, find surrounding context that makes the target unique, and retry `Edit` with a larger `old_string`.",
        "Use `Write` to overwrite the entire file with a corrected version based on the contents loaded by `Read`, replacing the edit attempt.",
        "Use `Grep` to locate the line number of each occurrence, then use `Edit` with a line number parameter to target the correct one."
      ],
      "answer": 1,
      "explanation": "When `Edit` fails due to non-unique text, the correct first step is to use `Read` to examine the full file and find enough surrounding context to construct a unique `old_string`. This is more surgical than a full `Write` overwrite. Using `Read + Write` is a valid fallback but should only be used when `Edit` still cannot find a unique anchor even with additional context. The `sed` option uses Bash shell commands when built-in tools should be preferred, and would replace all occurrences rather than targeting the correct one. The `Grep` line-number option describes a line number parameter that `Edit` does not support.",
      "sources": []
    },
    {
      "id": "architect-foundations-community-mix-2-59",
      "scenario": "Customer Support Resolution Agent",
      "domain": 2,
      "stem": "Logs show the agent often calls get_customer when users ask about orders. Both get_customer (\"Retrieves customer information\") and lookup_order (\"Retrieves order details\") have minimal descriptions and accept similar identifiers. What is the most effective first step?",
      "options": [
        "Expand both descriptions with input formats, example queries, edge cases, and when to use each.",
        "Add 5–8 few-shot examples to the system prompt showing order queries routing to lookup_order.",
        "Build a routing layer that parses each turn and pre-selects a tool from detected keywords.",
        "Consolidate both into a single lookup_entity tool that internally decides which backend to query."
      ],
      "answer": 0,
      "explanation": "Tool descriptions are the primary mechanism LLMs use for tool selection; minimal descriptions leave the model unable to differentiate similar tools. Expanding the descriptions is the low-effort, high-leverage fix that targets the root cause. Few-shot adds token overhead without fixing the descriptions, a routing layer is over-engineered, and consolidation is a larger architectural change than a \"first step\" warrants.",
      "sources": []
    },
    {
      "id": "architect-foundations-community-mix-2-60",
      "scenario": "Customer Support Resolution Agent",
      "domain": 5,
      "stem": "A customer support agent is handling a complex billing dispute that spans 20+ turns. A customer mentioned early in the conversation that they were charged $847.50 on March 3rd for a service they cancelled on February 28th. Midway through the conversation, the agent references the charge as \"the overcharge from last month\" without the specific amount. The customer disputes the agent's understanding of the case. What context management technique would prevent this?",
      "options": [
        "Use `/compact` at the start of each conversation to summarize prior turns into a shorter, more focused representation.",
        "Extract transactional facts (amounts, dates, order numbers, statuses) into a persistent \"case facts\" block included in every prompt.",
        "Increase the model's context window by switching to a larger tier to retain the full conversation without summarization.",
        "Instruct the agent to re-read the full conversation history before each response to refresh details like amounts."
      ],
      "answer": 1,
      "explanation": "Extracting precise transactional facts into a persistent \"case facts\" block ensures that specific numerical values, dates, and customer-stated details are explicitly available in every prompt turn rather than buried in growing conversation history. Progressive summarization risks condensing these details into vague references like \"overcharge from last month.\" Compaction is useful for context length management but can lose precision on transactional facts. A larger tier does not prevent progressive summarization and is not a reliable solution. Re-reading the full history is not practical for long conversations and still does not prevent facts from being lost as context grows.",
      "sources": []
    }
  ]
};
