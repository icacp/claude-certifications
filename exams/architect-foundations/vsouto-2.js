// Claude Certified Architect – Foundations · CCA-F Practice mock 2
// Source: Victor V. Souto (ccaf-practice), https://github.com/vsouto/ccaf-practice (unofficial practice material)
window.EXAM_DATA = {
  "id": "architect-foundations/vsouto-2",
  "name": "CCA-F Practice mock 2",
  "kind": "mock",
  "title": "Claude Certified Architect – Foundations",
  "subtitle": "CCA-F Practice mock 2 · 60 questions",
  "timeLimitSec": 7200,
  "passScaled": 720,
  "note": "Unofficial CCAR-F practice by Victor V. Souto (ccaf-practice): 60 questions in 120 minutes, like the real exam, weighted by the exam guide's domains.",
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
    "name": "Victor V. Souto (ccaf-practice)",
    "url": "https://github.com/vsouto/ccaf-practice"
  },
  "questions": [
    {
      "id": "architect-foundations-vsouto-2-1",
      "scenario": "Multi-Agent Research System",
      "domain": 5,
      "stem": "When the synthesis agent receives a large aggregated input, findings buried in the middle are frequently omitted from the final report, while the start and end are handled well. What mitigations target this?",
      "options": [
        "Put a key-findings summary at the beginning and organize detailed results under explicit section headers.",
        "Sort the findings alphabetically by source so that no single finding is privileged by its position.",
        "Truncate the middle of the aggregated input, since the model largely ignores that section anyway.",
        "Increase max_tokens so the middle content has more room and gets processed more comfortably."
      ],
      "answer": 0,
      "explanation": "Models reliably process the beginning and end of long inputs but may omit middle content — the \"lost in the middle\" effect. Placing key findings up front and using explicit section headers mitigates position effects. Alphabetical sorting doesn't address position, truncation discards real data, and more tokens don't fix the attention pattern.",
      "sources": []
    },
    {
      "id": "architect-foundations-vsouto-2-2",
      "scenario": "Multi-Agent Research System",
      "domain": 1,
      "stem": "You are building a coordinator that delegates research tasks to subagents using the `Task` tool. When you test the system, the coordinator cannot invoke any subagents. Reviewing the coordinator's `AgentDefinition`, you notice the `allowedTools` field is set to `[\"web_search\", \"read_document\"]`. What is the most likely cause of the failure?",
      "options": [
        "The `Task` tool requires an explicit `subagent_endpoint` configuration before it can be invoked.",
        "`\"Task\"` is missing from the coordinator's `allowedTools`, so it has no permission to spawn subagents.",
        "The coordinator's system prompt does not include instructions to use the `Task` tool, so the model never attempts to call it.",
        "Subagent invocation requires the coordinator to be running in plan mode rather than direct execution mode."
      ],
      "answer": 1,
      "explanation": "The `Task` tool is the mechanism for spawning subagents in the Claude Agent SDK. For a coordinator to invoke subagents, `\"Task\"` must be explicitly included in its `allowedTools`. Simply having other tools available does not grant subagent spawning capability. The `subagent_endpoint` option describes a configuration parameter that does not exist. The system-prompt option conflates prompt instructions with capability gating: even a well-prompted coordinator cannot call a tool that is not in its allowed set. The plan-mode option conflates plan mode with subagent spawning.",
      "sources": []
    },
    {
      "id": "architect-foundations-vsouto-2-3",
      "scenario": "Multi-Agent Research System",
      "domain": 1,
      "stem": "Your multi-agent research system uses a coordinator that always routes every query through all four subagents (web search, document analysis, synthesis, and report generation) regardless of query complexity. For a simple factual question like \"What year was the Anthropic API released?\", the system takes 45 seconds and incurs unnecessary cost. What design change most directly addresses this?",
      "options": [
        "Replace the coordinator with a static routing table that maps query keywords to specific subagent pipelines, maintained alongside the prompts.",
        "Have each subagent evaluate its own relevance to the current query and self-select into or out of the pipeline before doing any work.",
        "Have the coordinator select which subagents to invoke based on each query's complexity and type instead of always running all four.",
        "Reduce the number of subagents from four to two by merging web search and document analysis into a single \"retrieval\" agent."
      ],
      "answer": 2,
      "explanation": "A coordinator that always runs the full pipeline regardless of query complexity wastes resources and adds latency for simple requests. The correct design is a coordinator that evaluates the query and selects only the subagents needed for that specific task. The static routing table replaces adaptive intelligence with a brittle keyword table. Subagent self-selection distributes coordination logic across subagents, breaking the hub-and-spoke pattern and reducing observability. Merging subagents reduces capability unnecessarily instead of improving routing logic.",
      "sources": []
    },
    {
      "id": "architect-foundations-vsouto-2-4",
      "scenario": "Multi-Agent Research System",
      "domain": 1,
      "stem": "Your multi-agent research system's agentic loop appends each tool result to the conversation history before sending the next request. A teammate suggests instead storing all tool results in a separate database and providing only a summary to the model at each iteration, rather than the full result. Under what condition would this change most likely degrade agent performance?",
      "options": [
        "When the tool results contain binary data such as images or file attachments that the summarizer cannot represent faithfully.",
        "When the model must reason across several tool results at once to pick its next action, and summaries drop details it needs.",
        "When the number of tool calls per session exceeds 10, since larger histories slow down the API and push requests into a slower processing tier.",
        "When tools return results faster than 200ms, making history appending redundant because the model can simply re-query any tool it needs."
      ],
      "answer": 1,
      "explanation": "The agentic loop depends on tool results being present in conversation history so the model can reason about what it has already discovered before deciding its next action. Summaries may omit field values, error codes, or conditional data the model needs to make correct decisions. The binary-data option is a valid concern but not the primary performance risk for text-based research tasks. The tool-count and fast-response options are not recognized failure modes for this architecture.",
      "sources": []
    },
    {
      "id": "architect-foundations-vsouto-2-5",
      "scenario": "Multi-Agent Research System",
      "domain": 5,
      "stem": "Your web search subagent encounters a timeout while fetching results for a competitor analysis. The engineering team implements a change so the subagent catches the timeout internally and returns an empty result set with `status: \"success\"` and `results: []`. The coordinator receives this and the synthesis agent produces a report that is missing the competitive section entirely, with no indication anything went wrong. What is the problem with this approach?",
      "options": [
        "Silently returning empty success blocks any coordinator recovery decision and lets incomplete work pass as complete output.",
        "The synthesis agent should be responsible for detecting empty sections and re-triggering the search subagent directly.",
        "The coordinator should always validate that each subagent returned non-empty results before proceeding to synthesis.",
        "The timeout threshold should be increased so the subagent has enough time to return real results for the competitor queries."
      ],
      "answer": 0,
      "explanation": "Silently suppressing errors by returning empty results as success is an explicitly documented anti-pattern. It removes the coordinator's ability to recover, retry, or annotate output with coverage gaps. Re-triggering from the synthesis agent incorrectly shifts the recovery responsibility to the synthesis agent, which lacks the tools and context to re-run searches. Coordinator-level non-empty validation adds coordinator-level validation as a safeguard, but it does not address the root cause: the subagent is misrepresenting failure as success. Raising the timeout addresses the symptom (timeout threshold) rather than the error propagation design flaw.",
      "sources": []
    },
    {
      "id": "architect-foundations-vsouto-2-6",
      "scenario": "Multi-Agent Research System",
      "domain": 2,
      "stem": "You are building a multi-agent research system with a synthesis agent whose sole job is combining findings from subagents and producing a structured report. You have given the synthesis agent access to all 18 tools in your system: web search, file reading, database queries, email sending, calendar access, and more, reasoning that more tools provide more flexibility. What problem does this configuration most likely introduce?",
      "options": [
        "The synthesis agent will refuse to call any tools because it is overwhelmed by the number of choices and defaults to plain-text output.",
        "Tools outside its specialization make misuse likelier, such as the synthesis agent starting new web searches instead of synthesizing findings.",
        "18 tools will exceed the context window limit reserved for tool schemas, causing `invalid_request_error` API errors on every request.",
        "The additional tools will slow down the synthesis agent because the model must read every tool description sequentially before producing output."
      ],
      "answer": 1,
      "explanation": "Giving an agent access to tools outside its specialization degrades tool selection reliability. A synthesis agent with web search tools will sometimes initiate new searches rather than working with the findings already provided, breaking the intended workflow. The refusal option overstates the effect: the agent will still call tools, but may call the wrong ones. The context-window option is not a realistic failure mode for 18 tools with typical schema sizes. The latency option mischaracterizes how tool descriptions affect latency.",
      "sources": []
    },
    {
      "id": "architect-foundations-vsouto-2-7",
      "scenario": "Multi-Agent Research System",
      "domain": 2,
      "stem": "A web search subagent in your research system calls `search_web` and receives the following response: `{\"results\": [], \"status\": \"success\"}`. The subagent reports to the coordinator: \"Web search was successful but no relevant results were found.\" Later you discover the search API was actually down and returning empty results for all queries. What change to the MCP tool's error handling would prevent this confusion?",
      "options": [
        "Always return a non-empty results array by including fallback content, such as cached top results, when the actual search returns nothing.",
        "Separate access failures (backend unreachable or erroring), flagged with `isError`, from valid empty results where the search found no matches.",
        "Add a `confidence` field to the response so the agent can infer whether the empty result is a real outcome or a failure of the search API.",
        "Implement automatic retry in the MCP tool itself, so the agent never sees an empty result unless all retries against the API were exhausted."
      ],
      "answer": 1,
      "explanation": "Access failures and valid empty results are fundamentally different conditions that require different agent responses. Using the `isError` flag for access failures while returning `{\"results\": [], \"status\": \"success\"}` only for genuine empty-result queries gives the coordinator accurate information to make retry and recovery decisions. Fallback content masks failures by fabricating content. A `confidence` field introduces ambiguity; a confidence score on a genuinely empty result is meaningless. Automatic retry handles retries locally but does not solve the agent's inability to distinguish the two conditions.",
      "sources": []
    },
    {
      "id": "architect-foundations-vsouto-2-8",
      "scenario": "Multi-Agent Research System",
      "domain": 1,
      "stem": "Your coordinator needs a web-search subagent and a document-analysis subagent to run at the same time to cut latency. How do you spawn them so they execute in parallel?",
      "options": [
        "Emit multiple Task tool calls in a single coordinator response, and ensure allowedTools includes \"Task\".",
        "Emit one Task call per turn across separate coordinator responses so each finishes before the next starts.",
        "Set tool_choice to \"any\" so the model decides on its own to run both subagents in parallel.",
        "Rely on subagents inheriting the coordinator's context so they can coordinate their own timing."
      ],
      "answer": 0,
      "explanation": "Spawning parallel subagents means emitting multiple Task tool calls in a single response (not across separate turns); the coordinator's allowedTools must include \"Task\" to invoke subagents at all. Sequential per-turn calls are exactly the serial pattern you are trying to avoid; tool_choice does not parallelize; and subagents do not inherit coordinator context.",
      "sources": []
    },
    {
      "id": "architect-foundations-vsouto-2-9",
      "scenario": "Multi-Agent Research System",
      "domain": 1,
      "stem": "Your multi-agent research system has a web search subagent that consistently returns findings without identifying which sources correspond to which claims. When the synthesis agent receives these findings, it cannot produce properly cited reports. What is the correct fix during context passing from the web search subagent to the synthesis agent?",
      "options": [
        "Instruct the synthesis agent to run its own web searches to re-locate the original sources for each claim before it writes the report.",
        "Have the subagent return structured records separating each claim from its source metadata (URL, date, page) and pass them intact to synthesis.",
        "Have the coordinator concatenate all subagent outputs into a single text block before forwarding to synthesis, since synthesis will extract citations naturally.",
        "Configure the web search subagent to return only source URLs, and have the synthesis agent re-read each source to reconstruct the findings."
      ],
      "answer": 1,
      "explanation": "Structured data formats that separate content from metadata ensure that claim-source mappings survive the handoff between agents. When context is passed as unstructured text, citation information is easily lost. Having synthesis re-run searches introduces redundant work and potentially different search results. Concatenating outputs risks losing the claim-source associations during concatenation. Returning only URLs is extremely inefficient and requires the synthesis agent to redo retrieval work.",
      "sources": []
    },
    {
      "id": "architect-foundations-vsouto-2-10",
      "scenario": "Multi-Agent Research System",
      "domain": 1,
      "stem": "Your coordinator spawns a synthesis subagent to combine findings from the web-search and document-analysis subagents. The synthesis output is consistently vague and ignores the earlier findings. What is the most likely cause?",
      "options": [
        "The synthesis subagent doesn't inherit the coordinator's history, and the findings were never included in its prompt.",
        "The synthesis subagent's max_tokens is too low for it to read the shared memory store written by the prior subagents.",
        "Subagents share one memory store by default, so a race condition let later writes overwrite the earlier findings.",
        "The coordinator should have emitted end_turn to flush its context into the synthesis subagent before spawning it."
      ],
      "answer": 0,
      "explanation": "Subagents operate with isolated context — they do NOT inherit the coordinator's conversation history or share memory between invocations. Complete findings (e.g., the web-search results and document analysis) must be included directly in the synthesis subagent's prompt. There is no shared memory to inherit or overwrite.",
      "sources": []
    },
    {
      "id": "architect-foundations-vsouto-2-11",
      "scenario": "Multi-Agent Research System",
      "domain": 2,
      "stem": "Each specialized subagent currently has access to all 18 tools in your system, and tool selection has become unreliable. The synthesis agent even attempts web searches. What is the best remedy?",
      "options": [
        "Scope each subagent to the tools its role needs, plus a few cross-role tools for specific high-frequency cases.",
        "Rewrite all 18 tool descriptions in more detail so every agent can reliably distinguish the full set.",
        "Raise max_tokens so each agent has enough room to reason carefully over all 18 tool definitions before choosing.",
        "Set tool_choice to \"any\" so each agent is forced to commit to a tool quickly instead of deliberating."
      ],
      "answer": 0,
      "explanation": "Giving an agent too many tools (18 instead of 4–5) degrades selection reliability by inflating decision complexity, and agents misuse tools outside their specialization. Restricting each subagent to role-relevant tools — with scoped cross-role tools only for high-frequency needs — is the fix. Better descriptions help but don't address the core problem of an overloaded tool set.",
      "sources": []
    },
    {
      "id": "architect-foundations-vsouto-2-12",
      "scenario": "Claude Code for Continuous Integration",
      "domain": 4,
      "stem": "Your automated reviewer produces too many false positives on code comments. You've already tried adding \"be conservative\" and \"only report high-confidence findings\" to the prompt, with no improvement. What works better?",
      "options": [
        "Replace vague instructions with explicit criteria, e.g. \"flag comments only when claimed behavior contradicts the code.\"",
        "Add \"do not produce false positives\" to the system prompt in capitals so the instruction gets extra emphasis and weight.",
        "Lower the model temperature so its judgments become more conservative and it reports fewer findings.",
        "Ask the model to self-rate its confidence on each finding and only emit those it rates above 90%."
      ],
      "answer": 0,
      "explanation": "General instructions like \"be conservative\" or \"only high-confidence findings\" fail to improve precision. Specific, categorical criteria that define exactly which issues to report (claimed behavior contradicting actual behavior) outperform confidence-based filtering. Self-reported confidence is poorly calibrated, and temperature doesn't define what counts as a real issue.",
      "sources": []
    },
    {
      "id": "architect-foundations-vsouto-2-13",
      "scenario": "Claude Code for Continuous Integration",
      "domain": 4,
      "stem": "A Claude-based pull request reviewer raises \"magic number\" warnings on every numeric literal in the codebase, including well-understood constants like HTTP status codes and standard buffer sizes. Developers want magic numbers flagged only when they appear in business logic with no explanation. How should the prompt be updated?",
      "options": [
        "Add an instruction telling Claude to \"use good judgment about whether numbers are truly magic numbers\" in each file.",
        "Define explicit criteria: flag unexplained literals in business logic; exclude HTTP status codes, buffer sizes, and commented values.",
        "Add a severity field to findings and instruct Claude to omit any finding rated \"low,\" which in practice covers most well-known constants.",
        "Provide an allowlist of numeric values, such as 200, 404, and 4096, that should never be flagged by the reviewer."
      ],
      "answer": 1,
      "explanation": "Explicit, specific criteria that define what to report and what to exclude are far more effective than general guidance or exclusion lists. Describing the precise conditions that make a number \"magic\" gives Claude a clear decision rule rather than requiring inference. Asking Claude to use good judgment is the kind of vague instruction that causes the problem in the first place. A severity filter introduces a severity layer that does not address the underlying definitional problem. An allowlist of values would require maintaining an incomplete and fragile list that does not generalize to new values.",
      "sources": []
    },
    {
      "id": "architect-foundations-vsouto-2-14",
      "scenario": "Claude Code for Continuous Integration",
      "domain": 4,
      "stem": "A PR modifies 14 files. Your single-pass review of all files together gives deep feedback on some files but superficial comments on others, misses obvious bugs, and even flags a pattern in one file while approving identical code elsewhere. How should you restructure?",
      "options": [
        "Split into per-file passes for local issues, then a separate integration pass for cross-file data flow.",
        "Require developers to split large PRs into 3–4 file submissions so each review stays within one pass.",
        "Switch to a higher-tier model with a larger context window and keep reviewing everything in one big pass.",
        "Run three independent passes on the full PR and only flag issues appearing in at least two."
      ],
      "answer": 0,
      "explanation": "The contradictory, uneven feedback is attention dilution from reviewing too many files at once. Per-file passes ensure consistent depth for local issues, and a separate integration pass catches cross-file problems. Shifting the burden to developers doesn't improve the system, a bigger context window doesn't fix attention quality, and majority-voting would suppress real bugs caught only intermittently.",
      "sources": []
    },
    {
      "id": "architect-foundations-vsouto-2-15",
      "scenario": "Claude Code for Continuous Integration",
      "domain": 3,
      "stem": "Your CI step needs Claude Code's review findings as machine-parseable output that you can post as inline PR comments. Which flags produce schema-conformant structured output?",
      "options": [
        "--output-format json combined with --json-schema.",
        "--print alone, then parse the prose output with a regex.",
        "--verbose so the full reasoning is captured for parsing.",
        "--batch with custom_id correlation for each finding."
      ],
      "answer": 0,
      "explanation": "--output-format json together with --json-schema produces machine-parseable, schema-conformant output suitable for automated posting as inline PR comments. Parsing prose with regex is unreliable, --verbose adds noise, and batch/custom_id relates to the Message Batches API, not CLI structured output.",
      "sources": []
    },
    {
      "id": "architect-foundations-vsouto-2-16",
      "scenario": "Claude Code for Continuous Integration",
      "domain": 1,
      "stem": "You are building an automated code review system using Claude. The review must cover three aspects for every pull request: security vulnerabilities, style compliance, and performance implications. Each aspect has clear, defined criteria documented in your engineering handbook. Which decomposition strategy is most appropriate?",
      "options": [
        "Dynamic adaptive decomposition: have the agent start by scanning the full PR and generate a review plan based on what it finds.",
        "Prompt chaining with sequential focused passes: one pass per aspect (security, style, performance), each with its own criteria.",
        "A single comprehensive pass that examines all three aspects simultaneously to capture cross-cutting concerns in one shared context.",
        "Spawn three fully independent agents without shared context, then merge their outputs in a final aggregation step run by a fourth agent."
      ],
      "answer": 1,
      "explanation": "When a workflow has predictable, well-defined aspects that must each be covered, prompt chaining with sequential focused passes is the appropriate pattern. Each pass dedicates full attention to one concern rather than dividing attention across all three. Dynamic adaptive decomposition uses dynamic decomposition for a workflow whose structure is already known, adding unnecessary overhead. The single comprehensive pass suffers from the attention dilution problem that prompt chaining is designed to solve. The fully independent agents option loses cross-file integration context by fully isolating the three agents.",
      "sources": []
    },
    {
      "id": "architect-foundations-vsouto-2-17",
      "scenario": "Claude Code for Continuous Integration",
      "domain": 4,
      "stem": "A team uses Claude to generate code review comments for pull requests. The comments are technically accurate but vary widely in format: some include file paths and line numbers, others are vague summaries, some use bullet points, and others write prose paragraphs. Developers want a consistent, actionable format: file path, line number, issue description, suggested fix. What is the most effective way to achieve this?",
      "options": [
        "Add a format specification to the system prompt listing the required fields and the order they should appear in.",
        "Provide 2-4 few-shot examples showing the exact desired format (file path, line, issue, suggested fix) for different issue types.",
        "Use `--output-format json` and parse the results in a post-processing step that normalizes each comment's format.",
        "Ask Claude to self-review its output and reformat any comment that does not match the required four-field structure."
      ],
      "answer": 1,
      "explanation": "Few-shot examples demonstrating the exact desired output format are the most effective technique for achieving consistently formatted output when detailed instructions alone produce inconsistent results. Seeing concrete examples of the format makes the requirement unambiguous. A format specification is a format specification that has likely already been tried given the problem description. JSON output with post-processing introduces parsing complexity and does not ensure consistent generation. Self-review and reformatting adds a round-trip that may still produce inconsistent intermediate output.",
      "sources": []
    },
    {
      "id": "architect-foundations-vsouto-2-18",
      "scenario": "Claude Code for Continuous Integration",
      "domain": 3,
      "stem": "Your pipeline runs claude \"Analyze this pull request for security issues\" but the job hangs indefinitely, with logs showing Claude Code waiting for interactive input. What is the correct fix?",
      "options": [
        "Add the -p (or --print) flag to run Claude Code in non-interactive mode.",
        "Set an environment variable CLAUDE_HEADLESS=true before running the command.",
        "Redirect stdin from /dev/null so the prompt is submitted automatically at startup.",
        "Add a --batch flag so the command runs as a queued, non-blocking job."
      ],
      "answer": 0,
      "explanation": "The -p / --print flag is the documented way to run Claude Code non-interactively: it processes the prompt, prints the result to stdout, and exits without waiting for input — exactly what CI requires. The other options reference non-existent features or are brittle workarounds that don't address the command syntax.",
      "sources": []
    },
    {
      "id": "architect-foundations-vsouto-2-19",
      "scenario": "Claude Code for Continuous Integration",
      "domain": 3,
      "stem": "After Claude generates a feature, you ask the same session to review its own code for bugs and it finds little. Why might an independent review instance be more effective?",
      "options": [
        "The session retains its generation reasoning and is less likely to question its own decisions; a fresh instance isn't.",
        "A second instance is allocated a larger context window, so it can hold the full diff plus all of the surrounding files.",
        "Self-review is blocked by the API, which won't let a model critique assistant output from earlier turns.",
        "The original session has exhausted its token budget and can no longer reason deeply about the code."
      ],
      "answer": 0,
      "explanation": "Self-review is limited because the model carries its generation reasoning into the review, biasing it toward its own decisions. An independent review instance, lacking that prior reasoning context, is more effective at catching subtle issues than self-review instructions or extended thinking. It's not about context size or token exhaustion.",
      "sources": []
    },
    {
      "id": "architect-foundations-vsouto-2-20",
      "scenario": "Code Generation with Claude Code",
      "domain": 3,
      "stem": "A developer wants a `/scaffold` skill that generates boilerplate for a new microservice. The skill runs many exploratory file reads and Bash commands to understand existing patterns before generating output, producing hundreds of lines of intermediate output. Teammates complain this pollutes their main conversation context. Which frontmatter setting resolves this?",
      "options": [
        "Set `allowed-tools: []` in the skill's frontmatter to prevent tool use and intermediate output during execution.",
        "Set `context: fork` in the skill's frontmatter so it runs in an isolated sub-agent context separate from the main session.",
        "Move the skill file from `.claude/skills/` to `.claude/commands/` so it runs as a command rather than a skill, with quieter output.",
        "Add `argument-hint: \"service-name\"` to the frontmatter so the skill receives a clean input without inheriting session context."
      ],
      "answer": 1,
      "explanation": "The `context: fork` frontmatter option runs the skill in an isolated sub-agent context. All exploratory output, intermediate tool calls, and reasoning happen in the fork and do not accumulate in the main conversation context. Only the final output is returned to the parent session. `allowed-tools: []` would disable the tool use the skill depends on. Moving the file to `.claude/commands/` does not change execution isolation behavior. `argument-hint` is for prompting the user for input parameters, unrelated to output isolation.",
      "sources": []
    },
    {
      "id": "architect-foundations-vsouto-2-21",
      "scenario": "Code Generation with Claude Code",
      "domain": 3,
      "stem": "Claude Code generated a data transformation function that has three separate issues: an off-by-one error in a loop, a missing null check for an optional field, and an incorrect sort order. Each issue is in a completely different part of the function and none of them interact. What is the recommended approach for addressing these issues?",
      "options": [
        "Report all three issues in a single detailed message so Claude has full context for all fixes at once.",
        "Fix them sequentially: address each issue in a separate message and verify the fix before moving to the next.",
        "Ask Claude to regenerate the entire function from scratch rather than patching the existing code.",
        "Address the off-by-one error and null check together since they are in loops, then fix the sort order separately."
      ],
      "answer": 1,
      "explanation": "When issues are independent, sequential iteration is appropriate: fixing each one separately and verifying the fix before moving on reduces the chance of fixes interfering with each other and makes each change easier to review. The guidance for sending all issues in a single message applies when the issues interact and Claude needs full context to resolve them together. Reporting all issues in one message is suited to interacting problems, not independent ones. Regenerating the function discards working code unnecessarily. Grouping the off-by-one and null-check fixes creates an arbitrary grouping not based on actual interaction.",
      "sources": []
    },
    {
      "id": "architect-foundations-vsouto-2-22",
      "scenario": "Code Generation with Claude Code",
      "domain": 3,
      "stem": "You maintain a monorepo with five packages: a Python backend, a TypeScript frontend, a Go service, shared infrastructure Terraform, and a documentation site. Each package has different linting standards, testing conventions, and framework-specific rules. The root `CLAUDE.md` has grown to 600 lines and developers report that rules intended for one package often bleed into sessions working on another. What is the most modular and maintainable solution using CLAUDE.md configuration?",
      "options": [
        "Put each package's rules in a `CLAUDE.md` in that package's directory, and use `@import` in the root `CLAUDE.md` for conventions shared by all.",
        "Keep the 600-line root file but add explicit section headers and instruct developers to tell Claude which section applies at the start of each session.",
        "Delete the root `CLAUDE.md` and rely entirely on package-level files, accepting that shared conventions must be duplicated across packages.",
        "Move all rules into `.claude/rules/` files and tag each with a `projects:` key in their frontmatter specifying which subdirectory the rule applies to."
      ],
      "answer": 0,
      "explanation": "The `@import` syntax in CLAUDE.md is designed for exactly this modular pattern: shared conventions in the root file, package-specific rules in each package's own `CLAUDE.md`, with the root file importing common standards that apply globally. This keeps each file focused and maintainable while eliminating rule bleed between packages. Keeping the 600-line file with section headers relies on developer discipline to manually scope rules each session, which is error-prone and does not scale. Deleting the root file eliminates the shared baseline and requires duplicating common conventions across five files, creating maintenance drift. The `projects:` frontmatter option is a valid approach for path-scoped rules within a single project but does not address the need for package-level CLAUDE.md isolation.",
      "sources": []
    },
    {
      "id": "architect-foundations-vsouto-2-23",
      "scenario": "Code Generation with Claude Code",
      "domain": 3,
      "stem": "Your monorepo has several packages, each with distinct standards. Your root CLAUDE.md has grown huge because it inlines every package's conventions, and maintainers say it is hard to keep current. What keeps CLAUDE.md modular while still giving each package its relevant standards?",
      "options": [
        "Use @import in CLAUDE.md to pull in external standards files, only those relevant to each package.",
        "Duplicate the full CLAUDE.md into every package directory so each package is fully self-contained.",
        "Move all standards into a single ~/.claude/CLAUDE.md so every teammate loads them automatically.",
        "Delete the shared standards and rely on Claude to infer each package's conventions from surrounding code."
      ],
      "answer": 0,
      "explanation": "The @import syntax lets CLAUDE.md reference external files, so you can selectively include only the standards relevant to each package and keep the file modular. Duplicating the whole file creates drift; a user-level ~/.claude/CLAUDE.md is not shared with teammates via version control and applies only to you; inferring from code is unreliable.",
      "sources": []
    },
    {
      "id": "architect-foundations-vsouto-2-24",
      "scenario": "Code Generation with Claude Code",
      "domain": 3,
      "stem": "You have a skill that performs a verbose whole-codebase analysis. Its lengthy output keeps cluttering the main conversation and crowding out context. Which frontmatter option helps?",
      "options": [
        "context: fork, which runs the skill in an isolated sub-agent context away from the main conversation.",
        "allowed-tools, which limits the tools the skill may call and therefore how much output it can generate.",
        "argument-hint, which tells Claude to summarize the skill's output before returning it to the conversation.",
        "There is no such option; verbose skills must be split into several smaller skills invoked in sequence."
      ],
      "answer": 0,
      "explanation": "The context: fork frontmatter option runs a skill in an isolated sub-agent context, preventing verbose or exploratory output from polluting the main conversation. allowed-tools restricts tool access and argument-hint prompts for parameters — neither addresses output pollution.",
      "sources": []
    },
    {
      "id": "architect-foundations-vsouto-2-25",
      "scenario": "Code Generation with Claude Code",
      "domain": 3,
      "stem": "A developer asks Claude Code to add a single null-check to one function in a utility module. The function signature, expected behavior, and fix are all clear. Should they use plan mode or direct execution?",
      "options": [
        "Plan mode, because any code change, even a one-line null-check, could have unexpected side effects that need exploration before committing.",
        "Direct execution, because the task is well-scoped with a clear fix and needs no architectural decisions or multi-file analysis.",
        "Plan mode, because exploring the codebase first prevents Claude from making assumptions about how callers depend on the function.",
        "Use direct execution first, but run a quick plan mode scan afterward to catch any side effects before committing the change."
      ],
      "answer": 1,
      "explanation": "Direct execution is appropriate for simple, well-understood, single-location changes with clear scope. Plan mode is designed for tasks involving large-scale changes, multiple valid approaches, architectural decisions, or multi-file modifications. A null-check to one function meets none of the criteria for plan mode. The two plan-mode options describe an over-cautious heuristic that does not reflect the intended use of plan mode. Executing first and plan-scanning afterward inverts the correct workflow: plan mode is used before execution to explore and decide, not after as a post-execution check.",
      "sources": []
    },
    {
      "id": "architect-foundations-vsouto-2-26",
      "scenario": "Code Generation with Claude Code",
      "domain": 3,
      "stem": "A senior engineer adds detailed coding standards and security guidelines to their `~/.claude/CLAUDE.md` file. When a new team member joins and clones the repository, they report that Claude Code behaves differently and does not appear to follow the team's documented standards. What is the most likely cause?",
      "options": [
        "The new team member's Claude Code version is outdated and does not support shared configuration files loaded from the user directory.",
        "The `~/.claude/CLAUDE.md` file is user-scoped and not version-controlled, so teammates never receive it when cloning.",
        "CLAUDE.md files must be placed in the `.claude/` subdirectory to be recognized; a root-level `CLAUDE.md` is silently ignored.",
        "The configuration hierarchy requires the project-level file to explicitly import from user-level files using `@import`."
      ],
      "answer": 1,
      "explanation": "User-level configuration in `~/.claude/CLAUDE.md` applies only to the individual developer and is never committed to version control. Teammates will not see it regardless of their setup. To share standards across the team, those instructions must live in the project-level `CLAUDE.md` or `.claude/CLAUDE.md`, which are committed to the repository. The outdated-version and `@import`-requirement options describe mechanisms that do not exist. The `.claude/`-subdirectory option is incorrect because a root-level `CLAUDE.md` is a valid project-level location.",
      "sources": []
    },
    {
      "id": "architect-foundations-vsouto-2-27",
      "scenario": "Code Generation with Claude Code",
      "domain": 3,
      "stem": "A developer has identified three issues in a data processing module: two logic bugs that interact because they both affect the same intermediate result, and a set of five inconsistent variable names scattered across multiple files. The logic bugs produce incorrect output only when both are present; the naming violations are independent style issues. How should these issues be addressed using iterative refinement?",
      "options": [
        "Report all eight issues in a single message so Claude can resolve them together with full context on the module.",
        "Send the two interacting logic bugs together in one message, then fix the naming violations sequentially, verifying each fix.",
        "Fix all naming violations first since they are simpler and quicker to verify, then tackle the two logic bugs in a single message.",
        "Fix each of the eight issues in eight separate sequential messages, verifying each one before proceeding to the next."
      ],
      "answer": 1,
      "explanation": "The guidance for batching issues is based on whether they interact. The two logic bugs interact and Claude needs full context on both to resolve them correctly, so they should be reported together. The naming violations are independent and do not affect correctness, so sequential iteration is appropriate: fix each one and verify before moving to the next. Reporting everything in one message lumps all issues together, which adds noise when Claude is resolving the interacting bugs. Fixing the naming violations first addresses ordering by complexity rather than by interaction. Eight separate messages applies sequential iteration to interacting bugs, which risks an incomplete fix.",
      "sources": []
    },
    {
      "id": "architect-foundations-vsouto-2-28",
      "scenario": "Structured Data Extraction",
      "domain": 4,
      "stem": "An invoice extraction pipeline uses tool use with a strict JSON schema. After validation, 8% of extracted invoices fail a business rule check: the sum of line item amounts does not equal the `total_amount` field. These are semantic errors, not schema syntax errors. The invoices are well-formed documents with no missing data. How should you implement the retry loop?",
      "options": [
        "Retry up to 3 times with the same prompt; schema-compliant extraction will converge on a valid answer with additional attempts.",
        "On failure, send back the document, the failed extraction, and the specific error (\"line items sum to X but total_amount is Y\") for self-correction.",
        "Flag all invoices with this error as missing data and route them directly to human review queues without any retry attempt.",
        "Add a `calculated_total` field to the schema and populate it with the sum of line items in post-processing, then use the calculated total as the canonical value."
      ],
      "answer": 1,
      "explanation": "Retry-with-error-feedback works by giving the model the specific discrepancy it needs to self-correct. Since the invoices are well-formed and the data is present, the model has the information it needs to fix the arithmetic alignment on retry. Retrying with the same prompt retries without feedback and is unlikely to improve results since the model will reproduce the same error. Flagging as missing data routes to human review prematurely when a retry with feedback could resolve the issue. The `calculated_total` approach silently replaces the model's extracted total with a calculated value, which could propagate errors if the line items themselves were extracted incorrectly.",
      "sources": []
    },
    {
      "id": "architect-foundations-vsouto-2-29",
      "scenario": "Structured Data Extraction",
      "domain": 5,
      "stem": "Your extraction system reports 97% aggregate accuracy, so the team wants to automate high-confidence extractions with no review. What's the risk and the right check before doing so?",
      "options": [
        "Aggregate accuracy can hide weak document types or fields; measure accuracy per segment with stratified random sampling.",
        "97% is above any reasonable accuracy bar, so automate immediately and just monitor cost per document.",
        "Re-run the whole dataset twice and average the two accuracy figures to get a tighter aggregate number.",
        "Route every extraction to human review permanently, since no aggregate accuracy figure is ever safe enough to automate on."
      ],
      "answer": 0,
      "explanation": "A high aggregate metric (97%) can hide poor performance on particular document types or fields. Before reducing human review you should validate accuracy by document type and field segment and use stratified random sampling to measure error rates and detect novel error patterns. Blindly automating or reviewing everything are opposite over-corrections.",
      "sources": []
    },
    {
      "id": "architect-foundations-vsouto-2-30",
      "scenario": "Structured Data Extraction",
      "domain": 4,
      "stem": "You must process nightly extraction batches on the Message Batches API (up to a 24-hour processing window) while guaranteeing results within a 30-hour SLA. How should you schedule submissions?",
      "options": [
        "Submit at least every 6 hours, so the 24-hour processing window always fits inside the 30-hour SLA.",
        "Submit once per day; the Batches API's 50% cost savings come with results well before the 30-hour mark.",
        "Switch to the synchronous Messages API, since the Batches API cannot meet any SLA under 48 hours.",
        "Submit everything in one large batch right at the SLA deadline to maximize the cost discount."
      ],
      "answer": 0,
      "explanation": "With a 24-hour maximum processing window and a 30-hour SLA, submissions must start no more than 6 hours before their deadline (24 + 6 = 30), i.e. at least every 6 hours. The Batches API has no guaranteed latency SLA, so assuming it finishes \"well before\" 30 hours is unsafe; abandoning batch loses the 50% savings unnecessarily; and submitting at the deadline guarantees a breach.",
      "sources": []
    },
    {
      "id": "architect-foundations-vsouto-2-31",
      "scenario": "Structured Data Extraction",
      "domain": 5,
      "stem": "An extraction pipeline achieves high accuracy on average but the team wants to implement confidence-based routing: high-confidence extractions proceed automatically while low-confidence ones go to human review. A developer proposes using the model's stated confidence scores directly as the routing threshold. What is the critical flaw in this approach?",
      "options": [
        "Confidence scores add output tokens to every response, increasing API costs without improving the extraction itself.",
        "Stated scores must be calibrated on a labeled validation set first; uncalibrated scores do not reliably predict correctness.",
        "Confidence scores only work when the model outputs a single extraction; multi-field documents need a per-document score instead.",
        "Routing on confidence scores creates two separate code paths that are harder to maintain than a single uniform review workflow."
      ],
      "answer": 1,
      "explanation": "A model's raw confidence scores need calibration: without comparing stated confidence against actual correctness on a labeled validation set, there is no reliable mapping between a score of \"0.85\" and an acceptable error rate. Calibrating the threshold ensures that the routing cut-off corresponds to a known accuracy level. The token-cost concern is a minor operational concern, not a critical flaw. The single-extraction claim is incorrect; confidence scores can be applied at the field level for multi-field documents. The two-code-paths concern is an engineering tradeoff, not a flaw in the confidence approach itself.",
      "sources": []
    },
    {
      "id": "architect-foundations-vsouto-2-32",
      "scenario": "Structured Data Extraction",
      "domain": 4,
      "stem": "Your pipeline must always run extract_metadata before any enrichment tools, every time. How do you guarantee the metadata tool runs first?",
      "options": [
        "Set tool_choice {\"type\":\"tool\",\"name\":\"extract_metadata\"} for the first turn, then run enrichment in follow-up turns.",
        "Set tool_choice to \"auto\" and describe extract_metadata in the system prompt as the mandatory first step.",
        "List extract_metadata first in the tools array, since the model always calls tools in the order they're defined there.",
        "Set tool_choice to \"any\" so that some tool is always called on the first turn, starting with metadata."
      ],
      "answer": 0,
      "explanation": "Forcing a specific tool with tool_choice {\"type\":\"tool\",\"name\":\"extract_metadata\"} guarantees that tool is called first; you then handle enrichment in follow-up turns. \"auto\" and \"any\" don't guarantee which tool runs, and tool ordering in the array doesn't dictate call order.",
      "sources": []
    },
    {
      "id": "architect-foundations-vsouto-2-33",
      "scenario": "Structured Data Extraction",
      "domain": 5,
      "stem": "You want to route only low-confidence extractions to scarce human reviewers. A teammate suggests just asking the model \"how confident are you (1–10)?\" and routing low scores. What's the more reliable design?",
      "options": [
        "Have the model output field-level confidence scores, then calibrate thresholds on a labeled validation set.",
        "Trust the model's raw 1–10 self-rating and route anything below 7 straight to a human reviewer.",
        "Route a fixed random 10% of all extractions to reviewers regardless of the model's confidence.",
        "Only review extractions the model explicitly refuses to produce, since those are the uncertain ones."
      ],
      "answer": 0,
      "explanation": "Raw self-reported confidence is poorly calibrated. The reliable approach is to output field-level confidence scores and calibrate review thresholds against a labeled validation set, then route low-confidence or ambiguous cases to human review. Fixed random sampling ignores confidence, and reviewing only refusals misses confidently-wrong extractions.",
      "sources": []
    },
    {
      "id": "architect-foundations-vsouto-2-34",
      "scenario": "Structured Data Extraction",
      "domain": 4,
      "stem": "A compliance team runs a weekly audit that analyzes 50,000 contract documents for regulatory clauses. The audit results are reviewed by a compliance analyst every Monday morning. The team is considering the Message Batches API. A colleague raises a concern: \"What if a batch fails partway through the 50,000 documents?\" How should partial batch failures be handled?",
      "options": [
        "Resubmit the entire batch on any failure, since tracking partial failures across 50,000 documents adds implementation complexity.",
        "Use `custom_id` to correlate each request with its response, find the documents that returned errors, and resubmit only those.",
        "Set a shorter processing window timeout on the batch to force faster completion and reduce the risk of partial failures.",
        "Switch to real-time API calls with retry logic; the batch API is not suitable for mission-critical compliance workloads."
      ],
      "answer": 1,
      "explanation": "The `custom_id` field is specifically designed for correlating batch request and response pairs, enabling teams to identify which documents failed and resubmit only those, avoiding the cost of reprocessing the entire batch. Resubmitting the entire batch wastes 50% cost savings by reprocessing successful documents. Shortening the processing window misunderstands the batch API; processing windows are managed by Anthropic and cannot be shortened on demand. Switching to real-time calls is overly conservative: the batch API is appropriate for non-blocking, latency-tolerant compliance audits, which this workflow is.",
      "sources": []
    },
    {
      "id": "architect-foundations-vsouto-2-35",
      "scenario": "Structured Data Extraction",
      "domain": 4,
      "stem": "A Claude-based code reviewer is generating inconsistent feedback on documentation quality: sometimes flagging missing docstrings for private helper functions, sometimes not; sometimes requiring full parameter descriptions, sometimes accepting one-line summaries. The team wants consistent, predictable documentation feedback on public API functions only. Which change most directly addresses the inconsistency?",
      "options": [
        "Instruct Claude to \"apply documentation standards consistently and carefully\" across every function it reviews.",
        "Define explicit criteria: public API functions need a summary plus parameter and return descriptions; private functions are excluded.",
        "Run three parallel review instances and accept only the documentation feedback that appears in at least two of the three.",
        "Restrict the review prompt to only one concern at a time, alternating between security, documentation, and style in separate runs."
      ],
      "answer": 1,
      "explanation": "Explicit criteria that specify exactly what is required, for which functions, and at what level of detail eliminate the ambiguity that causes inconsistency. Without a clear definition of \"documented,\" Claude must infer the threshold each time, leading to variable results. The general consistency instruction is the type of general instruction that already produces the problem. Majority voting across three instances adds overhead and suppresses legitimate feedback that may only appear in one instance. Alternating single-concern runs separates concerns but does not fix the definition of what counts as adequate documentation.",
      "sources": []
    },
    {
      "id": "architect-foundations-vsouto-2-36",
      "scenario": "Structured Data Extraction",
      "domain": 4,
      "stem": "Detailed prose instructions still produce inconsistent handling of ambiguous extraction cases (informal measurements, varied document structures). What technique most improves consistency and generalization?",
      "options": [
        "Add 2–4 targeted few-shot examples showing the reasoning for ambiguous cases and the desired output.",
        "Repeat the key instructions three times across the prompt to reinforce them for ambiguous cases.",
        "Switch to tool_choice \"any\" so the model is forced to extract something from every document.",
        "Remove the ambiguous documents from the input set so only cleanly structured ones are extracted."
      ],
      "answer": 0,
      "explanation": "Few-shot examples are the most effective technique when detailed instructions alone yield inconsistent output. A handful of targeted examples demonstrating ambiguous-case handling and the desired format improve consistency and let the model generalize to novel patterns. Repetition and forcing tool calls don't teach judgment; dropping documents avoids rather than solves the problem.",
      "sources": []
    },
    {
      "id": "architect-foundations-vsouto-2-37",
      "scenario": "Structured Data Extraction",
      "domain": 4,
      "stem": "Some source documents simply don't contain a field your schema marks as required, and the model fabricates plausible values to satisfy it. How should you design the schema?",
      "options": [
        "Make fields optional/nullable when the source may lack the information, so the model can return null instead.",
        "Keep the field required but instruct the model to \"leave it blank if unknown\" in the field description.",
        "Add a retry loop that re-asks with the validation error until the model produces a value for the field.",
        "Set tool_choice to \"any\" so the model is forced to locate and populate every required field from the source."
      ],
      "answer": 0,
      "explanation": "Designing schema fields as optional/nullable when source documents may lack the information prevents the model from fabricating values to satisfy required fields. A \"leave blank\" instruction is unreliable against a required field, and retrying won't conjure information that isn't in the source.",
      "sources": []
    },
    {
      "id": "architect-foundations-vsouto-2-38",
      "scenario": "Developer Productivity with Claude",
      "domain": 1,
      "stem": "After a shared baseline analysis of a module, you want to compare two refactoring strategies independently without one exploration polluting the other. Which mechanism fits best?",
      "options": [
        "fork_session to create independent branches from the shared analysis baseline.",
        "--resume <session-name> to alternate between the two strategies in one session.",
        "Spawn two subagents with Task and let them share the parent session's context.",
        "Run /compact between the two strategies to reset context to the baseline."
      ],
      "answer": 0,
      "explanation": "fork_session creates independent branches from a shared baseline, ideal for exploring divergent approaches (e.g., comparing two refactoring strategies) without cross-contamination. Resuming a single session interleaves the explorations; subagents and /compact don't provide independent branches off a common baseline.",
      "sources": []
    },
    {
      "id": "architect-foundations-vsouto-2-39",
      "scenario": "Developer Productivity with Claude",
      "domain": 5,
      "stem": "Your multi-agent codebase-exploration system runs for hours, and occasionally a subagent process dies mid-run, forcing the whole exploration to restart from scratch. You want the coordinator to resume without re-doing completed work. What is the most reliable design?",
      "options": [
        "Have agents export state to a known location as they work and the coordinator load a manifest of it on resume.",
        "Increase each subagent's max_tokens so it can hold all prior findings in context and never needs to restart.",
        "Rely on the coordinator's conversation history, since subagents automatically inherit it and can rebuild lost state.",
        "Catch the crash and silently continue from whatever partial results the coordinator still holds in memory."
      ],
      "answer": 0,
      "explanation": "Structured state persistence for crash recovery means each agent exports its state to a known location, and the coordinator loads a manifest on resume and injects it into agent prompts. Larger max_tokens does not survive a process death; subagents do NOT inherit coordinator history; and silently continuing on partial in-memory results loses the completed work you are trying to recover.",
      "sources": []
    },
    {
      "id": "architect-foundations-vsouto-2-40",
      "scenario": "Developer Productivity with Claude",
      "domain": 1,
      "stem": "You're designing two workflows: (1) a code review that always checks the same four aspects per file, and (2) \"add comprehensive tests to this legacy codebase,\" where the needed work depends on what you discover. How should you decompose each?",
      "options": [
        "Use a fixed prompt-chaining pipeline for the review and dynamic adaptive decomposition for the testing task.",
        "Use dynamic adaptive decomposition for both, since a single flexible pattern is easier to maintain across workflows.",
        "Use a fixed sequential pipeline for both, planning the test work up front to keep behavior deterministic.",
        "Use a single mega-prompt for each workflow so the model plans and executes everything in one pass."
      ],
      "answer": 0,
      "explanation": "Match the decomposition pattern to the workflow: prompt chaining (fixed sequential steps) suits predictable, multi-aspect reviews, while dynamic decomposition — mapping structure, identifying high-impact areas, then building a plan that adapts as dependencies surface — suits open-ended investigation. Forcing one pattern on both wastes either flexibility or determinism.",
      "sources": []
    },
    {
      "id": "architect-foundations-vsouto-2-41",
      "scenario": "Developer Productivity with Claude",
      "domain": 5,
      "stem": "During an extended large-codebase exploration, the agent starts giving inconsistent answers and referencing \"typical patterns\" instead of the specific classes it found earlier. What technique counteracts this context degradation?",
      "options": [
        "Have agents maintain scratchpad files of key findings and reference them for later questions.",
        "Restart the session from scratch each time the answers start to drift from earlier findings.",
        "Increase max_tokens so the entire codebase stays loaded in context for the whole exploration.",
        "Enable extended thinking so the model re-derives what it already learned before each answer."
      ],
      "answer": 0,
      "explanation": "Context degradation in extended sessions causes models to reference generic \"typical patterns\" rather than specifics discovered earlier. Maintaining scratchpad files that persist key findings across context boundaries — and referencing them for later questions — counteracts this. Restarting loses progress; raising token limits doesn't prevent degradation.",
      "sources": []
    },
    {
      "id": "architect-foundations-vsouto-2-42",
      "scenario": "Developer Productivity with Claude",
      "domain": 1,
      "stem": "A developer productivity agent investigates bug reports by calling `search_codebase`, `read_file`, and `run_tests`. During a code review, a colleague proposes adding an iteration cap: if the loop has not finished after 15 tool calls, terminate with a generic \"investigation incomplete\" response. What is the correct characterization of this design?",
      "options": [
        "Iteration caps are the recommended primary stopping mechanism because they prevent runaway costs and give predictable latency in production.",
        "An iteration cap is a reasonable safety guardrail, but not the primary termination mechanism; `stop_reason: \"end_turn\"` stays authoritative.",
        "The iteration cap should be replaced with a time-based timeout, since token counts are a more reliable measure of completion than iteration count.",
        "Iteration caps are unnecessary if the system prompt instructs the agent to always request only the minimum tools needed for each bug report."
      ],
      "answer": 1,
      "explanation": "The agentic loop should terminate primarily when `stop_reason` equals `\"end_turn\"`, which signals that the model has finished its task. An iteration cap can serve as a safety guardrail against runaway loops, but treating it as the primary stopping mechanism means the loop may cut off legitimate multi-step investigations. The primary-mechanism and time-based-timeout options misstate recommended practice. The system-prompt option conflates prompt-based guidance with loop control: even a well-prompted agent may legitimately need many tool calls for complex investigations.",
      "sources": []
    },
    {
      "id": "architect-foundations-vsouto-2-43",
      "scenario": "Developer Productivity with Claude",
      "domain": 5,
      "stem": "An agent is performing a deep exploration of a 200,000-line legacy codebase to understand its payment processing flow. After approximately 90 minutes and dozens of file reads, the agent begins referencing \"standard patterns in payment systems\" rather than the specific classes and flows it found earlier, and its answers become inconsistent with findings from the first hour. What is the most likely cause and the best mitigation strategy?",
      "options": [
        "The agent has reached a rate limit and is falling back to cached knowledge; add delays between tool calls to stay within limits.",
        "Context degradation: early findings lose out to general knowledge as the session grows; have the agent keep a scratchpad file of key findings.",
        "The legacy codebase's file structure is too complex for a single agent; break it into independent subsystems and run separate agents on each subsystem simultaneously.",
        "The agent is using the wrong tools; switching from `Read` to `Grep` for exploration would cut context consumption enough to fix it."
      ],
      "answer": 1,
      "explanation": "Context degradation in extended sessions is a known pattern: models start giving inconsistent answers and referencing general knowledge rather than specific findings discovered earlier. Having the agent maintain a scratchpad file that records key findings creates a persistent, explicit record that can be referenced and included in subsequent prompts, preventing specific details from being lost to context pressure. The rate-limit option misidentifies the cause as a rate limit. Splitting into subsystem agents adds parallelism but does not address the single-session degradation problem. Switching from `Read` to `Grep` changes tooling but does not address context growth or degradation.",
      "sources": []
    },
    {
      "id": "architect-foundations-vsouto-2-44",
      "scenario": "Developer Productivity with Claude",
      "domain": 1,
      "stem": "An investigation session analyzed many files yesterday. Overnight, a large refactor changed most of those files. You want to continue today. What is the most reliable approach?",
      "options": [
        "Start a new session and inject a structured summary of the prior findings instead of the stale tool results.",
        "Resume the old session with --resume, since the prior tool results remain valid context even after a refactor.",
        "Fork the old session with fork_session so both the stale and the refreshed branches stay available.",
        "Resume the old session and rely on the model to notice on its own which files changed overnight."
      ],
      "answer": 0,
      "explanation": "When prior tool results are stale (the files changed), starting a new session with an injected structured summary is more reliable than resuming with out-of-date cached results. Resumption is appropriate when prior context is mostly valid; here it isn't. The model won't reliably detect file changes unless told.",
      "sources": []
    },
    {
      "id": "architect-foundations-vsouto-2-45",
      "scenario": "Developer Productivity with Claude",
      "domain": 2,
      "stem": "You need to (a) find every file matching **/*.test.tsx and (b) find every caller of a function named processRefund. Which built-in tools fit each task?",
      "options": [
        "Glob for the filename-pattern search; Grep for the content/symbol search.",
        "Grep for both, since it can match file paths as well as file contents.",
        "Glob for both, since both tasks come down to matching a text pattern.",
        "Read every file in the repository and let the model spot both sets of matches."
      ],
      "answer": 0,
      "explanation": "Glob matches file paths by name/extension patterns (e.g., **/*.test.tsx). Grep searches file contents for patterns like function names, error messages, or imports — the right tool for finding all callers of processRefund. Reading all files upfront is wasteful.",
      "sources": []
    },
    {
      "id": "architect-foundations-vsouto-2-46",
      "scenario": "Developer Productivity with Claude",
      "domain": 1,
      "stem": "A developer has been using Claude Code to investigate a legacy authentication service. After several hours, they have built up a detailed session with findings about the service's token validation logic. They need to step away and return tomorrow. Three core files in the authentication module will be modified overnight by another team. What is the most reliable approach for resuming the investigation productively the next day?",
      "options": [
        "Resume the named session with `--resume <session-name>` and tell the agent which specific files changed so it can re-analyze them.",
        "Start a completely new session each time, since stale tool results from the previous session make resumption unreliable for any scenario.",
        "Resume the named session without any notification about file changes; the agent will detect modifications automatically when it next reads those files.",
        "Use `fork_session` to create a branch of the current session before stepping away, then resume from the fork the next day so the original stays untouched."
      ],
      "answer": 0,
      "explanation": "When resuming a session after code modifications, the correct approach is to use `--resume <session-name>` to continue the named session and explicitly inform the agent about which files changed so it can target re-analysis appropriately. Starting a new session is overly conservative: starting fresh is appropriate when prior tool results are broadly stale, but when only a few known files changed, resumption with targeted context about those changes is more efficient. Resuming without notification is incorrect because the agent does not automatically detect file changes on resume. Forking before stepping away misuses `fork_session`, which is designed for exploring divergent approaches from a shared baseline, not for session continuity across time gaps.",
      "sources": []
    },
    {
      "id": "architect-foundations-vsouto-2-47",
      "scenario": "Developer Productivity with Claude",
      "domain": 3,
      "stem": "A developer is using plan mode to explore a large codebase before deciding how to approach a library migration. During exploration, Claude generates dozens of tool results including full file reads, search outputs, and dependency traces. The developer notices the main conversation context is filling up rapidly and fears context exhaustion before the plan is complete. What is the most appropriate technique to preserve main session context during verbose exploration?",
      "options": [
        "Switch to direct execution partway through exploration so that Claude makes fewer tool calls and the context stops growing as fast.",
        "Use the Explore subagent to isolate verbose discovery output and return a structured summary to the main session.",
        "Run `/compact` immediately after each tool call so the context window never grows beyond a single round of raw results.",
        "Restrict Claude to reading only entry point files during plan mode, which limits tool call volume to a handful of reads."
      ],
      "answer": 1,
      "explanation": "The Explore subagent is specifically designed to isolate verbose discovery work from the main conversation context. It performs the exploration and returns a structured summary, preventing raw tool results from consuming the main session's context budget. Switching to direct execution abandons the architectural exploration prematurely. Compacting helps but running `/compact` after every tool call is operationally cumbersome and loses detail that may still be needed. Restricting reads to entry point files artificially limits the exploration and would produce an incomplete analysis for complex migrations.",
      "sources": []
    },
    {
      "id": "architect-foundations-vsouto-2-48",
      "scenario": "Customer Support Resolution Agent",
      "domain": 2,
      "stem": "Your MCP tool `check_fraud_risk` returns `{\"isError\": true, \"message\": \"Refund blocked\"}` when a refund is flagged by fraud detection. The agent interprets this as a transient failure and retries the refund three times before giving up. Each retry generates a separate fraud alert in your compliance system. What is the missing element in the error response design?",
      "options": [
        "The response should include a `retry_after` timestamp so the agent knows when to retry once the fraud review window has passed.",
        "The response should include `isRetryable: false` and a customer-facing explanation marking this as a business rule block, not a transient error.",
        "The tool should suppress the `isError` flag for fraud blocks and instead return the result as a successful response with a `blocked: true` field.",
        "The response should include the fraud risk score so the agent can decide whether the score is high enough to justify blocking."
      ],
      "answer": 1,
      "explanation": "A business rule block from fraud detection is a non-retryable error. Including `isRetryable: false` signals to the agent that retrying will not resolve the situation, preventing redundant attempts that trigger compliance alerts. A customer-appropriate explanation helps the agent communicate the block appropriately. A `retry_after` timestamp implies the block is temporary and retriable, which is the opposite of the intended behavior. Suppressing `isError` hides the error nature of the response and makes recovery logic less clear. Exposing the fraud risk score provides fraud risk data to the agent that it may not be authorized to act on directly.",
      "sources": []
    },
    {
      "id": "architect-foundations-vsouto-2-49",
      "scenario": "Customer Support Resolution Agent",
      "domain": 2,
      "stem": "Your customer support MCP tool `process_refund` returns the same error response for all failures: `{\"status\": \"error\", \"message\": \"Operation failed\"}`. The agent currently handles all errors by apologizing to the customer and ending the conversation. Logs show this response is triggered by: network timeouts, invalid refund amounts, refunds blocked by fraud detection, and expired order IDs. What structured error response design would most improve the agent's ability to recover appropriately?",
      "options": [
        "Return different HTTP status codes for each failure type and have the agent interpret the status code to determine the recovery action.",
        "Return `errorCategory` (transient/validation/permission/business), an `isRetryable` boolean, and a failure-specific explanation.",
        "Return a verbose error log with the full stack trace and system state so the agent has maximum information to reason from on each failure.",
        "Return a numeric error code for each failure type and have the system prompt map every code to a specific recovery action for the agent."
      ],
      "answer": 1,
      "explanation": "Structured error metadata gives the agent the information it needs to choose the correct recovery path: retry a transient failure, ask the customer for corrected input on a validation failure, or explain a policy block on a business rule violation. HTTP status codes rely on HTTP semantics that may not map cleanly to all failure categories and are not as expressive as structured fields. A verbose stack trace provides excessive detail that consumes context without improving decision quality. Numeric codes mapped in the system prompt encode recovery logic in the system prompt rather than in a principled error structure, making it harder to maintain.",
      "sources": []
    },
    {
      "id": "architect-foundations-vsouto-2-50",
      "scenario": "Customer Support Resolution Agent",
      "domain": 4,
      "stem": "A developer generates a 300-line module using Claude Code in one session, then asks the same session to review the code for bugs. The review returns \"looks good\" with minor style suggestions but misses two logic errors that a colleague catches in manual review. What is the most likely cause, and what architectural change addresses it?",
      "options": [
        "The context window was too large; the fix is to limit code generation to smaller chunks so the review has less to process.",
        "The session keeps its generation reasoning and is less likely to question it; review with an independent instance lacking that context.",
        "The review prompt was too vague; adding explicit review criteria to the same session would catch the missed logic errors.",
        "The model tier used for generation is more capable than the one used for review; switching both to the same tier resolves the quality gap."
      ],
      "answer": 1,
      "explanation": "Self-review limitation is a known pattern: when a model retains the reasoning context from code generation, it is less likely to identify errors in its own output. An independent review instance without the generator's context approaches the code without prior assumptions and catches issues the generating instance would overlook. Limiting generation to smaller chunks addresses context length, not reasoning context bias. More explicit review criteria might improve detection of certain categories of issues but does not address the fundamental self-review limitation. Matching model tiers addresses model selection, not the structural problem of reviewing one's own output.",
      "sources": []
    },
    {
      "id": "architect-foundations-vsouto-2-51",
      "scenario": "Customer Support Resolution Agent",
      "domain": 1,
      "stem": "You are implementing the agentic loop for your support agent. A teammate proposes terminating the loop when the assistant's text response contains the phrase \"I have resolved your issue,\" and as a safety net, capping the loop at 5 iterations. What is the most reliable way to control loop termination?",
      "options": [
        "Continue the loop while stop_reason is \"tool_use\" and terminate when stop_reason is \"end_turn\".",
        "Parse the assistant's natural-language output for completion phrases, keeping the 5-iteration cap as the primary stop.",
        "Set max_tokens low so the model is forced to stop early, and treat each truncated response as the signal to end the loop.",
        "Terminate as soon as any tool returns a successful result, since a successful tool call means the task is complete."
      ],
      "answer": 0,
      "explanation": "The agentic loop is driven by stop_reason: keep executing tools and feeding results back while stop_reason is \"tool_use\", and stop when it is \"end_turn\". Parsing natural-language signals, using iteration caps as the primary stop, or checking assistant text content are explicit anti-patterns — they are unreliable proxies for whether the model is actually done.",
      "sources": []
    },
    {
      "id": "architect-foundations-vsouto-2-52",
      "scenario": "Customer Support Resolution Agent",
      "domain": 2,
      "stem": "A developer productivity agent frequently makes multiple exploratory tool calls to discover what data sources are available in your MCP server before it can answer user questions. This pattern increases latency and consumes context for routine requests. What MCP feature most directly addresses this discovery overhead?",
      "options": [
        "Add a `list_tools` meta-tool to the MCP server that returns all available tool names and descriptions on the agent's first call.",
        "Expose content catalogs as MCP resources so the agent sees available data at connection time instead of via exploratory tool calls.",
        "Reduce the number of tools in the MCP server by merging similar tools together so the agent has a smaller discovery surface to explore.",
        "Add a caching layer that stores the results of previous exploratory calls and reuses them across sessions for the same user."
      ],
      "answer": 1,
      "explanation": "MCP resources are designed to expose content catalogs so agents know what data is available without making exploratory tool calls. This gives the agent upfront visibility at connection time, reducing the need for repeated discovery queries. A `list_tools` meta-tool would still require a tool call to discover available resources. Merging tools reduces functionality to avoid a structural problem. Caching exploratory results addresses symptom rather than cause, and cross-session caching of content catalogs may return stale data.",
      "sources": []
    },
    {
      "id": "architect-foundations-vsouto-2-53",
      "scenario": "Customer Support Resolution Agent",
      "domain": 2,
      "stem": "Your customer support agent has a `lookup_order` tool that is called at the right times, but frequently returns errors. Logs show the agent passes free-text descriptions like \"order from last Tuesday\" instead of the required ISO-8601 timestamp format. The tool description reads: \"Retrieves order details given a date or identifier.\" No examples or format constraints are provided. What change to the tool definition would most directly reduce these input format errors?",
      "options": [
        "Add accepted input formats, constraints, and example inputs (e.g., an ISO-8601 timestamp) to the tool description.",
        "Add a system prompt instruction: \"Always use ISO-8601 format when calling lookup_order,\" placed near the top of the prompt.",
        "Add input schema validation that rejects malformed inputs and returns an error message to the agent so it can retry the call.",
        "Split `lookup_order` into two tools: `lookup_order_by_id` and `lookup_order_by_date` to reduce ambiguity."
      ],
      "answer": 0,
      "explanation": "Tool descriptions are the primary mechanism the model uses to understand how to call a tool. Adding format constraints and examples directly to the description gives the model the information it needs at decision time. The system prompt instruction adds token overhead in the system prompt but is more fragile than a tool-specific description. Schema validation adds validation but does not prevent the model from sending malformed inputs in the first place, creating unnecessary error cycles. Splitting the tool addresses a different problem (disambiguation) rather than the format guidance issue.",
      "sources": []
    },
    {
      "id": "architect-foundations-vsouto-2-54",
      "scenario": "Customer Support Resolution Agent",
      "domain": 2,
      "stem": "Your customer support agent has three tools with overlapping names and descriptions: `get_account_info` (\"Get information about the account\"), `fetch_account_details` (\"Fetch account details\"), and `retrieve_customer_record` (\"Retrieve customer information\"). All three call different backend systems with different data. The agent frequently picks the wrong tool. Which approach most effectively resolves the misrouting?",
      "options": [
        "Add a system prompt instruction listing all three tools and specifying exactly when each should be used based on the customer's request type.",
        "Rename each tool after its data source and rewrite its description to say what it returns, which backend it queries, and when to use it.",
        "Consolidate all three tools into one tool with a `source` parameter that specifies which backend to query, defaulting to the billing system.",
        "Keep the current tools but have the agent call all three in parallel for every account question, then merge the responses in post-processing."
      ],
      "answer": 1,
      "explanation": "Ambiguous or overlapping tool names and descriptions cause misrouting. Renaming tools to reflect their distinct backends and writing descriptions that explain what each one returns, where its data comes from, and when to use it are the right fixes. The system prompt instruction may reduce misrouting but does not fix the root problem: the tool descriptions themselves are indistinguishable. Consolidating into one tool collapses three specialized tools into one generic tool with a parameter, which shifts the burden of correct routing back to the model in a less structured way. Calling all three tools and merging is not a viable architecture.",
      "sources": []
    },
    {
      "id": "architect-foundations-vsouto-2-55",
      "scenario": "Customer Support Resolution Agent",
      "domain": 1,
      "stem": "Your customer support agent has a policy: refunds above $500 require manager approval and must not be processed autonomously. Your system prompt states \"Do not process refunds above $500 without manager approval.\" Production logs show this rule is violated in approximately 3% of cases. What is the most effective way to guarantee compliance?",
      "options": [
        "Strengthen the system prompt language: \"You are strictly forbidden from processing refunds above $500 without explicit manager approval under any circumstances.\"",
        "Add 10 few-shot examples in the system prompt, all demonstrating the agent requesting manager approval for high-value refunds over $500.",
        "Add a hook that intercepts outgoing `process_refund` calls, checks the amount, and blocks or redirects to manager approval above $500.",
        "Implement a validation step that runs after `process_refund` completes and automatically reverses any refunds that exceeded the threshold."
      ],
      "answer": 2,
      "explanation": "Business rules that require guaranteed compliance must be enforced programmatically, not through prompt instructions alone. A hook that intercepts `process_refund` calls before execution provides deterministic enforcement regardless of how the model interprets the system prompt. Stronger prompt wording and few-shot examples both improve adherence probabilistically but cannot guarantee zero violations. The post-refund reversal step runs after the action has already been taken, which means the policy violation has already occurred.",
      "sources": []
    },
    {
      "id": "architect-foundations-vsouto-2-56",
      "scenario": "Customer Support Resolution Agent",
      "domain": 2,
      "stem": "Your MCP tools currently return a generic \"Operation failed\" string on any failure. The agent retries timeouts forever and also retries policy violations (like over-limit refunds) that will never succeed. What should the tools return instead?",
      "options": [
        "Structured errors with an errorCategory (transient, validation, business, permission), an isRetryable flag, and a description.",
        "The same uniform \"Operation failed\" message, but logged server-side with a full stack trace and request ID for later debugging.",
        "An empty result set, so the agent treats the failure as \"no data found\" and moves on to its next step without retrying.",
        "An HTTP 500 status code with no body, letting the SDK's built-in retry policy decide whether the call is worth repeating."
      ],
      "answer": 0,
      "explanation": "Uniform error responses prevent the agent from making appropriate recovery decisions. Returning structured metadata — errorCategory, isRetryable, and a clear description — lets the agent distinguish retryable transient failures from non-retryable business/permission errors and avoid wasted retries. Returning an empty result conflates failure with a valid empty result, another anti-pattern.",
      "sources": []
    },
    {
      "id": "architect-foundations-vsouto-2-57",
      "scenario": "Customer Support Resolution Agent",
      "domain": 5,
      "stem": "In long multi-issue support conversations, progressive summarization is condensing exact amounts, dates, and order numbers into vague phrases, and the agent later loses track of them. What's the best mitigation?",
      "options": [
        "Keep amounts, dates, and order numbers in a persistent \"case facts\" block in every prompt, outside the summarized history.",
        "Disable summarization entirely and always send the full raw history so that no detail is ever condensed away.",
        "Instruct the model in the system prompt to \"never forget important numbers\" whenever it summarizes the earlier history.",
        "Lower the summarizer's max_tokens so its summaries stay short and keep only the most important figures."
      ],
      "answer": 0,
      "explanation": "Progressive summarization risks condensing precise numerical values, dates, and expectations into vague summaries. Extracting transactional facts into a persistent case-facts block included in every prompt — kept outside the summarized history — preserves them reliably. Disabling summarization doesn't scale, and prompt pleading is unreliable.",
      "sources": []
    },
    {
      "id": "architect-foundations-vsouto-2-58",
      "scenario": "Customer Support Resolution Agent",
      "domain": 1,
      "stem": "Your customer support agent handles account closure requests. The workflow requires: (1) verify customer identity via `get_customer`, (2) check for active subscriptions via `check_subscriptions`, (3) process closure via `close_account`. Production logs show the agent occasionally calls `close_account` before completing the identity verification step, resulting in unauthorized account closures. A colleague suggests adding a system prompt instruction: \"Always verify identity before closing accounts.\" What is the most effective approach?",
      "options": [
        "The system prompt instruction is sufficient because it explicitly describes the required order, and Claude follows explicit ordering rules.",
        "Add few-shot examples showing the correct three-step sequence alongside the system prompt instruction to reinforce the ordering.",
        "Add a programmatic prerequisite that blocks `close_account` until `get_customer` has returned a verified customer ID.",
        "Add a routing classifier that analyzes the request type and pre-selects the appropriate tools before the agent begins."
      ],
      "answer": 2,
      "explanation": "When a tool ordering requirement has serious consequences (unauthorized account closures), programmatic enforcement provides deterministic guarantees. Prompt instructions have a non-zero failure rate even when explicit. The prompt-only option relies on probabilistic compliance, which the logs already show is insufficient. Adding few-shot examples improves the odds but still does not guarantee compliance. A routing classifier addresses tool selection rather than ordering enforcement.",
      "sources": []
    },
    {
      "id": "architect-foundations-vsouto-2-59",
      "scenario": "Customer Support Resolution Agent",
      "domain": 1,
      "stem": "Your customer support agent integrates with three backend MCP tools: a legacy billing system returning Unix timestamps, an order management system returning ISO 8601 dates, and a subscription service returning numeric status codes (1=active, 2=paused, 3=cancelled). The agent frequently misinterprets these heterogeneous formats when reasoning about customer records. What is the most appropriate architectural fix?",
      "options": [
        "Update each backend system to return a uniform date and status format, coordinating a shared schema change across all three teams first.",
        "Add format conversion instructions to the system prompt explaining how to interpret each tool's timestamp, date, and status-code conventions.",
        "Use `PostToolUse` hooks to normalize timestamps, dates, and status codes from each source into one consistent format before the model sees them.",
        "Add a post-processing step after the agent produces its final response to re-format any dates and status codes that appear in the output."
      ],
      "answer": 2,
      "explanation": "`PostToolUse` hooks are the correct mechanism for intercepting and transforming tool results before the model processes them. This ensures the model always sees normalized data regardless of backend heterogeneity. Changing the backends requires backend changes that may not be feasible and introduces coupling. The system prompt option relies on probabilistic compliance and adds token overhead. Post-processing the final response applies normalization after the model has already reasoned on inconsistent data, which cannot repair any incorrect conclusions already made.",
      "sources": []
    },
    {
      "id": "architect-foundations-vsouto-2-60",
      "scenario": "Customer Support Resolution Agent",
      "domain": 2,
      "stem": "Your MCP tools currently return a generic \"Operation failed\" string for every failure, so the agent retries policy violations (wasting calls) and gives up on transient timeouts (that would have succeeded). What is the best fix?",
      "options": [
        "Return structured errors with an errorCategory (transient/validation/business/permission), isRetryable flag, and description.",
        "Set isError on every failure and have the agent retry all of them a fixed number of times with exponential backoff.",
        "Raise a fatal exception on any failure so the coordinator terminates the workflow immediately and reports the error upstream.",
        "Return an empty successful result for failures so the agent can move on to its next step without wasting retries."
      ],
      "answer": 0,
      "explanation": "Uniform error strings prevent the agent from choosing an appropriate recovery. Returning structured metadata — errorCategory, an isRetryable flag, and a readable description — lets the agent retry transient failures and stop retrying business/validation errors. Blindly retrying everything wastes calls on non-retryable errors; terminating the whole workflow and masking failures as empty successes are both anti-patterns.",
      "sources": []
    }
  ]
};
