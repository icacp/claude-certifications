// Claude Certified Architect – Foundations · Community mix 3
// Source: CertSafari, Zero to Hero, CCA-F Practice, Claude Mock Exams, Preporato, Cred Farmer, Your AI Department, https://www.certsafari.com/anthropic (unofficial practice material)
window.EXAM_DATA = {
  "id": "architect-foundations/community-mix-3",
  "name": "Community mix 3",
  "kind": "mock",
  "title": "Claude Certified Architect – Foundations",
  "subtitle": "Community mix 3 · 60 questions",
  "timeLimitSec": 7200,
  "passScaled": 720,
  "note": "Unofficial CCAR-F practice by CertSafari, Zero to Hero, CCA-F Practice, Claude Mock Exams, Preporato, Cred Farmer, Your AI Department: 60 questions in 120 minutes, like the real exam, weighted by the exam guide's domains. 9 are multiple response: the question says how many answers to select, and it scores only when every pick is right.",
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
    "name": "CertSafari, Zero to Hero, CCA-F Practice, Claude Mock Exams, Preporato, Cred Farmer, Your AI Department",
    "url": "https://www.certsafari.com/anthropic"
  },
  "questions": [
    {
      "id": "architect-foundations-community-mix-3-1",
      "scenario": "",
      "domain": 4,
      "stem": "The support agent resolves billing questions but occasionally invents a refund policy detail that does not exist in the account data returned by `fetch_account`. What's the most effective approach to reduce these fabricated policy claims?",
      "options": [
        "Lower the temperature on every model call to zero so that answers become deterministic and the model stops inventing policy details.",
        "Instruct the agent to answer only from `fetch_account` data and say it must escalate when the data is missing.",
        "Add a second model that fact-checks the first model's policy statements after each reply and rewrites any unsupported claims it finds.",
        "Add few-shot examples of correctly answered refund questions so the model internalizes the real policy wording."
      ],
      "answer": 1,
      "explanation": "Grounding the agent explicitly in tool-returned data and providing an escalation path for gaps prevents the model from filling in missing facts. Naming the authoritative source and the fallback is a prompt-level fix that directly targets fabrication.",
      "sources": []
    },
    {
      "id": "architect-foundations-community-mix-3-2",
      "scenario": "",
      "domain": 5,
      "stem": "Scenario: Nightly multi-repository audit. A security team runs a nightly audit across 40 repositories. A coordinator spawns one scanner subagent per repository. Each scanner has `Read`, `Grep` and `Glob` plus a dependency-check tool. The coordinator merges the findings into one report for the morning stand-up and opens tickets for new critical issues.\n\nLast night the audit crashed at repository 27. The rerun started again from repository 1 and opened duplicate tickets for findings already reported. Which TWO changes fix this? (Select TWO)",
      "options": [
        "Checkpoint progress to a manifest (repositories done, pending, results so far) and resume from it after a crash",
        "Give the scanners larger context windows, so that they remember everything that happened in the previous night's run",
        "Run the audit weekly instead of nightly",
        "Make ticket creation idempotent, keyed by repository and finding id, so a replay can't create duplicates",
        "Ask the coordinator at startup which repositories it had already finished before the crash last night"
      ],
      "answer": [
        0,
        3
      ],
      "explanation": "A manifest (A) lets the restarted coordinator continue from repository 27, and idempotent side effects (D) make any replayed step harmless; together they turn a crash into a delay. Context windows (B) don't survive a process crash, and the coordinator has no memory of the previous run to ask about (E), because the API is stateless. Running less often (C) leaves the failure in place.",
      "sources": []
    },
    {
      "id": "architect-foundations-community-mix-3-3",
      "scenario": "",
      "domain": 3,
      "stem": "A team requires that Claude never ends its work while the test suite is failing. Which hook enforces this?",
      "options": [
        "A `SessionEnd` hook that runs the test suite and prints any failures to stderr as the session is closing",
        "A `Stop` hook that runs the tests and, when any fail, exits with code 2 and prints them to stderr",
        "A `PostToolUse` hook that runs the whole test suite after every file that Claude reads",
        "A `UserPromptSubmit` hook that runs the tests before each prompt reaches Claude"
      ],
      "answer": 1,
      "explanation": "Exit code 2 from a `Stop` hook prevents Claude from stopping and feeds the stderr text back, so Claude keeps working on the failures (B). `SessionEnd` (A) fires as the session closes and can't block anything. D tests before the work happens. C runs constantly at the wrong moment and can't stop Claude from finishing.",
      "sources": []
    },
    {
      "id": "architect-foundations-community-mix-3-4",
      "scenario": "",
      "domain": 5,
      "stem": "A knowledge-base Q&A agent receives 40 retrieved passages per question. The passage with the answer usually lands near the middle, and answers often miss it. Which TWO changes address this? (Select TWO)",
      "options": [
        "Retrieve 80 passages instead of 40, so the answer is never left out",
        "Re-rank the passages and pass only the most relevant few",
        "Raise the effort level so the model reads each passage more carefully",
        "Put the passages first and the question and instructions at the end",
        "Switch to a model with a larger context window for the passages"
      ],
      "answer": [
        1,
        3
      ],
      "explanation": "Attention is weakest in the middle of long contexts, so the fixes shrink the middle and move what matters to the edges: fewer, better passages (B), and long material first with the question last, which Anthropic's long-context guidance recommends (D). A bigger window (E) and more passages (A) make the middle longer. More effort (C) changes how much the model reasons and does nothing about where the answer sits.",
      "sources": []
    },
    {
      "id": "architect-foundations-community-mix-3-5",
      "scenario": "",
      "domain": 3,
      "stem": "A hook that blocks a tool call should communicate the reason. Why?",
      "options": [
        "So the block is written into the transcript for the developer to review later on",
        "So the hook's exit code can be mapped to the right billing category",
        "So the model can override the block when the reason does not apply",
        "So the model can adjust its plan instead of retrying the same blocked action"
      ],
      "answer": 3,
      "explanation": "Feedback from a blocked call lets the model take a different path. Logging is a side benefit, not the point; a hook's reason is information for the model, not a mechanism to override the block.",
      "sources": []
    },
    {
      "id": "architect-foundations-community-mix-3-6",
      "scenario": "",
      "domain": 4,
      "stem": "After temporarily disabling a high false-positive \"performance suggestions\" category and rewriting its criteria with specific, checkable rules, an architect must decide when it is safe to re-enable the category for the whole team. What is the most appropriate validation step before re-enabling it broadly?",
      "options": [
        "Have two reviewers read the rewritten criteria alongside the category's earlier false-positive findings, and re-enable the category once each new rule looks specific and checkable enough to apply consistently.",
        "Re-enable the category for the engineer who reported the false positives and collect their feedback on the findings over the next two sprints, before extending it to the rest of the engineering team.",
        "Run the rewritten prompt against a held-out set of past pull requests with known findings, and measure its false-positive rate against the team's acceptable threshold before re-enabling the category.",
        "Re-enable the category for the whole team now and track how often developers dismiss its findings over the next few weeks, turning it off again if the false-positive rate rises above the acceptable level."
      ],
      "answer": 2,
      "explanation": "A. Incorrect. Reading the rewritten criteria shows that they are worded precisely, but not how the model behaves when it applies them to real code. Rules that look checkable can still produce false positives, so a wording review gives no measured false-positive rate to base the re-enabling decision on.\n\nB. Incorrect. This turns the category back on for a live user before any evidence exists that the rewrite works. One engineer's impressions over a couple of sprints are subjective and cover a narrow slice of the team's code. They give no measured false-positive rate, so the decision to extend it still rests on opinion.\n\nC. Correct. Running the rewritten prompt on held-out historical pull requests with known findings measures the false-positive rate directly, without exposing developers to noisy output. Comparing that rate with the acceptable threshold gives objective evidence that the rewrite worked, before the category is re-enabled for the team.\n\nD. Incorrect. Re-enabling for the whole team first and watching dismissals afterwards makes developers the test set. If the rewrite did not fix the precision problem, they see the same noise that led to disabling the category, which erodes trust further. The check has to happen before re-enabling, using historic data.",
      "sources": []
    },
    {
      "id": "architect-foundations-community-mix-3-7",
      "scenario": "",
      "domain": 5,
      "stem": "Your billing agent's policy covers installment plans and late fees but says nothing about hardship waivers. When patients ask for a waiver, the agent grants or refuses one on its own, and two refusals became complaints. What should you change, given that billing staff have limited capacity?",
      "options": [
        "Send every conversation that mentions any payment difficulty to billing staff.",
        "Tell the agent to decide waivers by applying the closest rule in the late-fee policy.",
        "Escalate requests the policy does not cover, using explicit criteria.",
        "Escalate any conversation in which the patient's messages read as frustrated or upset."
      ],
      "answer": 2,
      "explanation": "Escalate when the policy is silent.\n\nThe guide lists policy gaps and exceptions, not just complex cases, as escalation triggers, including requests on which policy is ambiguous or silent. Its skill for calibration is explicit escalation criteria with few-shot examples in the system prompt. Routing every payment conversation overwhelms limited staff, deciding by analogy is the improvisation causing complaints, and sentiment is an unreliable proxy for whether a case needs a human.\n\nA. This escalates many requests the agent can resolve under its policy, which overwhelms limited staff without targeting the waiver gap.\n\nB. Deciding by analogy is still the agent making a call the policy never gave it, the behavior that produced the complaints.\n\nC. Explicit criteria in the system prompt, ideally with few-shot examples, teach the agent to escalate exactly the requests the policy does not cover, such as hardship waivers.\n\nD. The guide calls sentiment an unreliable proxy for case complexity. A calm waiver request would still be decided by the agent.",
      "sources": [
        "guide:ccar-f"
      ]
    },
    {
      "id": "architect-foundations-community-mix-3-8",
      "scenario": "",
      "domain": 4,
      "stem": "Your service extracts bills of lading, customs declarations and delivery notes. The model identifies the type from the page. Forced tool use returns a 400 error, and on auto some replies are prose. Which approach gives each completed extraction the right record shape?",
      "options": [
        "Request each reply through structured outputs, with one schema that accepts any of the three records.",
        "Set tool_choice to any, keeping the three tool schemas and letting the model choose the one that fits.",
        "Keep auto with strict tools, and add a system prompt line that every reply must call one of the tools.",
        "Keep auto and store a prose reply after one retry if the service still receives no tool call."
      ],
      "answer": 0,
      "explanation": "One output schema that accepts each record type.\n\nStructured outputs can describe the three record variants in one schema. A completed extraction then carries a record of the right shape. Check the stop reason before saving it, since refusals and replies cut short by a token limit can fall outside the schema. Strict tools constrain arguments only when called. Prompting or retrying leaves the model free to respond in prose.\n\nA. Correct. The output schema can describe all three kinds of record, so each completed extraction uses the shape for the document it identified.\n\nB. With several schemas and an unknown type, any is the guide's setting, but this model rejects any with a 400 error and the service gets no reply.\n\nC. Strict tools keep the inputs of a call valid, and a prompt line lowers the prose rate, but neither makes auto call a tool on every reply.\n\nD. A retry can return prose again. Storing that reply would leave the service without a record that matches the schema.",
      "sources": [
        "https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools",
        "https://platform.claude.com/docs/en/build-with-claude/structured-outputs"
      ]
    },
    {
      "id": "architect-foundations-community-mix-3-9",
      "scenario": "",
      "domain": 2,
      "stem": "When users ask to change their email address, Claude often calls `get_customer` instead of `update_customer`, then tells the user the change is done. Both tools exist. What is the first fix?",
      "options": [
        "Add a system-prompt line telling Claude to use `update_customer` whenever a user asks for an update",
        "Rewrite both descriptions: what each does, when to use it, when to use the other, with `get_customer` read-only",
        "Rename `get_customer` to `fetch_customer`, so that its name no longer sounds like it could change a customer record",
        "Remove `get_customer` from the agent, so that `update_customer` is the only customer tool left"
      ],
      "answer": 1,
      "explanation": "Claude selects tools mainly from their descriptions, so overlapping or vague descriptions are the first thing to fix (B), and the boundary statements ('to change a record, use `update_customer`') are what resolve this confusion. A rename (C) changes little while the descriptions stay vague. A system-prompt patch (A) is weaker than fixing the routing signal itself. Removing the read tool (D) breaks every legitimate lookup.",
      "sources": []
    },
    {
      "id": "architect-foundations-community-mix-3-10",
      "scenario": "",
      "domain": 1,
      "stem": "An internal chore assistant calls `list_stale_branches` once, receives the result, and then the run simply ends with the branches never deleted. Reviewing the harness, you see it makes a single API call, executes whatever tool the model requested, and exits. Which two changes turn this into a working agentic loop? Select TWO.",
      "options": [
        "Raise `max_tokens` so the model can finish the whole cleanup in its first response.",
        "After executing the requested tool, append the result to the conversation and call the model again.",
        "Ask the model to list every tool call it will need up front so the harness can run them in one pass.",
        "Keep iterating until the API returns a `stop_reason` of `end_turn`."
      ],
      "answer": [
        1,
        3
      ],
      "explanation": "An agentic loop alternates model calls and tool executions: each `tool_result` is appended to the history and sent back so the model can decide its next action from what the tool returned. The loop keeps cycling while the model requests tools and terminates when `stop_reason` comes back as `end_turn`, the model's explicit signal that the task is complete.",
      "sources": []
    },
    {
      "id": "architect-foundations-community-mix-3-11",
      "scenario": "",
      "domain": 3,
      "stem": "A product architect wants Claude Code to build a real-time collaborative document editor, a domain the architect has not built in before. Before any implementation starts, the architect wants to surface cache invalidation strategy, conflict resolution approach, and failure handling considerations that might not be obvious up front. What technique should the architect use?",
      "options": [
        "Give Claude a brief description of the feature and have it interview the architect with the AskUserQuestion tool about technical approach, edge cases and design tradeoffs, then write up the spec from the answers.",
        "Draft the full written specification yourself after researching how collaborative editors work, covering each design decision you can identify, then give it to Claude as a fixed set of instructions to implement.",
        "Have Claude build a minimal working collaborative editor first, then use the bugs and edge cases found in manual testing to decide the caching, conflict and failure design, revising the code as issues appear.",
        "Pick a mature, well-regarded open-source collaborative editor and have Claude replicate its architecture, then review the copied caching, conflict and failure patterns to decide which of them fit this product."
      ],
      "answer": 0,
      "explanation": "A. Correct. Letting Claude interview the architect before a spec exists draws out technical choices, edge cases and tradeoffs the architect would not think to raise in an unfamiliar domain. Cache invalidation, conflict resolution and failure handling come up as questions while nothing has been built yet, and the answers feed the spec.\n\nB. Incorrect. The architect has never built in this domain, so a self-written spec can only cover the decisions the architect already knows to look for. The gaps are the considerations that are not obvious up front, and fixing the spec as final instructions leaves no step where Claude probes for them. Research helps but does not replace a back-and-forth that exposes blind spots.\n\nC. Incorrect. The architect wants these considerations surfaced before any implementation starts, and this plan builds the editor first. Testing a minimal build finds only the problems that happen to show up in manual use, and design issues such as conflict resolution or cache invalidation then come out as rework instead of upfront decisions.\n\nD. Incorrect. Replicating another project's architecture starts implementation before the architect's own requirements have been examined. The copied caching, conflict and failure patterns were chosen for that project's constraints, so reviewing them does not draw out what matters for this product. Nothing in the process asks the architect about their own scenario.",
      "sources": []
    },
    {
      "id": "architect-foundations-community-mix-3-12",
      "scenario": "",
      "domain": 1,
      "stem": "After the first tool call, every follow-up request in your agent loop fails with a 400 error. Here is how the loop builds the next request. What is wrong?\n\n```python\nresponse = client.messages.create(model=MODEL, max_tokens=1024,\n                                  tools=tools, messages=messages)\nif response.stop_reason == \"tool_use\":\n    call = next(b for b in response.content if b.type == \"tool_use\")\n    result = run_tool(call.name, call.input)\n    messages.append({\"role\": \"user\", \"content\": [{\n        \"type\": \"tool_result\",\n        \"tool_use_id\": call.id,\n        \"content\": result,\n    }]})\n```",
      "options": [
        "The loop should set `tool_choice` to `any` after the first call, so the model keeps using tools",
        "The assistant turn with the `tool_use` block is never appended, so the `tool_result` has no matching call",
        "`tool_result` blocks belong in the system prompt, where the model reads them before it reads any of the messages",
        "`max_tokens` is too low for a tool loop, so the second request runs out of room for its result"
      ],
      "answer": 1,
      "explanation": "The API is stateless, so each request must carry the whole exchange: the assistant message with the `tool_use` block comes first, then the user message with the matching `tool_result` (B). Without it, the `tool_use_id` points at nothing. C misplaces tool results, which go in a user turn. D and A change settings that have nothing to do with a malformed history.",
      "sources": []
    },
    {
      "id": "architect-foundations-community-mix-3-13",
      "scenario": "",
      "domain": 2,
      "stem": "An architect is rolling out a GitHub MCP server for the whole engineering team. Every teammate has their own GitHub personal access token, and the config must be checked into the repo without ever committing a real secret. How should the architect configure this?",
      "options": [
        "Add the server with project scope in .mcp.json, and set the header to `Authorization: Bearer ${GITHUB_TOKEN}`, with each teammate defining that variable in their shell environment",
        "Add the server with user scope in ~/.claude.json, and set the header to `Authorization: Bearer <token>`, with each teammate filling in their own token on their machine",
        "Add the server with local scope, and set the header to `Authorization: Bearer <token>` in .mcp.json, with each teammate replacing the placeholder with their own token",
        "Add the server with project scope in .mcp.json, and add that file to .gitignore, with each teammate keeping their own token in the header of their local copy"
      ],
      "answer": 0,
      "explanation": "A. Correct. Project scope writes the server to .mcp.json, which is committed and shared with the team. Claude Code expands ${GITHUB_TOKEN} from the environment of whoever connects, so each teammate's own token is used and no secret appears in the file.\n\nB. User scope stores the server in ~/.claude.json, a per-user file on one machine. Nothing is added to the repository, so the team does not receive a checked-in configuration, which the scenario requires.\n\nC. Local scope is private to one user in one project and does not write to .mcp.json, so the checked-in file would not hold the server. Having teammates edit a tracked .mcp.json to insert real tokens also risks committing a secret.\n\nD. Ignoring .mcp.json keeps it out of version control, so the server definition is never shared through the repo. Teammates would have to build their own copies, which fails the requirement for a checked-in team configuration.",
      "sources": []
    },
    {
      "id": "architect-foundations-community-mix-3-14",
      "scenario": "",
      "domain": 2,
      "stem": "Your support agent's search_tickets returns a numbered list, and update_ticket takes a number from the latest search. A customer with two tickets hears both statuses before any change, so the agent searches for both first. Twice it changed the wrong ticket, and both times the two tickets shared a subject line. What should you change?",
      "options": [
        "Have the agent call search_tickets for both tickets in parallel in one turn, then call update_ticket on each from those results.",
        "Have update_ticket show the matched ticket's subject line first, and apply the change only after the agent confirms that subject.",
        "Have search_tickets return each ticket's own ID, and have update_ticket take that ID instead of a number.",
        "Have the agent finish the first ticket's update before it calls search_tickets to look up the second ticket."
      ],
      "answer": 2,
      "explanation": "Return stable IDs, not list positions.\n\nA number from the latest search is an opaque reference that changes meaning with every new search, so the second search repoints the agent's next update. Anthropic's tool guidance is to return semantic, stable identifiers rather than opaque internal references. With each ticket's ID in the results and update_ticket taking that ID, the update reaches the ticket the agent meant, whatever it searched in between. Parallel searches still leave two numbered lists, a subject check cannot tell two tickets with the same subject apart, and the customer needs both statuses before the first update.\n\nA. Parallel calls suit independent lookups and cut latency. Two searches still produce two numbered lists, and update_ticket cannot tell which list a number came from.\n\nB. A subject check fits tickets that differ by subject. Both mix-ups here were between tickets with the same subject line, so the check would pass the wrong ticket.\n\nC. Correct. A ticket's own ID means the same ticket in every search, so an update made after another search still reaches the right one.\n\nD. Finishing one update before the next search fits work done one ticket at a time. Here the customer hears both statuses before any change, so both searches must come first.",
      "sources": [
        "https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools"
      ]
    },
    {
      "id": "architect-foundations-community-mix-3-15",
      "scenario": "",
      "domain": 1,
      "stem": "A reviewer is designing an agentic code review for a pull request that touches 40 files across a monorepo. Reviewers have noticed that when a single pass tries to hold all 40 files in context at once, subtle cross-file issues are missed and comments become generic. What restructuring addresses this attention dilution problem?",
      "options": [
        "Review each file in its own pass for local issues, then run a second pass over those findings to check how the files interact",
        "Move the review to a model with a larger context window, so the full diff is read in one sitting without being truncated",
        "Keep one pass over the diff, but have the model rank the files by risk first, then spend its review effort on the highest-risk ones",
        "Run one pass over the diff several times with the file order shuffled each time, then keep the comments that recur across runs"
      ],
      "answer": 0,
      "explanation": "A. Correct. Focused per-file passes keep each review small enough to stay specific, and a second pass over the findings catches interactions between files that a per-file review cannot see. This matches the recommended pattern for large pull requests.\n\nB. The reviewer already puts the whole diff into a single pass, and the problem is that attention is spread thinly across 40 files. A larger context window only lets more content fit. It does not make the model attend to each file more carefully, so generic comments and missed cross-file issues remain.\n\nC. Ranking files by risk inside one pass still keeps all 40 files in context, so attention stays diluted. It also directs less effort to the lower-ranked files, where subtle cross-file issues can still be hiding, so the missed issues are not recovered.\n\nD. Each shuffled run still holds the entire diff in a single pass, so attention is diluted in every run. Reordering only changes which files happen to get more attention each time. Keeping the comments that recur favours the obvious issues and drops the subtle cross-file ones that surface inconsistently.",
      "sources": []
    },
    {
      "id": "architect-foundations-community-mix-3-16",
      "scenario": "",
      "domain": 2,
      "stem": "Every developer on a team should get the same internal MCP server in Claude Code, and the server needs an API token. Which TWO choices are correct? (Select TWO)",
      "options": [
        "Put the token in `CLAUDE.md` so Claude can pass it to the server",
        "Paste the raw token into `.mcp.json`, so that setup is a single step for every developer on the team",
        "Define the server in the project's `.mcp.json` and commit it to the repository",
        "Reference the token as `${INTERNAL_API_TOKEN}` in `.mcp.json`, set by each developer in their environment",
        "Have each developer add the server with local scope by following a wiki page"
      ],
      "answer": [
        2,
        3
      ],
      "explanation": "Project scope (C) is the configuration that reaches the whole team through version control, and environment variable expansion (D) keeps the secret out of the repository. B commits a credential. E relies on every developer repeating a manual step, and local scope never propagates. A puts a secret into the model's context, where it can leak through outputs or logs.",
      "sources": []
    },
    {
      "id": "architect-foundations-community-mix-3-17",
      "scenario": "",
      "domain": 4,
      "stem": "Your CI review bot posts findings under the instruction \"be conservative and only report issues that really matter.\" Developers now dismiss nearly everything it posts, largely because its dependency-vulnerability category is wrong about 60% of the time. Which two changes should you make? Select TWO.",
      "options": [
        "Add a sentence to the instruction telling the bot to report only the findings it is at least 90% confident about internally.",
        "Replace the vague instruction with explicit criteria defining which specific conditions to report and which to skip.",
        "Lower the sampling temperature on the review requests so the bot's flagging decisions become more repeatable across runs.",
        "Have the bot state each finding twice in different words and post only findings that survive both phrasings.",
        "Temporarily disable the dependency-vulnerability category while its criteria are rewritten."
      ],
      "answer": [
        1,
        4
      ],
      "explanation": "Vague guidance like \"really matter\" leaves the reporting bar to the model's subjective judgment, so replacing it with explicit report-versus-skip criteria gives every flag a checkable definition. Meanwhile, one category producing 60% false positives erodes trust in every category, so taking it offline until its criteria are reworked lets the trustworthy categories regain credibility.",
      "sources": []
    },
    {
      "id": "architect-foundations-community-mix-3-18",
      "scenario": "",
      "domain": 5,
      "stem": "A customer opens a support chat saying \"I'd like to speak to a human please. I've been dealing with this billing issue for three weeks and I'm frustrated.\" The agent has already identified this as a standard billing adjustment that it can resolve in 2 steps using its available tools. Your agent responds by saying \"I can help with that right away, let me pull up your account.\" and proceeds to investigate. The customer repeats their request for a human. What is wrong with this behavior and what should be corrected?",
      "options": [
        "The agent should honor the customer's explicit request for a human agent immediately, without attempting investigation first.",
        "The agent should detect negative sentiment and escalate once a frustration score computed from the messages exceeds a defined threshold.",
        "The agent should complete its investigation, present the proposed solution, and escalate only if the customer still insists afterward.",
        "The agent should apologize for the wait, then proceed with automated resolution since the case is within its capability."
      ],
      "answer": 0,
      "explanation": "When a customer explicitly requests a human agent, that request must be honored immediately regardless of whether the agent believes it can resolve the issue. Proceeding with investigation after a clear escalation request violates the design principle documented in Task 5.2. The sentiment-threshold option introduces sentiment scoring as a proxy, but the customer has already expressed an explicit preference. Sentiment analysis is irrelevant here. Finishing the investigation first delays honoring the request while investigation proceeds, which further frustrates the customer. Proceeding with automated resolution is the agent's current incorrect behavior: capability is not the deciding factor when a customer has made an explicit request.",
      "sources": []
    },
    {
      "id": "architect-foundations-community-mix-3-19",
      "scenario": "",
      "domain": 1,
      "stem": "An architect is building a client-side agent loop against the Messages API for a data-cleanup task. The first response has stop_reason set to \"tool_use\" and contains a tool_use block requesting a file-listing tool. What should the loop do next to correctly continue the agentic execution?",
      "options": [
        "Run the tool, add its output as a tool_result block with the matching tool_use_id in a user message, and resend the history with the tool_use turn",
        "Run the tool, add its output as a tool_result block with the matching tool_use_id in an assistant message, and resend the history without the tool_use turn",
        "Run the tool, add its output as a plain text block naming the tool_use_id in a user message, and resend the history without the tool_use turn",
        "Run the tool, add its output as a plain text block naming the tool_use_id in an assistant message, and resend the history with the tool_use turn"
      ],
      "answer": 0,
      "explanation": "A. Correct. The client runs the requested tool, returns the output in a user message as a tool_result block carrying the tool_use_id of the request, and resends the history including Claude's tool_use turn. This is how the loop continues.\n\nB. Incorrect. A tool_result block belongs in a user message, not an assistant message. Removing Claude's tool_use turn also leaves the result with no matching tool call, so the request is invalid.\n\nC. Incorrect. Naming the tool_use_id inside plain text does not link the output to the call. The result has to come back as a tool_result block, and the history needs Claude's tool_use turn so the model can see what it requested.\n\nD. Incorrect. After an assistant turn containing a tool_use block, the next message must be a user message whose content answers it with a tool_result block. Plain text in an assistant message does not return the output to Claude.",
      "sources": []
    },
    {
      "id": "architect-foundations-community-mix-3-20",
      "scenario": "",
      "domain": 4,
      "stem": "An automated code reviewer flags many instances of a pattern (a broad except clause) as issues, but a large fraction of those flags are on lines where the pattern is intentional and acceptable, such as top-level error boundaries that log and re-raise. Reviewers are starting to ignore the tool's output because of the false-positive rate. What change would most directly reduce false positives while still catching genuine issues?",
      "options": [
        "Add to the reviewer prompt a flagged and a permitted use of the pattern, each labeled with its verdict",
        "Disable the broad except check for the files that produced the most flags, and keep it active elsewhere",
        "Instruct the reviewer to flag the pattern only in files where it appears more than three times in total",
        "Raise the confidence cutoff so the reviewer reports only its single highest-confidence finding in each file"
      ],
      "answer": 0,
      "explanation": "A. Labeled examples of a problematic use and a permitted use show the reviewer where the line falls, for instance between a top-level boundary that logs and re-raises and a handler that swallows errors. The check stays on for every file, so false flags drop while real problems are still reported.\n\nB. Turning the check off in the noisiest files only hides the symptom. Genuine swallowed errors in those files are no longer caught, and the intentional boundaries in the remaining files are still flagged, so the false-positive rate barely changes.\n\nC. How often the pattern occurs in a file does not show whether a given use is intentional. A single swallowed exception would go unreported, while a file with several legitimate error boundaries would still be flagged. The reviewer still has no way to tell acceptable uses from problematic ones.\n\nD. Raising the cutoff and keeping one finding per file hides real issues beyond the first. The surviving finding is not more likely to be a genuine problem, because an intentional error boundary can score just as high. This caps output volume without teaching the reviewer to separate acceptable uses from problematic ones.",
      "sources": []
    },
    {
      "id": "architect-foundations-community-mix-3-21",
      "scenario": "",
      "domain": 5,
      "stem": "A prompt includes the full history of a two-hour support chat. Most of it is resolved. What should you do?",
      "options": [
        "Summarize the resolved parts and keep the open issue verbatim",
        "Keep the last twenty messages and drop everything before them",
        "Drop the history and restate the open issue in a fresh prompt",
        "Keep the full history, since the model may need context from resolved issues"
      ],
      "answer": 0,
      "explanation": "Summarize the settled, keep the live. Keeping everything wastes the window on closed threads; a fixed tail of twenty messages may cut through the middle of the open issue.",
      "sources": []
    },
    {
      "id": "architect-foundations-community-mix-3-22",
      "scenario": "",
      "domain": 1,
      "stem": "Scenario: Retail support coordinator. A retailer's support system uses a coordinator agent that receives each customer conversation and delegates to three subagents: an order-lookup agent with read-only order tools, a refund agent that can issue refunds, and a policy agent that searches the returns-policy knowledge base. Company policy: refunds above $250 need a human's approval, and customers can come back to an open conversation within 7 days.\n\nThe refund agent needs the order total, the purchase date and the customer's stated reason to decide eligibility. What should the coordinator include when it delegates the task?",
      "options": [
        "An instruction for the refund agent to ask the customer to repeat the details of the order",
        "The full raw transcript plus every earlier tool output, so that the refund agent misses nothing at all in its decision",
        "The specific facts it needs, written into the delegation prompt: order id, total, purchase date, stated reason",
        "Nothing extra, because subagents can read the coordinator's conversation history directly"
      ],
      "answer": 2,
      "explanation": "Subagents in a hub-and-spoke design start with their own context window and see only what the coordinator passes to them, so C is the working design: the minimum necessary context, stated explicitly. D assumes an inheritance that doesn't exist. B spends tokens and attention on material the decision doesn't need, which is where lost-in-the-middle errors start. A makes the customer pay for a gap the coordinator could close with facts it already has.",
      "sources": []
    },
    {
      "id": "architect-foundations-community-mix-3-23",
      "scenario": "",
      "domain": 5,
      "stem": "Scenario: Retail support coordinator. A retailer's support system uses a coordinator agent that receives each customer conversation and delegates to three subagents: an order-lookup agent with read-only order tools, a refund agent that can issue refunds, and a policy agent that searches the returns-policy knowledge base. Company policy: refunds above $250 need a human's approval, and customers can come back to an open conversation within 7 days.\n\nWhich TWO events should trigger a handoff to a human agent? (Select TWO)",
      "options": [
        "Answering the customer's question takes three tool calls",
        "The customer asks to speak to a person",
        "The model reports a confidence score of 0.62 on its eligibility decision",
        "The customer writes in capital letters and says they are furious about a covered $90 refund",
        "The customer requests a $400 refund for an order the policy covers"
      ],
      "answer": [
        1,
        4
      ],
      "explanation": "An explicit request for a human (B) is a standing escalation trigger, and the $400 refund (E) crosses the $250 approval threshold, which makes the handoff mandatory under policy. Sentiment alone (D) is no trigger when the request sits inside clear policy; the agent can resolve it while acknowledging the frustration. Self-reported confidence (C) is poorly calibrated and makes an unreliable trigger. Task complexity (A) is the agent's job.",
      "sources": []
    },
    {
      "id": "architect-foundations-community-mix-3-24",
      "scenario": "",
      "domain": 2,
      "stem": "An onboarding agent walks a new user through account setup and needs to call create_profile immediately as the very first action of the conversation, before considering any other tool such as send_welcome_email or assign_default_settings. After that first call, the agent must be free either to call one of the remaining tools or to reply to the user in plain text, depending on what the user says. What is the best way to configure this?",
      "options": [
        "Use tool_choice: {\"type\": \"tool\", \"name\": \"create_profile\"} for the first turn only, then switch to tool_choice: {\"type\": \"auto\"} for subsequent turns",
        "Use tool_choice: {\"type\": \"any\"} for the entire conversation so the model is always forced to pick from create_profile, send_welcome_email, and assign_default_settings",
        "Order create_profile first in the tools array and leave tool_choice at {\"type\": \"auto\"} for the whole conversation",
        "Use tool_choice: {\"type\": \"none\"} for the first turn so the model cannot call any tool, then switch to {\"type\": \"auto\"} afterward"
      ],
      "answer": 0,
      "explanation": "A. Correct. Naming the tool in tool_choice forces that specific tool, so create_profile is guaranteed to run as the opening action. Switching to auto afterward is what the later turns need: auto lets Claude decide whether to call any provided tool or not, so the agent can invoke a remaining tool when the user's reply calls for one and answer in plain text when it does not.\n\nB. Incorrect. The any setting requires the model to use one of the provided tools without forcing a particular one, so it never guarantees that create_profile runs first. It also prefills a tool call on every turn, so the agent could never respond to the user in plain text.\n\nC. Incorrect. Position in the tools array is not a documented mechanism for controlling which tool is called first. Under auto the model decides whether to call a tool at all and which one, so create_profile is not guaranteed to be the opening action.\n\nD. Incorrect. The none setting prevents Claude from using any tools, so blocking tool calls on the first turn also blocks create_profile, the very action that is required to happen first.",
      "sources": []
    },
    {
      "id": "architect-foundations-community-mix-3-25",
      "scenario": "",
      "domain": 4,
      "stem": "What is the purpose of asking the model to plan before it writes a long document?",
      "options": [
        "Faster generation, since the model writes prose more quickly from an outline",
        "A structure to check and steer before tokens are spent on prose",
        "A longer output, since the plan and the document are both returned",
        "Fewer examples needed, since the plan takes the place of a sample document"
      ],
      "answer": 1,
      "explanation": "Plan first, then write against the plan. The gain is steerability, not speed.",
      "sources": []
    },
    {
      "id": "architect-foundations-community-mix-3-26",
      "scenario": "",
      "domain": 5,
      "stem": "An architect is choosing between Claude's citations feature and having subagents manually append plain-text bibliographies to their outputs, for a multi-source synthesis pipeline that must let end users click through to the exact passage supporting each generated statement. Which factor most favors using the citations feature?",
      "options": [
        "Citations tie individual claims in the output to character or page ranges in the supplied documents, so readers can open the quoted source text",
        "Citations let the model retrieve relevant passages from the source set itself, so subagents can skip reading the documents before synthesis",
        "Citations compare figures across the cited sources and reconcile conflicting statistics, so the final answer states one consistent value",
        "Citations record the publication date of each cited source beside the statement, so the pipeline needs no separate date-tracking step"
      ],
      "answer": 0,
      "explanation": "A. Correct. The citations feature returns the exact quoted text and its location (character, page or block range) in the supplied documents for individual claims. That gives users a verifiable, passage-level link, which a general list of sources cannot give.\n\nB. Citations only reference documents that are already supplied in the request; they do not search the source set. Subagents must still read and process the documents, so this offers no benefit for passage-level traceability.\n\nC. Citations attribute claims to source passages and do not compare or reconcile figures between sources. Conflicting statistics must still be resolved by the pipeline's own logic, and this does nothing to let users click through to supporting passages.\n\nD. Citations return the quoted text and its location in the document, not publication dates. Dates must still be captured separately, and date metadata would not provide the passage-level link users need.",
      "sources": []
    },
    {
      "id": "architect-foundations-community-mix-3-27",
      "scenario": "",
      "domain": 5,
      "stem": "A developer keeps pasting the same 400-token explanation of the project's folder layout and naming rules into every Claude Code session before asking for changes. What's the most maintainable way to make this guidance persistent?",
      "options": [
        "Move the layout and naming rules into the project's `CLAUDE.md` file.",
        "Add the rules to `~/.claude/CLAUDE.md`, which loads automatically at session start.",
        "Create a custom slash command that inserts the 400-token explanation on demand.",
        "Have Claude infer the layout from the directory tree at the start of each session."
      ],
      "answer": 0,
      "explanation": "Project-level `CLAUDE.md` is loaded automatically into context at session start, so durable conventions belong there rather than in repeated manual pastes. This removes the per-session token re-entry and keeps the guidance versioned with the repository. It is the intended mechanism for persistent project context in Claude Code.",
      "sources": []
    },
    {
      "id": "architect-foundations-community-mix-3-28",
      "scenario": "",
      "domain": 3,
      "stem": "A developer keeps re-typing the same instructions about the project's import ordering, preferred test runner, and the fact that the API client lives in `src/lib/api/`. These facts apply to every session in the repo. What's the most effective way to make Claude Code apply them automatically?",
      "options": [
        "Record the conventions in the repo's `CLAUDE.md` so they load into context for every session.",
        "Create a path-scoped rule under `.claude/rules/` targeting `src/lib/api/` so the notes load when relevant.",
        "Encode each convention as a separate slash command under `.claude/commands/` and invoke them in sequence before coding.",
        "Add the conventions to `~/.claude/CLAUDE.md` so they persist automatically without touching the repository."
      ],
      "answer": 0,
      "explanation": "`CLAUDE.md` is loaded into context automatically at session start, making it the canonical place for stable, repo-wide conventions. Centralizing the facts there removes repetitive re-typing and keeps every session consistent.",
      "sources": []
    },
    {
      "id": "architect-foundations-community-mix-3-29",
      "scenario": "",
      "domain": 5,
      "stem": "How should an architect decide the context budget for a step in a workflow?",
      "options": [
        "From what the step must read and produce, leaving headroom for tool results and reasoning",
        "Split the total window evenly across the steps in the workflow",
        "Reuse the budget from the last project that used the same model",
        "Use the model's maximum on every step so no step runs out of room"
      ],
      "answer": 0,
      "explanation": "Budget from the step's real needs, with headroom. An even split starves the heavy steps and pads the light ones; the maximum on every step invites bloat and cost.",
      "sources": []
    },
    {
      "id": "architect-foundations-community-mix-3-30",
      "scenario": "",
      "domain": 2,
      "stem": "A coordinator dispatches the same document-indexing task to three subagents in parallel, each covering a different folder. Subagent 1 finishes cleanly. Subagent 2 hits a permission error on one file it cannot resolve locally and reports partial results plus that failure. Subagent 3's process crashes with no output at all. How should the coordinator's downstream handling differ between subagent 2 and subagent 3?",
      "options": [
        "For subagent 2, keep its partial results in the index and follow up on the one file it reported as blocked by a permission error; for subagent 3, queue the whole folder for a fresh indexing run and treat none of its files as confirmed indexed.",
        "For subagent 2, discard its partial results and error report, then queue the whole folder for a fresh indexing run from the start; for subagent 3, queue the whole folder for a fresh indexing run and treat none of its files as confirmed indexed.",
        "For subagent 2, keep its partial results and retry only the file that hit the permission error; for subagent 3, retry the files most likely to have hit the same permission error, using the earlier failure as the working diagnosis for the crash.",
        "For subagent 2, merge the partial results into the index and mark the folder done, logging the permission error as a non-blocking warning; for subagent 3, mark the folder done as well, treating the absence of reported file errors as a clean run."
      ],
      "answer": 0,
      "explanation": "A. Correct. Subagent 2 returned usable partial results and named the exact file that failed, so the coordinator can keep the finished work and resolve only that gap. Subagent 3 crashed with no output, so nothing in its folder can be verified and the whole folder has to be indexed again.\n\nB. Incorrect. Subagent 2 reported what it finished and which file failed, so throwing that away repeats completed indexing and ignores a precise, actionable error. Handling a structured partial failure the same way as a silent crash removes the difference the coordinator is supposed to act on.\n\nC. Incorrect. Subagent 3 crashed without producing any output or error, so there is no evidence that a permission problem was involved or which files were affected. Targeting guessed files leaves the rest of the folder unverified, so parts of it may never get indexed.\n\nD. Incorrect. A permission error that subagent 2 could not resolve means at least one file is not indexed, so marking the folder done leaves a known gap. A crash with no output is not a clean run: a missing error report shows the failure went unreported, not that the folder was indexed.",
      "sources": []
    },
    {
      "id": "architect-foundations-community-mix-3-31",
      "scenario": "",
      "domain": 1,
      "stem": "Each sub-agent currently returns a free-form paragraph, and the coordinator's merge step fails to align findings in roughly 1 in 3 runs because it cannot tell which claim came from which sub-agent. What is the most effective approach?",
      "options": [
        "Have sub-agents return a structured summary with explicit `source`, `claim`, and `confidence` fields.",
        "Give the coordinator a larger context window so it can hold every sub-agent's full paragraph in memory at once.",
        "Instruct each sub-agent to write much shorter paragraphs so the coordinator can read and merge them faster.",
        "Run the merge with a second model pass that votes across the paragraphs and keeps claims both passes agree on."
      ],
      "answer": 0,
      "explanation": "Merging is unreliable because the return payload is unstructured. A typed summary with provenance lets the coordinator align claims deterministically. Structured hand-back contracts between agents are the standard way to make multi-agent merges reliable.",
      "sources": []
    },
    {
      "id": "architect-foundations-community-mix-3-32",
      "scenario": "",
      "domain": 5,
      "stem": "Two internal documents disagree about the warranty period: a 2024 policy says 12 months and a 2026 update says 24 months. What should the agent's answer do?",
      "options": [
        "Decline to answer until someone in the policy team fixes the conflicting documents",
        "State 24 months without mentioning the conflict, because the newer document always takes precedence over the older one",
        "Answer with attribution: both values, their documents and dates, the newer one as likely current, and a flag",
        "Average the two values and state 18 months, so the answer reflects both of the documents"
      ],
      "answer": 2,
      "explanation": "Provenance keeps each claim tied to its source and flags the conflict for review instead of settling it silently (C). Silently picking one value (B) is the tested anti-pattern even when the choice happens to be right, because nobody learns that the documents disagree. D produces a number neither source supports. A withholds an answer the agent can give with a caveat.",
      "sources": []
    },
    {
      "id": "architect-foundations-community-mix-3-33",
      "scenario": "",
      "domain": 4,
      "stem": "A pipeline turns insurance claim PDFs into records, and roughly 9% of outputs come back with trailing prose like \"Here is the JSON you requested\" wrapped around the object, breaking the downstream parser. What is the best way to force clean, parseable output?",
      "options": [
        "Constrain the response with a JSON schema so the model emits only a valid object with no surrounding text.",
        "Add a regex post-processor that strips any text appearing before the first `{` and after the last `}` character on each response.",
        "Add a few-shot example of a bare, correctly formatted JSON response so the model imitates that output shape.",
        "Fine-tune a dedicated extraction model on several thousand labeled claim PDFs so it learns to omit the surrounding prose."
      ],
      "answer": 0,
      "explanation": "Schema-constrained output gates the response to a valid object and removes the surrounding prose at the source rather than patching it downstream. Enforcing structure at generation is more reliable than scraping text after the fact and far cheaper than training a model for a formatting issue.",
      "sources": []
    },
    {
      "id": "architect-foundations-community-mix-3-34",
      "scenario": "",
      "domain": 4,
      "stem": "A classifier should flag support tickets that mention a physical safety risk. In testing it flags every ticket containing the word 'fire', including 'firewall rules reset after update.' What is the best few-shot improvement?",
      "options": [
        "An instruction in the prompt: 'Don't be fooled by keywords; read the whole ticket and judge the actual risk first.'",
        "Two to four examples: the firewall ticket labeled not-safety with a reason, a real safety ticket, an ambiguous one",
        "Twenty examples of genuine safety tickets, so the model sees many cases of what to flag",
        "A higher effort level, so the model thinks harder about each ticket before labeling it"
      ],
      "answer": 1,
      "explanation": "Few-shot examples teach reasoning and edge cases best when they include something the model should leave alone, so the tricky negative in B is the example that matters. C piles on positives and teaches nothing about the false positives. A is vague guidance. More effort (D) leaves the misunderstanding in place, because nothing shows the model where the boundary is.",
      "sources": []
    },
    {
      "id": "architect-foundations-community-mix-3-35",
      "scenario": "",
      "domain": 5,
      "stem": "A logistics company's bill-of-lading extraction pipeline shows 94% field accuracy in aggregate. A new architect discovers that the 'weight' field is correct only 70% of the time specifically when the source document's units are ambiguous (for example, a number with no unit label present). All other conditions for the weight field exceed 95%. What review policy should be applied to the weight field going forward?",
      "options": [
        "Send weight values to a human reviewer when the document gives no clear unit, and let weights with a clearly stated unit continue to the output without review.",
        "Review a fixed random sample of weight values across the whole pipeline, sized to the overall 94% accuracy, and treat documents with missing units like the rest.",
        "Move weight extraction to manual entry by staff for the full set of bills of lading, and stop using the model for that field whether or not a unit is given.",
        "Add a prompt rule that assigns the most common unit from past documents to a bare weight number, and release those values to the output without a reviewer."
      ],
      "answer": 0,
      "explanation": "A. Correct. The errors come from one identifiable condition, a missing or unclear unit. Sending only those documents to a person puts review effort where accuracy is 70%. Clearly labelled weights already exceed 95% and can continue without review.\n\nB. Incorrect. A uniform random sample spreads review thinly over documents that are already accurate. Most of the unit-ambiguous weights, which are only 70% correct, would still reach the output unchecked. The 94% aggregate hides that weak segment.\n\nC. Incorrect. Weights with a clear unit are already correct more than 95% of the time. Manual entry for the whole set discards that performance and spends staff time where it is not needed. The problem is limited to documents with ambiguous units.\n\nD. Incorrect. When no unit label is present, the document does not contain the information needed to know the unit. A default unit is a guess, so it would be wrong whenever the true unit differs. Releasing those values without a reviewer leaves the 70% failure uncaught.",
      "sources": []
    },
    {
      "id": "architect-foundations-community-mix-3-36",
      "scenario": "",
      "domain": 3,
      "stem": "A team's dependency-audit skill prints thousands of lines of output, and teammates complain it floods the main conversation. Which frontmatter change fixes this?",
      "options": [
        "`context: fork`, so the skill runs in an isolated subagent and returns its result",
        "`disable-model-invocation: true`, so the skill only runs when someone calls it",
        "`allowed-tools: Read`, so the skill can only read files while it runs",
        "`model: haiku`, so the skill's work is done by a faster, cheaper model"
      ],
      "answer": 0,
      "explanation": "`context: fork` (A) runs the skill in its own subagent context, so the verbose work stays out of the main conversation. B only stops Claude from invoking the skill automatically; the output still floods the conversation whenever someone runs it. C changes which tools are pre-approved and D changes the model, and neither moves the output.",
      "sources": []
    },
    {
      "id": "architect-foundations-community-mix-3-37",
      "scenario": "",
      "domain": 3,
      "stem": "A developer is about to ask Claude Code to migrate authentication across roughly 18 files and wants to review the full sequence of intended edits before any file is written. What is the best way to do this?",
      "options": [
        "Use plan mode so Claude proposes the steps first and waits for approval before editing.",
        "Have Claude work on a fresh branch so the edits can be reviewed as a diff before merging.",
        "Set permissions to deny every write tool so Claude can only describe the intended changes.",
        "Split the work into 18 separate single-file requests so each edit can be reviewed individually."
      ],
      "answer": 0,
      "explanation": "Plan mode produces a reviewable plan and pauses for approval before touching files, which is exactly suited to a large multi-file change. It surfaces the approach early so the developer can correct course before any edits land.",
      "sources": []
    },
    {
      "id": "architect-foundations-community-mix-3-38",
      "scenario": "",
      "domain": 4,
      "stem": "A separate Claude instance reviews each pull request in your CI pipeline from the diff alone. Last month it approved a change that rounded refunds down when the ticket asked for rounding to the nearest cent, and it flagged a retry limit the ticket had requested. What change most improves these reviews?",
      "options": [
        "Add worked examples of past rounding and retry bugs from earlier tickets to the review prompt.",
        "Move the team's review rules into CLAUDE.md, where every review run loads them automatically.",
        "Pass the ticket's acceptance criteria to the reviewer along with the diff of each pull request.",
        "Raise the reviewer's effort level, giving it more reasoning depth on each changed function."
      ],
      "answer": 2,
      "explanation": "A reviewer needs what the change was meant to do.\n\nThe guide has a second, independent instance review generated code without the generator's reasoning, and this reviewer already works that way. What it lacks is something to judge the change against. The diff shows what the code does but not what this pull request was meant to do, so a wrong rounding rule looks fine and a requested limit looks like a mistake. The acceptance criteria give it that reference and still keep the author's reasoning out. Current docs describe the same reviewer: it compares the changed files against the spec it is given.\n\nA. Examples of past bugs fit a reviewer that keeps missing a known class of defect. Here both errors depend on what this ticket required, which no example from older tickets can show.\n\nB. CLAUDE.md fits rules that hold for every change, such as naming or test conventions. Here the missing facts belong to one ticket, and a shared file cannot carry each ticket's requirements.\n\nC. Correct. The criteria tell the reviewer what this change must do, so it can catch the wrong rounding rule and accept the requested limit, and it still never sees the author's reasoning.\n\nD. More effort fits a reviewer that has what it needs but reads hard logic too quickly. Here more depth cannot tell it which rounding rule this ticket asked for.",
      "sources": [
        "guide:ccar-f",
        "https://code.claude.com/docs/en/best-practices"
      ]
    },
    {
      "id": "architect-foundations-community-mix-3-39",
      "scenario": "",
      "domain": 2,
      "stem": "Your assistant must find every place a Go service declares a parameter of type interface{}. Its Grep for the pattern interface{} returns an error from the search engine instead of results, though the text appears in dozens of files. What should the assistant do next?",
      "options": [
        "Grep again with the braces escaped, using the pattern interface\\{\\}.",
        "Read every Go file in the service in turn.",
        "Glob for files whose names contain interface, then Read each of them in full.",
        "Report that the service declares no such parameters, as the search returned nothing."
      ],
      "answer": 0,
      "explanation": "Escape regex characters in a Grep pattern.\n\nThe guide has you select Grep to search code content across a codebase. Claude Code's Grep tool is built on ripgrep and reads its pattern as a regular expression, so braces must be escaped: the docs give interface\\{\\} as the pattern for finding interface{} in Go code. A pattern ripgrep rejects comes back as an error with its diagnostic, so Claude can correct the pattern and search again. Reading every file wastes context, Glob matches file names rather than contents, and an error is no evidence that the text is absent.\n\nA. Correct. Escaping the braces finds literal occurrences of interface{}. Inspect the matching Go code to identify which occurrences declare parameters.\n\nB. Reading files fits a handful of candidates. A corrected pattern first narrows the search to occurrences that need inspection.\n\nC. Glob matches file paths, not the text inside the files. A file that declares interface{} parameters need not have interface in its name.\n\nD. An error means the search did not run. The pattern was rejected, so the result says nothing about whether the text appears in the code.",
      "sources": [
        "guide:ccar-f",
        "https://code.claude.com/docs/en/tools-reference"
      ]
    },
    {
      "id": "architect-foundations-community-mix-3-40",
      "scenario": "",
      "domain": 2,
      "stem": "A tool description reads \"Updates a customer record with given fields.\" In practice, the model frequently passes fields that don't exist on the schema, and it's unclear whether partial updates are supported. What documentation gap explains this failure mode?",
      "options": [
        "The schema's camelCase field names clash with the model's snake_case habits, so it sends field names that are not defined on the schema.",
        "The tool is declared after the read-only tools in the list, so the model gives it lower priority and fills in fields the schema does not define.",
        "The description lists no valid fields and does not say if a partial set of fields is accepted, so the model improvises inputs the schema rejects.",
        "The schema marks fields as optional, which the model handles poorly, so the description should require a full set of fields on each call."
      ],
      "answer": 2,
      "explanation": "A. Incorrect. Claude handles camelCase and snake_case field names equally well, so casing does not cause invented fields. Casing also does not explain the uncertainty about partial updates. Both symptoms come from a description that never states which fields are valid or how updates behave.\n\nB. Incorrect. The order in which tools are declared does not make the model rank a tool lower or hallucinate fields. Tool use follows the user's intent and the tool descriptions. Declaration order also says nothing about partial-update support, which is the other symptom here.\n\nC. Correct. The one-line description gives no list of valid fields, no input format and no boundary behavior such as partial-update support. With no guidance the model has to guess, so it invents fields. Naming the valid fields and stating the partial-update behavior closes this documentation gap.\n\nD. Incorrect. Claude handles optional parameters reliably when the schema and description define them clearly. Requiring a full set of fields on each call would change the tool's design and rule out partial updates. It also leaves the actual gap open: the description never says which fields exist or what a partial update does.",
      "sources": []
    },
    {
      "id": "architect-foundations-community-mix-3-41",
      "scenario": "Multi-Agent Research System",
      "domain": 1,
      "stem": "Running your system on \"the impact of remote work on cities,\" every subagent completes successfully, but the final report only discusses housing markets — nothing on transit, retail, or office real estate. The coordinator's log shows it created three subtasks: \"remote work and home prices,\" \"remote work and rent,\" and \"remote work and mortgages.\" What is the root cause?",
      "options": [
        "The coordinator decomposed the topic too narrowly, so the assigned subtasks never covered its other relevant domains.",
        "The synthesis agent's relevance filter has a bug that drops every non-housing finding before the report is written.",
        "The web-search subagent's queries were not comprehensive enough to surface transit, retail, and office sources.",
        "The subagents shared one context window and gradually converged on a single housing subtopic during the run."
      ],
      "answer": 0,
      "explanation": "The subagents executed their assigned tasks correctly — the failure is in what they were assigned. The coordinator decomposed a broad topic into three narrow housing subtopics, leaving transit, retail, and office real estate uncovered. This is the classic risk of overly narrow task decomposition by the coordinator. Blaming downstream agents misreads the log.",
      "sources": []
    },
    {
      "id": "architect-foundations-community-mix-3-42",
      "scenario": "Multi-Agent Research System",
      "domain": 1,
      "stem": "An engineering team asks you to design a Claude-based system to investigate a production incident. The system must root-cause a bug that was introduced somewhere in the past two weeks across an unknown set of files and services. The scope of the investigation cannot be known in advance. Which decomposition approach is most appropriate?",
      "options": [
        "Prompt chaining: design a fixed sequence of investigation steps (check logs, read configs, trace service calls) that the agent executes in order.",
        "Dynamic adaptive decomposition: map the affected services and symptom timeline first, then generate and prioritize subtasks based on each finding.",
        "Split the investigation between two agents: one agent reads logs while the other reads source code, and they report findings independently to a human operator.",
        "Have the agent run a comprehensive search of all files changed in the past two weeks and produce a ranked list of suspects for manual review."
      ],
      "answer": 1,
      "explanation": "Open-ended investigation tasks with unknown scope require dynamic adaptive decomposition, where the agent builds its investigation plan based on intermediate findings rather than following a fixed sequence. A static prompt chain cannot adapt when the investigation reveals unexpected service dependencies or anomalous patterns. Prompt chaining is appropriate for predictable multi-aspect reviews, not exploratory investigations. Splitting the work between two independent agents removes the coordinating intelligence and requires human intervention for synthesis. A comprehensive search of changed files is a single-pass heuristic that does not apply the model's reasoning capability.",
      "sources": []
    },
    {
      "id": "architect-foundations-community-mix-3-43",
      "scenario": "Multi-Agent Research System",
      "domain": 1,
      "stem": "A coordinator needs to research three independent subtopics in parallel: market trends, competitor analysis, and regulatory environment. Each requires a separate web search subagent. How should the coordinator spawn these subagents to maximize throughput?",
      "options": [
        "Spawn the subtopics sequentially: start the first subagent, wait for its result, then start the second, and so on, to avoid context conflicts.",
        "Emit all three `Task` tool calls in a single coordinator response, which allows the subagents to run in parallel.",
        "Route all three subtopics through a single subagent sequentially, sharing context between them to reduce total memory usage.",
        "Use a single subagent with three separate prompts in sequence, passing prior results as context for each subsequent prompt."
      ],
      "answer": 1,
      "explanation": "The Claude Agent SDK supports parallel subagent execution by emitting multiple `Task` tool calls in a single coordinator response. This maximizes throughput for independent subtopics that do not depend on each other's results. Sequential spawning introduces unnecessary serial latency. Routing through one subagent with shared context assumes a dependency that the question does not establish. Using one subagent with three sequential prompts collapses three specialists into one sequential process, eliminating parallelism.",
      "sources": []
    },
    {
      "id": "architect-foundations-community-mix-3-44",
      "scenario": "Multi-Agent Research System",
      "domain": 5,
      "stem": "Your synthesis agent merges findings from several sources, but the final report drops which claim came from which source, making fact-checking impossible. How do you preserve provenance?",
      "options": [
        "Require subagents to output structured claim-source mappings (URLs, document names, excerpts) that synthesis preserves.",
        "Tell the synthesis agent in its system prompt to \"remember the sources\" while it summarizes the findings.",
        "Add a consolidated source list once at the end of the report rather than attaching sources per claim.",
        "Have each subagent return only a short prose summary so the synthesis step has less structure to reconcile and merge."
      ],
      "answer": 0,
      "explanation": "Source attribution is lost during summarization when claim-source mappings aren't preserved. Requiring subagents to output structured claim-source mappings (URLs, document names, relevant excerpts) that downstream synthesis preserves and merges keeps provenance intact. Prose reminders and a single end-of-report source list don't tie claims to sources.",
      "sources": []
    },
    {
      "id": "architect-foundations-community-mix-3-45",
      "scenario": "Structured Data Extraction",
      "domain": 5,
      "stem": "A structured data extraction system for insurance claims achieves 97% overall accuracy on a validation set. The team proposes automating the full workflow without human review. A colleague argues this aggregate metric masks important risks. What is the most important concern?",
      "options": [
        "97% accuracy means roughly 3% of claims will have extraction errors, which could create legal liability if left unchecked.",
        "Aggregate accuracy can hide weak performance on specific document types or fields, such as one at 85%; stratify before automating.",
        "The validation set may not be representative of production data volumes, so the 97% figure cannot be trusted at scale.",
        "Human review should always be retained regardless of accuracy metrics because automation of insurance decisions creates regulatory risk."
      ],
      "answer": 1,
      "explanation": "The core risk is that aggregate metrics can hide poor performance on specific segments. A document type with 85% accuracy on a critical field like `claim_amount` would be masked by strong performance across other document types. Before automating, accuracy should be validated by document type and field segment to confirm consistent performance across all dimensions. The 3% error-rate concern is a valid concern but describes the error rate, not the masking risk. The representativeness concern raises a data quality concern but is not the most important concern about the specific 97% figure. Mandatory human review makes a policy argument that does not engage with the analytical gap identified.",
      "sources": []
    },
    {
      "id": "architect-foundations-community-mix-3-46",
      "scenario": "Structured Data Extraction",
      "domain": 4,
      "stem": "You enforce extraction with a strict JSON schema via tool use, yet you still see invoices where the line items don't sum to the stated total and values land in the wrong fields. What does this reveal?",
      "options": [
        "Schemas stop syntax errors but not semantic ones; add validation logic such as comparing calculated_total to stated_total.",
        "The schema isn't strict enough; adding more required fields and enum constraints will prevent these errors.",
        "Tool use is the wrong approach for invoices; revert to prose JSON output and validate each of the totals manually afterward.",
        "The model needs a larger context window so it can hold every line item and add the numbers correctly."
      ],
      "answer": 0,
      "explanation": "Strict JSON schemas via tool use eliminate syntax errors but do not prevent semantic errors like line items that don't sum or values in the wrong fields. Catching these requires semantic validation — e.g., extracting calculated_total alongside stated_total to flag discrepancies — not just stricter schemas.",
      "sources": []
    },
    {
      "id": "architect-foundations-community-mix-3-47",
      "scenario": "Structured Data Extraction",
      "domain": 4,
      "stem": "Tidewater Insurance is deciding which validation failures to send back to the model with error feedback, and which to route elsewhere. It reviews five failure examples from claim-form extraction.\n\nWhich two failures are most likely to be fixed by a retry that includes the specific validation error? (Select 2)",
      "options": [
        "The form never states when the claimant first reported the loss to the insurer's call centre",
        "The policy number appears only in a separate cover letter that was not sent with the form",
        "Page three of the scanned form is blank apart from a smudge, so the witness section is missing",
        "The incident date was returned as 03/04/2026 when the schema rules require ISO 8601 format",
        "Repair-cost line items were placed in the `deductibles` array instead of the `repairs` array"
      ],
      "answer": [
        3,
        4
      ],
      "explanation": "Format mismatches and structural placement errors are correctable when the model is told what went wrong, because the information is present in the source. Failures caused by information that is absent, illegible or held in another document cannot be fixed by retrying.\n\nA is incorrect: The fact is not in the form at all; retrying invites fabrication rather than correction.\n\nB is incorrect: The value is in a document the model never saw, so a retry can only guess or return null again.\n\nC is incorrect: The missing section is not legible in the source, so no amount of feedback can recover it.",
      "sources": [
        "https://platform.claude.com/docs/en/build-with-claude/structured-outputs",
        "https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations"
      ]
    },
    {
      "id": "architect-foundations-community-mix-3-48",
      "scenario": "Claude Code for Continuous Integration",
      "domain": 3,
      "stem": "A CI pipeline runs Claude Code to generate test cases for each pull request. The team discovers that Claude is consistently suggesting test scenarios that already exist in the existing test files, wasting review time. Which approach in the CLAUDE.md configuration most directly addresses this problem?",
      "options": [
        "Add the `-p` flag to the CI invocation command so Claude runs non-interactively and skips scenarios it has already proposed.",
        "Use `--output-format json` with `--json-schema` so test suggestions are machine-parseable and can be deduplicated against a stored list.",
        "Document testing standards and fixtures in `CLAUDE.md` and instruct Claude to review existing test files before suggesting new scenarios.",
        "Add a post-processing script to the pipeline that compares Claude's suggestions against the existing test files and filters duplicates."
      ],
      "answer": 2,
      "explanation": "Providing existing test files in context and documenting testing standards in `CLAUDE.md` directly instructs Claude to avoid duplicate suggestions at generation time. This is the most efficient fix because it addresses the root cause: Claude does not know what tests already exist. The `-p` flag prevents interactive hangs but does not affect test content. JSON output improves parseability but does not prevent duplicate suggestions. A post-processing filter is a workaround that adds pipeline complexity without fixing the underlying issue.",
      "sources": []
    },
    {
      "id": "architect-foundations-community-mix-3-49",
      "scenario": "Claude Code for Continuous Integration",
      "domain": 4,
      "stem": "Developers dismiss many of your automated review findings as false positives, but you have no systematic way to see which code constructs trigger the bad findings. What should you add to the structured output to enable that analysis?",
      "options": [
        "A detected_pattern field on each finding recording which code construct triggered it.",
        "A free-text summary at the end of the review listing every file and construct the model looked at.",
        "A confidence score from 1-10 on each finding so low-confidence ones can be hidden.",
        "A retry of the whole review with a stricter \"be conservative\" instruction appended."
      ],
      "answer": 0,
      "explanation": "Adding a detected_pattern field to each structured finding lets you track which code constructs produce findings and systematically analyze the ones developers dismiss — the basis for a feedback loop. A prose summary is not analyzable; self-reported confidence is poorly calibrated and hiding findings does not reveal the pattern; and a vague \"be conservative\" retry does not improve precision the way explicit criteria do.",
      "sources": []
    },
    {
      "id": "architect-foundations-community-mix-3-50",
      "scenario": "Claude Code for Continuous Integration",
      "domain": 4,
      "stem": "Norvale Health Records' automated reviewer reports in three categories: security, logic bugs and style. Telemetry shows developers dismiss 70% of style findings, while security findings are accurate. Engineers now say they skim past all bot comments, including security ones.\n\nWhich two actions should the team take? (Select 2)",
      "options": [
        "Temporarily stop posting style findings while the criteria for that category are rewritten and tested",
        "Label style findings as optional in their text but keep posting them inline beside the other two categories",
        "Add an instruction to report only findings that the model is at least 90% confident about in every category",
        "Rewrite the prompt with explicit criteria for what to report and what to skip, such as patterns used consistently in the repo",
        "Collect all findings into one summary comment at the end so that they seem less noisy on the pull request"
      ],
      "answer": [
        0,
        3
      ],
      "explanation": "A high false-positive category erodes trust in accurate categories too. Disabling it temporarily restores trust in security and bug findings, and explicit report-or-skip criteria are what actually raise precision when the category returns. Confidence thresholds expressed in prose do not.\n\nB is incorrect: Developers still see the noisy findings inline, so the habit of skimming past bot comments continues.\n\nC is incorrect: Self-stated confidence thresholds are a general instruction and do not reliably separate valid findings from noise.\n\nE is incorrect: Bundling the same noisy findings changes presentation, not accuracy, and makes the valuable security findings harder to spot.",
      "sources": [
        "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices",
        "https://platform.claude.com/docs/en/test-and-evaluate/develop-tests"
      ]
    },
    {
      "id": "architect-foundations-community-mix-3-51",
      "scenario": "Developer Productivity with Claude",
      "domain": 3,
      "stem": "A developer asks Claude Code to reformat date strings in a data pipeline. After the first attempt, the output format is partially correct but inconsistent: some dates are formatted as `YYYY-MM-DD`, others as `MM/DD/YYYY`. Prose instructions like \"always use ISO 8601\" have been tried twice without improvement. What technique is most likely to resolve the inconsistency?",
      "options": [
        "Rewrite the instruction to be more emphatic, using capitalization and repetition so Claude treats ISO 8601 as a hard rule.",
        "Provide 2-3 concrete input/output examples showing the exact transformation expected, including edge cases like two-digit years.",
        "Switch to plan mode so Claude can explore the codebase and locate every date-handling call site before formatting dates.",
        "Ask Claude to generate a formatting function first, then apply it to the pipeline's date fields in a second pass."
      ],
      "answer": 1,
      "explanation": "Concrete input/output examples are the most effective way to communicate expected transformations when prose instructions are interpreted inconsistently. Showing `\"3/15/2024\" -> \"2024-03-15\"` is unambiguous in a way that \"use ISO 8601\" is not. Adding emphasis is unlikely to improve results; emphasis does not resolve ambiguity. Plan mode is for architectural decisions, not formatting refinement. Generating a formatting function first adds complexity and still does not clarify what the correct transformation looks like.",
      "sources": []
    },
    {
      "id": "architect-foundations-community-mix-3-52",
      "scenario": "Developer Productivity with Claude",
      "domain": 5,
      "stem": "You are running a multi-phase codebase investigation using the Claude Agent SDK. After 45 minutes of exploration (reading files, tracing call chains, building a dependency map) you move into the second phase: identifying security vulnerabilities in the authentication module. You notice the agent is now describing the authentication module as \"using standard JWT patterns\" when earlier in the session it had found a custom token signing implementation. What technique would most effectively preserve key findings across these phase boundaries?",
      "options": [
        "Have the agent record key findings in a scratchpad file after each phase and read that file at the start of later phases.",
        "Use `/compact` before starting the second phase to free up context space and allow the agent to re-read files as needed.",
        "Restart the session with a fresh context at the start of each phase, passing along a manual summary of what you found.",
        "Increase the `max_tokens` parameter so the model can hold more of the session in context without compressing earlier findings."
      ],
      "answer": 0,
      "explanation": "Scratchpad files are the recommended technique for persisting key findings across context boundaries when context degradation becomes apparent. The agent can write structured notes during exploration and read them back at phase boundaries, ensuring critical findings, like the custom token signing implementation, are not lost to context compression. The compaction option uses `/compact` to free up space, but this compresses conversation history and may lose the specific finding about the custom token signing. Restarting with a fresh context is a valid but costly approach: restarting sessions loses the accumulated understanding and requires manual intervention. Raising `max_tokens` is incorrect because `max_tokens` controls output length, not context window size, and would not prevent the degradation.",
      "sources": []
    },
    {
      "id": "architect-foundations-community-mix-3-53",
      "scenario": "Developer Productivity with Claude",
      "domain": 3,
      "stem": "During a long multi-phase task, your main agent's context fills with verbose file dumps from a discovery phase, and its later answers degrade. You want the discovery done without polluting the main conversation. What is the right tool?",
      "options": [
        "Use the Explore subagent to isolate the verbose discovery and return only a concise summary.",
        "Raise the main agent's max_tokens so the file dumps fit alongside everything else in context.",
        "Run /compact after every file read to keep the main transcript short throughout discovery.",
        "Disable plan mode so the agent stops exploring early and moves on to editing sooner."
      ],
      "answer": 0,
      "explanation": "The Explore subagent isolates verbose discovery output and returns summaries, preserving main-conversation context and preventing context-window exhaustion during multi-phase work. Larger max_tokens still lets noise crowd out signal; /compact after every read is heavy-handed and lossy; disabling plan mode does not address where the verbose output goes.",
      "sources": []
    },
    {
      "id": "architect-foundations-community-mix-3-54",
      "scenario": "Developer Productivity with Claude",
      "domain": 2,
      "stem": "Your agent burns many exploratory tool calls just discovering what data exists (issue summaries, doc hierarchies, DB schemas) before doing real work. Which MCP feature reduces this overhead?",
      "options": [
        "MCP resources, which expose content catalogs so the agent can see what data exists without exploratory calls.",
        "More MCP tools, one per catalog, so the agent can query each data source individually whenever it needs it.",
        "Setting tool_choice to \"any\" so the agent stops exploring and commits to a concrete action faster.",
        "A larger context window, so every issue, document, and schema can be loaded into the prompt upfront."
      ],
      "answer": 0,
      "explanation": "MCP resources expose content catalogs (issue summaries, documentation hierarchies, database schemas) to the agent, giving it visibility into available data and reducing exploratory tool calls. Adding more tools increases selection complexity rather than reducing exploration.",
      "sources": []
    },
    {
      "id": "architect-foundations-community-mix-3-55",
      "scenario": "Code Generation with Claude Code",
      "domain": 3,
      "stem": "Your team uses Terraform for infrastructure but only in the `infra/` directory. You want Claude to automatically apply Terraform naming conventions and module structure rules only when editing `.tf` files, without those rules appearing in unrelated Python or TypeScript sessions. What is the correct approach?",
      "options": [
        "Create a `CLAUDE.md` file inside `infra/` that contains the Terraform rules so they apply only within that subdirectory.",
        "Create `.claude/rules/terraform.md` with YAML frontmatter specifying `paths: [\"infra/**/*\"]` and listing the Terraform conventions.",
        "Add the Terraform rules to the root `CLAUDE.md` under a clearly marked section, and instruct Claude in the system prompt to apply them only to `.tf` files.",
        "Create a skill in `.claude/skills/terraform.md` with `allowed-tools` restricted to file operations on the `infra/` directory."
      ],
      "answer": 1,
      "explanation": "The `.claude/rules/` directory with YAML frontmatter path scoping is the correct mechanism for conditionally loading conventions. Setting `paths: [\"infra/**/*\"]` ensures the Terraform rules load only when editing files in that directory tree. A `CLAUDE.md` inside `infra/` would work for files inside `infra/` but cannot use glob patterns to further filter by file type. The root `CLAUDE.md` section relies on Claude's inference rather than explicit path matching, leading to inconsistent behavior. The skill option requires manual skill invocation and does not activate automatically.",
      "sources": []
    },
    {
      "id": "architect-foundations-community-mix-3-56",
      "scenario": "Customer Support Resolution Agent",
      "domain": 1,
      "stem": "A Kestrel Home Goods customer writes: 'I was charged twice for order 5521, the lamp in order 5530 arrived cracked, and can you change the delivery address on order 5547 before it ships?'\n\nWhich TWO design choices handle this message best? (Choose 2.)",
      "options": [
        "Resolve the first issue the customer mentioned, then ask them to open a new conversation for each of the remaining issues",
        "Keep one shared case record of account, orders and amounts that each issue's investigation reads and updates",
        "Escalate every message with several issues to a human, since multiple concerns in one message indicate a complex case",
        "Split the message into separate issues, investigate each with the right tools, then send one reply that resolves all three",
        "Handle the issues in order of the amount involved, closing each with its own separate reply before starting the next"
      ],
      "answer": [
        1,
        3
      ],
      "explanation": "Multi-concern requests should be decomposed into distinct items, investigated (in parallel where they are independent) against a shared set of case facts, and then answered in one unified resolution. The shared record keeps amounts and order IDs consistent across the three investigations.\n\nA is incorrect: This pushes work back to the customer and ignores two problems the agent could handle in the same conversation.\n\nC is incorrect: Several routine issues are not a policy exception or a blocked case; escalating them all wastes human capacity.\n\nE is incorrect: Sequential replies fragment the conversation, and ordering by amount ignores the time-sensitive address change.",
      "sources": [
        "https://www.anthropic.com/engineering/building-effective-agents"
      ]
    },
    {
      "id": "architect-foundations-community-mix-3-57",
      "scenario": "Customer Support Resolution Agent",
      "domain": 5,
      "stem": "A customer explicitly says \"I want to speak to a human now.\" The agent believes it can resolve the underlying issue itself. What is the correct behavior?",
      "options": [
        "Honor the explicit request and escalate to a human immediately, without investigating first.",
        "Attempt to resolve the issue first, and escalate to a human only if the agent's attempt fails.",
        "Run sentiment analysis on the message to check the request is genuine before escalating.",
        "Ask the customer a few diagnostic questions to gauge the issue's complexity before escalating."
      ],
      "answer": 0,
      "explanation": "An explicit customer request for a human is an appropriate, immediate escalation trigger — it should be honored without first attempting investigation. Insisting on resolving first, gating on sentiment analysis, or interrogating the customer all ignore the explicit preference, a key escalation anti-pattern.",
      "sources": []
    },
    {
      "id": "architect-foundations-community-mix-3-58",
      "scenario": "Customer Support Resolution Agent",
      "domain": 2,
      "stem": "Your customer support system requires that every response from the `draft_response` agent includes a structured JSON summary before the agent returns its output. You want to guarantee the agent calls the `generate_summary` tool on every invocation, not optionally. Which `tool_choice` configuration achieves this?",
      "options": [
        "Set `tool_choice: \"auto\"` so the model decides when the summary tool is needed based on the system prompt instructions.",
        "Set `tool_choice: \"any\"` so the model must call at least one tool, though it may choose a different tool instead.",
        "Set `tool_choice: {\"type\": \"tool\", \"name\": \"generate_summary\"}` to force that specific tool call.",
        "Remove all other tools from the agent's tool list so `generate_summary` is the only option available."
      ],
      "answer": 2,
      "explanation": "Forced tool selection via `tool_choice: {\"type\": \"tool\", \"name\": \"generate_summary\"}` guarantees the model calls that specific tool on every invocation. The `\"auto\"` setting allows the model to return text without calling any tool. The `\"any\"` setting guarantees a tool call but does not guarantee which tool, so the model might choose a different one. Removing the other tools achieves the same result indirectly but removes legitimate tools the agent may need for its other tasks.",
      "sources": []
    },
    {
      "id": "architect-foundations-community-mix-3-59",
      "scenario": "Customer Support Resolution Agent",
      "domain": 4,
      "stem": "A developer builds a code generation pipeline where Claude generates a 200-line module, and then the same session reviews the generated code for correctness. The review returns only minor style suggestions and misses a logic error in the error handling path. A second developer reviewing the code manually finds the bug immediately. What architectural change would make the review phase more effective?",
      "options": [
        "Add more explicit review criteria to the generation session's system prompt to help it catch logic errors.",
        "Have a second, independent Claude instance that lacks the generation session's context perform the review.",
        "Run the review immediately after generation before any other tool calls accumulate in the context window.",
        "Switch to a larger model tier for the review step to improve its reasoning on error-handling paths."
      ],
      "answer": 1,
      "explanation": "When a model reviews code it generated in the same session, it retains the reasoning context from generation and is less likely to identify errors in its own output. An independent review instance approaches the code without prior assumptions and catches issues the generating instance overlooks. This is the documented rationale for multi-instance review architectures. Adding review criteria improves the review prompt but does not address the fundamental self-review limitation. Reviewing before other tool calls accumulate manages context length but does not remove the generator's retained reasoning bias. A larger model tier improves general capability but does not change the structural problem of a model reviewing its own work.",
      "sources": []
    },
    {
      "id": "architect-foundations-community-mix-3-60",
      "scenario": "Customer Support Resolution Agent",
      "domain": 1,
      "stem": "Kestrel Home Goods runs a support agent on a hand-written Messages API loop. The loop ends as soon as a response contains a text block. Customers often see the agent say 'Let me pull up that order for you' and then nothing further happens, even though the same response also requested an order-lookup tool.\n\nHow should the loop's control flow be changed?",
      "options": [
        "Keep the text check, and add a system prompt rule telling the model never to write any text before it calls a tool",
        "Cap the loop at eight iterations, and also stop early whenever the reply text includes a closing phrase such as 'anything else'",
        "Drive the loop from stop_reason: run the requested tools and send their results back while it is \"tool_use\", and finish on \"end_turn\"",
        "Strip text blocks from any response that also has tool_use blocks, so the text-based exit condition only fires on genuine final answers"
      ],
      "answer": 2,
      "explanation": "A response can contain explanatory text and a tool_use block together. The reliable signal is stop_reason: while it is \"tool_use\" the loop executes every requested tool, appends the results as tool_result blocks, and calls the model again; \"end_turn\" means the model has finished. Checking for text, matching phrases or capping iterations are the anti-patterns that cause exactly this stall.\n\nA is incorrect: The model can still write text alongside a tool call, and a prompt rule only lowers the rate; the exit condition itself remains wrong.\n\nB is incorrect: Iteration caps and phrase matching are both proxies; neither tells the loop that the model has asked for a tool and is waiting for its result.\n\nD is incorrect: This still keys termination on content shape instead of stop_reason, drops the model's own words from history, and ignores cases such as max_tokens.",
      "sources": [
        "https://platform.claude.com/docs/en/build-with-claude/handling-stop-reasons",
        "https://platform.claude.com/docs/en/agents-and-tools/tool-use/implement-tool-use"
      ]
    }
  ]
};
