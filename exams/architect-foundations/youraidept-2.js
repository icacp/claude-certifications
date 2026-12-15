// Claude Certified Architect – Foundations · Your AI Department mock 2
// Source: Your AI Department (YAID), https://youraidept.com/network/claude-certification-practice-exam (unofficial practice material)
window.EXAM_DATA = {
  "id": "architect-foundations/youraidept-2",
  "name": "Your AI Department mock 2",
  "kind": "mock",
  "title": "Claude Certified Architect – Foundations",
  "subtitle": "Your AI Department mock 2 · 60 questions",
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
      "id": "architect-foundations-youraidept-2-1",
      "scenario": "",
      "domain": 4,
      "stem": "What should you do when a system prompt and a user message conflict?",
      "options": [
        "Rely on the default, since the system prompt is guaranteed to win any conflict",
        "Raise the temperature so the model can weigh the two instructions more flexibly",
        "Remove the system prompt and put all instructions in the user turn so nothing can conflict",
        "Design the system prompt to state precedence for the cases you care about, and test them"
      ],
      "answer": 3,
      "explanation": "Make precedence explicit and tested. System prompts carry weight but are not a guarantee, so the cases that matter need stating.",
      "sources": []
    },
    {
      "id": "architect-foundations-youraidept-2-2",
      "scenario": "",
      "domain": 5,
      "stem": "How should long tool outputs be handled in an agent loop?",
      "options": [
        "Kept in full, since dropping any part of a tool result risks losing something the task needs",
        "Moved into the system prompt so they are cached and do not consume the conversation budget",
        "Deleted after the turn that used them, since the model has already acted on them",
        "Truncated or summarized to the essentials, keeping identifiers so details can be re-fetched"
      ],
      "answer": 3,
      "explanation": "Keep the essentials and the pointers. Full outputs crowd out later reasoning, and deleting them outright loses details a later step may need.",
      "sources": []
    },
    {
      "id": "architect-foundations-youraidept-2-3",
      "scenario": "",
      "domain": 2,
      "stem": "A remote MCP server holds customer data. Which is required?",
      "options": [
        "Restricting the server to read-only tools so a compromised client cannot change data",
        "Storing an API key in the tool description so the model can present it on each call",
        "Running the server over stdio through an SSH tunnel so that no HTTP endpoint is ever exposed to the network",
        "Authentication and authorization on the server, with the client presenting credentials"
      ],
      "answer": 3,
      "explanation": "Remote servers with sensitive data need auth like any other service. Read-only tools still leak customer data to anyone who connects; a key in the tool description is visible to every client and the model.",
      "sources": []
    },
    {
      "id": "architect-foundations-youraidept-2-4",
      "scenario": "",
      "domain": 2,
      "stem": "What is a good reason to expose a resource instead of a tool?",
      "options": [
        "The data is read-only reference material the client can load on demand by URI",
        "Loading the data has side effects that should be visible in the audit log",
        "Access to the data requires a human approval step before it is released",
        "The data changes every second and the client needs the freshest possible copy"
      ],
      "answer": 0,
      "explanation": "Read-only reference data suits resources. Side effects and approval gates are tool concerns.",
      "sources": []
    },
    {
      "id": "architect-foundations-youraidept-2-5",
      "scenario": "",
      "domain": 4,
      "stem": "Which examples make few-shot prompting work best?",
      "options": [
        "A few examples that closely match the target task and format, including a tricky edge case",
        "Examples drawn from a different but similar domain to avoid overfitting to the test set",
        "Examples that deliberately contain errors, with corrections, so the model learns what to avoid",
        "A large set of loosely related examples so the model sees the range of possible inputs"
      ],
      "answer": 0,
      "explanation": "Relevance and quality matter more than quantity; an edge case teaches the boundary. Error-and-correction examples can work for critique tasks, but for a formatting task they put wrong outputs in front of the model.",
      "sources": []
    },
    {
      "id": "architect-foundations-youraidept-2-6",
      "scenario": "",
      "domain": 4,
      "stem": "A prompt includes ten rules and the model follows nine. Which change is most effective?",
      "options": [
        "Move the missed rule near the task, restate it as a concrete check, and add an example of compliance",
        "Delete the nine rules that already work, so the missed one gets the model's full attention",
        "Move the missed rule into a tool description so the model reads it when it acts",
        "Repeat the missed rule in capitals at the top and bottom of the system prompt"
      ],
      "answer": 0,
      "explanation": "Position, concreteness, and examples drive rule adherence. Capitals add emphasis without clarity; deleting working rules trades nine known behaviors for one.",
      "sources": []
    },
    {
      "id": "architect-foundations-youraidept-2-7",
      "scenario": "",
      "domain": 4,
      "stem": "Which prompt is more testable?",
      "options": [
        "'Write a summary of at most 120 words with one sentence per section, listing every decision and owner'",
        "'Summarize this document in the style of our best analyst, keeping the reader's needs in mind'",
        "'Write a thorough, well-organized summary that a busy executive would find genuinely useful and complete'",
        "'Produce a high-quality summary and double-check it for completeness before you answer'"
      ],
      "answer": 0,
      "explanation": "Concrete constraints can be checked: word count, sentence count, decisions and owners. 'Useful' and 'high-quality' cannot be scored without a rubric.",
      "sources": []
    },
    {
      "id": "architect-foundations-youraidept-2-8",
      "scenario": "",
      "domain": 5,
      "stem": "You want prompt caching to work across many requests that share a large system prompt and tool set. How should the prompt be ordered?",
      "options": [
        "Volatile user content first, then the system prompt and tool definitions, with a cache breakpoint at the very end",
        "Everything inside one user message in a fixed order, so the whole request is cached as one block",
        "Tools first, then the user content, then the system prompt, with a breakpoint after each section",
        "Stable content first (system prompt, tool definitions), a cache breakpoint after it, volatile content last"
      ],
      "answer": 3,
      "explanation": "Caching matches prefixes. Stable material goes first so the cached prefix is reused; anything that changes per request goes after it. A breakpoint at the very end after volatile content caches a prefix that no other request will match.",
      "sources": []
    },
    {
      "id": "architect-foundations-youraidept-2-9",
      "scenario": "",
      "domain": 2,
      "stem": "Why keep tool schemas strict rather than accepting free-form strings?",
      "options": [
        "Strict schemas are optional in the API, so this is a style preference rather than a requirement",
        "Free-form strings are faster to generate, but strict schemas produce shorter code",
        "Free-form strings are rejected by the Messages API, so strict schemas are required",
        "Strict schemas let the model produce valid calls and let you validate before execution"
      ],
      "answer": 3,
      "explanation": "Validation before action. The API accepts string parameters; the point is that strict types catch bad calls before they run.",
      "sources": []
    },
    {
      "id": "architect-foundations-youraidept-2-10",
      "scenario": "",
      "domain": 3,
      "stem": "A developer wants Claude Code to stop before committing so they can review. Best approach?",
      "options": [
        "A CLAUDE.md line asking Claude to confirm with the user before running git commit",
        "Keep commit outside the allowed actions, or gate it with a hook that requires confirmation",
        "A PostToolUse hook on git commit that opens the diff for the developer to review",
        "Run the whole session in plan mode so no commands execute until the developer approves the plan"
      ],
      "answer": 1,
      "explanation": "Review points are enforced through permissions and hooks, not memory. A PostToolUse hook fires after the commit already exists; plan mode blocks all edits, not just the commit.",
      "sources": []
    },
    {
      "id": "architect-foundations-youraidept-2-11",
      "scenario": "",
      "domain": 5,
      "stem": "A workflow step needs only two fields from a large upstream result. Best practice?",
      "options": [
        "Merge the step into the upstream one so no data has to be passed between them",
        "Pass the whole upstream result so the step has the full context available if it turns out to need more",
        "Extract the two fields and pass only those, keeping an identifier to fetch more if needed",
        "Summarize the upstream result in prose and pass the summary to the step"
      ],
      "answer": 2,
      "explanation": "Pass what the step needs plus a pointer. A prose summary may drop the exact values the step depends on.",
      "sources": []
    },
    {
      "id": "architect-foundations-youraidept-2-12",
      "scenario": "",
      "domain": 3,
      "stem": "Which of these belongs in CLAUDE.md rather than a subagent or a skill?",
      "options": [
        "The linter command and a note that the tests need the local database running",
        "The API keys for the staging environment so tests can run end to end",
        "A 200-page design document describing every subsystem in the product and how they connect",
        "A weekly status report template the team fills in every Friday"
      ],
      "answer": 0,
      "explanation": "Short, always-relevant operational facts are CLAUDE.md material. Long documents are loaded on demand; a report template is a skill or slash command; keys do not go in a checked-in file.",
      "sources": []
    },
    {
      "id": "architect-foundations-youraidept-2-13",
      "scenario": "",
      "domain": 4,
      "stem": "Why keep examples in a prompt consistent in format with the required output?",
      "options": [
        "The API validates examples against the output schema and rejects mismatches",
        "Consistent examples let the model skip reasoning and copy the pattern directly",
        "The model imitates the examples; inconsistent examples produce inconsistent output",
        "Consistent examples compress better, which keeps the prompt within the cache limit"
      ],
      "answer": 2,
      "explanation": "Examples are templates the model imitates. The API does not validate examples, and caching does not depend on their format.",
      "sources": []
    },
    {
      "id": "architect-foundations-youraidept-2-14",
      "scenario": "",
      "domain": 1,
      "stem": "Two subagents produce partial reports and the coordinator must merge them into one document. What protects merge quality?",
      "options": [
        "A fixed output schema for the partials so merging is deterministic, then one editing pass for coherence",
        "Run the two subagents sequentially so the second one extends the first one's document",
        "Let the coordinator read both partials in full and improvise a merged document",
        "Have each subagent read the other's draft before finishing so the two partials already agree on structure and content"
      ],
      "answer": 0,
      "explanation": "Structured partials make the merge reliable; a final pass restores flow. Cross-reading drafts couples the workers and loses the parallelism that made the split worthwhile.",
      "sources": []
    },
    {
      "id": "architect-foundations-youraidept-2-15",
      "scenario": "",
      "domain": 1,
      "stem": "A tool that creates invoices sometimes times out, and the agent retries. Customers are receiving duplicate invoices. Best fix?",
      "options": [
        "Make the tool idempotent with a client-supplied request id, so a repeated call returns the same invoice",
        "Raise the tool's timeout so that slow invoice runs finish before the agent loop gives up on the call and retries",
        "Add a system prompt rule that the model should retry only after checking the invoice list first",
        "Move invoice creation out of the tool and into a post-run batch job that dedupes by customer"
      ],
      "answer": 0,
      "explanation": "Retries are normal in agent loops. Tools with side effects need idempotency so a repeated call is safe. Raising the timeout only narrows the window in which the duplicate can happen, and a check-before-retry rule depends on the model following it under every failure mode.",
      "sources": []
    },
    {
      "id": "architect-foundations-youraidept-2-16",
      "scenario": "",
      "domain": 4,
      "stem": "When should you ask the model to quote the relevant passage before answering a question about a long document?",
      "options": [
        "Only when streaming, since the quote arrives first and gives the user something to read while the answer generates",
        "When the answer is a single fact, since longer answers already cite their sources",
        "When accuracy on the document matters, since grounding in quotes reduces invented details",
        "Only for documents short enough that the quotes do not add much to the output"
      ],
      "answer": 2,
      "explanation": "Quote-then-answer anchors the response in the source, which matters most on long documents. Short documents need it least; streaming is a delivery detail, not a reason.",
      "sources": []
    },
    {
      "id": "architect-foundations-youraidept-2-17",
      "scenario": "",
      "domain": 2,
      "stem": "What is the safest default for a new tool that writes to an external system?",
      "options": [
        "Disabled in production and enabled only in a staging environment until accuracy is measured",
        "Autonomous use for small writes and confirmation for large ones, with the threshold set by the model",
        "Requires confirmation until its accuracy is measured",
        "Autonomous use with a nightly report of what it wrote, so problems surface within a day"
      ],
      "answer": 2,
      "explanation": "Start gated; expand autonomy on evidence. Staging-only means no real accuracy data; letting the model set its own threshold makes the model the gate again.",
      "sources": []
    },
    {
      "id": "architect-foundations-youraidept-2-18",
      "scenario": "",
      "domain": 4,
      "stem": "Which is the most reliable way to keep a chatbot on topic?",
      "options": [
        "Lower the temperature so the model is less likely to wander from the topic",
        "State the allowed scope and the exact behavior for out-of-scope requests, with an example refusal",
        "Ask it in the system prompt to stay focused and professional throughout the conversation and avoid tangents",
        "Limit max_tokens so long off-topic answers are cut off before they finish"
      ],
      "answer": 1,
      "explanation": "Define scope and the off-scope behavior. 'Stay focused' gives the model no definition of the boundary.",
      "sources": []
    },
    {
      "id": "architect-foundations-youraidept-2-19",
      "scenario": "",
      "domain": 1,
      "stem": "An orchestrator delegates research to three subagents and then writes a report. One subagent returns nothing useful. What should the design do?",
      "options": [
        "Drop that topic from the report and note in the log that the subagent returned no content",
        "Hand the empty topic back to the user with a question about whether the report should continue",
        "Detect the gap, retry or re-scope the subtask, and proceed with what it has when retries run out",
        "Fail the whole run and surface the empty result, since a partial report could mislead whoever reads it"
      ],
      "answer": 2,
      "explanation": "Robust orchestration treats subagent failure as a normal event with a recovery path and a bounded retry budget. Failing the whole run throws away two good results for one bad one; dropping the topic silently hides the gap from the reader.",
      "sources": []
    },
    {
      "id": "architect-foundations-youraidept-2-20",
      "scenario": "",
      "domain": 2,
      "stem": "A tool call fails because the record does not exist. What should the tool return so the agent can recover?",
      "options": [
        "A successful empty result, so the loop continues and the model infers the record was missing",
        "No result for that call, holding the turn until a person can look up the record by hand",
        "A tool result flagged as an error, with a message saying the record was not found and what ids are valid",
        "The raw exception and stack trace from the database driver, so the model can see exactly which query failed"
      ],
      "answer": 2,
      "explanation": "Error results with actionable messages let the model choose a different path. An empty success hides the failure and invites the model to proceed on a missing record; a raw stack trace is an error the model has to decode rather than act on.",
      "sources": []
    },
    {
      "id": "architect-foundations-youraidept-2-21",
      "scenario": "",
      "domain": 1,
      "stem": "When does Anthropic's guidance say to reach for an agent instead of a workflow?",
      "options": [
        "When the task is large enough that a single prompt cannot hold all of the input",
        "When the number of steps cannot be predicted and the model must choose its path from results",
        "When latency is not a concern and the budget comfortably allows several model calls for each request",
        "When the steps are known in advance but each step needs a different model"
      ],
      "answer": 1,
      "explanation": "Agents earn their cost when the path is open-ended and the model must decide the next step from what it finds. Known steps with different models is a workflow with per-step model choice; a large input calls for retrieval or chunking, not autonomy.",
      "sources": []
    },
    {
      "id": "architect-foundations-youraidept-2-22",
      "scenario": "",
      "domain": 2,
      "stem": "How should a tool report partial success, such as 8 of 10 records updated?",
      "options": [
        "Return success, since most of the records were updated and the model can move on",
        "Retry the failed records silently inside the tool and return success once they complete",
        "Return a structured result listing what succeeded and what failed, with reasons",
        "Return failure so the model retries the whole batch until every record succeeds"
      ],
      "answer": 2,
      "explanation": "Partial outcomes need detail. A blanket failure triggers a retry of the eight records that already succeeded.",
      "sources": []
    },
    {
      "id": "architect-foundations-youraidept-2-23",
      "scenario": "",
      "domain": 2,
      "stem": "When should a tool call require confirmation in a Claude Code or Agent SDK setup?",
      "options": [
        "Only for reads from production systems, since reads can expose sensitive data",
        "When it writes, deletes, sends, or spends, until its accuracy is proven",
        "For every call, since the cost of asking is small compared with any wrong action",
        "Only when the model reports low confidence in the parameters it chose"
      ],
      "answer": 1,
      "explanation": "Side effects need gates until accuracy is measured. Confirming every call, including reads, makes the gate noise that people stop reading.",
      "sources": []
    },
    {
      "id": "architect-foundations-youraidept-2-24",
      "scenario": "",
      "domain": 1,
      "stem": "What is the practical reason to log every tool call, its inputs, and its result in an agent system?",
      "options": [
        "Cost control, since tool call logs are the only way to reconstruct token usage per task",
        "Prompt caching, since logged calls can be replayed as a cached prefix on the next run",
        "Debugging, evaluation, and audit: you cannot improve or explain behavior you did not record",
        "Compliance reporting, since most regulated industries require a record of automated actions"
      ],
      "answer": 2,
      "explanation": "Observability is how agent behavior is understood, evaluated, and defended. Compliance is one use, not the practical reason; usage is reported per request by the API, and logs have nothing to do with cache prefixes.",
      "sources": []
    },
    {
      "id": "architect-foundations-youraidept-2-25",
      "scenario": "",
      "domain": 1,
      "stem": "An orchestrator-workers design is producing repeated work across workers. Likely cause?",
      "options": [
        "Too few workers, so each one is covering more of the task than it can hold in context",
        "Overlapping subtask briefs; the coordinator should partition the task so each worker's scope is disjoint",
        "Missing evaluator step, so duplicate outputs are never caught before the merge",
        "The workers share one context window, so each one sees the others' progress and repeats it in its own output"
      ],
      "answer": 1,
      "explanation": "Disjoint scopes prevent duplicate effort. Workers have separate contexts, and an evaluator would catch duplicates after the wasted work rather than prevent them.",
      "sources": []
    },
    {
      "id": "architect-foundations-youraidept-2-26",
      "scenario": "",
      "domain": 3,
      "stem": "What does the /compact style operation do in a long session?",
      "options": [
        "Trims tool results from the transcript but keeps every user and assistant turn",
        "Summarizes the conversation so far to free context while keeping the essentials",
        "Switches to a model with a larger window so the session can continue",
        "Restarts the session with the same CLAUDE.md loaded and an empty conversation history"
      ],
      "answer": 1,
      "explanation": "Compaction trades detail for headroom, which is what long sessions need. It summarizes the whole conversation, not just tool results; a clean restart is what /clear does, and it loses the essentials compaction keeps.",
      "sources": []
    },
    {
      "id": "architect-foundations-youraidept-2-27",
      "scenario": "",
      "domain": 1,
      "stem": "An evaluator-optimizer loop keeps running for many iterations without converging. What is the likely design flaw?",
      "options": [
        "The evaluator's criteria are vague, so 'good enough' is never reached; it needs pass criteria and a round cap",
        "The loop has no memory of earlier drafts, so it keeps repeating the same corrections",
        "The generator runs at too high a temperature, so each draft moves in a new direction",
        "The evaluator and generator share a prompt, so the judge is biased toward its own output"
      ],
      "answer": 0,
      "explanation": "Refinement loops need crisp acceptance criteria and a maximum number of rounds. Temperature and draft memory can add noise, but a loop with a clear pass condition and a cap terminates regardless; without them, no tuning of the generator helps.",
      "sources": []
    },
    {
      "id": "architect-foundations-youraidept-2-28",
      "scenario": "",
      "domain": 3,
      "stem": "A session has been running for hours and answers are getting worse and slower. What is the first thing to try?",
      "options": [
        "Switch the session to a larger model so it can hold more of the accumulated conversation",
        "Paste the full transcript so far back in as a new user message so nothing is lost",
        "Compact or clear the context, then re-brief the task with only what the next step needs",
        "Disable hooks for the rest of the session, since each hook adds latency to every tool call"
      ],
      "answer": 2,
      "explanation": "Quality degrades as the window fills with stale material; compaction and clearing exist to fight exactly this. Pasting the transcript back doubles the bulk that caused the problem, and a larger model does not shrink the window's contents.",
      "sources": []
    },
    {
      "id": "architect-foundations-youraidept-2-29",
      "scenario": "",
      "domain": 1,
      "stem": "A client says 'make it fully autonomous' for an agent that changes production database records. Your recommendation as the architect:",
      "options": [
        "Full autonomy as requested, with a nightly database backup so any bad change can be restored",
        "Full autonomy with logging turned off in the hot path so approval latency does not slow the agent",
        "Read-only access for the agent, with all writes handled by a separate scheduled job the client owns",
        "Autonomy for reads and reversible changes, approval for irreversible ones, with an audit trail, revisited as data comes in"
      ],
      "answer": 3,
      "explanation": "Blast radius sets the gate. Irreversible actions get approval until evidence justifies more. A nightly backup limits damage after the fact but does not prevent a customer-visible change; read-only for everything gives up the value the client asked for.",
      "sources": []
    },
    {
      "id": "architect-foundations-youraidept-2-30",
      "scenario": "",
      "domain": 1,
      "stem": "A workflow's third step frequently fails on malformed input from step two. Best fix?",
      "options": [
        "Validate step two's output against a schema before step three runs, with a repair path on failure",
        "Merge steps two and three into one prompt so there is no boundary for malformed data to cross",
        "Wrap step three in a retry loop with backoff so transient formatting problems resolve themselves",
        "Ask step three to tolerate malformed input by instructing it to do its best with whatever arrives"
      ],
      "answer": 0,
      "explanation": "Validate at boundaries; repair or route on failure. Retries do not fix deterministic malformation, and merging steps hides the fault instead of catching it.",
      "sources": []
    },
    {
      "id": "architect-foundations-youraidept-2-31",
      "scenario": "",
      "domain": 1,
      "stem": "What is the risk of letting an agent modify its own instructions during a run?",
      "options": [
        "The run costs more because each instruction rewrite invalidates the cached prompt prefix",
        "There is little risk if every instruction change is logged, since the log lets you replay the run afterward",
        "Drift and loss of control; standing instructions should be fixed, versioned, and changed by people",
        "The agent becomes slower to complete tasks because it spends turns editing its own prompt"
      ],
      "answer": 2,
      "explanation": "Self-modifying instructions undermine predictability and audit. Cache and speed costs are minor by comparison, and logging a drift does not prevent it.",
      "sources": []
    },
    {
      "id": "architect-foundations-youraidept-2-32",
      "scenario": "",
      "domain": 4,
      "stem": "You need a response in a strict JSON shape that downstream code will parse. Which approach is most reliable?",
      "options": [
        "Lower the temperature to zero so the formatting is deterministic across runs",
        "Define the shape as a tool input schema, or use structured outputs, so the model must conform",
        "Ask for JSON in the user message and add a note that any text outside the object will break the parser",
        "Prefill the assistant turn with an opening brace and stop at the closing brace"
      ],
      "answer": 1,
      "explanation": "Schema-enforced output is more reliable than instructions alone: tool use with an input schema, or structured outputs, constrains the shape. Prefilling the brace is rejected by current models, and where it is accepted it does not guarantee the keys, types, or nesting downstream code expects.",
      "sources": []
    },
    {
      "id": "architect-foundations-youraidept-2-33",
      "scenario": "",
      "domain": 5,
      "stem": "A prompt is 150k tokens and quality is uneven. What is the first question to ask?",
      "options": [
        "Whether a newer model with a larger context window would handle the same 150k tokens more evenly",
        "Whether raising max_tokens would give the model more room to work through the material",
        "How much of that context the task needs, and whether retrieval or summarization could replace the bulk",
        "Whether the prompt has a clear persona so the model knows how to weigh the material"
      ],
      "answer": 2,
      "explanation": "Budget the context from what the task needs; retrieval or summarization usually replaces the bulk. A larger window carries the same irrelevant material, and max_tokens affects output, not input.",
      "sources": []
    },
    {
      "id": "architect-foundations-youraidept-2-34",
      "scenario": "",
      "domain": 4,
      "stem": "You need consistent scoring of essays on a 1 to 5 rubric. What makes the prompt reliable?",
      "options": [
        "Extended thinking so the model weighs each essay carefully before it commits to a score",
        "The rubric spelled out per score level with an example essay at two or three levels",
        "A one-line instruction to score from 1 to 5, with temperature set to zero",
        "A persona of a strict but fair teacher with twenty years of grading experience"
      ],
      "answer": 1,
      "explanation": "Anchored rubrics with examples. A one-line instruction leaves each score level undefined, and current models reject non-default temperature values.",
      "sources": []
    },
    {
      "id": "architect-foundations-youraidept-2-35",
      "scenario": "",
      "domain": 3,
      "stem": "Claude Code keeps reading the same large log file into context on every task. Fix?",
      "options": [
        "A CLAUDE.md note to grep the log for specific patterns rather than reading it whole, or a tool that returns matches",
        "Increase the session's context budget so the full log fits without truncation each time",
        "Compact the session after each read so the earlier copies of the log leave the context before the next task starts",
        "Move the log's contents into the project CLAUDE.md so it is loaded once at startup and cached"
      ],
      "answer": 0,
      "explanation": "Targeted retrieval over bulk reads. Compaction removes the copies after the cost has been paid, and putting the log in CLAUDE.md loads it on every session.",
      "sources": []
    },
    {
      "id": "architect-foundations-youraidept-2-36",
      "scenario": "",
      "domain": 1,
      "stem": "An agent needs to process items that arrive continuously over a day. What design fits?",
      "options": [
        "A single batch prompt at the end of the day that processes all items together in one call",
        "One long-running session that keeps every item in context so it can spot patterns across the day",
        "A queue-driven loop that handles each item in a fresh bounded context and persists state between items",
        "An orchestrator that spawns a subagent per item and keeps every subagent transcript for the coordinator"
      ],
      "answer": 2,
      "explanation": "Per-item bounded contexts with persisted state scale and stay reliable. A day-long session overflows, an end-of-day batch loses timeliness, and keeping every transcript in the coordinator recreates the overflow.",
      "sources": []
    },
    {
      "id": "architect-foundations-youraidept-2-37",
      "scenario": "",
      "domain": 2,
      "stem": "You need the model to call one specific tool on this turn, no matter what. Which setting?",
      "options": [
        "tool_choice set to auto with the tool listed first in tools",
        "disable_parallel_tool_use set to true and one tool listed",
        "tool_choice set to that tool by name, forcing the call",
        "tool_choice set to any, so the model must call some tool"
      ],
      "answer": 2,
      "explanation": "tool_choice with a specific tool name forces that call. any forces some tool but leaves the choice to the model; auto leaves the decision to the model entirely, regardless of tool order; disable_parallel_tool_use limits how many calls happen, not whether one does. The newest models accept only auto and none, so check model support before forcing a call.",
      "sources": []
    },
    {
      "id": "architect-foundations-youraidept-2-38",
      "scenario": "",
      "domain": 3,
      "stem": "A developer wants Claude Code to ask before running any command that touches the network. Which setting?",
      "options": [
        "Permission rules that allow safe commands and require confirmation for matching network commands",
        "A CLAUDE.md instruction telling Claude to ask for confirmation before any command that reaches the network",
        "A PostToolUse hook on Bash that inspects the command for network calls and logs a warning",
        "Plan mode for the whole session, so every command is proposed before it is executed"
      ],
      "answer": 0,
      "explanation": "Granular permission rules gate specific commands. A PostToolUse hook runs after the command has already executed, and a CLAUDE.md line is guidance rather than enforcement.",
      "sources": []
    },
    {
      "id": "architect-foundations-youraidept-2-39",
      "scenario": "",
      "domain": 5,
      "stem": "Which order helps prompt caching for a multi-tenant assistant with shared instructions?",
      "options": [
        "Shared instructions and tools first, tenant data after the breakpoint",
        "Tenant data in the system prompt and shared instructions in the user turn",
        "Tenant data first so each tenant's cache is warm from the first token",
        "Alternate shared and tenant content so both are covered by the cache"
      ],
      "answer": 0,
      "explanation": "Shared prefix, tenant suffix. Tenant data first makes the prefix unique per tenant, so nothing is shared.",
      "sources": []
    },
    {
      "id": "architect-foundations-youraidept-2-40",
      "scenario": "",
      "domain": 3,
      "stem": "How would you run Claude Code non-interactively inside a CI job?",
      "options": [
        "A subagent launched from a developer's local session, with the CI job waiting on its result",
        "Print mode with the -p flag, passing the prompt and a restricted allowed-tools list",
        "An interactive session on the runner with the permission mode set to accept every action",
        "A plan-mode session, since planning does not edit files and so needs no approvals"
      ],
      "answer": 1,
      "explanation": "Print mode runs a single prompt headlessly and exits, and restricting tools keeps a CI run from taking actions nobody reviewed. An interactive session with accept-all permissions has no human present and no bound on what runs.",
      "sources": []
    },
    {
      "id": "architect-foundations-youraidept-2-41",
      "scenario": "",
      "domain": 5,
      "stem": "What does compaction risk if done carelessly?",
      "options": [
        "Slower responses, since the model must re-read the summary before it can act",
        "Dropping exact values, identifiers, or the current task definition that later steps need",
        "More tool calls, since the model re-fetches everything the summary mentions",
        "Cache misses on the next turn, since the compacted conversation prefix no longer matches the cached one"
      ],
      "answer": 1,
      "explanation": "Preserve precision-critical state. Cache misses are a real but minor cost next to losing the task definition.",
      "sources": []
    },
    {
      "id": "architect-foundations-youraidept-2-42",
      "scenario": "",
      "domain": 2,
      "stem": "A remote MCP server should identify which agent is calling. Why?",
      "options": [
        "The stdio transport requires a caller id in every request frame",
        "The server selects which model to use based on the calling agent",
        "Identified callers get their tool lists cached, which speeds up discovery",
        "Authorization, rate limits, and audit depend on knowing the caller"
      ],
      "answer": 3,
      "explanation": "Identity underpins control. Model selection is the client's concern, and stdio is the transport a remote server does not use.",
      "sources": []
    },
    {
      "id": "architect-foundations-youraidept-2-43",
      "scenario": "",
      "domain": 1,
      "stem": "Which sign suggests a workflow should be split into two chained model calls?",
      "options": [
        "The task takes several seconds per run, and latency matters more than accuracy for this use case",
        "The prompt calls a single tool several times per run, and each call returns a large result",
        "One prompt both extracts facts and writes persuasive prose, and one of those two keeps degrading",
        "Outputs are short and consistent, but the prompt is longer than the team would like to maintain"
      ],
      "answer": 2,
      "explanation": "Competing objectives in one call degrade both; chaining separates extraction from writing. Large tool results are a context problem, not a chaining signal, and chaining adds latency rather than removing it.",
      "sources": []
    },
    {
      "id": "architect-foundations-youraidept-2-44",
      "scenario": "",
      "domain": 2,
      "stem": "Which MCP transport suits a server that many users hit concurrently from a web app?",
      "options": [
        "Streamable HTTP, which supports remote, concurrent clients",
        "WebSocket only, since HTTP cannot carry the server's notifications",
        "A shared file system watched by the server for request files",
        "stdio, with one server process spawned per user session on the web host"
      ],
      "answer": 0,
      "explanation": "Remote, concurrent access is Streamable HTTP. stdio is for a local process owned by one client.",
      "sources": []
    },
    {
      "id": "architect-foundations-youraidept-2-45",
      "scenario": "",
      "domain": 5,
      "stem": "What is 'context rot'?",
      "options": [
        "A caching bug in which a stale cached prefix is served after the system prompt has changed",
        "The gradual loss of tool results when compaction summarizes older turns",
        "The decline in response quality as the window fills with stale or irrelevant content",
        "The drift in a model's behavior over weeks as the provider updates it"
      ],
      "answer": 2,
      "explanation": "Recognizing context rot is why compaction and clearing exist. It is about what is in the window now, not a caching fault or model updates; compaction is the cure, not the cause.",
      "sources": []
    },
    {
      "id": "architect-foundations-youraidept-2-46",
      "scenario": "",
      "domain": 1,
      "stem": "A team wants to run twenty subagents in parallel for a research task. What should they watch first?",
      "options": [
        "That each subagent has a complete, self-contained brief and a bounded budget",
        "That every subagent uses the same tool set so the results have a common shape",
        "That the coordinator holds no context of its own and only merges the results",
        "That all subagents share one context window so they do not duplicate work"
      ],
      "answer": 0,
      "explanation": "Parallel fan-out multiplies whatever you give it. Clear briefs and budgets per worker keep it useful. A shared window is not how subagents work and would defeat the isolation; identical tool sets do not make briefs clearer.",
      "sources": []
    },
    {
      "id": "architect-foundations-youraidept-2-47",
      "scenario": "",
      "domain": 3,
      "stem": "What belongs in a project's CLAUDE.md file?",
      "options": [
        "Build and test commands, project conventions, and gotchas Claude needs on every task, kept short",
        "Environment variables and service credentials the project needs, so Claude can run commands without asking",
        "The full architecture documentation and API references, so Claude has complete knowledge in every session",
        "A running log of past sessions and their outcomes, so Claude can pick up where the last one ended"
      ],
      "answer": 0,
      "explanation": "CLAUDE.md is standing project memory: short, high-value instructions loaded into every session. Long documents cost context on every task and are better read on demand; secrets do not belong in a checked-in file; session history is what memory files or notes are for.",
      "sources": []
    },
    {
      "id": "architect-foundations-youraidept-2-48",
      "scenario": "",
      "domain": 1,
      "stem": "What distinguishes routing from an orchestrator in the workflow patterns?",
      "options": [
        "Routing requires a separate model per path, while an orchestrator uses one model for every subtask",
        "Routing sends an input down one of several fixed paths; an orchestrator plans dynamic subtasks and synthesizes results",
        "Routing runs several fixed paths in parallel and merges their outputs; an orchestrator runs the same paths one after another and keeps the best",
        "Routing is a form of parallelization; an orchestrator is a form of evaluator-optimizer loop"
      ],
      "answer": 1,
      "explanation": "Routing classifies an input and picks a fixed path; orchestration plans subtasks that were not known in advance and merges the results. Running paths in parallel and merging describes parallelization, not routing.",
      "sources": []
    },
    {
      "id": "architect-foundations-youraidept-2-49",
      "scenario": "",
      "domain": 1,
      "stem": "Which metric best tells you an agent is worth its cost in production?",
      "options": [
        "Average tokens consumed per completed task, trended week over week",
        "Number of tasks handled per day compared with what the human team handled before",
        "Task completion rate at acceptable quality, measured per dollar and per minute",
        "Share of runs that finish without any tool errors or retries"
      ],
      "answer": 2,
      "explanation": "Outcome per cost is the measure. Tokens per task is an input, not value; runs without tool errors can still produce wrong answers; tasks per day ignores quality and cost.",
      "sources": []
    },
    {
      "id": "architect-foundations-youraidept-2-50",
      "scenario": "",
      "domain": 4,
      "stem": "Which change most often improves a prompt that is 'almost right'?",
      "options": [
        "Adding a persona that matches the domain the prompt operates in",
        "Adding a line asking the model to double-check its answer before responding",
        "Moving the instructions from the system prompt into the user turn",
        "Replacing an ambiguous instruction with a specific, checkable one"
      ],
      "answer": 3,
      "explanation": "Ambiguity is the usual culprit; specificity is the usual fix. A double-check line can help on reasoning tasks but does not tell the model what it misunderstood; a persona shapes voice, not correctness.",
      "sources": []
    },
    {
      "id": "architect-foundations-youraidept-2-51",
      "scenario": "",
      "domain": 4,
      "stem": "What is the role of the system prompt compared with the user turn?",
      "options": [
        "The system prompt is where the model name and version are declared; the user turn holds everything else in the request",
        "The system prompt sets standing role, rules, and format; the user turn carries the specific task and material",
        "The system prompt carries the material to analyze; the user turn carries the standing rules",
        "They are interchangeable; the model concatenates them before reading either"
      ],
      "answer": 1,
      "explanation": "Separating standing instructions from per-request content keeps prompts stable and cacheable. The reverse split puts volatile material in the cacheable position; the model name is set on the request, not in the prompt.",
      "sources": []
    },
    {
      "id": "architect-foundations-youraidept-2-52",
      "scenario": "",
      "domain": 2,
      "stem": "Which is true of tool_result blocks?",
      "options": [
        "They replace the assistant's tool_use block in the conversation history",
        "They are returned in a user turn, matched to the tool_use block's id",
        "They are placed in the system prompt so the model sees them on every later turn",
        "They must contain valid JSON so the model can parse them reliably"
      ],
      "answer": 1,
      "explanation": "Results come back in the next user turn, matched by id to the tool_use block, which stays in the history. Content can be text, JSON, or images; JSON is not required.",
      "sources": []
    },
    {
      "id": "architect-foundations-youraidept-2-53",
      "scenario": "",
      "domain": 5,
      "stem": "Which information should be kept verbatim through compaction?",
      "options": [
        "The earliest turns, since they set up the task",
        "Resolved errors and their stack traces, in case they recur",
        "Identifiers, exact values, and the current task definition",
        "The greetings and pleasantries, since tone carries across turns"
      ],
      "answer": 2,
      "explanation": "Precision-critical items survive; chatter does not. The earliest turns matter only for the task definition, which is what is kept; resolved errors are exactly what a summary can compress.",
      "sources": []
    },
    {
      "id": "architect-foundations-youraidept-2-54",
      "scenario": "",
      "domain": 4,
      "stem": "Which change is likely to reduce hallucinated tool parameters?",
      "options": [
        "Fewer examples in the tool description, so the model relies on the schema alone",
        "A system prompt persona of a careful engineer who double-checks every parameter before calling a tool",
        "Examples of correct calls in the tool description and a schema with enums and required fields",
        "Longer output budgets so the model has room to reason before it commits to a call"
      ],
      "answer": 2,
      "explanation": "Show correct calls and constrain the schema. A careful persona does not tell the model which values are valid.",
      "sources": []
    },
    {
      "id": "architect-foundations-youraidept-2-55",
      "scenario": "",
      "domain": 3,
      "stem": "A team wants every file Claude Code edits to be run through the formatter, without relying on the model to remember. Which mechanism is right?",
      "options": [
        "A custom slash command that formats the tree, which the developer runs at the end of a session",
        "A formatting subagent that the main session delegates to once the edits are complete",
        "A CLAUDE.md instruction asking Claude to run the formatter after each edit it makes",
        "A PostToolUse hook matched to the edit tools that runs the formatter on the changed file"
      ],
      "answer": 3,
      "explanation": "Hooks are deterministic shell steps tied to tool events; they run whether or not the model remembers. A CLAUDE.md note is advisory, and a slash command or subagent still depends on someone invoking it.",
      "sources": []
    },
    {
      "id": "architect-foundations-youraidept-2-56",
      "scenario": "",
      "domain": 1,
      "stem": "Which is the right response when an agent's evaluator step disagrees with a human reviewer 30% of the time?",
      "options": [
        "Average the evaluator's score with the human's so neither judgment dominates the outcome",
        "Trust the evaluator, since consistent model judgments beat a single reviewer's opinion",
        "Calibrate the evaluator against the human labels, refine its criteria, and keep the human until agreement is high",
        "Replace the evaluator with a second human reviewer, since a 30% disagreement rate shows model grading does not work here"
      ],
      "answer": 2,
      "explanation": "Evaluators earn autonomy through measured agreement. Averaging hides the disagreement instead of resolving it, and abandoning the evaluator throws away a fixable component.",
      "sources": []
    },
    {
      "id": "architect-foundations-youraidept-2-57",
      "scenario": "",
      "domain": 3,
      "stem": "Which is the right place for a rule like 'never edit files under vendor/'?",
      "options": [
        "A README section, since Claude Code reads project documentation before it edits",
        "CLAUDE.md for guidance plus a hook or permission deny rule for enforcement",
        "A comment at the top of each vendored file saying the file is not to be edited",
        "A dedicated subagent that owns vendor/ and rejects edit requests from the main session"
      ],
      "answer": 1,
      "explanation": "Guidance plus enforcement: CLAUDE.md explains the rule and a deny rule or hook makes it hold. File comments and READMEs are only read if Claude happens to open them.",
      "sources": []
    },
    {
      "id": "architect-foundations-youraidept-2-58",
      "scenario": "",
      "domain": 3,
      "stem": "When is a subagent overkill?",
      "options": [
        "For parallel research across several independent parts of the codebase",
        "For a one-line lookup the main session can answer directly",
        "For a large investigation that would fill the main session with file contents",
        "For isolating a noisy tool's output away from the main conversation"
      ],
      "answer": 1,
      "explanation": "Delegate for scope and isolation, not trivia. The other three are the cases subagents exist for.",
      "sources": []
    },
    {
      "id": "architect-foundations-youraidept-2-59",
      "scenario": "",
      "domain": 3,
      "stem": "Which hook event would you use to run a security scan on every file Claude writes?",
      "options": [
        "A slash command the developer runs after each session to scan changed files",
        "A PreToolUse hook on the Read tool, so files are scanned before Claude opens them",
        "A PostToolUse hook matched to the Write and Edit tools, run after each change lands",
        "A Stop hook that scans the whole working tree once when Claude finishes its turn and reports findings"
      ],
      "answer": 2,
      "explanation": "Post hooks react to completed writes, so the scan sees the file as written. A Stop hook runs once per turn and misses intermediate writes; a PreToolUse hook on Read never sees writes at all.",
      "sources": []
    },
    {
      "id": "architect-foundations-youraidept-2-60",
      "scenario": "",
      "domain": 5,
      "stem": "How do subagents relate to context budgets?",
      "options": [
        "They share the coordinator's budget, so each subagent reduces what is left for the rest",
        "Each has its own budget, so heavy subtasks do not consume the coordinator's window",
        "They have no budget of their own and rely on the coordinator to compact for them",
        "They double the coordinator's window, since each subagent adds its own context to it"
      ],
      "answer": 1,
      "explanation": "Separate budgets per subagent; only the returned summary lands in the coordinator's window.",
      "sources": []
    }
  ]
};
