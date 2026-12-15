// Claude Certified Architect – Foundations · Community mix 1
// Source: Preporato, CCA-F Practice, Zero to Hero, CertSafari, Your AI Department, Cred Farmer, Claude Mock Exams, https://github.com/preporato/claude-certification-guide (unofficial practice material)
window.EXAM_DATA = {
  "id": "architect-foundations/community-mix-1",
  "name": "Community mix 1",
  "kind": "mock",
  "title": "Claude Certified Architect – Foundations",
  "subtitle": "Community mix 1 · 60 questions",
  "timeLimitSec": 7200,
  "passScaled": 720,
  "note": "Unofficial CCAR-F practice by Preporato, CCA-F Practice, Zero to Hero, CertSafari, Your AI Department, Cred Farmer, Claude Mock Exams: 60 questions in 120 minutes, like the real exam, weighted by the exam guide's domains. 9 are multiple response: the question says how many answers to select, and it scores only when every pick is right.",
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
    "name": "Preporato, CCA-F Practice, Zero to Hero, CertSafari, Your AI Department, Cred Farmer, Claude Mock Exams",
    "url": "https://github.com/preporato/claude-certification-guide"
  },
  "questions": [
    {
      "id": "architect-foundations-community-mix-1-1",
      "scenario": "",
      "domain": 4,
      "stem": "A product team wants to move its live chat assistant to the Message Batches API to cut costs in half. What is the right assessment?",
      "options": [
        "Reject it, because batch requests can't include a system prompt or the conversation history",
        "Approve it: users get the same quality at half the price, and the savings fund other features",
        "Approve it, provided the app polls for results every second so replies appear without delay",
        "Reject it: batches have no latency guarantee (up to 24 hours), so cut costs with caching or a cheaper tier"
      ],
      "answer": 3,
      "explanation": "The batch discount comes with asynchronous processing and no latency guarantee, which rules it out for anyone waiting on an answer: most batches finish within an hour, but some take up to 24 (D). B ignores the latency. Polling (C) doesn't speed up processing. A is false: batch requests take the same parameters as regular Messages requests.",
      "sources": []
    },
    {
      "id": "architect-foundations-community-mix-1-2",
      "scenario": "",
      "domain": 5,
      "stem": "The coordinator dispatches 6 parallel sub-agents, each researching one supplier. Each sub-agent returns its full browsing transcript of roughly 18,000 tokens, and the coordinator's window overflows before it can merge them. What is the best way to keep the merge within budget?",
      "options": [
        "Have each sub-agent return a structured summary of its findings instead of its full transcript.",
        "Increase the coordinator's context window and feed all 6 raw transcripts unchanged.",
        "Have each sub-agent write its full transcript to a file and hand the coordinator just the file path.",
        "Run the 6 sub-agents sequentially instead of in parallel so their transcripts arrive one at a time."
      ],
      "answer": 0,
      "explanation": "Sub-agents should compress their own context into a concise structured summary before handing back to the coordinator, so the coordinator merges distilled findings rather than raw transcripts. This handoff pattern keeps the merge step within budget regardless of how much each sub-agent read. It preserves all six suppliers' coverage while shrinking the tokens that cross the boundary.",
      "sources": []
    },
    {
      "id": "architect-foundations-community-mix-1-3",
      "scenario": "",
      "domain": 3,
      "stem": "A team has used Claude Code for six months. When each engineer joined, an onboarding page told them to add the team's commit message format and test-running conventions to Claude Code on their own machine, and that page has since been retired. Every long-time teammate reports that Claude consistently follows those conventions. A new engineer clones the repository fresh, never saw that page, and Claude ignores the conventions entirely. The CLAUDE.md file committed on the branch they cloned is present but empty, no ignore rule matches it, and the repository contains no other instruction files. What is the most likely reason the conventions reach the long-time teammates but not the new engineer?",
      "options": [
        "The rules sit in each teammate's personal ~/.claude/CLAUDE.md, outside the repository, so cloning never brings them to the new engineer's machine.",
        "Claude Code loads a project CLAUDE.md only once /init has run in the clone, so the new engineer's committed copy of the file stays unread.",
        "A .gitignore entry covers CLAUDE.md files, so the new engineer's clone never receives the project file and Claude Code starts with no repository rules.",
        "The project CLAUDE.md imports the rules with @-imports that need a one-time approval from each user, so the new engineer's session skips them."
      ],
      "answer": 0,
      "explanation": "A. This is the most likely cause. The user-level `~/.claude/CLAUDE.md` holds personal preferences that apply only to that user, while the project CLAUDE.md is the file shared through version control. The committed project file is empty and the repository has no other instruction files, so the only place the rules can live is on each long-time teammate's own machine, where they added them during onboarding. Their sessions load those private files, git never distributes them, and the new engineer, who never added the rules locally, starts without them.\n\nB. Claude Code does not wait for `/init` before reading a project CLAUDE.md. It reads the file at the start of a session, and `/init` only generates a starter file. Even if the committed file were skipped, it is empty, so nothing would be lost. That cannot explain why the long-time teammates get the rules and the new engineer does not.\n\nC. The scenario says the committed CLAUDE.md is on the branch the new engineer cloned and that no ignore rule matches it, so the file did reach their disk. It is simply empty. A missing file would also leave the rules with the long-time teammates unexplained, because the repository itself holds none of them.\n\nD. An approval step on imports would matter only if the project CLAUDE.md contained any. The committed file is empty, so there are no imports for anyone to approve or skip. The rules reaching the long-time teammates must therefore come from somewhere outside the repository.",
      "sources": []
    },
    {
      "id": "architect-foundations-community-mix-1-4",
      "scenario": "",
      "domain": 4,
      "stem": "Which is a sign that a task needs extended thinking rather than a normal response?",
      "options": [
        "The prompt is long and contains several reference documents the model has to read through",
        "The task requires weighing several constraints and checking intermediate steps",
        "The user wants the answer quickly and is willing to accept a rough result",
        "The output must follow a strict schema that downstream code will parse"
      ],
      "answer": 1,
      "explanation": "Extended thinking pays off on multi-constraint reasoning, not on lookups. A long prompt is a context question, not a reasoning one; a strict schema is solved by structured output.",
      "sources": []
    },
    {
      "id": "architect-foundations-community-mix-1-5",
      "scenario": "",
      "domain": 2,
      "stem": "A coordinator agent delegates a three-step data migration to a subagent: extract, transform, and load, but the load step fails twice on a database connection reset, a known transient condition, before finally succeeding on the third attempt inside the subagent's own execution. What should the subagent report back to the coordinator?",
      "options": [
        "A success result confirming that extract, transform and load finished, keeping the retried load attempts inside the subagent's own run rather than passing them up",
        "An `isError: true` result listing the two connection resets and the final load success, leaving the coordinator to decide whether to rerun the migration from the start",
        "A partial-completion result marking extract and transform as done and load as unconfirmed, leaving the coordinator to verify the target database before continuing",
        "An escalation naming the two connection resets as a credential problem, asking the coordinator to issue new database credentials before the migration is rerun"
      ],
      "answer": 0,
      "explanation": "A. Correct. The load step succeeded on the third attempt, so the subagent's actual final state is a completed migration. In the Claude Agent SDK's subagent design, intermediate tool calls and results stay in the subagent's own context and only its final message goes back to the parent. A recovered transient failure therefore does not need to reach the coordinator, and a success result describes the outcome accurately.\n\nB. Incorrect. MCP's isError flag marks a tool execution that failed and still needs to be acted on. Here the load step already succeeded before the subagent reports back, so an error result misstates the outcome. It would also invite the coordinator to rerun a migration that is already complete, and it pushes the subagent's internal retry detail up into the coordinator's context.\n\nC. Incorrect. The subagent knows the load step finished on its third attempt, so labelling it unconfirmed understates the real result. It also hands the coordinator a verification task and a reason to hold up or repeat work that is already done, when the retries were resolved inside the subagent.\n\nD. Incorrect. The connection reset is described as a known transient condition, and the load succeeded on retry with the same credentials. That rules out expired credentials, which would fail every attempt with an authentication error. Escalating for new credentials targets the wrong cause and asks for action on a migration that has already completed.",
      "sources": []
    },
    {
      "id": "architect-foundations-community-mix-1-6",
      "scenario": "",
      "domain": 5,
      "stem": "What is the value of a 'scratchpad' or notes file for a long task?",
      "options": [
        "It gives the model a place to write longer prompts for itself on the next turn",
        "It lets tools run faster because their results are written to disk instead of context",
        "Durable working memory outside the window, so progress survives compaction and restarts",
        "It replaces the need for compaction, since the window stops growing once notes are kept"
      ],
      "answer": 2,
      "explanation": "External working memory that survives compaction. Notes do not stop the window from growing; they make compaction safe.",
      "sources": []
    },
    {
      "id": "architect-foundations-community-mix-1-7",
      "scenario": "",
      "domain": 1,
      "stem": "An architect is drafting the handoff protocol for cases where an agent must escalate mid-process to a human supervisor who cannot see the conversation. The draft template currently has one field: a free-text \"notes\" box the agent fills in however it sees fit. What is the strongest improvement to make the handoffs reliably useful?",
      "options": [
        "Remove the notes field and have the supervisor phone the customer at the start of each escalation to confirm the account details and the issue directly",
        "Keep the notes field as free text but raise its character limit, giving the agent room to record the full context it gathered during the conversation",
        "Replace the notes field with required structured fields (customer details, suspected root cause, recommended action) filled in before escalating",
        "Keep the notes field as free text but add a system prompt guideline asking the agent to cover the customer, the likely cause, and the next step in each note"
      ],
      "answer": 2,
      "explanation": "A. Incorrect. The agent already holds the case details, and the supervisor cannot see the conversation. Calling the customer back makes them repeat themselves and delays resolution. The fix should be to make the agent's handoff complete, not to discard it.\n\nB. Incorrect. A higher character limit adds room but no structure. The agent can still leave out the cause or the next action, or bury them in a long note, so the supervisor still gets handoffs of uneven quality.\n\nC. Correct. Required fields for customer details, root cause, and recommended action force the agent to supply the same essentials in every escalation. The agent only records its recommendation in the template; the supervisor receives the case and decides how to act. A supervisor who cannot see the conversation then gets consistent, complete context instead of whatever a free-form note happens to contain.\n\nD. Incorrect. A prompt guideline is only a nudge on an unstructured field. Nothing requires the agent to include the cause or next step, and nothing validates that it did, so completeness is still not reliable across handoffs.",
      "sources": []
    },
    {
      "id": "architect-foundations-community-mix-1-8",
      "scenario": "",
      "domain": 3,
      "stem": "Claude Code proposes a plan that touches an unrelated module. What is the right response in plan mode?",
      "options": [
        "Accept the plan, then revert the unrelated edits during code review",
        "Revise the plan's scope before any edits are made to the tree",
        "Run the test suite first to see whether the extra module is affected",
        "Exit plan mode and let Claude discover the right scope as it edits"
      ],
      "answer": 1,
      "explanation": "Plan mode exists to correct scope before edits happen. Accepting and reverting later wastes work and risks missing an edit.",
      "sources": []
    },
    {
      "id": "architect-foundations-community-mix-1-9",
      "scenario": "",
      "domain": 2,
      "stem": "An architect asks Claude Code to identify every React test file in a codebase where naming mixes `.test.tsx`, `.spec.tsx`, and older files simply ending in `Test.tsx`, spread across many nested feature directories. Only a list of matching file paths is needed, with no content inspection. Which tool is the most direct fit?",
      "options": [
        "Bash, running find from the project root with -name '*.test.tsx' to list the test file paths in nested feature folders",
        "Grep, using output mode files_with_matches and a regex for describe calls to list the test file paths in the codebase",
        "Glob, using patterns such as **/*.test.tsx, **/*.spec.tsx, and **/*Test.tsx to list the test file paths in the codebase",
        "Read, opening the Jest config file and using its testMatch setting to list the test file paths in nested feature folders"
      ],
      "answer": 2,
      "explanation": "A. Incorrect. A find command filtered on '*.test.tsx' matches only one of the three naming conventions. It misses the .spec.tsx files and the older files ending in Test.tsx, so the list of paths would be incomplete.\n\nB. Incorrect. Grep matches file contents rather than file names, and the task needs paths selected by naming convention with no content inspection. A regex for describe calls would also return non-React test files and helpers that contain such calls, and would miss matching files that lack them.\n\nC. Correct. Glob matches file paths by name pattern and supports recursive ** matching. Giving it one pattern per naming convention returns the matching file paths across the nested directories without opening any file.\n\nD. Incorrect. Read returns the contents of the single file it is pointed at. Opening the Jest config would show the testMatch patterns as text, not the list of files that match them, so it produces no file paths.",
      "sources": []
    },
    {
      "id": "architect-foundations-community-mix-1-10",
      "scenario": "",
      "domain": 4,
      "stem": "A code-review prompt says 'Be thorough but avoid nitpicks.' Reviews flag style issues inconsistently and miss SQL injection. Which rewrite fixes the cause?",
      "options": [
        "'You are a world-class senior security engineer reviewing production code for a large bank.'",
        "'Be extremely thorough, never miss anything, and comment on every issue you see, however small it seems.'",
        "'Be conservative with your comments, and only raise issues that a senior reviewer would raise.'",
        "'Report only SQL injection, XSS, authentication bypass and secrets in code, at high or critical severity; skip formatting and naming.'"
      ],
      "answer": 3,
      "explanation": "Vague instructions produce inconsistent behavior because the model has to guess the threshold. D names the categories, the severity floor and the exclusions, and anyone reading a review can check whether it followed them. B and C push the same vague guidance in two directions. A role line (A) without criteria leaves the same guesswork.",
      "sources": []
    },
    {
      "id": "architect-foundations-community-mix-1-11",
      "scenario": "",
      "domain": 2,
      "stem": "A custom MCP server dynamically adds a new tool partway through a long-running session, based on state changes on its own backend. The server sends the appropriate MCP notification for this. What should the architect expect Claude Code to do, without any manual reconnect?",
      "options": [
        "Re-request that server's tool list as soon as the `list_changed` notification arrives, and add the new tool to the current session over the same connection.",
        "Keep the tool list from the initial handshake when the `list_changed` notification arrives, and expose the new tool only once the next session starts.",
        "Close the server connection when the `list_changed` notification arrives, then reopen it in the background to load the new tool list, cutting off running tool calls.",
        "Note the `list_changed` notification when it arrives, and expose the new tool only after the user reconnects that server from the `/mcp` menu of the running session."
      ],
      "answer": 0,
      "explanation": "A. Correct. Claude Code supports the MCP `list_changed` notification. When a server sends it, Claude Code re-requests that server's tool list and updates its tools in place. The new tool becomes usable mid-session, with no reconnect and no restart.\n\nB. Incorrect. The tool list is not frozen at the initial handshake. `list_changed` exists so a server can change its tools mid-session, and Claude Code acts on it right away. Waiting for a new session would leave the new tool unavailable throughout the long-running session described.\n\nC. Incorrect. Handling `list_changed` does not involve dropping the connection. Claude Code refreshes the tool list over the existing connection, so tool calls that are already running are not cut off during a long-running session.\n\nD. Incorrect. Claude Code acts on `list_changed` by itself and does not wait for the user to reconnect the server from `/mcp`. Requiring a manual reconnect contradicts the stated expectation that the new tool appears without one.",
      "sources": []
    },
    {
      "id": "architect-foundations-community-mix-1-12",
      "scenario": "",
      "domain": 4,
      "stem": "Your analyst subagent records each study's sample size and method. Papers with a methods section come back complete, but papers of any length that give these only in the results text come back \"not reported\" on every run, though its prompt says to read everything. All four examples have a methods section. What fixes this?",
      "options": [
        "Have the analyst run again on each paper that comes back not reported, with the same prompt and examples.",
        "Have the synthesizer drop any study whose sample size is not reported.",
        "Add two examples of short papers that have a methods section, so the examples match the failing papers' length.",
        "Add two examples of papers that state these details only in the results text."
      ],
      "answer": 3,
      "explanation": "Examples must show each document structure.\n\nThe guide asks for few-shot examples that show correct handling of varied document structures, such as methodology sections against details embedded in the text, to stop empty extraction of fields that are present. Every example here has a methods section, so the analyst learns that the details live there and reports nothing when they do not. Examples of embedded details show where else to look. The other moves repeat the same blind spot, fix paper length instead of structure, or hide the gap downstream.\n\nA. A rerun fits misses that come and go between runs. These papers fail on every run, and the same prompt and examples send the analyst to look in the same place again.\n\nB. Dropping studies fits a report that must use only fully described work. These studies do state their details, so the report would lose sound evidence.\n\nC. Matching length fits a failure tied to short papers as such. Long papers fail here too when they lack a methods section, and these examples would still show the details only there.\n\nD. Correct. Papers with embedded details show the analyst that the values can sit in the results text, so it looks there and stops reporting them as missing.",
      "sources": [
        "guide:ccar-f",
        "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices"
      ]
    },
    {
      "id": "architect-foundations-community-mix-1-13",
      "scenario": "",
      "domain": 4,
      "stem": "Your team plans to use structured outputs (a JSON schema in `output_config.format`) for invoice extraction. Which TWO statements about this feature are true? (Select TWO)",
      "options": [
        "It also guarantees that every extracted value is correct for the source document it came from",
        "It works only when `tool_choice` forces a specific tool",
        "It removes the need to validate business rules in your own code, such as totals matching the line items",
        "Constrained decoding makes the response valid JSON that matches the schema's structure and types",
        "A refusal or a `max_tokens` cutoff can still produce output that doesn't match the schema, so check `stop_reason`"
      ],
      "answer": [
        3,
        4
      ],
      "explanation": "Structured outputs guarantee format: valid, schema-compliant JSON (D), with the documented exceptions of refusals and truncation (E). Format says nothing about whether the values are right, so semantic checks such as totals and dates stay in your pipeline, which rules out A and C. B confuses the feature with forced tool use; structured outputs are requested through `output_config.format`.",
      "sources": []
    },
    {
      "id": "architect-foundations-community-mix-1-14",
      "scenario": "",
      "domain": 3,
      "stem": "You asked Claude Code to build a settings page from a design mockup. The first version runs, but its spacing, colors and button order differ from the mockup in a dozen small ways. Claude Code can take screenshots of the running page. How should you drive the next rounds?",
      "options": [
        "Give it the mockup image, and have it screenshot its page, compare the two and fix the gaps until they match.",
        "Write out every difference you can find in a long list, and ask for all the fixes at once.",
        "Accept the first version, and adjust the spacing and colors by hand afterwards.",
        "Ask it to review its own code for layout bugs, without the mockup or a screenshot."
      ],
      "answer": 0,
      "explanation": "Let Claude compare its output with the target.\n\nThe guide has you refine Claude's output in rounds against something concrete, such as examples or tests, when words alone are read inconsistently. For a page built from a design, the concrete target is the mockup itself. Claude Code's best practices suggest giving Claude a check it can run, such as a browser screenshot next to the mockup, so each round compares the result with the target and fixes what differs. A long list is slow and still words, fixing by hand gives up the refinement, and a code review without the target cannot see visual gaps.\n\nA. Correct. With the mockup and a screenshot side by side, Claude can see each gap itself, fix it and check again, and the page converges on the design round by round.\n\nB. A written list suits a few precise problems. A dozen visual differences are slow to describe and easy to misread, and the mockup already shows them exactly.\n\nC. Hand fixes suit one last small change. A dozen gaps means the target never reached Claude, and the next page would need the same hand work again.\n\nD. A code review can find logic bugs. Spacing and color gaps only show against the design, which this review never sees.",
      "sources": [
        "guide:ccar-f",
        "https://code.claude.com/docs/en/best-practices"
      ]
    },
    {
      "id": "architect-foundations-community-mix-1-15",
      "scenario": "",
      "domain": 1,
      "stem": "A team answers one-line FAQ questions from a two-page policy with a six-subagent pipeline: retriever, reader, drafter, tone checker, fact checker and formatter. Answers take 25 seconds and cost far more than expected. What is the best change?",
      "options": [
        "Collapse it to one model call with the policy in context, plus a light validation step if needed",
        "Move every subagent to the most capable model, to cut the retries that slow the pipeline down",
        "Run the six subagents in parallel under a coordinator, so that the steps no longer wait on each other",
        "Cache each subagent's output, so that repeated questions skip the whole pipeline"
      ],
      "answer": 0,
      "explanation": "This is over-decomposition: the task is small, single-domain and fits in one context, so the subagents add orchestration cost without any isolation benefit, and A removes the overhead. Parallelizing (C) doesn't fit a chain where each step needs the previous step's output. B raises the cost of a design that shouldn't exist. D helps only with repeated identical questions and leaves the latency of the chain in place.",
      "sources": []
    },
    {
      "id": "architect-foundations-community-mix-1-16",
      "scenario": "",
      "domain": 5,
      "stem": "A legal-document review pipeline processes contracts where, in some cases, two clauses on different pages state contradictory terms for the same provision (for example, differing renewal notice periods). The model extracts a single value for the field without flagging the contradiction. What review-routing behavior should the team implement for this scenario?",
      "options": [
        "Send an extraction to human review when the document itself gives different values for one field, whatever confidence the model reports for the value it chose.",
        "Send an extraction to human review when the model's confidence score falls below a tuned threshold, and let higher-scoring values go straight to the final output.",
        "Run a second, independent extraction pass with a reworded prompt, and send the field to human review when the two passes return different values for that field.",
        "Have the pipeline keep the value from the earlier page as the controlling clause, and send the field to human review if that clause is missing or unreadable."
      ],
      "answer": 0,
      "explanation": "A. Correct. The disagreement is in the source text, not in the model's output: the document itself states two different terms for one provision. That is a separate risk signal from low model confidence, because a model can report high confidence in one value while silently choosing between two clauses, so these fields need a human to decide which term is binding.\n\nB. Incorrect. A confidence score reflects how certain the model is about the value it output, not whether the source was consistent. The model here already extracts one value without noticing the contradiction, so its score can be high and the field would pass through unreviewed.\n\nC. Incorrect. Disagreement between runs measures the model's own variability, not contradictions in the source. A model that favours one of the two clauses will usually return the same value on both passes, so the contradiction stays hidden and the field is never routed.\n\nD. Incorrect. Contract interpretation has no general rule that an earlier clause overrides a later one. Deciding which of two contradictory terms binds takes legal judgment, and a positional rule would settle it silently, so the field would only reach review if the clause were missing.",
      "sources": []
    },
    {
      "id": "architect-foundations-community-mix-1-17",
      "scenario": "",
      "domain": 5,
      "stem": "A support agent compresses its conversation history into a rolling summary every 10 turns. An audit of escalated billing cases shows handoff notes saying things like \"customer disputes a recent charge of around $180\" when the customer actually stated $183.42 and was promised a callback by March 12. Which two changes prevent these details from being lost? Select TWO.",
      "options": [
        "Add an instruction to the summarization prompt telling the model to be extra careful when carrying over numbers and dates.",
        "Extract exact amounts, dates, and identifiers into a structured case-facts block maintained outside the summarized history.",
        "Disable the rolling summarization entirely and retain the full transcript in context so that nothing is ever paraphrased away.",
        "Build escalation handoffs from the structured case record rather than from the rolling prose summary."
      ],
      "answer": [
        1,
        3
      ],
      "explanation": "Exact figures survive when they are captured verbatim in a structured case-facts block that summarization never touches, and escalations stay accurate when the handoff is assembled from that structured record instead of the paraphrased narrative. The first change protects the values during the conversation; the second ensures the protected values are what actually reach the human agent.",
      "sources": []
    },
    {
      "id": "architect-foundations-community-mix-1-18",
      "scenario": "",
      "domain": 2,
      "stem": "The MCP server exposes a tool described only as \"issue_refund — refunds a customer.\" In 31% of refund attempts the agent omits the `order_id` because the description never states which inputs are required or what they mean. What is the best way to improve reliability?",
      "options": [
        "Expand the tool description to name each parameter, mark `order_id` as required, and state when refunds apply.",
        "Add a system-prompt note telling the agent to always pass a valid order ID whenever it calls the refund tool.",
        "Add server-side validation that rejects calls lacking `order_id` so the agent can retry after each failure.",
        "Split `issue_refund` into `start_refund` and `confirm_refund` so the agent is forced to make a second confirming call."
      ],
      "answer": 0,
      "explanation": "The failure stems from an under-specified tool description, so the fix belongs in the tool definition itself: naming parameters, marking `order_id` required, and stating applicability. A self-describing interface lets the model select inputs correctly without external scaffolding, which is the core of good MCP tool design.",
      "sources": []
    },
    {
      "id": "architect-foundations-community-mix-1-19",
      "scenario": "",
      "domain": 3,
      "stem": "A developer wants Claude Code to implement a rate limiter for an internal API and wants to reduce the number of correction cycles needed afterward. Which opening approach best follows a test-driven iteration pattern?",
      "options": [
        "Ask Claude to write tests for throttling behavior, burst limits, and window resets before the implementation, then build the limiter and share each failing test result to refine it.",
        "Ask Claude to build the limiter first, then write tests for throttling behavior, burst limits, and window resets, and share each failing test result back to refine the code before release.",
        "Ask Claude to build the limiter first, then exercise it by hand in the terminal with bursts, retries, and rate limit headers, and share each unexpected result back to refine the code.",
        "Ask Claude to draft a design document for throttle rules, burst limits, and reset windows first, then build the limiter and review the code against that document, refining it until it matches."
      ],
      "answer": 0,
      "explanation": "A. Correct. Tests written before the code turn the expected throttling, burst and reset behavior into executable checks. Each failing result then gives Claude a precise target to correct, which is how a test-driven loop cuts the number of correction cycles.\n\nB. Incorrect. Tests written after the limiter exists tend to encode whatever was built, including any misreading of the throttling or reset rules. The tests do not steer the implementation, so the loop is not test-driven and does not reduce the corrections needed during the build.\n\nC. Incorrect. Hand-run terminal requests produce observations that must be re-run and re-judged by a person after every change. No automated tests exist to define expected behavior up front, so the loop is not test-driven and gives no repeatable pass/fail signal.\n\nD. Incorrect. A design document is a prose specification that cannot be run, so checking the code against it depends on reading and judgment. It gives no executable failure to iterate on, which is what a test-driven pattern requires.",
      "sources": []
    },
    {
      "id": "architect-foundations-community-mix-1-20",
      "scenario": "",
      "domain": 1,
      "stem": "A payments service's error rate spiked. The cause could be in code, configuration, infrastructure or a third-party API, and what to check next depends on what each check finds. How should the coordinator decompose the investigation?",
      "options": [
        "One prompt asking Claude for the root cause, with the error-rate graph attached",
        "A fixed pipeline that runs the four checks in a set order, from the code through to the third-party API at the end",
        "Dynamic decomposition: plan next steps from each finding, with a token budget and iteration cap in code",
        "Run every conceivable check in parallel, with no coordinator, so that nothing is missed"
      ],
      "answer": 2,
      "explanation": "Open-ended investigations, where the next step depends on what you just learned, call for dynamic decomposition. Because that pattern costs more and can wander, C pairs it with limits enforced outside the model. A fixed pipeline (B) suits workflows that are known in advance. D wastes effort and leaves nobody to connect the findings. A asks for an answer without giving the model any way to gather evidence.",
      "sources": []
    },
    {
      "id": "architect-foundations-community-mix-1-21",
      "scenario": "",
      "domain": 1,
      "stem": "A customer wants an agent that autonomously sends emails on their behalf. What belongs in the first release?",
      "options": [
        "Autonomous sending for all emails except the ones the model itself flags as sensitive",
        "Draft-then-approve: the agent prepares emails and a person sends, with autonomy earned on measured accuracy",
        "Autonomous sending for internal recipients only, expanding to external once a week has passed",
        "Full autonomy from day one, with a daily audit of what was sent so problems are caught early"
      ],
      "answer": 1,
      "explanation": "Outbound actions with reputational risk start behind a human gate; autonomy expands as evidence accumulates. Letting the model flag its own sensitive cases makes the model the gate it is supposed to be behind; a daily audit catches problems after the email has gone out.",
      "sources": []
    },
    {
      "id": "architect-foundations-community-mix-1-22",
      "scenario": "",
      "domain": 3,
      "stem": "In a monorepo, guidance about the build tool and the PR checklist applies to work anywhere in the tree, while `packages/api/` has handler conventions that only matter when editing that package. Which two placements scope this guidance correctly? Select TWO.",
      "options": [
        "Put the build-tool and PR-checklist guidance in the repository root `CLAUDE.md`.",
        "Put the API handler conventions in the root `CLAUDE.md` so they can never be missed.",
        "Put the API handler conventions in a `CLAUDE.md` inside `packages/api/`.",
        "Put the repo-wide guidance in each engineer's `~/.claude/CLAUDE.md` for reliability."
      ],
      "answer": [
        0,
        2
      ],
      "explanation": "The hierarchy assigns each file a scope: the root `CLAUDE.md` loads for sessions across the whole repository, making it the right home for universal guidance, while a directory-level `CLAUDE.md` inside `packages/api/` applies when work happens in that part of the tree. Matching each instruction to the narrowest level that covers its audience keeps context lean and accurate.",
      "sources": []
    },
    {
      "id": "architect-foundations-community-mix-1-23",
      "scenario": "",
      "domain": 1,
      "stem": "An architect resumed a session and asked the agent to revert a file to a state from earlier in that same conversation, expecting the session itself to have preserved the file's old contents. The agent instead reports it can only see the file's current, edited contents on disk. What explains this behavior?",
      "options": [
        "The resume call replays the transcript but not file state, so reverting a file requires the separate file checkpointing feature",
        "The resume call loaded a different session ID than the original, so the file snapshots taken in that session were not available",
        "The resume call omitted fork_session, so the agent worked on the live files instead of a branched copy holding the earlier state",
        "The resume call reloaded the transcript without earlier tool results, so the agent can read only what is currently on disk"
      ],
      "answer": 0,
      "explanation": "A. Correct. Resuming a session restores the saved conversation history, including tool calls and their results, but it does not capture the filesystem. Returning a file to an earlier state needs the separate file-checkpointing feature.\n\nB. Incorrect. A session stores conversation history and never holds file snapshots, so no session ID, right or wrong, could have supplied the earlier file contents. Loading the correct session would still leave the file as it is on disk.\n\nC. Incorrect. fork_session only decides whether a resumed conversation branches into a new session or continues the original. It does not copy files or keep earlier file versions, so the agent would see the same on-disk file either way.\n\nD. Incorrect. A resumed session reloads the earlier tool results along with the rest of the conversation history. The agent cannot restore the file because history was never a store of file contents, not because earlier reads were dropped.",
      "sources": []
    },
    {
      "id": "architect-foundations-community-mix-1-24",
      "scenario": "",
      "domain": 2,
      "stem": "Invoices are extracted into records, but downstream systems reject 18% of them because `total_amount` arrives as strings like \"$1,240.00\" or sometimes null. The extraction tool's schema currently declares `total_amount` as `{\"type\": \"string\"}`. What is the most effective way to block malformed output?",
      "options": [
        "Add a post-processing script that parses the strings and strips currency symbols after extraction.",
        "Define `total_amount` as `{\"type\": \"number\", \"minimum\": 0}` and make it a required field.",
        "Instruct the model in the prompt to always return numeric totals without symbols.",
        "Add a regex `pattern` to the schema so `total_amount` strings must match a currency format."
      ],
      "answer": 1,
      "explanation": "Gating output with a typed, required numeric schema forces the model's structured output to conform before it is emitted, preventing string-formatted or null totals at the source. Schema constraints are the strongest guarantee because the output cannot be produced unless it validates.",
      "sources": []
    },
    {
      "id": "architect-foundations-community-mix-1-25",
      "scenario": "",
      "domain": 1,
      "stem": "Your research agent uses the server-side web search tool. Some responses come back with `stop_reason` `pause_turn`, and the loop treats them as finished, returning half-done research. What is the correct handling?",
      "options": [
        "Send a follow-up request with the paused response appended as-is, so Claude continues the server-side work",
        "Raise `max_tokens` and send the original request again, so the search finishes in one response",
        "Treat `pause_turn` the same as `end_turn`, since the paused response already contains the search results it found",
        "Run the web search locally and return a `tool_result` for it, so the loop can move to the next step"
      ],
      "answer": 0,
      "explanation": "`pause_turn` means a server-side tool loop reached its iteration limit mid-task. The documented handling is A: return the response as the latest assistant turn, and Claude picks up where it stopped. C is the bug in the question. D treats a server tool like a client tool; there is no `tool_use` for your code to answer. B restarts the work and pays for it twice.",
      "sources": []
    },
    {
      "id": "architect-foundations-community-mix-1-26",
      "scenario": "",
      "domain": 3,
      "stem": "A team is choosing between two integration approaches for a new payment provider: one requires a new message queue and asynchronous worker fleet, the other requires synchronous calls from existing services with added retry logic. Each has different infrastructure and operational tradeoffs, and the team has not yet decided which to pursue. What is the most appropriate way to proceed with Claude Code?",
      "options": [
        "Use plan mode to have Claude draft a detailed design for the queue-based option, then treat that design as the team's chosen direction",
        "Use plan mode to have Claude read the existing services and compare both options on operational cost and risk, then report back before code is written",
        "Use direct execution to have Claude build the queue-based and synchronous options on separate branches, then compare the pull requests and keep one",
        "Use direct execution to have Claude estimate which option adds fewer new files and modules, then implement the smaller one and revisit if needed"
      ],
      "answer": 1,
      "explanation": "A. Plan mode is a safe place to design, but planning only the queue-based option makes that choice before the two approaches have been compared. The team has not decided between them, so the synchronous option with retry logic never gets evaluated.\n\nB. Correct. The two approaches carry different infrastructure and operational costs, and the team has not chosen one. Plan mode lets Claude read the existing services and compare both options without changing code, so the team can decide before any implementation starts.\n\nC. Building both integrations means paying for a queue and worker fleet plus the synchronous changes, and then discarding one. The team has not decided yet, and a read-only comparison would settle the question at a fraction of that cost and rework.\n\nD. The number of new files or modules says little about the operational tradeoffs that separate the two approaches, such as running a worker fleet versus adding retry logic. Starting implementation on that basis picks an approach without any real comparison.",
      "sources": []
    },
    {
      "id": "architect-foundations-community-mix-1-27",
      "scenario": "",
      "domain": 1,
      "stem": "Long research tasks sometimes use ten times the expected tokens. Which TWO belong in a reliable token-budget design? (Select TWO)",
      "options": [
        "Setting `max_tokens` to 50 on every call",
        "Asking Claude each turn how many tokens it has used so far",
        "A system-prompt instruction asking Claude to keep each research task under 50,000 tokens in total",
        "Track cumulative input and output tokens from each response's usage field inside the loop",
        "Stop the loop in code when the budget is reached, with a wrap-up instruction at about 80% of it"
      ],
      "answer": [
        3,
        4
      ],
      "explanation": "Budgets are enforced from outside the model: measure from the usage field (D) and act on the measurement with a soft warning and a hard stop (E). An instruction (C) and the model's own estimate (B) are probabilistic and unmeasured. A tiny `max_tokens` (A) truncates every response, so turns end at the cap before they finish.",
      "sources": []
    },
    {
      "id": "architect-foundations-community-mix-1-28",
      "scenario": "",
      "domain": 3,
      "stem": "A developer asks Claude Code to migrate 40 files from a callback-based API client to async/await. The change touches shared types, and there are two reasonable migration strategies. What is the best way to start?",
      "options": [
        "One prompt for the whole change, then a careful review of the final diff across all 40 files",
        "Direct execution, file by file, fixing each problem as it appears and running the tests as it goes",
        "A `CLAUDE.md` rule saying 'use async/await', so Claude converts each file it touches",
        "Plan Mode: Claude explores the codebase and proposes a migration plan to review before any change"
      ],
      "answer": 3,
      "explanation": "Multi-file, cross-cutting changes with more than one valid approach are Plan Mode's case (D): the strategy gets agreed before 40 files move. B and A commit to an approach before anyone has compared the options, and a wrong choice is expensive to unwind. C states a preference without planning the migration.",
      "sources": []
    },
    {
      "id": "architect-foundations-community-mix-1-29",
      "scenario": "",
      "domain": 2,
      "stem": "An internal toolkit exposes `lookup_docs` and `search_docs`, both described as \"Finds relevant documentation.\" The assistant's system prompt also says \"when in doubt, use search_docs.\" Engineers report documentation requests landing on the wrong tool about half the time, including cases where `lookup_docs` was clearly the fit. Which two changes should you make? Select TWO.",
      "options": [
        "Lower the sampling temperature on requests so the model's tool selection becomes more deterministic.",
        "Rewrite each tool's description to state the distinct corpus it covers and when to choose it.",
        "Remove the system-prompt sentence that steers the model toward `search_docs` regardless of the request.",
        "Re-register the two tools in the opposite order so the preferred one is encountered earlier in the tool list."
      ],
      "answer": [
        1,
        2
      ],
      "explanation": "Descriptions are the primary signal the model uses to choose between tools, and two identical ones give it no basis to differentiate — rewriting them to name each tool's distinct corpus and use case removes the ambiguity. Separately, system-prompt wording can create unintended tool associations, and a blanket \"when in doubt\" directive biases selection toward one tool even when the other is clearly correct.",
      "sources": []
    },
    {
      "id": "architect-foundations-community-mix-1-30",
      "scenario": "",
      "domain": 3,
      "stem": "A developer configured `allowed-tools: Write Edit` on a skill, expecting this to prevent Claude from ever calling Bash while the skill runs. During a session, Claude still calls Bash after asking for the user's approval. Why did this happen, and what should the developer configure instead to fully remove Bash from the available pool while the skill is active?",
      "options": [
        "`allowed-tools` is applied only after the skill finishes running, so it has no effect on Bash calls made during the run. Set `context: fork` so the skill runs in an isolated subagent that receives only the tools listed in the skill.",
        "`allowed-tools` needs wildcard patterns such as `Write*` and `Edit*` to work as a restriction, so bare tool names are not treated as a limit. Rewrite the entries on the skill with a trailing `*` so only those two tools can be called.",
        "`allowed-tools` only governs tools the user invokes directly, not tools Claude picks on its own during the run. Set `model: inherit` so the skill uses the session's model, which limits Claude's own tool choices to the listed tools.",
        "`allowed-tools` only grants the listed tools permission to run without a prompt and leaves the other tools callable. Add `disallowed-tools: Bash` to the skill so that Bash is taken out of the tools Claude can call during the run."
      ],
      "answer": 3,
      "explanation": "A. Incorrect. `allowed-tools` takes effect while the skill is active, not only after it finishes, so timing is not why Bash stayed callable. The real cause is that the field pre-approves the listed tools and does not remove the others. `context: fork` changes where the skill runs but does not limit it to the listed tools, so Bash would still be available. `disallowed-tools: Bash` is what removes it.\n\nB. Incorrect. Bare tool names in `allowed-tools` are valid, and adding a trailing `*` does not turn the field into an exclusive list. Wildcards only change which tool names a pattern matches. Bash stayed callable because the field pre-approves the listed tools without removing the rest. Taking Bash out of the pool needs `disallowed-tools: Bash`.\n\nC. Incorrect. `allowed-tools` is not limited to tools the user invokes directly. It also covers the tools Claude chooses itself while the skill runs, and it pre-approves them rather than restricting them. `model: inherit` only selects which model the skill uses and has no effect on which tools are available. Removing Bash requires `disallowed-tools: Bash`.\n\nD. Correct. `allowed-tools` lets the listed tools run without a permission prompt, but it does not take unlisted tools out of the pool. Bash therefore stayed callable and Claude could use it once the user approved. `disallowed-tools: Bash` removes Bash from the tools Claude can call while the skill is active.",
      "sources": []
    },
    {
      "id": "architect-foundations-community-mix-1-31",
      "scenario": "",
      "domain": 4,
      "stem": "A QA prompt reviews support transcripts and flags \"unprofessional tone.\" Team leads overturn nearly half the flags: the model marks casual-but-friendly greetings, while leads only care about dismissive or hostile replies. Which two prompt changes should you make? Select TWO.",
      "options": [
        "Define the violation as specific behaviors, such as dismissing a stated problem or blaming the customer, with one concrete transcript line per behavior.",
        "Tell the model to flag a transcript only in cases where it is very confident, based on its own judgment of the exchange, that the tone is genuinely unprofessional.",
        "List acceptable informal patterns, such as casual greetings and light humor, that must never be flagged.",
        "Have the model rate each transcript's overall tone on a numeric scale from 1 to 10 and automatically flag every transcript whose score comes out above 7."
      ],
      "answer": [
        0,
        2
      ],
      "explanation": "Naming the exact behaviors that count as violations, each anchored by a concrete example, turns a subjective label into criteria a reviewer can check. Explicitly listing the informal patterns that are acceptable targets the precise class being over-flagged, telling the model what to skip rather than leaving that boundary to taste.",
      "sources": []
    },
    {
      "id": "architect-foundations-community-mix-1-32",
      "scenario": "",
      "domain": 3,
      "stem": "In a monorepo, files under `services/payments/` follow strict rules (all amounts in integer cents, no floats). The rules confuse Claude when it works on the frontend. Which TWO placements load these rules only when Claude works in the payments code? (Select TWO)",
      "options": [
        "A section titled 'Payments only' in the root `CLAUDE.md`",
        "A `CLAUDE.md` file inside `services/payments/`",
        "A file in `.claude/rules/` with `paths: [\"services/payments/**\"]` in its frontmatter",
        "Each developer's `~/.claude/CLAUDE.md`",
        "The project's `.mcp.json`"
      ],
      "answer": [
        1,
        2
      ],
      "explanation": "A path-scoped rule (C) loads when Claude reads or edits a matching file, and a subdirectory `CLAUDE.md` (B) loads on demand when Claude works with files in that directory. The root `CLAUDE.md` (A) loads in every session, frontend work included. D is personal and reaches nobody else. E configures MCP servers and holds no instructions.",
      "sources": []
    },
    {
      "id": "architect-foundations-community-mix-1-33",
      "scenario": "",
      "domain": 1,
      "stem": "An architect's internal tool lets engineers pick a past investigation session of a codebase and continue it. One engineer wants to try a different refactoring approach starting from the same analysis baseline, while keeping the original investigation intact so the team can still continue it later. Which approach fits?",
      "options": [
        "Resume with fork_session so the alternative runs in a new session branched from the baseline",
        "Resume the session normally and tell the agent to ignore its earlier conclusions on the topic",
        "Start a fresh session with no history and ask the agent to re-analyze the whole codebase",
        "Resume the same session and have the agent keep both approaches apart within one conversation"
      ],
      "answer": 0,
      "explanation": "A. Correct. Forking creates a new session that starts with a copy of the original's history while the original stays unchanged, which is exactly an independent branch from a shared analysis baseline. The engineer keeps the full prior context and the original investigation remains available for the other approach.\n\nB. Incorrect. Resuming without forking appends the new work to the same session, so the original investigation is changed rather than preserved. Telling the agent to ignore earlier conclusions also leaves the old reasoning in context and does not create a separate branch.\n\nC. Incorrect. A fresh session does keep the original untouched, but it throws away the analysis already done, so the baseline has to be rebuilt at the cost of time and tokens. The goal was to branch from the existing baseline, not to restart from nothing.\n\nD. Incorrect. Keeping two competing approaches inside a single resumed conversation mixes them in one history, so each approach contaminates the other and the original is no longer a clean baseline. Independent branches need independent sessions.",
      "sources": []
    },
    {
      "id": "architect-foundations-community-mix-1-34",
      "scenario": "",
      "domain": 2,
      "stem": "Your booking agent's change_flight MCP tool now returns isError with an errorCategory, an isRetryable flag and a description. The agent still tries each fare-rule refusal three times, though each is marked isRetryable false. Its system prompt, older than that change, says to retry any failed tool call three times. What should you change?",
      "options": [
        "Give each fare rule its own errorCategory value in change_flight, and name the blocking rule in each refusal's description.",
        "Move retries for timeouts and other transient categories into change_flight, and return only the final outcome to the agent.",
        "Rewrite the prompt's retry rule to retry a failed call only when the error's isRetryable flag is true.",
        "Lower the prompt's retry limit from three attempts to one, cutting the calls wasted on each refusal."
      ],
      "answer": 2,
      "explanation": "A blanket retry rule overrides the retry flag.\n\nThe guide's structured errors carry a category and a retryable flag, letting the agent tell a refusal from a fault worth another try and stop wasted retries. Here the tool already returns them, but an older prompt rule tells the agent to retry every failure, and the agent follows the rule over the flag. A rule that follows the flag stops refusals and still retries transient failures. Finer categories add detail the agent already ignores, retries inside the tool do not stop the agent's own retries, and a lower limit still wastes a call on each refusal.\n\nA. Finer categories help when the agent must handle each fare rule differently. Here the agent already ignores the isRetryable flag, so more detail leaves the blanket retry rule in charge.\n\nB. Local retries suit transient faults such as timeouts. A fare-rule refusal still comes back as a failure, and the prompt's rule still has the agent try it three times.\n\nC. Correct. The agent then follows the isRetryable flag the tool already sends, so refusals stop at once and transient failures can still be retried.\n\nD. A lower limit only shrinks the waste. Each refusal still gets a second call that cannot succeed, and the flag the tool sends is still ignored.",
      "sources": [
        "guide:ccar-f"
      ]
    },
    {
      "id": "architect-foundations-community-mix-1-35",
      "scenario": "",
      "domain": 5,
      "stem": "Scenario: Nightly multi-repository audit. A security team runs a nightly audit across 40 repositories. A coordinator spawns one scanner subagent per repository. Each scanner has `Read`, `Grep` and `Glob` plus a dependency-check tool. The coordinator merges the findings into one report for the morning stand-up and opens tickets for new critical issues.\n\nThe morning report said 'No critical issues found across all repositories.' The team later learns that six scanners hit their token budgets and skipped their largest files. What should the report format have required?",
      "options": [
        "Nothing in the report; the scanners needed a more capable model to finish within their budgets",
        "A longer narrative summary from each scanner, describing in detail what it looked at and what it concluded",
        "A confidence score from each scanner, shown next to its findings in the merged report",
        "A coverage annotation from every scanner (files reviewed, files skipped and why) carried into the report"
      ],
      "answer": 3,
      "explanation": "Without explicit coverage, 'no issues found' can't be told apart from 'no issues found in the part that ran.' D makes the gap visible so the skipped files can be queued for a focused pass. Self-reported confidence (C) is poorly calibrated and says nothing about what was skipped. A longer summary (B) adds words without the counts. A stronger model (A) can still hit a budget, and the report would still hide it.",
      "sources": []
    },
    {
      "id": "architect-foundations-community-mix-1-36",
      "scenario": "",
      "domain": 2,
      "stem": "Scenario: Nightly multi-repository audit. A security team runs a nightly audit across 40 repositories. A coordinator spawns one scanner subagent per repository. Each scanner has `Read`, `Grep` and `Glob` plus a dependency-check tool. The coordinator merges the findings into one report for the morning stand-up and opens tickets for new critical issues.\n\nAn engineer proposes giving every scanner the full tool set, including `Write`, `Bash` and the ticketing tool, 'in case they need it.' What is the best response?",
      "options": [
        "Replace the scanner tools with Bash alone, since Bash can do everything the other tools do",
        "Give the scanners every tool, and add a system-prompt rule that forbids them from writing anything",
        "Keep each scanner on the read-only tools its job needs, and let only the coordinator open tickets",
        "Accept the proposal, because more tools make the scanners more capable of handling unusual repositories"
      ],
      "answer": 2,
      "explanation": "Least privilege scopes each agent to what its responsibility requires. C also keeps tool selection accurate and stops a misbehaving scanner from changing code or opening tickets. D widens the blast radius and adds selection noise for capabilities nobody uses. B relies on a probabilistic instruction to restrain a capability that should never be there. A hands the scanners the broadest tool of all.",
      "sources": []
    },
    {
      "id": "architect-foundations-community-mix-1-37",
      "scenario": "",
      "domain": 1,
      "stem": "Your session spent a day on why report totals drift and narrowed it to two likely causes. The team has since regenerated the data access layer and replaced the queried fixtures, so its file reads and query results are stale. You will start a new session from a summary. What should the summary give it?",
      "options": [
        "Both likely causes and the fix the old session planned, for the new session to apply and test.",
        "Both likely causes, each marked with the files and queries it rests on, to be rechecked first.",
        "Both likely causes with the file excerpts and query output behind them, quoted in full to reason from.",
        "The original question and the list of files the old session read, to be read again from scratch."
      ],
      "answer": 1,
      "explanation": "Carry findings forward, not stale tool output.\n\nThe guide prefers a fresh session with an injected summary over resuming when prior tool results are stale. The summary keeps what the analysis learned and leaves out the old tool output. The data access layer and fixtures changed, so each likely cause may no longer hold, and marking the files and queries it rests on tells the new session exactly what to check again. Quoting old output brings the stale results back, a planned fix may no longer fit the code, and a bare file list throws the analysis away.\n\nA. Handing over the planned fix suits an analysis whose code is unchanged. The data access layer was regenerated, so the fix may target code that no longer exists.\n\nB. Correct. The two causes carry what the analysis learned, and the files and queries each one rests on point the new session at what to check against the current code.\n\nC. Quoted excerpts would help if the code and fixtures were unchanged. Here they were replaced, so the quotes are the stale tool results a fresh start is meant to leave behind.\n\nD. Starting from the question and a file list fits when the old findings were disproved. Here the two likely causes are still useful leads, and dropping them repeats a day of work.",
      "sources": [
        "https://code.claude.com/docs/en/agent-sdk/sessions"
      ]
    },
    {
      "id": "architect-foundations-community-mix-1-38",
      "scenario": "",
      "domain": 1,
      "stem": "Scenario: Nightly multi-repository audit. A security team runs a nightly audit across 40 repositories. A coordinator spawns one scanner subagent per repository. Each scanner has `Read`, `Grep` and `Glob` plus a dependency-check tool. The coordinator merges the findings into one report for the morning stand-up and opens tickets for new critical issues.\n\nWhich execution pattern fits the scanning stage and the report stage?",
      "options": [
        "Fan out the 40 independent scans in parallel, then one merge step builds the report from normalized results",
        "Run the scans in parallel, then several report writers in parallel, and concatenate their outputs",
        "Use one agent that scans all 40 repositories in a single context so it can spot cross-repository patterns",
        "Scan sequentially so each scanner can learn from the previous one's findings, then write the report in parallel sections"
      ],
      "answer": 0,
      "explanation": "Independent work runs in parallel and dependent work runs in sequence, so the hybrid in A matches the data dependencies: the scans don't need each other, and the report needs all of them. D serializes independent work and slows the audit for no gain. C pushes 40 repositories into one context, which degrades attention and turns one failure into a total failure. B produces a report with no single view of the findings, which is what the merge step exists for.",
      "sources": []
    },
    {
      "id": "architect-foundations-community-mix-1-39",
      "scenario": "",
      "domain": 5,
      "stem": "A utility company customer needs a multi-step billing correction involving a meter re-read, a prorated credit, and a plan adjustment. Every step is explicitly detailed in the documented billing policy, and the agent has tools to execute each step. Should the agent escalate this case simply because it involves several steps?",
      "options": [
        "No, step count is not a trigger by itself, so the agent should resolve it directly when the policy covers each step",
        "Yes, several dependent steps raise the risk of error, so a supervisor should review the case before the agent acts",
        "Yes, the re-read result can change the credit amount, so a human should sign off before the agent applies it",
        "No, but the prorated credit changes the customer's balance, so a human should handle that step and the agent the rest"
      ],
      "answer": 0,
      "explanation": "A. Correct - the policy spells out the re-read, the prorated credit and the plan change, and the agent has tools for each. Having several steps is not an escalation trigger, so the agent completes the case itself.\n\nB. Incorrect - the steps depend on each other, but the policy defines each one and the agent can run them in order. A chain of dependent steps is not a trigger that calls for supervisor review when the procedure is documented and executable.\n\nC. Incorrect - the policy already defines how the prorated credit is calculated from the re-read result, and no sign-off requirement is stated. The credit depending on the re-read only fixes the order of the steps, so the agent applies it after the re-read.\n\nD. Incorrect - it rejects escalating the whole case but still hands one step to a human. The policy covers the prorated credit and the agent has a tool for it, so changing a balance is not a reason to split the case when the policy covers that step.",
      "sources": []
    },
    {
      "id": "architect-foundations-community-mix-1-40",
      "scenario": "Customer Support Resolution Agent",
      "domain": 1,
      "stem": "You are building a customer support agent using the Claude Agent SDK. The agent processes billing disputes by calling tools like `lookup_order`, `get_invoice`, and `process_refund`. A code review notes that after each tool call, your loop checks whether Claude's response text contains the phrase \"I have completed\" to decide whether to stop. What is the primary problem with this loop termination approach?",
      "options": [
        "The agent will never terminate because `process_refund` always returns a success message that prevents \"I have completed\" from appearing.",
        "Phrases in the assistant's text are an unreliable signal; the loop should inspect `stop_reason` and stop only when it equals `\"end_turn\"`.",
        "The loop should terminate as soon as any tool call fails, since continuing after a failure will corrupt the conversation history and the billing records.",
        "Checking response text is only valid in synchronous mode; in async contexts you must register a callback handler that owns loop control instead."
      ],
      "answer": 1,
      "explanation": "Inspecting `stop_reason` is the canonical method for agentic loop control: continue iterating when `stop_reason` is `\"tool_use\"`, stop when it is `\"end_turn\"`. Natural language phrases like \"I have completed\" are not reliable termination signals because Claude's phrasing varies across responses and prompt updates. The never-terminates and stop-on-tool-failure options are based on incorrect assumptions about how tools interact with response text. The callback-handler option conflates asynchronous execution patterns with loop control logic.",
      "sources": []
    },
    {
      "id": "architect-foundations-community-mix-1-41",
      "scenario": "Customer Support Resolution Agent",
      "domain": 5,
      "stem": "Lumenwise Telecom's agent proposes refund decisions that human reviewers approve. Over three months, reviewers agreed with 96% of proposals. Leadership plans to stop reviewing proposals the model marks as high confidence. Damaged-goods claims are 8% of volume.\n\nWhat should happen before review is reduced?",
      "options": [
        "Stop review for all proposals, and ask customers to report wrong decisions, using complaints as the error signal",
        "Measure agreement separately for each claim type and amount band, and keep sampling approved cases after review is reduced",
        "Keep reviewing every proposal indefinitely, because any automation of refund decisions carries an unacceptable risk",
        "Stop review for every high-confidence proposal now, because 96% overall agreement already meets the quality target"
      ],
      "answer": 1,
      "explanation": "Aggregate accuracy can mask weak performance in specific segments. Accuracy should be checked by claim type and amount before automating, and stratified random sampling of automated decisions should continue afterwards to measure error rates and catch new failure patterns.\n\nA is incorrect: Complaints are a biased, delayed signal; many wrong decisions, especially in the company's favour, never get reported.\n\nC is incorrect: This ignores the evidence; segment-level validation plus ongoing sampling can safely free reviewer capacity.\n\nD is incorrect: An aggregate figure can hide poor accuracy in smaller segments such as damaged-goods claims.",
      "sources": [
        "https://platform.claude.com/docs/en/test-and-evaluate/develop-tests"
      ]
    },
    {
      "id": "architect-foundations-community-mix-1-42",
      "scenario": "Customer Support Resolution Agent",
      "domain": 1,
      "stem": "Your agent consumes three MCP tools that each return dates differently: one uses Unix timestamps, one ISO 8601, one numeric status codes. The model keeps misreading these heterogeneous formats. What is the most reliable way to give it consistent data?",
      "options": [
        "Use a PostToolUse hook to normalize each tool result's formats before the model processes it.",
        "Add a sentence to the system prompt asking the model to convert all timestamps to ISO 8601 itself.",
        "Increase max_tokens so the model has room to reason through each date format on the fly.",
        "Switch tool_choice to \"any\" so the model is forced to call a normalization tool first."
      ],
      "answer": 0,
      "explanation": "A PostToolUse hook intercepts tool results and transforms them (e.g., normalizing Unix/ISO/numeric formats) before the model sees them — a deterministic guarantee. Prompt instructions give only probabilistic compliance; more max_tokens does not fix format inconsistency; and tool_choice controls which tool is called, not how existing results are normalized.",
      "sources": []
    },
    {
      "id": "architect-foundations-community-mix-1-43",
      "scenario": "Claude Code for Continuous Integration",
      "domain": 3,
      "stem": "A CI pipeline uses Claude Code to review pull requests and needs to post inline comments on specific lines in GitHub. The pipeline currently receives Claude's output as unstructured text, which requires a fragile regex parser to extract file paths, line numbers, and comment text. The parser breaks regularly as Claude's output format drifts between runs. What is the most robust solution?",
      "options": [
        "Add stricter formatting instructions to the system prompt specifying the exact text structure, and reject any response that does not match.",
        "Use `--output-format json` with `--json-schema` defining `file`, `line`, and `comment` fields, so each finding is machine-parseable.",
        "Add a post-processing step that uses a second Claude call to normalize the first response into a consistent structured format.",
        "Switch from inline comments to a single summary comment, which is easier to extract since it does not require line-level parsing."
      ],
      "answer": 1,
      "explanation": "Using `--output-format json` with `--json-schema` produces structured output that conforms to the defined schema by construction, eliminating format drift entirely. The pipeline can parse the JSON directly without a regex layer. Stricter formatting instructions make prompt instructions more rigid but still relies on Claude maintaining format consistency across runs, which is the root cause of the breakage. A second normalization call adds latency and cost by introducing a second API call for normalization. Switching to a summary comment changes the feature behavior to work around the parsing problem rather than solving it.",
      "sources": []
    },
    {
      "id": "architect-foundations-community-mix-1-44",
      "scenario": "Code Generation with Claude Code",
      "domain": 2,
      "stem": "Your team is setting up a shared GitHub MCP server for all engineers on a project. The server requires a GitHub API token for authentication. You want every engineer who clones the repository to have the MCP server available without each person having to manually configure it, and you want to avoid committing the actual token to version control. What is the correct configuration approach?",
      "options": [
        "Add the MCP server to `~/.claude.json` on each developer's machine with their personal token hardcoded in the server's `env` block.",
        "Add the server to the project's `.mcp.json` using environment variable expansion for the token (e.g., `${GITHUB_TOKEN}`), and commit that file.",
        "Add the MCP server configuration to the root `CLAUDE.md` file under a `[mcp_servers]` section, referencing the token from the environment.",
        "Create a setup script, committed to the repo, that each developer runs once to add the MCP server to their personal `~/.claude.json` with their token."
      ],
      "answer": 1,
      "explanation": "Project-scoped `.mcp.json` with environment variable expansion is the correct pattern for shared MCP servers: it is committed to the repository so all team members get the configuration automatically, and tokens are injected via environment variables at runtime rather than committed as plaintext. Hardcoding tokens in `~/.claude.json` requires manual per-person setup and hardcodes tokens. The `CLAUDE.md` section describes a configuration mechanism that does not exist in CLAUDE.md. The setup script also requires manual setup and does not solve the commit-to-version-control problem.",
      "sources": []
    },
    {
      "id": "architect-foundations-community-mix-1-45",
      "scenario": "Code Generation with Claude Code",
      "domain": 3,
      "stem": "Copperline Energy's monorepo contains billing/, telemetry/ and ui-kit/ packages. The root CLAUDE.md has grown to 900 lines, adherence is slipping, and each package's maintainers want only the standards relevant to their package to apply.\n\nWhich TWO changes best restructure the instructions? (Choose 2.)",
      "options": [
        "Move the guidance into every developer's ~/.claude/CLAUDE.md so the repository file shrinks and each person keeps only the parts they need",
        "Convert the 900 lines into @imports from the root CLAUDE.md, because imported files load only when Claude decides to follow the reference",
        "Keep only universal facts in the root CLAUDE.md, and let each package's own CLAUDE.md @import the shared standards files its maintainers choose",
        "Move topic guidance into files under .claude/rules/, giving package-specific files a paths field so they load only when Claude works on matching files",
        "Replace the file with one skill holding every standard, marked disable-model-invocation so it costs no context unless someone types it"
      ],
      "answer": [
        2,
        3
      ],
      "explanation": "Path-scoped rules in .claude/rules/ load only when Claude touches matching files, which cuts irrelevant context. Package-level CLAUDE.md files with selective @imports let maintainers choose which shared standards apply to their package, while the root file keeps only what every session needs.\n\nA is incorrect: User-level files are not version-controlled, so the team loses a shared source of truth and new members receive nothing.\n\nB is incorrect: Imported files are expanded and loaded together with the CLAUDE.md that imports them. Imports help organisation but do not reduce context cost.\n\nE is incorrect: With disable-model-invocation, Claude never loads the skill on its own. Standards that should apply to every edit would then be absent unless someone remembered to type the command.",
      "sources": [
        "https://code.claude.com/docs/en/memory",
        "https://code.claude.com/docs/en/skills"
      ]
    },
    {
      "id": "architect-foundations-community-mix-1-46",
      "scenario": "Code Generation with Claude Code",
      "domain": 3,
      "stem": "At Halyard Bank, an engineer wants a terser variant of the team's project skill release-notes for her own use, without changing what teammates get. Separately, the team wants its db-reset skill never to start unless a person explicitly types it.\n\nWhich TWO actions meet these needs? (Choose 2.)",
      "options": [
        "Create ~/.claude/skills/release-notes-terse/SKILL.md, a personal skill with a different name that sits beside the team's version",
        "Add a CLAUDE.md line asking Claude never to run db-reset unless an engineer explicitly asks it to in the prompt",
        "Set disable-model-invocation: true in db-reset's SKILL.md so only a person typing /db-reset can start that skill",
        "Set user-invocable: false on db-reset so it disappears from the slash menu and therefore cannot start by itself",
        "Add a 'terse mode' paragraph to the committed release-notes SKILL.md, since only she will ever ask for that mode"
      ],
      "answer": [
        0,
        2
      ],
      "explanation": "A personal skill in ~/.claude/skills/ with a distinct name gives her a variant without touching the shared file or shadowing the team version. disable-model-invocation: true removes Claude's ability to invoke db-reset, so only a typed /db-reset can run it.\n\nB is incorrect: A CLAUDE.md instruction is guidance Claude usually follows, not a control. disable-model-invocation removes the possibility entirely.\n\nD is incorrect: user-invocable: false does the opposite of what is needed. It hides the skill from people while still letting Claude invoke it.\n\nE is incorrect: Editing the committed skill changes the shared definition and the context every teammate loads with it.",
      "sources": [
        "https://code.claude.com/docs/en/skills"
      ]
    },
    {
      "id": "architect-foundations-community-mix-1-47",
      "scenario": "Code Generation with Claude Code",
      "domain": 1,
      "stem": "During a schema change at Pinecrest Freight, the main Claude Code conversation spends an hour discussing which three tables are altered and why. It then delegates to a custom migration-checker subagent with the prompt 'verify the migration is safe'. The subagent reports no issues after checking unrelated tables.\n\nWhat is the best fix?",
      "options": [
        "Write the delegation prompt with the migration file path, the three tables and the safety criteria to check",
        "Tell the subagent in its prompt to review the main conversation, since subagents can read the parent's history",
        "Set memory: project on the subagent so it inherits the main conversation's discussion of the altered tables",
        "Set model: inherit on the subagent so that it shares the main conversation's model and its context window"
      ],
      "answer": 0,
      "explanation": "A non-fork subagent starts with a fresh context and none of the parent conversation. The delegation prompt is the channel for task context, so it must carry the specific files, tables and acceptance criteria.\n\nB is incorrect: A subagent cannot read the parent's conversation history; it starts with a fresh context, so an instruction to review it has nothing to point at.\n\nC is incorrect: The memory field gives the subagent its own persistent memory directory. It does not pass the parent conversation into the subagent.\n\nD is incorrect: model: inherit selects the model only. The subagent still starts with its own fresh context.",
      "sources": [
        "https://code.claude.com/docs/en/sub-agents"
      ]
    },
    {
      "id": "architect-foundations-community-mix-1-48",
      "scenario": "Structured Data Extraction",
      "domain": 4,
      "stem": "A CI code review pipeline is generating false positive findings at a high rate. The team wants to understand which specific code constructs are being flagged incorrectly so they can refine the prompt. The current findings output only includes `file`, `line`, and `description`. What schema change would best enable systematic false positive analysis?",
      "options": [
        "Add a `confidence` field (0-100) to each finding so the team can filter low-confidence findings by threshold.",
        "Add a `detected_pattern` field to each finding recording the specific code construct that triggered it.",
        "Add a `category` field so findings can be grouped by issue type for aggregate false positive analysis.",
        "Add an `is_false_positive` boolean field and instruct Claude to self-label any findings it suspects are false positives."
      ],
      "answer": 1,
      "explanation": "The `detected_pattern` field directly captures what code construct triggered each finding, enabling the team to identify which patterns produce the most false positives and update prompt criteria accordingly. The `confidence` field provides confidence scores but does not identify what prompted the finding. The `category` field allows grouping but not pattern-level debugging. The `is_false_positive` field asks Claude to self-identify its own false positives, which is unreliable since the model cannot accurately distinguish true from false positives without ground truth.",
      "sources": []
    },
    {
      "id": "architect-foundations-community-mix-1-49",
      "scenario": "Structured Data Extraction",
      "domain": 4,
      "stem": "Your validation-retry loop appends the specific validation error to the prompt and re-asks. It fixes format mismatches well, but a subset of documents keeps failing because the required value isn't present in the document at all. What is the correct understanding?",
      "options": [
        "Retries fix format errors but can't recover values absent from the source; route those cases elsewhere, e.g. human review.",
        "More retry iterations with the same error feedback will eventually get the model to surface the missing value.",
        "The validation error message is too vague; rewrite it more specifically and the retries will succeed.",
        "Switching to a stricter schema with the field marked required and non-null will force the model to recover the missing values."
      ],
      "answer": 0,
      "explanation": "Retry-with-error-feedback guides the model to correct format and structural errors, but it is ineffective when the required information is absent from the source document — no amount of retrying invents data that isn't there. Those cases need a different path, such as human review.",
      "sources": []
    },
    {
      "id": "architect-foundations-community-mix-1-50",
      "scenario": "Structured Data Extraction",
      "domain": 4,
      "stem": "Your extraction pipeline uses a prompt that requests JSON output with a code block. In production, approximately 3% of responses have JSON syntax errors: missing commas, unescaped characters, or truncated objects. These errors break your downstream parser and require manual reprocessing. What is the most reliable way to eliminate JSON syntax errors?",
      "options": [
        "Add a validation step that re-runs the prompt whenever the output fails JSON parsing, up to 3 retries per document.",
        "Switch to tool use with a JSON schema as the input parameter and read the data from the `tool_use` response block.",
        "Add an instruction to the prompt: \"Your response must be valid JSON. Double-check for syntax errors before responding.\"",
        "Use a regex post-processor to repair the most common syntax errors, like missing commas, before passing output to the parser."
      ],
      "answer": 1,
      "explanation": "Tool use with a JSON schema guarantees schema-compliant structured output by construction, eliminating syntax errors entirely. The model populates the tool call's input parameters according to the schema rather than generating free-text JSON. Retrying on parse failure reduces the frequency of failures but does not eliminate syntax errors. The self-check instruction relies on model self-checking, which does not provide the deterministic guarantee that tool use provides. A regex post-processor is a fragile workaround that cannot handle all syntax error patterns.",
      "sources": []
    },
    {
      "id": "architect-foundations-community-mix-1-51",
      "scenario": "Structured Data Extraction",
      "domain": 4,
      "stem": "Your structured data extraction pipeline processes invoices. You have two extraction tools: `extract_invoice_schema` and `extract_receipt_schema`. For each document, you do not know in advance which type it is. After switching to `tool_choice: \"auto\"`, you observe that 30% of the time the model returns a text description of what it found rather than calling either tool. What is the correct fix?",
      "options": [
        "Set `tool_choice: \"any\"` so the model must call one of the available extraction tools without you specifying which.",
        "Set `tool_choice: {\"type\": \"tool\", \"name\": \"extract_invoice_schema\"}` so the model always calls that specific tool.",
        "Add a system prompt instruction stating: \"Always call one of the extraction tools and never return plain text.\"",
        "Merge both schemas into a single `extract_document_schema` tool with an optional `document_type` field left to the model."
      ],
      "answer": 0,
      "explanation": "`tool_choice: \"any\"` guarantees the model calls a tool rather than returning conversational text, without requiring you to specify which tool. This is exactly the documented use case when you have multiple valid tools and want to ensure one is called. Forcing `extract_invoice_schema` forces a specific tool, which defeats the purpose when you do not know the document type in advance. The system prompt instruction is a prompt-based approach with probabilistic compliance, which already failed as evidenced by the 30% text response rate. Merging the schemas is a valid architectural change but requires more engineering effort than a single configuration change.",
      "sources": []
    },
    {
      "id": "architect-foundations-community-mix-1-52",
      "scenario": "Structured Data Extraction",
      "domain": 5,
      "stem": "Cobaltline Clinical's extraction of consent forms reaches 97% field-level accuracy on a validation set. The operations director wants to remove human review for all extractions next month. The validation set includes typed forms, scanned forms and handwritten site amendments.\n\nWhat should happen before human review is reduced?",
      "options": [
        "Measure accuracy by document type and by field, and reduce review only for the segments that meet the bar",
        "Keep review for every extraction until the model reaches 99% overall accuracy on the existing validation set",
        "Expand the validation set to ten times its size and remove review if the overall figure stays at 97% or higher",
        "Remove review now, since 97% overall accuracy is above the 95% target agreed with the clinical operations team"
      ],
      "answer": 0,
      "explanation": "An aggregate figure can hide poor performance in a segment, such as handwritten amendments or a specific consent field. Breaking accuracy down by document type and field shows where automation is safe and where review must stay.\n\nB is incorrect: A higher overall target keeps the same blind spot and may hold back segments that are already safe to automate.\n\nC is incorrect: A bigger sample tightens the overall estimate but still masks weak segments.\n\nD is incorrect: A 97% average can include a segment performing far below target, which removing review would let through unchecked.",
      "sources": [
        "https://platform.claude.com/docs/en/test-and-evaluate/develop-tests"
      ]
    },
    {
      "id": "architect-foundations-community-mix-1-53",
      "scenario": "Structured Data Extraction",
      "domain": 4,
      "stem": "A financial document extraction pipeline is failing on the \"guarantor address\" field for a set of loan summaries. After 3 retry attempts with error feedback, the field still extracts as null. Each retry prompt includes the original document and the validation error. What should you investigate before scheduling further retries?",
      "options": [
        "Increase the retry limit from 3 to 5, since complex nested fields like addresses often need more attempts to converge.",
        "Check whether the guarantor address is actually in the loan summary, or whether the document only points to an external exhibit.",
        "Switch to a larger model tier for the retry attempts, since the current model may lack the reasoning capacity for this field.",
        "Restructure the schema to make the guarantor address field optional, allowing the pipeline to proceed when the field cannot be extracted."
      ],
      "answer": 1,
      "explanation": "Retries are only effective when the information needed to satisfy the validation is present in the document. A loan summary that references guarantor details in an external exhibit does not contain the address. No number of retries will extract information that is not in the input. Before adding retry cycles, validate that the target field is actually present in the source document. Raising the retry limit adds more retries without diagnosing why the existing retries are failing. A larger model tier may improve performance on difficult extractions but does not address absence of data. Making the field optional removes the validation rather than diagnosing the root cause.",
      "sources": []
    },
    {
      "id": "architect-foundations-community-mix-1-54",
      "scenario": "Structured Data Extraction",
      "domain": 4,
      "stem": "A document extraction system uses Claude to pull financial figures from quarterly earnings reports. The reports have varied formats: some use tables, some use inline prose, some use both. Extraction accuracy for tabular data is high (94%) but prose-only documents show only 72% accuracy. What is the most targeted approach to improve prose extraction accuracy?",
      "options": [
        "Increase the system prompt's emphasis on accuracy with stronger language and more detailed extraction instructions.",
        "Add few-shot examples showing correct extraction from prose-formatted documents, including numbers that appear in sentence form.",
        "Pre-process all documents to convert prose financial data into table format before sending them to Claude for extraction.",
        "Use a separate prose prompt that has Claude first identify every sentence containing numbers, then extract figures only from those."
      ],
      "answer": 1,
      "explanation": "Few-shot examples demonstrating correct extraction from documents with varied formats directly address the accuracy gap on prose documents. The model already generalizes well to tabular data; the gap is in prose, and targeted examples for that format close the gap most efficiently. Adding emphasis relies on emphasis, which does not resolve structural pattern differences. Pre-processing into tables requires reliable pre-processing of arbitrarily structured prose, which is non-trivial. The sentence-isolation prompt adds complexity and may miss numbers that are discussed without appearing in sentences Claude isolates.",
      "sources": []
    },
    {
      "id": "architect-foundations-community-mix-1-55",
      "scenario": "Multi-Agent Research System",
      "domain": 2,
      "stem": "A search subagent's query returns nothing. The coordinator needs to react correctly. Why does it matter whether the tool reports \"access failure\" versus \"valid empty result\"?",
      "options": [
        "An access failure may merit a retry or alternative; a valid empty result is a successful query and shouldn't be retried.",
        "They are interchangeable signals; in both cases the agent should stop and escalate the whole query to a human.",
        "Empty results should always be reported as failures so the coordinator retries until data comes back.",
        "Access failures should be silently converted into empty results so the overall workflow keeps running without interruption."
      ],
      "answer": 0,
      "explanation": "Distinguishing access failures (needing a retry decision) from valid empty results (a successful query that simply found nothing) is essential for correct recovery. Conflating them — silently turning failures into empty results, or treating empty results as failures — causes either missed errors or wasted retries.",
      "sources": []
    },
    {
      "id": "architect-foundations-community-mix-1-56",
      "scenario": "Multi-Agent Research System",
      "domain": 1,
      "stem": "A customer contacts your support agent about three issues in a single message: a billing charge dispute, a missing order, and a request to update their email address. The agent processes these sequentially, taking 3-4 minutes per request. A senior architect suggests you redesign the handling approach. What design change would most improve efficiency while maintaining accuracy?",
      "options": [
        "Instruct the agent to address only the highest-priority issue per conversation turn and ask the customer to submit separate tickets for the remaining issues.",
        "Decompose the three concerns into distinct investigation items, process them in parallel using shared customer context, and compile one response.",
        "Process the three issues sequentially but cache intermediate results so subsequent issues benefit from customer data already retrieved earlier.",
        "Delegate all three issues to a single specialized \"multi-issue\" subagent that is tuned to handle complex requests containing several concerns."
      ],
      "answer": 1,
      "explanation": "When a customer presents multiple independent concerns, decomposing them into parallel investigation items dramatically reduces latency. Each concern can be investigated simultaneously using the shared customer context already retrieved. Handling one issue per turn creates a poor customer experience and extra work for the customer. Sequential processing with caching improves caching but does not eliminate the serial bottleneck. A single multi-issue subagent creates an undifferentiated subagent that doesn't reflect the coordinator-subagent specialization pattern.",
      "sources": []
    },
    {
      "id": "architect-foundations-community-mix-1-57",
      "scenario": "Multi-Agent Research System",
      "domain": 1,
      "stem": "A coordinator agent in your research system has delegated document analysis to a subagent. After the subagent finishes, the coordinator notices the findings are incomplete: the subagent covered only three of the five specified sources. The coordinator needs to get the remaining two sources analyzed. What is the correct approach for re-delegating this work?",
      "options": [
        "Invoke the synthesis agent with the partial findings and instruct it to infer what the missing sources likely contain based on patterns from the three completed analyses.",
        "Re-invoke the document analysis subagent with a prompt naming only the two missing sources, passing the previously completed findings as context.",
        "Send all five sources again to a new document analysis subagent instance, which will re-analyze the three already-completed sources along with the two missing ones.",
        "Let the coordinator generate its own analysis of the remaining two sources directly, since it already holds the full research plan and source list."
      ],
      "answer": 1,
      "explanation": "The coordinator's role includes evaluating output for gaps and re-delegating targeted work to close those gaps. Re-invoking the subagent with only the unfinished sources and providing the completed findings as context is efficient and correct. Inferring the missing sources asks synthesis to fabricate content, which undermines report accuracy. Re-sending all five sources wastes resources by re-processing already-completed sources. Having the coordinator analyze them itself bypasses the coordinator-subagent architecture and ignores the subagent's specialization.",
      "sources": []
    },
    {
      "id": "architect-foundations-community-mix-1-58",
      "scenario": "Multi-Agent Research System",
      "domain": 5,
      "stem": "A research synthesis agent is combining findings from five subagents that searched different sources. The final report states that \"AI adoption in healthcare reached 45% in 2024\" but does not cite which source this came from. A reviewer cannot verify the claim because the subagents' individual outputs were not preserved. What structural change to the pipeline would prevent this provenance loss?",
      "options": [
        "Require the synthesis agent to add a generic \"Sources consulted\" section at the end of the report listing all sources accessed.",
        "Have subagents emit claim-source mappings (claim, source URL, excerpt) that the synthesis agent preserves and merges into the report.",
        "Store all raw subagent outputs in a separate timestamped log file so they can be consulted whenever a claim needs verification.",
        "Add a post-synthesis review step where a separate agent checks each claim in the final report against the raw subagent outputs."
      ],
      "answer": 1,
      "explanation": "The root cause of provenance loss is that summarization steps compress findings without preserving claim-to-source mappings. Requiring subagents to output structured mappings and instructing the synthesis agent to preserve and merge them ensures that each claim in the final report carries its source attribution through the pipeline. A generic sources section produces a list of sources consulted but does not link individual claims to specific sources. Storing raw outputs stores raw data as a fallback but does not integrate provenance into the report itself. Post-synthesis review adds a verification step after the fact but does not prevent the structural provenance loss.",
      "sources": []
    },
    {
      "id": "architect-foundations-community-mix-1-59",
      "scenario": "Developer Productivity with Claude",
      "domain": 1,
      "stem": "A developer productivity agent has a `PostToolUse` hook that transforms raw Bash output. Currently the hook appends a formatted summary but also preserves the full raw output in the result passed to the model. Sessions exploring large codebases are hitting context limits faster than expected. What change would most effectively reduce unnecessary context consumption from tool results?",
      "options": [
        "Disable the `PostToolUse` hook entirely and let the model process raw Bash output directly, relying on automatic compaction to manage it.",
        "Change the hook to return only the formatted summary to the model instead of preserving the raw output alongside it.",
        "Increase the model's `max_tokens` parameter to accommodate the additional context from both raw and formatted output.",
        "Switch from `PostToolUse` hooks to pre-processing the Bash commands themselves to produce shorter output."
      ],
      "answer": 1,
      "explanation": "`PostToolUse` hooks can trim verbose tool outputs to only the relevant data before the model processes them. Keeping both raw and summary output doubles the context consumption from each tool call. Modifying the hook to return only the formatted summary addresses the root cause directly. Disabling the hook removes normalization benefits. Raising `max_tokens` increases output capacity but does not address the growing input context. Pre-processing the Bash commands would require significant changes to tool invocation patterns and may not be feasible for all commands.",
      "sources": []
    },
    {
      "id": "architect-foundations-community-mix-1-60",
      "scenario": "Developer Productivity with Claude",
      "domain": 2,
      "stem": "Your team needs a shared GitHub MCP server available to everyone who clones the repo, authenticated with a token that must not be committed. You also want a personal experimental server only on your machine. How do you configure these?",
      "options": [
        "Put the shared server in project .mcp.json with ${GITHUB_TOKEN} expansion, and the personal one in ~/.claude.json.",
        "Put both servers in user-level ~/.claude.json so the token and both configs stay out of version control entirely.",
        "Hard-code the token in the project .mcp.json and add that file to .gitignore so it is never committed.",
        "Put the shared server in user-level ~/.claude.json and the personal server in the project's .mcp.json."
      ],
      "answer": 0,
      "explanation": "Project-level .mcp.json is for shared team tooling and supports environment-variable expansion (${GITHUB_TOKEN}) so secrets aren't committed. User-level ~/.claude.json is for personal/experimental servers. Hard-coding tokens is unsafe even with .gitignore, and swapping the two locations reverses the scopes.",
      "sources": []
    }
  ]
};
