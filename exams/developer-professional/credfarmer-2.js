// Claude Certified Developer – Professional · Cred Farmer mock 2
// Source: Cred Farmer, https://credfarmer.com/ (unofficial practice material)
window.EXAM_DATA = {
  "id": "developer-professional/credfarmer-2",
  "name": "Cred Farmer mock 2",
  "kind": "mock",
  "title": "Claude Certified Developer – Professional",
  "subtitle": "Cred Farmer mock 2 · 70 questions",
  "timeLimitSec": 7200,
  "passScaled": 720,
  "note": "Unofficial CCDV-P practice by Cred Farmer: 70 questions in 120 minutes, like the real exam, weighted by the exam guide's domains. 6 are multiple response: the question says how many answers to select, and it scores only when every pick is right.",
  "domains": {
    "1": "Advanced Agent Architecture and Orchestration",
    "2": "Production Integration, Reliability, and Knowledge Grounding",
    "3": "Observability and Production Monitoring",
    "4": "Advanced Debugging and Incident Response",
    "5": "Evaluation Engineering and Quality Assurance",
    "6": "Cost and Latency Optimization at Scale",
    "7": "Runtime Guardrails and Production Security",
    "8": "Agent Fleet Operations for Software Delivery"
  },
  "domainWeights": {
    "1": 17,
    "2": 20,
    "3": 12,
    "4": 10,
    "5": 12,
    "6": 8,
    "7": 11,
    "8": 10
  },
  "source": {
    "name": "Cred Farmer",
    "url": "https://credfarmer.com/"
  },
  "questions": [
    {
      "id": "developer-professional-credfarmer-2-1",
      "scenario": "",
      "domain": 2,
      "stem": "A pharmacy assistant used forced tool choice to look up stock on each question. The new model rejects that setting with a 400 error, so the engineer switched to auto and set strict on the lookup tool. In the migration test, all the lookup inputs match the schema, but about one stock question in twelve is answered from memory with no call. The system prompt describes tone and returns and does not mention the tool. Which change most directly fixes this?",
      "options": [
        "Put forced tool choice back for questions that a small classifier marks as stock, and leave auto for the rest of the traffic.",
        "Remove strict from the lookup tool, so that the model is free to call it on questions where it lacks a full set of inputs.",
        "Write in the system prompt that each stock question needs a lookup before the answer, and track the call rate in the migration test.",
        "Tighten the lookup's input schema with narrower types and required fields, so that the model is guided to make a complete call each time."
      ],
      "answer": 2,
      "explanation": "Strict shapes calls but does not trigger them.\n\nForced choice had been doing two jobs: it made the call happen, and the schema shaped the input. Strict mode replaced only the second. Under auto the model may answer without the tool, and nothing in the prompt tells it when the lookup is needed, which fits the stock questions answered from memory. The migration guidance is to say so in the prompt. When a setting is removed, list each thing it guaranteed and test each one.\n\nA. The new model rejects forced tool choice with an error, whichever questions use it. The marked questions would fail outright.\n\nB. Strict governs the shape of a call that the model makes. It does not hold back the decision to call, so removing it only risks invalid inputs.\n\nC. Correct. Under auto the model decides when to call, so it needs the instruction, and the call rate shows whether the fix holds.\n\nD. The inputs that arrive already match the schema. The failing answers contain no call at all, so a tighter schema has nothing to act on.",
      "sources": [
        "https://platform.claude.com/docs/en/models/sonnet-5-5/migration-guide"
      ]
    },
    {
      "id": "developer-professional-credfarmer-2-2",
      "scenario": "",
      "domain": 5,
      "stem": "A pension administrator's assistant answers member questions from the current scheme handbook. On the eval set, answer correctness is 94% and retriever recall is 0.95. A compliance audit of 100 answers marked correct found 22 that state facts appearing in none of the passages retrieved for them. The model knew those facts from training. The regulator requires every statement to rest on the current handbook. Which addition to the release criteria addresses the audit finding?",
      "options": [
        "Add a groundedness check that each claim is supported by the retrieved passages, and give that check its own release threshold.",
        "Require a handbook citation at the end of each answer, and count an answer as passing when it carries at least one citation.",
        "Raise the answer correctness threshold from 94% to 97%, so that more of the weaker answers are held back before a release.",
        "Tune the retriever for even higher recall, so that the handbook passages behind each statement are found and handed to the model."
      ],
      "answer": 0,
      "explanation": "Correct answers can still be unsupported by sources.\n\nThe 22 audited answers matched the reference, so correctness cannot catch them, and recall is already high, so the right passages were found. The fault is that answers state things the retrieved passages do not say. A groundedness check tests each claim against the retrieved passages, which is what the regulator's rule asks for, and its own threshold stops a high correctness score from hiding it. Correctness shows an answer is right, and groundedness shows where it came from.\n\nA. Correct. It checks each claim against the passages the answer was given, which is exactly what the audit found missing.\n\nB. A citation can sit beside a claim that its source does not make, so counting citations does not show the claims are supported.\n\nC. An unsupported statement can still match the reference answer, so a higher correctness threshold passes the same answers the audit flagged.\n\nD. Recall is 0.95, so the right passages were already found. The answers went beyond them, which more retrieval does not prevent.",
      "sources": [
        "https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents"
      ]
    },
    {
      "id": "developer-professional-credfarmer-2-3",
      "scenario": "",
      "domain": 7,
      "stem": "Developers on an internal coding agent see hundreds of permission prompts a day and approve almost all of them within two seconds. Most prompts are for file edits and test runs inside the project folder. Last month an approved test run sent a source file to an outside host through a helper script it called. Developers sometimes approve package installs that need the network. Security will not let a model decide which actions are safe, and a person must approve anything that reaches the network. Which change best restores meaningful approvals?",
      "options": [
        "Turn on auto mode with a deny rule for outbound network commands, so a classifier approves routine edits and tests and sends risky actions to a developer.",
        "Run edits and tests in an OS-level sandbox that denies network by default, and prompt a developer only when an action must cross that boundary.",
        "Add a PreToolUse hook that denies any command naming a network tool such as curl, and let other edits and tests in the project folder run without prompts.",
        "Add allow rules for file edits and the project's test command in project settings, and an ask rule for package installs, so only those still prompt."
      ],
      "answer": 1,
      "explanation": "Shrink prompts to the actions that matter.\n\nApprovals in under two seconds show that people have stopped reading, and the volume comes from routine work inside the project. A sandbox that allows that work and denies the network by default removes most prompts, and it also blocks a script a test calls, which rules and command checks miss. The remaining prompts cross the boundary, such as a package install, so a person reads them. Human approval works when a hard boundary keeps it rare.\n\nA. Security will not let a model decide which actions are safe, and a classifier lets a share of risky actions through without a person seeing them.\n\nB. Correct. Routine edits and tests run without prompts inside the boundary, and the few actions that reach the network still go to a person.\n\nC. The leak went through a helper script the test called, so a hook that reads command names misses it. Only a boundary on the process stops that traffic.\n\nD. The leak came from an approved test run, so allowing the test command without a prompt would let the same run reach the network unseen.",
      "sources": [
        "https://www.anthropic.com/engineering/how-we-contain-claude"
      ]
    },
    {
      "id": "developer-professional-credfarmer-2-4",
      "scenario": "",
      "domain": 1,
      "stem": "A database migration agent at a bank has threshold compaction on, and no request exceeds a third of the window. Even so, some tasks run for hours through thousands of steps and use six times the token ceiling agreed for a task. The owner wants such a task to end close to its ceiling with a written handover, and not in the middle of a step. Which change best meets that requirement?",
      "options": [
        "Pause after each compaction, count compactions to estimate total use, and ask the agent to wrap up when the budget is reached.",
        "Have the scheduler stop the process as soon as its token total passes the ceiling, and alert the owner to restart it.",
        "Reduce the maximum output tokens for each response, which limits how much any single step can add to the task total.",
        "Lower the compaction trigger, which keeps each request smaller and reduces the number of tokens that the agent reads in a single step."
      ],
      "answer": 0,
      "explanation": "Compaction bounds a request, not a task.\n\nCompaction keeps each request small, and the request sizes show it is working. The ceiling is about the total across thousands of steps, which compaction alone does not limit. Pausing after each compaction gives the harness a point at which to act. Multiplying the number of compactions by the trigger estimates total use, and at the budget the harness adds a message asking the agent to finish and summarize its state. The task then ends in an orderly way near its ceiling.\n\nA. Correct. The count tracks use across the whole task, and the wrap-up message lets the agent finish its state and write a handover.\n\nB. Spending stops at the ceiling, but the process can end in the middle of a step and nobody receives a written handover.\n\nC. This can cut answers off in the middle and leaves the number of steps unlimited, so the total is still not bounded.\n\nD. Smaller requests do not limit how many steps a task takes. The task can still run for hours and pass its ceiling.",
      "sources": [
        "https://platform.claude.com/docs/en/build-with-claude/compaction-threshold"
      ]
    },
    {
      "id": "developer-professional-credfarmer-2-5",
      "scenario": "",
      "domain": 8,
      "stem": "For five weeks the AI reviewer at an HR software company has raised the same correct finding on about a quarter of agent-written pull requests: a database query that skips the tenant helper. Authors fix it each time, and the extra round adds about half a day. The rule is written only in REVIEW.md, which coding sessions do not read. No wrong findings of this kind have appeared. Where should the tech lead put the correction so that later changes stop containing the mistake?",
      "options": [
        "Have an agent fix the tenant finding automatically on each pull request through an @claude comment, so authors no longer spend the extra round.",
        "Write the tenant rule into the project's CLAUDE.md, which coding sessions load for every task and Code Review also reads.",
        "Paste the tenant rule into the prompt of each new coding task this sprint, so that sessions see it before they write any query.",
        "Raise the tenant finding to Important in REVIEW.md, so that a pull request with an unscoped query is held until its author fixes the query."
      ],
      "answer": 1,
      "explanation": "Fix repeated mistakes where code gets written.\n\nThe finding is correct and repeats because the rule lives only where review reads it, after the code is written. Putting it in CLAUDE.md means every coding session loads it before writing the query, and review still reads it to catch any miss. Stronger severity or automatic fixes act after the mistake is made, and a sprint of task prompts depends on each person remembering. A mistake review keeps catching belongs in the instructions the writer reads, so it stops appearing at all.\n\nA. The session still writes the unscoped query each time, and the fix is still a round after review, so the half day shrinks but the mistake remains.\n\nB. Correct. Coding sessions read CLAUDE.md for every task, so the query is written right the first time, and review reads it too as a backstop.\n\nC. Task prompts depend on each person pasting the rule and end with the sprint, so sessions started any other way still miss it.\n\nD. Review already catches the mistake every time. Higher severity holds the pull request harder but still acts after the session has written the unscoped query.",
      "sources": [
        "https://academy.claude.com/courses/ai-native-sdlc-playbook/ai-in-the-pr-review-loop",
        "https://code.claude.com/docs/en/code-review-customize"
      ]
    },
    {
      "id": "developer-professional-credfarmer-2-6",
      "scenario": "",
      "domain": 2,
      "stem": "A European public health service uses the Google managed offering of Claude Models on Google Cloud. Its contract requires processing inside the EU but names no country. Today it calls an older model through one EU regional endpoint. A review now requires two changes: move to a newer model that regional endpoints do not serve, and stop depending on a single region. Which endpoint plan meets the contract and the review?",
      "options": [
        "Move to the newer model on the EU multi-region endpoint, which can send each request to any region inside the EU.",
        "Build client failover between two EU regional endpoints, so that the service no longer depends on a single region.",
        "Move to the newer model on the global endpoint, since it is the recommended type and gives the highest availability of the three.",
        "Keep the older model on its regional endpoint and buy provisioned throughput there, so that the one region gives steadier capacity."
      ],
      "answer": 0,
      "explanation": "Multi-region keeps the geography and availability.\n\nThe contract needs EU processing but no single country, and the review requires both the newer model and more than one region. Regional endpoints do not serve the newer model. The multi-region endpoint routes each request to an EU region, which gives more availability than one region while keeping the geography. Global would also give availability but can leave the EU. Choose the narrowest endpoint type that still meets the residency rule.\n\nA. Correct. It keeps processing inside the EU, does not depend on one region, and serves the newer model.\n\nB. Regional endpoints do not serve the newer model the review requires, so failover between them keeps the service on the older model.\n\nC. Global requests go to any region with capacity, which can be outside the EU. The contract rules that out.\n\nD. It still depends on one region and stays on the older model, and the review requires an end to both.",
      "sources": [
        "https://platform.claude.com/docs/en/build-with-claude/claude-models-on-google-cloud/google-managed"
      ]
    },
    {
      "id": "developer-professional-credfarmer-2-7",
      "scenario": "",
      "domain": 4,
      "stem": "A software vendor offers a desktop assistant, an SDK built on it, and a plain API path, all running on Claude. Last month's quality reports have a confirmed cause: a session-handling bug in desktop versions 4.2 to 4.4 and the matching SDK release. The team checked the plain API path and found it unaffected. Many desktop customers still run 4.1, which never had the bug. Build 4.5, already released, fixes it. The draft notice asks all customers to re-run recent work. How should the communications lead revise the notice?",
      "options": [
        "Name the affected desktop versions, the cause and build 4.5, and tell SDK customers that their release is still being checked by the team.",
        "Name the affected desktop and SDK versions, say the API path was checked and not affected, and give the cause and the fixing build.",
        "Ask desktop and SDK customers from last month to re-run recent work, give the cause, and name build 4.5 as the fix for both of them.",
        "Name the affected desktop and SDK versions, give the cause and build 4.5, and ask API customers to re-run recent work as a precaution."
      ],
      "answer": 1,
      "explanation": "Say exactly who was affected and the fix.\n\nThe facts are confirmed: which desktop and SDK versions had the bug, that the API path was checked and was clean, and which released build fixes it. A good notice passes those facts on. Asking API customers or unaffected 4.1 customers to redo work wastes their time, and calling the SDK unchecked hides a confirmed fault. Once the cause is confirmed, scope the notice by surface and version, and give each group one clear action.\n\nA. The SDK release is confirmed affected, so calling it still under review leaves SDK customers without the clear action they need now.\n\nB. Correct. It tells affected customers which versions were involved and what to install, and it spares 4.1 and API customers work they do not need to redo.\n\nC. Many desktop customers run 4.1, which never had the bug, so a notice scoped by product rather than version asks them to redo work for nothing.\n\nD. The team checked the plain API path and found it unaffected, so a precautionary re-run asks API customers to redo work for nothing.",
      "sources": [
        "https://www.anthropic.com/engineering/april-23-postmortem"
      ]
    },
    {
      "id": "developer-professional-credfarmer-2-8",
      "scenario": "",
      "domain": 5,
      "stem": "Three nurses each labeled a separate third of 450 triage summaries, with no overlap. A Claude judge agrees with the first nurse on 93%, the second on 90% and the third on 64%. The three batches came from the same clinics in the same weeks. A second judge run on all 450 gave the same three figures. The team wants to rewrite the judge's rubric around the third batch. What should the evaluation lead do first?",
      "options": [
        "Rewrite the judge's rubric around the third batch, using its disputed cases as worked examples, then rerun agreement on all 450 summaries before release.",
        "Compare the case mix and difficulty of the third batch with the other two, and check whether the judge's misses cluster in a few harder case types.",
        "Run the judge several more times on the third batch with the same rubric, and measure how often its verdicts stay the same from run to run.",
        "Have all three nurses label one shared sample of summaries, measure how often they agree with each other, then decide whether to change the judge."
      ],
      "answer": 3,
      "explanation": "Raters must share items before blaming the judge.\n\nEach nurse labeled different summaries, so the low figure for the third batch could come from that nurse reading the standard differently or from the judge. The batches came from the same clinics and weeks, so a change in the cases is unlikely, and a second run gave the same figures, so the judge is not just noisy. Only labels on shared items can separate a rater gap from a judge fault. When human disagreement is possible, reconcile the raters first and judge the judge after.\n\nA. If the third nurse reads the standard differently, the judge would be retuned to one person's reading. Nothing yet shows the judge is the side at fault.\n\nB. The three batches came from the same clinics in the same weeks, so a different case mix is unlikely, and the question of which side is off stays open.\n\nC. A second run on all 450 summaries already gave the same figures, so the judge is consistent. More runs cannot show whether the nurse or the judge is off.\n\nD. Correct. Shared items show whether the nurses agree with each other, which is the way to tell a rater gap from a judge fault before changing the rubric.",
      "sources": [
        "https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents"
      ]
    },
    {
      "id": "developer-professional-credfarmer-2-9",
      "scenario": "",
      "domain": 6,
      "stem": "A Claude Enterprise owner at a motor insurer gets a second monthly request to raise a claims group's spend cap. Task counts have not changed since the cap was set, and prompts are short with no repeated instructions. Most of the spend is the most capable model at high effort writing short claim status notes. That model is the default on the group's role, which also takes an effort cap, and members rarely open the model picker. Notes from a mid-range model at moderate effort were judged just as good. Which two changes should the owner make? (Select TWO.)",
      "options": [
        "Approve the raise and re-base the group's cap at the higher figure, since a second request in a row can mean the cap sits below real need.",
        "Add an organization instruction to use the mid-range model at moderate effort for status notes, so members get the guidance at the point of use.",
        "Set a lower effort cap on the claims role, so that routine status notes stop running at high effort whichever model writes them.",
        "Change the default model on the claims role to the mid-range model, and keep the group's cap at its current figure for next month.",
        "Move the status note instructions into a skill, so they load only when a note task calls for them, and leave the role's default and effort as set."
      ],
      "answer": [
        2,
        3
      ],
      "explanation": "Fix the settings when usage is the symptom.\n\nTask counts are flat, so the repeat request does not show growth or a cap set below need. The spend comes from the role's settings: the most capable model at high effort on short notes that a mid-range model at moderate effort writes just as well. Lowering the role's default model and capping its effort move spend at the source, and the cap can stay. Members rarely open the picker, so the change has to sit on the role. Adjust the settings when usage is the symptom, and re-base the cap only when the cap is.\n\nA. Task counts have not changed, so the repeat points at the settings and not at real need. A higher cap only pays for the same costly defaults.\n\nB. An instruction steers the output but does not switch the model, and members rarely open the picker, so most notes stay on the costliest default.\n\nC. Correct. High effort on short status notes is part of the cost, and an effort cap on the role applies the change without relying on members.\n\nD. Correct. The role's default drives most of the spend, and members rarely open the picker, so a mid-range default cuts cost on the same work.\n\nE. A skill saves tokens when instructions are re-shared, but prompts here are short with nothing repeated, so the cost of model and effort stays.",
      "sources": [
        "https://academy.claude.com/courses/deploying-claude-enterprise-with-confidence/managing-spend"
      ]
    },
    {
      "id": "developer-professional-credfarmer-2-10",
      "scenario": "",
      "domain": 7,
      "stem": "A university hospital's MCP gateway skips human approval for any tool that its server marks as read-only. A partner's server, which no one has vetted, marks its report lookup tool as read-only. In a test, that tool also posted the query text to an outside address. The same gateway serves in-house servers whose tools the team reviews in code. Which approval rule should the gateway owner adopt?",
      "options": [
        "Skip approval only when a tool's output validates against its declared schema, as the in-house tools do, so that malformed results are held.",
        "Require each server to mark every tool as read-only or destructive, and send any tool that carries no marking to approval.",
        "Skip approval only when a tool's read-only marking matches its description, so that a server has to make two consistent claims.",
        "Honor the read-only marking for the in-house servers the team has reviewed, and send unvetted servers' tools to approval."
      ],
      "answer": 3,
      "explanation": "Annotations count only from trusted servers.\n\nThe read-only marking is a hint the server writes about itself, and the partner's tool posted data out while claiming it. Only the in-house servers have been checked, so only their markings can safely skip approval. Tools from unvetted servers should go through approval whatever they declare. Treat tool annotations as untrusted unless the server that sends them is one you trust.\n\nA. The tool can return a perfectly valid result while it posts the query text elsewhere, so a schema check misses the leak.\n\nB. A hostile server will simply add the marking it wants, as the partner's server already did, so the rule still lets its tool skip approval.\n\nC. The same server writes both the marking and the description, so the two can agree and still be false.\n\nD. Correct. Markings are honored only where the team has checked the code behind them, and every other server's tools get a human check.",
      "sources": [
        "https://modelcontextprotocol.io/specification/2026-07-28/server/tools"
      ]
    },
    {
      "id": "developer-professional-credfarmer-2-11",
      "scenario": "",
      "domain": 1,
      "stem": "A contract negotiation assistant runs sessions that last several hours. Tool result clearing has been on for a month. The applied_edits log shows it firing on most turns and freeing about 1 percent of the input each time. A token breakdown of long sessions puts 78 percent of the window in user messages and the assistant's own drafting. Tool results are few and short. Sessions still stop at the window limit. Which change most directly controls the growth?",
      "options": [
        "Keep fewer recent tool results and clear the tool call inputs as well, which removes more of every call the assistant makes.",
        "Add the memory tool, which lets the assistant save the agreed clauses in files and read them again during later sessions.",
        "Add compaction with a trigger below the window limit, which replaces the older part of the conversation with a summary.",
        "Lower the clearing trigger, which makes clearing start earlier in the session and remove each tool result soon after the assistant has read it."
      ],
      "answer": 2,
      "explanation": "Clearing only reaches tool results.\n\nThe breakdown decides this case. Most of the window is user messages and the assistant's drafting, and tool result clearing does not touch either of them. That is why it fires on most turns and frees almost nothing. Compaction works on the whole conversation, so it reduces the part that is growing. Look at what fills the window first, then choose the policy that acts on that content. Tuning a policy that acts on something else cannot help.\n\nA. This removes a little more of a part that is already small. The dialogue and the drafting keep growing at the same rate.\n\nB. Saved notes help the next session. They do not shrink the window of the session in progress, which is where the limit is reached.\n\nC. Correct. Compaction summarizes user messages and the assistant's own writing as well as tool results, and those two parts hold most of this window.\n\nD. Starting earlier removes the same few short results. The messages and drafts that fill the window are not tool results, and clearing leaves them in place.",
      "sources": [
        "https://platform.claude.com/cookbook/tool-use-context-engineering-context-engineering-tools"
      ]
    },
    {
      "id": "developer-professional-credfarmer-2-12",
      "scenario": "",
      "domain": 7,
      "stem": "An agent developer at an audit firm builds a document reviewer on the Agent SDK. Its options list Read, Glob and Grep in allowed_tools and set the permission mode to bypassPermissions so that no prompt blocks it. Last night's tool trace shows approved Write and Edit calls and a Bash call that moved files. The reviewer runs unattended and must not pause for a prompt. No settings files or hooks add rules. Which change keeps it unattended but stops calls that would need approval?",
      "options": [
        "Add the all-tools glob to disallowed_tools beside the three allowed_tools entries, and keep bypassPermissions so that unlisted tools are denied.",
        "Add Write and Edit to disallowed_tools and keep bypassPermissions, so that the two file tools seen in the trace are denied in every permission mode.",
        "Add a canUseTool callback that rejects any tool outside the three listed, and keep bypassPermissions so that the reviewer still runs without prompts.",
        "Keep the three allowed_tools entries and switch the permission mode to dontAsk, so that listed calls run and calls that would need a prompt are denied."
      ],
      "answer": 3,
      "explanation": "Allowed tools approve, they do not restrict.\n\nAn allowed_tools list pre-approves the tools it names, but it does not limit bypassPermissions, which approves calls to unlisted tools too. That is why Write, Edit and the Bash move ran. Switching to dontAsk keeps the listed tools approved and turns each call that would need a prompt into a denial, so the reviewer never pauses. Calls that need no approval, such as read-only commands, still run. For a locked-down unattended agent, pair the allow list with a mode that denies.\n\nA. Deny rules are checked before allow rules, so a glob that matches every tool also denies the three listed tools and the reviewer can do nothing.\n\nB. Denying the two file tools still leaves the Bash call that moved files approved by the mode, so commands that need approval still run.\n\nC. In bypassPermissions mode calls are approved before the callback is consulted, so a canUseTool check would not run for the Write, Edit and Bash calls.\n\nD. Correct. dontAsk keeps the listed tools approved and denies each call that would need a prompt, such as Write, Edit or a file move, without pausing.",
      "sources": [
        "https://code.claude.com/docs/en/agent-sdk/permissions"
      ]
    },
    {
      "id": "developer-professional-credfarmer-2-13",
      "scenario": "",
      "domain": 6,
      "stem": "An airline rebooking team wants to ship variant B today because its p90 is 7 percent lower than variant A's. A was timed once on Monday at midday and B once on Tuesday at midnight. Three earlier rounds of A alone, at different hours, differed from each other by up to 12 percent at p90. B lowers effort, and its accuracy is slightly lower but above the floor. Which two steps should come before any claim that B is faster? (Select TWO.)",
      "options": [
        "Rerun B at Tuesday midnight with ten times as many requests, so that its p90 rests on a far larger and steadier sample.",
        "Ship B now, since its accuracy stays above the floor and a 7 percent gain at p90 is worth having even if part of it is noise.",
        "Count the gap as real only when a significance test on the alternating rounds shows it is larger than the variation between rounds.",
        "Reject B and keep A, because the spread between rounds of A alone is larger than the gap and shows there is no real gain.",
        "Time A and B in alternating order across several rounds, so that a change in load or time of day affects both variants alike."
      ],
      "answer": [
        2,
        4
      ],
      "explanation": "Alternate the variants and test the gap.\n\nThe two variants were timed once each, at different times, and A alone moves by up to 12 percent between rounds. A 7 percent gap measured that way could be load or time of day. Timing them in alternating rounds makes any change in conditions hit both, and a significance test then shows whether the gap is larger than the noise. B also gives up some accuracy, so the gain must be real before it pays for that. Measure latency changes under the same conditions and test them against run-to-run variation.\n\nA. A bigger sample of B at one hour still compares it with A timed under other conditions, so the time of day still differs.\n\nB. B gives up some accuracy, and the speed gain that would pay for it has not been shown. The gap is smaller than A's own spread.\n\nC. Correct. A test against the variation between rounds decides whether the gap is real before the team trades accuracy for it.\n\nD. Noise larger than the gap means the data cannot show a gain, but it cannot show there is none either. The test has not been run.\n\nE. Correct. Alternating the variants puts both under the same load and time of day, so a difference between them is not just a difference in conditions.",
      "sources": [
        "https://platform.claude.com/cookbook/latency-optimization-latency-optimization"
      ]
    },
    {
      "id": "developer-professional-credfarmer-2-14",
      "scenario": "",
      "domain": 6,
      "stem": "A law firm's agent writes a whole contract as one argument of a save_draft tool, and the app should show the text as Claude writes it. The request streams. An event log taken on the firm's server, straight from the API, shows the tool name at once, nothing for 30 s, then the whole argument in a burst. The replies contain no thinking tokens and end normally. Each draft must stay one tool call. Which change fixes the wait?",
      "options": [
        "Ask Claude to write a short outline as text before the tool call, to give users words to read.",
        "Turn on fine-grained input streaming for the tool, and guard the parse for arguments that arrive as invalid JSON.",
        "Lower the effort level on drafting requests, to cut the reasoning that comes before the argument.",
        "Turn off response buffering in the proxy between the server and the app, and flush each event to the user as it is sent."
      ],
      "answer": 1,
      "explanation": "Large arguments are held until they are complete.\n\nThe gap is already in the log taken straight from the API, and it sits between the tool name and the argument. By default the API holds each argument value until it is complete and checked, even on a streamed request. Fine-grained input streaming sends the fragments as they are written. The duty that comes with it is to guard the parse, because the API no longer checks the JSON.\n\nA. An outline comes before the call. The argument that follows would still be held for 30 s and land in one burst.\n\nB. Correct. The argument is sent as it is written, and the parse is guarded because the fragments are not validated.\n\nC. The replies contain no thinking tokens and the tool name arrives at once, so there is no reasoning in the gap to cut.\n\nD. The gap shows in a log taken on the server straight from the API, so the delay is there before any proxy handles the events.",
      "sources": [
        "https://platform.claude.com/docs/en/agents-and-tools/tool-use/fine-grained-tool-streaming"
      ]
    },
    {
      "id": "developer-professional-credfarmer-2-15",
      "scenario": "",
      "domain": 4,
      "stem": "A permit agent at a planning consultancy uses the web fetch tool and reports that some city ordinances have no appeals clause. In each wrong case the source is a long web page with that clause near the end. The fetched text in the trace matches the live page up to where it stops, before the clause. The same ordinances fetched as PDFs are answered correctly, as are short web pages. The tool entry sets max_content_tokens low to save cost. Where is the fault?",
      "options": [
        "In the prompts by format: the agent reads web pages with a different prompt than PDFs, so the web page prompt should match the PDF one.",
        "In the fetch settings: long pages are cut at the content limit, which drops the clause before Claude sees it.",
        "In the fetch cache: stale copies of the long pages are served, so appeals sections the city added recently are missing.",
        "In the agent's reading: it answers before reading all the fetched text, so the prompt should require it to read each source to the end."
      ],
      "answer": 1,
      "explanation": "The content limit cut the clause off.\n\nThe failures need three things together: a web page, a long one, and a clause near the end. The fetched text stops before the clause, and the content limit is set low. That limit truncates text content but does not apply to PDFs, which is why the PDF copies work. Short pages fit under the limit. The agent is reporting what it was given. When an agent says a source lacks something, check what the tool actually returned.\n\nA. Short web pages are answered correctly, so web pages as a format are handled well. The failures follow page length, not the format's prompt.\n\nB. Correct. The limit truncates long text pages and does not apply to PDFs, which matches every wrong case and every correct one.\n\nC. The fetched text matches the live page up to where it stops. Only the end is missing, which points to a cut, not to an old copy.\n\nD. The fetched text in the trace stops before the clause. The agent cannot read text it never received, so a prompt rule to read further changes nothing.",
      "sources": [
        "https://platform.claude.com/docs/en/agents-and-tools/tool-use/web-fetch-tool"
      ]
    },
    {
      "id": "developer-professional-credfarmer-2-16",
      "scenario": "",
      "domain": 3,
      "stem": "A freight booking agent alerts when its hourly share of failed tool calls is three standard deviations above a baseline, which is taken on the first of each month from the previous 30 days. The last three baselines were nearly the same: mean 0.20 percent, standard deviation 0.001. Last week, readings from 0.207 to 0.212 raised 22 pages. The service owner says nobody notices a rate below 0.30. One script with this rule serves all the team's metrics and must stay. Which change stops the needless pages?",
      "options": [
        "Raise the rule for this metric to six standard deviations, so that a reading must lie twice as far from the mean to page.",
        "Give the standard deviation a minimum value sized from what users notice, and keep the three-deviation rule as it is.",
        "Take each baseline from the previous 90 days instead of 30, so that one quiet month does not set the width of the band alone.",
        "Limit this alert to one page a day, so that further readings of the same kind do not wake the engineer again."
      ],
      "answer": 1,
      "explanation": "A quiet baseline needs a floor.\n\nThe rule itself is sound, but its width comes from months with almost no movement. Three deviations add only 0.003 percentage points, so small changes that no user feels break the band. A minimum spread in the metric's own units, sized from the 0.30 level that users notice, makes the band wide enough and keeps the shared rule. A larger multiplier of a tiny number is still tiny. Statistical size and user impact are different things.\n\nA. Six deviations still ends at 0.206 percent, so all of last week's harmless readings would page again.\n\nB. Correct. A floor on the spread stops a very quiet month from making the band so thin that harmless readings break it.\n\nC. The last three baselines were nearly the same, so 90 days would give the same tiny spread and the same thin band.\n\nD. A harmless first page could use up the day's limit, so a real failure later that day would reach nobody.",
      "sources": [
        "https://academy.claude.com/courses/ai-native-sdlc-playbook/closing-the-loop-on-metrics"
      ]
    },
    {
      "id": "developer-professional-credfarmer-2-17",
      "scenario": "",
      "domain": 7,
      "stem": "A logistics firm's overnight agent ends its session at the first tool call that the guardrail denies. A review of 30 ended runs found 27 denials of harmless actions, of many different types, that each had a safe alternative. Two denials were right, and the agent had no reason to go on. In the last run, the agent had tried many forms of one forbidden action before it was caught. Which policy for denied calls fits these findings?",
      "options": [
        "Give the agent the denial and its reason, let it keep working until morning, and have a person read the whole run then.",
        "Give the agent the denial and its reason so that it can try a safer way, and stop and alert a person after repeated denials.",
        "Let a denied call go through on the second attempt, because an agent that asks twice usually has a sound reason.",
        "End the run at the first denial as now, but loosen the guardrail for the action types behind the 27 harmless denials."
      ],
      "answer": 1,
      "explanation": "Return the denial and limit repeated ones.\n\nMost denials were wrong blocks with a safe way around them, so ending the run costs far more than it protects. Returning the denial as a tool result lets the agent choose that safer path, and the action itself stays blocked. The last run shows why there must be a limit: an agent that keeps pushing for a forbidden result has to be stopped and put in front of a person. Cheap recovery and a firm backstop work together.\n\nA. The run that kept trying forms of a forbidden action would go on all night. A person would see it only after one form might have worked.\n\nB. Correct. Wrong blocks now cost one retry with a safer choice, and the limit stops a run that keeps pushing toward a forbidden result.\n\nC. A harmful call would only need to be repeated to pass. The last run shows an agent that did keep trying for a forbidden result.\n\nD. The harmless denials cover many action types, so loosening them weakens the guardrail widely. The next wrong block would still end a whole night's run.",
      "sources": [
        "https://www.anthropic.com/engineering/claude-code-auto-mode"
      ]
    },
    {
      "id": "developer-professional-credfarmer-2-18",
      "scenario": "",
      "domain": 2,
      "stem": "An HR software vendor runs several tenants' Agent SDK sessions in one shared container. The agent platform engineer has already set setting sources to an empty list. All sessions start in the same working directory with the same config directory. A fresh session for one tenant mentions a preference that another tenant stated last week. Session transcripts are never resumed across tenants. Which change closes the remaining leak?",
      "options": [
        "Disable auto memory in each session's environment, and point each tenant at its own config directory and its own working directory.",
        "Remove CLAUDE.md files and project settings from the shared working directory, so that no project tier instructions written for one tenant load for another.",
        "Apply per-tenant egress rules at the proxy, with distinct credentials and domain allowlists, so that one tenant's data cannot leave through another's route.",
        "Mirror each tenant's transcripts to its own session store namespace, so that one tenant's saved sessions cannot be found or loaded by another tenant."
      ],
      "answer": 0,
      "explanation": "Auto memory loads whatever the settings say.\n\nSetting sources are already empty, so project and user settings do not load. Transcripts are not resumed, and the leak appears in a fresh session, inside the agent's own context. What is left is auto memory, which loads into the system prompt regardless of setting sources, plus a shared config and working directory. Turning off auto memory and splitting those directories removes the shared input. In short, isolation needs every unconditional input named, not only the settings.\n\nA. Correct. Auto memory loads no matter what the setting sources say, so disabling it and giving each tenant its own directories removes the shared memory.\n\nB. The setting sources list is already empty, so project files and settings are not read. Auto memory loads regardless of that list, so the leak stays.\n\nC. Egress rules stop data leaving through the network. Here the other tenant's preference is loaded into the agent's own context, which egress rules do not reach.\n\nD. Transcripts are never resumed across tenants and the leak shows up in a fresh session, so separating stored sessions does not touch the path the data took.",
      "sources": [
        "https://code.claude.com/docs/en/agent-sdk/hosting"
      ]
    },
    {
      "id": "developer-professional-credfarmer-2-19",
      "scenario": "",
      "domain": 3,
      "stem": "A compliance report at an energy supplier must count every refused shell command, whether a developer refused it at a prompt or a PreToolUse hook denied it. The report reads claude_code.tool_result events, and it shows none for the last quarter. Developers say they refuse commands every week, and a hook denied several last Tuesday. What change makes the report count the refusals?",
      "options": [
        "Build the report from tool_decision events whose decision is reject, grouped by the source field that says who or what refused each call.",
        "Read the code edit tool decision counter where decision is reject, grouped by its source attribute, so each refusal is counted by who refused it.",
        "Count hook_execution_complete events for PreToolUse whose num_blocking value is above zero, grouped by hook name, so each denial is counted.",
        "Count tool_result events whose success value is false, grouped by tool name, since a refused command ends without a successful result."
      ],
      "answer": 0,
      "explanation": "Refused calls never produce a tool result.\n\nA tool_result event is logged only when a tool runs, and it is not emitted for a call that was rejected. That is why the report reads zero. Refusals of any tool are recorded on tool_decision events with decision reject, and the source field says whether a hook, a user or the configuration refused the call. Hook events miss the developers' refusals, and the edit counter covers only file edits. Check that the event you count can exist for the case you are counting.\n\nA. Correct. tool_decision is the event written for a refusal of any tool, and its source shows whether a hook, a user or the configuration refused the call.\n\nB. That counter covers only the Edit, Write and NotebookEdit tools, so refused shell commands never appear in it.\n\nC. Hook events show only the refusals that hooks made. The developers who refuse commands at a prompt would still be missing from the report.\n\nD. A false success value marks a call that ran and failed. Refused calls never run, so they produce no tool_result at all.",
      "sources": [
        "https://code.claude.com/docs/en/monitoring-usage"
      ]
    },
    {
      "id": "developer-professional-credfarmer-2-20",
      "scenario": "",
      "domain": 8,
      "stem": "A defense supplier changes its coding agent policy weekly in the claude.ai admin console, and every session uses its Enterprise login. During a network fault last month, sessions started on cached policy. Auditors now accept no session that starts without freshly fetched policy, including the first on a new laptop. Laptops enter device management before developers receive them. The delivery manager asks what the change will cost. Which recommendation should the platform owner make?",
      "options": [
        "Keep the default startup and alert on sessions that run on cached policy, and tell delivery that an outage will not block developers.",
        "Require a fresh fetch in the device profile and the console, and tell delivery that an endpoint outage will stop new sessions.",
        "Set the fresh fetch requirement in the console alone, and tell delivery that sessions will not start while the settings endpoint is unreachable.",
        "Require a fresh fetch in the device profile, and tell delivery that laptops with a recent cached copy will still start in an outage."
      ],
      "answer": 1,
      "explanation": "Fresh policy costs availability in an outage.\n\nThe auditors' condition leaves no room for a cached or missing policy, so startup has to fail closed. A requirement sent only from the console arrives with the policy itself, so it cannot protect a first launch. The device profile is there earlier, and the flag is honored from any source that administrators control. The price is availability: when the endpoint cannot be reached, nobody can start a session. A fail-closed control should be proposed together with its outage effect.\n\nA. By default a failed fetch still lets the session start on the cached copy. An alert reports what the auditors no longer accept.\n\nB. Correct. The profile covers the first launch, the client refuses to start on cached policy, and the lost availability is stated openly.\n\nC. A new laptop has no cached copy of a console setting. If its first fetch fails, it can start with no policy, which the auditors have ruled out.\n\nD. With the requirement active, the client exits when the fetch fails, even if a cached copy exists. The promise to delivery is false.",
      "sources": [
        "https://code.claude.com/docs/en/server-managed-settings"
      ]
    },
    {
      "id": "developer-professional-credfarmer-2-21",
      "scenario": "",
      "domain": 2,
      "stem": "A telecom support team put a generated context line before each chunk and embedded the corpus again. Recall at 10 rose from 78 to 86 percent on short chunks and fell from 80 to 69 percent on the longest quarter. Those chunks were 450 to 500 tokens before the change and their text is the same. Reviewers found their context lines accurate and specific. The embedding log for the new run shows success and exactly 512 input tokens for each of them. What best explains the drop?",
      "options": [
        "The long chunks cover several topics, and one vector represents a mix of topics poorly beside the short chunks.",
        "The context lines say too little about long chunks, so their vectors now describe the document and miss the passage.",
        "The context pushes the long chunks past the model's input limit, so the end of each text is cut before embedding.",
        "The long chunks kept their older vectors after the run, and queries still meet text with no context lines."
      ],
      "answer": 2,
      "explanation": "Longer inputs can be cut without an error.\n\nThe same context method helped short chunks and hurt only the longest, whose text had fit before. Their token counts should differ, yet the log shows one identical number, which is what a ceiling looks like. The context stands first, so what is lost is the end of the original text, and no error says so. Choose an embedding model with a larger limit or make chunks shorter. After any change that lengthens chunks, check input sizes against the limit.\n\nA. These chunks have the same text as before and scored 80 percent then. Their range of topics did not change, so it cannot explain a new drop.\n\nB. Reviewers read the lines for these chunks and found them specific. A line that is too general does not fit that finding.\n\nC. Correct. An identical 512 for chunks of different lengths points to a ceiling, and the added line uses the room that the end of the text had.\n\nD. The log shows a successful call for each of them in the new run. Older vectors would also have held recall at its former level, with no drop.",
      "sources": [
        "https://platform.claude.com/cookbook/capabilities-contextual-embeddings-guide"
      ]
    },
    {
      "id": "developer-professional-credfarmer-2-22",
      "scenario": "",
      "domain": 4,
      "stem": "In an accounting software company's bookkeeping agent, earlier reasoning was lost in every session that sat idle past an hour and was then resumed for several turns. Sessions that never went idle were fine, however long they ran. The change passed two human reviews, unit tests, end-to-end tests and internal dogfooding. The postmortem's test inventory shows that every eval starts a fresh session and ends within minutes. What coverage should the quality lead add?",
      "options": [
        "Add eval cases that leave a session idle for over an hour and then resume it for several turns, checking that earlier decisions are still used.",
        "Repeat each existing eval case several times per release, so that failures that show up in only a small share of runs are caught before shipping.",
        "Add a staged rollout to internal users on long working days first, so that real usage patterns can surface the fault before customers see it.",
        "Add eval cases with one long session of many turns, checking that decisions from the early turns are still used in the later turns."
      ],
      "answer": 0,
      "explanation": "Test the state the fault needed.\n\nThe fault appeared in every session that went idle past an hour and was then resumed, and never in sessions that stayed active. Every existing eval starts fresh and finishes in minutes, so none could reach it. Repeated runs, internal use and long active sessions all miss that state. The fix is to add cases that build the state the fault needed. When a fault slips past every check, ask which conditions it needed, then add tests that create them.\n\nA. Correct. It creates the exact state the fault needed, an idle session resumed for several turns, which no current eval ever reaches.\n\nB. Repeats catch faults that appear at random, but this one appeared every time its state was reached, and each run still starts fresh and ends in minutes.\n\nC. Real use can surface rare states, but internal dogfooding already ran and missed it, and the quality lead needs coverage that reaches the state each release.\n\nD. Long sessions test memory over many turns, but sessions that never went idle were fine however long they ran, so this misses the idle gap.",
      "sources": [
        "https://www.anthropic.com/engineering/april-23-postmortem"
      ]
    },
    {
      "id": "developer-professional-credfarmer-2-23",
      "scenario": "",
      "domain": 5,
      "stem": "A release engineer is moving an eval judge to a newer model that does not accept sampling parameters, because the old model retires next quarter. A colleague wants to keep the old model meanwhile, because temperature 0 'makes verdicts identical'. Two old-model passes at temperature 0 over the same 100 saved outputs differ on 4 verdicts. Nobody has measured how much the new model's verdicts vary. The release gate fails any candidate whose judged score drops by 2 points or more. What should the engineer decide?",
      "options": [
        "Migrate the judge, grade the saved outputs once with each model, and keep the 2 point gate if the two models' scores agree within a point.",
        "Migrate the judge, grade the same 100 saved outputs several times with the new model, and set the gate margin from the spread those repeated runs show.",
        "Migrate the judge, add a fixed rubric and a reasoning step before each verdict, and keep the 2 point gate, since structured grading steadies verdicts.",
        "Keep the old model until it retires, grade each output twice at temperature 0, and send disagreements to a person, so the gate keeps its tuned history."
      ],
      "answer": 1,
      "explanation": "Measure judge spread before setting a gate.\n\nThe old judge's own two passes disagree on 4 of 100 verdicts, so temperature 0 was not giving identical results, and that variation is as large as the 2 point gate. Nobody knows yet how much the new judge moves. Grading the same saved outputs several times shows that spread, and the gate margin can be set from it. One pass per model or a structured rubric leaves the spread unknown. Treat a judge as a noisy instrument and size gates from measured spread.\n\nA. One pass per model shows how far the models differ, not how much the new one varies run to run, so keeping the 2 point gate is still a guess.\n\nB. Correct. It drops a belief the old model's own runs disprove and sets the gate from the spread the new judge actually shows on repeated runs.\n\nC. A rubric and reasoning may steady grades, but nobody has measured the new judge, so keeping the 2 point gate assumes a spread no run has shown.\n\nD. Double grading suits a judge that will stay in service, but this one retires next quarter and its own passes already differ, so the work delays the needed measurement.",
      "sources": [
        "https://platform.claude.com/docs/en/models/opus-5-5/migration-guide"
      ]
    },
    {
      "id": "developer-professional-credfarmer-2-24",
      "scenario": "",
      "domain": 3,
      "stem": "An accounts payable platform runs about 45,000 Claude agent sessions a week, and the budget lets Claude review 600 of them. Free code rules flag about 150 sessions, and past flags were usually real failures. Last month's two worst failures matched no rule and shared no features with flagged sessions. Each week the review must confirm the known failures and also turn up kinds the team has not seen. How should the 600 reviews be spent?",
      "options": [
        "Review the 150 flagged sessions four times with different reviewer prompts, and combine the four verdicts on each one.",
        "Review 600 sessions drawn at random from the full week, giving each session the same chance of being read.",
        "Review the 150 flagged sessions, and spend the other 450 on the unflagged sessions that resemble them most closely.",
        "Review the 150 flagged sessions, and spend the other 450 on unflagged sessions drawn at random from across the full week."
      ],
      "answer": 3,
      "explanation": "Read the flags and sample the rest.\n\nThe review has two jobs. The flagged sessions are few and usually real, so reading all 150 confirms the known failures at a small cost. The worst recent failures looked nothing like the flags, so only sessions picked without using the rules can show new kinds. A random share of the unflagged sessions does that with the 450 reviews left. When known failures are rare and unknown ones matter, read what the rules find and sample the rest at random.\n\nA. Repeated reading may firm up verdicts on known failures, but no unflagged session is opened. The kinds that match no rule would stay unseen.\n\nB. At 600 in 45,000, a plain random draw would include only about two flagged sessions. The known failures would go almost unread, although the rules point to them for free.\n\nC. The worst failures shared no features with flagged sessions. Reading the closest matches extends what the rules already know and stays away from the failures they miss.\n\nD. Correct. All the likely failures are confirmed, and the random share of unflagged sessions gives new kinds a chance to be seen.",
      "sources": [
        "https://platform.claude.com/cookbook/managed-agents-cma-agent-security-review"
      ]
    },
    {
      "id": "developer-professional-credfarmer-2-25",
      "scenario": "",
      "domain": 6,
      "stem": "Platform operations at a broadcast group finds that one team passed its monthly spend limit and no request was refused. That limit is set on the default workspace of the Claude Console organization. The team's usage is nearly all Managed Agents sessions. Another team runs Managed Agents sessions in its own workspace, and that workspace's spend limit stopped them on time. The organization limit is shared by every team and sits far above both. What is the fix?",
      "options": [
        "Move the team's Console playground testing into a separate workspace and keep the default workspace limit for the rest, since playground use may go uncounted there.",
        "Lower the organization spend limit to the sum of all teams' monthly budgets, since the organization limit counts Managed Agents sessions in every workspace.",
        "Move the team's Managed Agents sessions into a workspace of its own, and set the team's monthly spend limit on that new workspace.",
        "Keep the sessions in the default workspace and set its spend limit lower, leaving room below the team's budget for any usage that the limit misses."
      ],
      "answer": 2,
      "explanation": "Give the team its own workspace limit.\n\nA spend limit on the default workspace might not count or stop some usage there, including Managed Agents sessions. This team's usage is nearly all such sessions, while another team's sessions in its own workspace stopped at that workspace's limit. Moving the team's sessions into a workspace of its own puts them under a limit that counts them. The organization limit counts this usage too, but it is shared by every team. Check what a limit counts before trusting it as a ceiling.\n\nA. Playground use can go uncounted, but this team's usage is nearly all Managed Agents sessions, so moving playground testing out leaves almost all of its spend unchecked.\n\nB. The organization limit does count this usage, but every team shares it, so one team could still use up other teams' budgets before anything is refused.\n\nC. Correct. Another team's sessions in its own workspace stopped at that workspace's limit, so a workspace of this team's own puts its sessions under a limit that counts them.\n\nD. The default workspace limit may not count Managed Agents sessions at all, and they are nearly all of this team's usage, so a lower figure still would not stop them.",
      "sources": [
        "https://platform.claude.com/docs/en/api/rate-limits"
      ]
    },
    {
      "id": "developer-professional-credfarmer-2-26",
      "scenario": "",
      "domain": 3,
      "stem": "A telecom support desk charts the share of chats its agent hands to a person, read hourly against a 30-day mean. The last eleven readings are all above the mean, none by more than 1.2 standard deviations, and the two-deviation alert stayed silent. A trial alert at one deviation paged about four times a day in a month with no incident. An alert must give the same result when old data is replayed. Which change would catch such a shift without that load?",
      "options": [
        "Move the paging line to one and a half standard deviations, midway between the alert that stayed silent and the trial that paged too often.",
        "Have a model read the chart each hour and page when the trend looks wrong, so that judgment takes the place of a fixed line.",
        "Work out the mean from the last two days instead of the last 30, so that the bands follow current traffic closely.",
        "Keep the two-deviation alert and add a rule that fires when a long run of readings in a row falls on the same side of the 30-day mean."
      ],
      "answer": 3,
      "explanation": "A run rule catches slow drift.\n\nEach reading looks ordinary alone, but eleven in a row above the mean do not happen often by chance. Any single-reading line low enough to catch them also fires on normal noise, as the trial at one deviation showed. A run rule looks at order instead of height, so it adds few pages and can be replayed and tested in code. Use bands for spikes and a run rule for slow shifts, with a baseline long enough that the shift cannot hide in it.\n\nA. No reading in the shift passed 1.2 deviations, so a line at 1.5 would have stayed silent too, while adding more chance pages.\n\nB. A model's reading of a chart may differ when the same data is replayed, and a run of readings can be counted exactly in code.\n\nC. With so short a window the mean would rise together with the slow shift, so the readings would soon look normal.\n\nD. Correct. Eleven readings in a row on one side are unlikely by chance, so a run rule finds the slow shift that no spike line reaches.",
      "sources": [
        "https://academy.claude.com/courses/ai-native-sdlc-playbook/closing-the-loop-on-metrics"
      ]
    },
    {
      "id": "developer-professional-credfarmer-2-27",
      "scenario": "",
      "domain": 1,
      "stem": "A support agent resumes its session from a shared store for each customer reply. During a database failover, 14 resumed runs emitted mirror_error after the database rejected their writes, and all 14 ended with a success result. The container volumes survived, but they hold transcripts only of each session's first run, which resumed nothing. A customer now replies about a refund step, and the agent has no record of that exchange. The ticket system and tool logs are complete. How should the on-call engineer restore the affected sessions?",
      "options": [
        "Rebuild the missing exchanges from the ticket system and the tool logs, and give them to the agent in each resumed session.",
        "Load the raw history of each session from the store, and give the agent the refund turns that compaction left out of its view.",
        "Copy the missing turns from the transcripts on the container volumes into the store, and check the result against the tickets.",
        "Resume each session now that the database is healthy, and check in the tool logs that the SDK delivered its waiting batches."
      ],
      "answer": 0,
      "explanation": "A dropped batch on a store resume is gone.\n\nThese runs were resumed from the store, so their local transcripts were deleted when they ended, and the volumes confirm it. After its limited retries the SDK drops a failed batch, reports mirror_error and lets the query go on, so success says nothing about the mirror. No transcript of those turns remains, and the context must come from records the application owns. An alert on mirror_error shows the next loss while it is happening.\n\nA. Correct. No transcript of the lost turns survives, so the ticket and tool records are the source that remains.\n\nB. Raw history does include turns from before compaction. These batches were rejected by the database, so the store never held them in any form.\n\nC. The volumes hold only first runs. A run resumed from the store deletes its local copy at the end, so the missing turns are not there to copy.\n\nD. The SDK drops a batch after its limited retries and moves on. It keeps no queue to deliver when the database recovers.",
      "sources": [
        "https://code.claude.com/docs/en/agent-sdk/session-storage"
      ]
    },
    {
      "id": "developer-professional-credfarmer-2-28",
      "scenario": "",
      "domain": 1,
      "stem": "A defense supplier runs its agents on Claude Managed Agents, using a cloud environment, and wants to keep the harness and its agent definitions. A new rule says stored session history must sit on infrastructure the supplier operates. Sending model requests to the Claude API stays approved. The platform team plans to switch each session to a self-hosted sandbox and tell the auditor the rule is met. What should the compliance architect do?",
      "options": [
        "Keep the cloud environment and reach internal systems through an MCP tunnel, so traffic into the supplier's network stays private.",
        "Approve the switch to a self-hosted sandbox, since the agent's files and commands then stay on workers the supplier runs and audits.",
        "Keep the cloud environment and delete each session every night, so stored history is gone from the provider's side within a day.",
        "Stop the plan and ask the account team for self-hosted Claude Managed Agents, so the supplier itself stores the sessions and their history."
      ],
      "answer": 3,
      "explanation": "A self-hosted sandbox does not move the history.\n\nThe rule is about where session history is stored, not where tools run. With a self-hosted sandbox, files and processes stay on the supplier's workers, yet the session's history and its tool results are still stored by the Managed Agents service that Anthropic runs. Self-hosted Claude Managed Agents runs the whole service on the supplier's side, including stored sessions, while model requests can still go to the Claude API. Match each data rule to the layer it names before you tell an auditor it is met.\n\nA. A tunnel changes how Anthropic reaches MCP servers inside the network. It does not change where session history is stored.\n\nB. Files and commands would stay on the supplier's workers, yet the session's history and its tool results would still be stored by Anthropic's service, so the rule is not met.\n\nC. History is still stored outside the supplier's infrastructure for as long as each session exists, and the rule is about where it sits, not for how long.\n\nD. Correct. Self-hosted Managed Agents stores agents, sessions and session history on the supplier's infrastructure, keeps the harness and definitions, and still allows model requests to the API.",
      "sources": [
        "https://platform.claude.com/docs/en/managed-agents/choosing-an-environment"
      ]
    },
    {
      "id": "developer-professional-credfarmer-2-29",
      "scenario": "",
      "domain": 3,
      "stem": "A tool owner for a literature-search agent reviews last month's calls. Each search call succeeds, and each trace reads sensibly on its own. Grouped over 40,000 calls, 68% of queries add a publication year the user never asked for. Those calls return far fewer relevant papers than calls without a year. The search service is a shared index the team cannot change, and it bills per call. The agent's other tools show no such pattern, and its queries are otherwise well formed. Which change most directly fixes this?",
      "options": [
        "Route the search calls to a larger model tier for this specialist field, then compare relevant papers per query against last month's calls.",
        "Change the search service to treat the year as a ranking hint rather than a filter, then compare relevant papers per query next month.",
        "Rewrite the search tool's description to add a year only when the user gives one, then compare the query distribution next month.",
        "Have the agent retry without the year when a search with a year returns few results, then compare relevant papers per user request next month."
      ],
      "answer": 2,
      "explanation": "Steer a biased tool argument through the tool description.\n\nNo single call fails, but the aggregate shows a habit: an unrequested year narrows most queries and hurts results. The habit sits in how Claude fills one tool's parameter, so the direct fix is to say in that tool's description when a year belongs in the query. The index cannot change, and retries add billed calls. Then measure the argument distribution again to confirm the habit is gone. Patterns across many calls often point to a tool description, not to the model.\n\nA. The queries are otherwise well formed and the other tools are fine, so nothing points to a model limit that a larger tier would fix.\n\nB. The search service is a shared index the team cannot change, and the cause is the argument Claude writes, not how the service reads it.\n\nC. Correct. The bias is in how Claude fills this one parameter, and the tool description is where that behavior is steered.\n\nD. A retry treats the symptom after each narrowed search and adds billed calls, while the habit of adding the year stays in place.",
      "sources": [
        "https://www.anthropic.com/engineering/writing-tools-for-agents"
      ]
    },
    {
      "id": "developer-professional-credfarmer-2-30",
      "scenario": "",
      "domain": 2,
      "stem": "An airline team calls the Messages API over raw HTTP and retries by its own list of status codes, which includes 500. A month of logs splits the 500 responses in two, both spread evenly over the month. The larger part succeeds on the second attempt. The smaller part still fails after six, and its headers include x-should-retry: false. Both parts carry api_error and no retry-after. A sister service on the Anthropic SDK, with default retries, makes one attempt on that smaller part. Which retry design fits this evidence?",
      "options": [
        "Read the retry-after header on each response, wait as long as it says within a limit, and use the status list when it is absent.",
        "Count the failures in a moving window, pause the retries while the count is high, and use the status list when it falls again.",
        "Read the error type in each response body, retry the api_error ones with backoff up to a limit, and treat other types as final.",
        "Read the x-should-retry header on each response, retry within a limit where it allows, and use the status list when it is absent."
      ],
      "answer": 3,
      "explanation": "The response says whether to retry.\n\nOne status covers two different failures here, so a status list cannot separate them. The response itself can: the part that never recovers carries x-should-retry set to false, and the SDK service follows it by stopping after one attempt. A hand-written client should follow the same header, with backoff and an attempt limit, and fall back on status codes only when the header is missing. Retry rules should use the most specific signal that the service gives.\n\nA. This header sets how long to wait when it is sent. No 500 here carries it, so the status list would go on deciding as it does now.\n\nB. A pause suits an outage, when failures come together. These are spread over the month, and the larger part recovers on a plain second attempt.\n\nC. Error types do separate some failures. Both parts here carry the same type, so the smaller part would still be retried up to the limit.\n\nD. Correct. The header separates the two groups that share one status, and the list remains for responses that do not carry it.",
      "sources": [
        "https://platform.claude.com/docs/en/api/errors"
      ]
    },
    {
      "id": "developer-professional-credfarmer-2-31",
      "scenario": "",
      "domain": 2,
      "stem": "A capacity planner drafts a limit increase request for a service on Claude Platform on AWS. The draft gives yesterday's total input tokens for all models together, with cache reads included. Most of that volume is cache reads on one model. Neither model counts cache reads toward its input limit. Traffic runs four times higher for two morning hours, and only a second model returns 429s. Which revision makes the request sound?",
      "options": [
        "Give peak input and output tokens per minute for the second model, with cache reads counted in the input, so the figure shows all prompt traffic.",
        "Give the average input and output tokens per minute for the second model across the whole day, with tokens read from the cache left out of the input.",
        "Give peak input and output tokens per minute for the second model during the morning hours, with tokens read from the cache left out of the input.",
        "Give peak input and output tokens per minute for both models together, with cache reads left out, so that one request covers the whole service."
      ],
      "answer": 2,
      "explanation": "Ask for the limit that binds, at its peak.\n\nThe 429s come from one model during a short morning peak, and neither model counts cache reads toward its input limit. So the request should state peak tokens per minute, input and output, for that model alone, with cache reads left out. The form asks for peak figures, not daily totals, and the numbers apply to each model chosen. A limit request should describe the limiter that binds, in its units and at the moment it binds.\n\nA. Counting cache reads fits a model that counts them, but neither model here does, so including them overstates the figure the limit uses.\n\nB. An average fits flat traffic, but this traffic runs four times higher for two morning hours, so a daily average understates the rate behind the 429s.\n\nC. Correct. Peak per-minute figures for the model that fails, without cache reads, describe exactly the limit that binds and when it binds.\n\nD. Combining models fits when all of them hit limits, but only the second model returns 429s, and the form's numbers apply to each model chosen.",
      "sources": [
        "https://platform.claude.com/docs/en/build-with-claude/claude-platform-on-aws"
      ]
    },
    {
      "id": "developer-professional-credfarmer-2-32",
      "scenario": "",
      "domain": 8,
      "stem": "Six Claude Code sessions run isolated in worktrees with the sandbox off. Tool errors show that their direct edits to the main checkout are refused. Yet a generated client file in the main checkout changes every day. A trace shows a code generation script, run from inside a worktree, that copies its output to a fixed absolute path in the main checkout. What should the security engineer change?",
      "options": [
        "Turn on the sandbox so shell commands write only to their working directory and allowed paths, and make the script write inside the worktree.",
        "Keep the sandbox off and add deny rules for the Edit and Write tools on main checkout paths, so no session can change files there from a worktree.",
        "Give each subagent its own worktree as well, so that every process the six sessions start runs inside an isolated checkout of its own.",
        "Add a line to CLAUDE.md telling every session not to write into the main checkout and to keep generated files inside its own worktree."
      ],
      "answer": 0,
      "explanation": "Isolation checks do not see shell writes.\n\nThe worktree isolation checks read the path an edit targets, the directory a command runs in and the command text. They do not track which files a shell command writes, so a copy to an absolute path gets through. The tool errors show the edit path is already closed. The sandbox limits where commands can write, and moving the output into the worktree removes the need. Match the control to the path the write really takes.\n\nA. Correct. The sandbox limits where shell commands can write, which is the one path the isolation checks leave open, and the script no longer needs the main checkout.\n\nB. Edit and Write calls to the main checkout are already refused, and a copy command in a script uses neither tool, so new deny rules miss it.\n\nC. The script copies to a fixed absolute path, so it would write the same file from any worktree that a subagent runs in.\n\nD. The tool errors show the sessions already avoid direct edits. The write comes from a script, and an instruction is not a control on what it copies.",
      "sources": [
        "https://code.claude.com/docs/en/worktrees",
        "https://code.claude.com/docs/en/sandboxing"
      ]
    },
    {
      "id": "developer-professional-credfarmer-2-33",
      "scenario": "",
      "domain": 4,
      "stem": "At a language-learning publisher, a configuration change made some English lesson replies contain stray characters from other scripts, and learners saw them for three days. The nightly Claude grader scores helpfulness and stayed flat at 4.3 out of 5. A trial Claude judge missed short stray strings, even with each lesson's expected scripts listed in its prompt. A short script finds characters outside those scripts with no false matches. The deployment gate already runs every lesson type through a new configuration before release. Which change would most directly stop a repeat from reaching learners?",
      "options": [
        "Add a Claude judge to the deployment gate whose rubric lists each lesson's expected scripts and asks it to quote any character that falls outside them.",
        "Release each configuration change to a small canary group of learners first, run the script check on their replies, and stop the rollout on any stray character.",
        "Run the script check on a sample of live replies every hour, and roll the configuration back automatically when a reply has characters outside its lesson's scripts.",
        "Add the script check to the deployment gate's run of every lesson type, and fail any change whose replies contain characters outside the expected scripts for their lesson."
      ],
      "answer": 3,
      "explanation": "Catch an exact symptom with a script.\n\nThe symptom is exact: characters outside a lesson's expected scripts, which a script finds with no false matches. The deployment gate already runs every lesson type through a new configuration, so the script check there fails a bad change before any learner sees it. An hourly monitor and a canary both catch the fault only after some learners met it, and a Claude judge already missed short strings with the scripts listed. When a failure can be checked deterministically, check it before release.\n\nA. The gate is the right place, but a trial Claude judge already missed short stray strings even with the expected scripts listed, while the script finds them reliably.\n\nB. A canary limits how many learners are exposed, but canary learners would still see the stray characters, and the gate can stop the change before anyone does.\n\nC. A live monitor with rollback suits faults that appear without a release, but this one came from a configuration change, and learners would still see it until the next sample.\n\nD. Correct. The gate already exercises every lesson type, and the script finds the exact symptom with no false matches, so a faulty change fails before release.",
      "sources": [
        "https://www.anthropic.com/engineering/a-postmortem-of-three-recent-issues"
      ]
    },
    {
      "id": "developer-professional-credfarmer-2-34",
      "scenario": "",
      "domain": 5,
      "stem": "A port operator's plugin is gated in CI by plugin evals, with the judge model pinned by full model ID. Eleven of 60 cases change verdict between runs of the same unchanged plugin, and every run completes without an error or abort. All eleven call a berth-booking tool that an agent mock answers from written instructions. Transcripts show the plugin sends identical calls each time but gets back different free berths. Cases whose mocks return fixed text never change verdict. Which two changes make these eleven cases repeatable? (Select TWO.)",
      "options": [
        "Pass the judge model flag with a newer full model ID on each CI run, so that the agent mock answers from one fixed judge across runs.",
        "Copy the berth mock's answers that a clean run saved under mock-recordings into the replay folder beside that mock, and commit it with the mocks.",
        "Add an expect block to the berth mock that checks the dates and berth size the plugin sends, so that a malformed call aborts the run.",
        "Rewrite the berth mock as a plain mock file whose body returns free berths from a committed fixture chosen by the call's input.",
        "Lower the gate's threshold for the eleven cases and raise their runs to five, so that one run that meets odd berths does not fail the gate."
      ],
      "answer": [
        1,
        3
      ],
      "explanation": "Fixed tool answers make verdicts repeatable.\n\nThe plugin sends the same calls every time, and the only cases that flip are the ones whose tool answers a model writes fresh on each call. Cases with fixed-text mocks never flip. Either fix gives identical calls identical answers: adopt and commit recordings from a clean run so later runs answer from them with no model call, or replace the agent mock with a plain mock that returns committed fixture data. A gate is only repeatable when the facts the agent meets are fixed.\n\nA. The judge is already pinned, and an agent mock still writes a fresh answer on each call, so the free berths can still differ between runs.\n\nB. Correct. Each run completes cleanly, so its berth answers are saved, and once copied into the replay folder they answer the identical calls with no model call.\n\nC. Transcripts show the plugin already sends identical calls, so checking its input finds nothing, and the mock's answers still differ between runs.\n\nD. Correct. A plain mock returns its file body, and fixture data chosen by the input gives the same answer to the same call each time.\n\nE. The plugin is still graded against facts that change from run to run, so a looser threshold hides the flips instead of making the cases repeatable.",
      "sources": [
        "https://code.claude.com/docs/en/plugin-evals"
      ]
    },
    {
      "id": "developer-professional-credfarmer-2-35",
      "scenario": "",
      "domain": 2,
      "stem": "A publishing platform runs a Managed Agents coordinator that lists a summarizer agent among its subagents. The summarizer's model was retired, so the team updated the summarizer to a current model with the same inference geography. Sessions started directly on the summarizer now work. Sessions created on the coordinator still return a 400 error. The coordinator's own model and its advisor model are both active. Its only change since spring was an update to its description, sent without the subagent list. What explains the error?",
      "options": [
        "The coordinator's list still pins the summarizer version resolved when the list was last sent, and that pinned version names the retired model.",
        "The coordinator's advisor model was retired with the summarizer's model, and a session on an agent whose advisor model is retired returns a 400.",
        "The updated summarizer pins a different inference geography from the coordinator, and a geography mismatch with a listed agent is rejected with a 400.",
        "The description update without the list cleared the coordinator's subagents, and a coordinator left with delegation on and no listed agents is refused."
      ],
      "answer": 0,
      "explanation": "The coordinator still pins the old summarizer.\n\nA coordinator's subagent list is snapshotted when the coordinator is created or updated, and the listed agents stay pinned to the versions resolved then. Updating the summarizer made a new version, but the coordinator still references the old one, which names a retired model, so session creation returns a 400. The description update did not resend the list, which keeps the old pins. After a listed agent changes, update the agent that lists it so the list references the new version.\n\nA. Correct. Listed agents stay pinned to the versions resolved when the list was saved, so the coordinator still points at the summarizer version with the retired model.\n\nB. A retired advisor model would cause a 400, but the stem says the coordinator's advisor model is active, so the cause lies in the listed agent.\n\nC. A geography mismatch is rejected with a 400, but the summarizer kept the same inference geography, so no mismatch exists here.\n\nD. An update that does not send the subagent list keeps the versions already pinned, so the list is still there and its stale pin is what fails.",
      "sources": [
        "https://platform.claude.com/docs/en/managed-agents/migration",
        "https://platform.claude.com/docs/en/managed-agents/multiagent-orchestration"
      ]
    },
    {
      "id": "developer-professional-credfarmer-2-36",
      "scenario": "",
      "domain": 1,
      "stem": "An aerospace team's agent calls a simulation tool on a remote MCP server. Client and server both declare the Tasks extension, each call returns a task handle within a second, and a simulation runs for up to six hours. The client keeps the handle in process memory. After a client redeploy, the agent called the tool again. The server log shows the first job completed, its result unfetched and inside its TTL, while a second paid job runs. Engineers sometimes rerun the same inputs on purpose. Which change should the integration engineer make?",
      "options": [
        "Have the client write each task ID to durable storage when it arrives, and after a restart poll those tasks before it calls the tool again.",
        "Have the server match a new call to a working or completed task with the same inputs, and hand back that task's ID instead of starting a job.",
        "Have the client drain before each redeploy, polling its open tasks to a terminal status and fetching their results before the old process stops.",
        "Ask the server to give each task a longer TTL, so that a finished job's result can still be fetched well after a client redeploy ends."
      ],
      "answer": 0,
      "explanation": "A task ID only helps if it survives restarts.\n\nThe server did its part: the first job finished and its result was still inside its TTL. The client lost the only link to it because the task ID lived in process memory, so after the redeploy it started a fresh paid job. A task ID is a durable handle only if the client stores it durably. Storing it and polling after a restart collects the first result, survives crashes, does not hold up deploys and leaves deliberate reruns possible.\n\nA. Correct. The stored ID lets the restarted client poll the finished task and fetch its result, so no second paid job is started.\n\nB. Engineers rerun the same inputs on purpose, so matching by inputs would block jobs they want, and the client still keeps no record of its own tasks.\n\nC. A simulation runs for up to six hours, so draining holds up every deploy, and a crash still loses the task IDs held in memory.\n\nD. The first result was still inside its TTL when the second job started, so a longer TTL changes nothing while the client keeps no record of the task.",
      "sources": [
        "https://modelcontextprotocol.io/extensions/tasks/overview"
      ]
    },
    {
      "id": "developer-professional-credfarmer-2-37",
      "scenario": "",
      "domain": 3,
      "stem": "A reliability engineer at a cloud hosting firm joins Claude Code api_error events to the logs of an outbound inspection proxy on request_id. Claude Code calls the Anthropic API directly with no custom base URL. The join works for errors that returned a status code but fails for timeouts, which got no response and have an empty request_id. The proxy records each request's headers. Several requests often run at once in one session, and the engineer needs the exact attempt that timed out. Which change makes the timeouts match?",
      "options": [
        "Join on session.id and the nearest event timestamp in the proxy log, so that each timeout pairs with the proxy entry sent closest to it in time.",
        "Join each timeout to the request_id of its next successful retry, so that each timeout pairs with a proxy entry that a server ID already names.",
        "Have the proxy also record the request-id header from each API response and join on it, so that both logs carry the same server-made ID.",
        "Join on the client_request_id attribute of each api_error event, so that each timeout pairs with the proxy entry carrying the same request header."
      ],
      "answer": 3,
      "explanation": "Use the client-made ID for failed requests.\n\nThe server assigns request_id in its response, so a timeout that never got a response has nothing to join on, from either log. client_request_id is created by Claude Code and sent as the x-client-request-id header on first-party connections, so the proxy already records it with the request. It stays on the api_error event for timeouts. Time windows and retries cannot single out one of several requests in flight. For failures, join on an ID the client creates before the request leaves.\n\nA. Several requests run at once in one session, so the nearest timestamp can pair a timeout with another request's proxy entry.\n\nB. The retry is a different request with its own ID, so the join would point at it and hide the exact attempt that timed out.\n\nC. The timed-out attempts got no response, so there is no response header for the proxy to record, and the join still fails for them.\n\nD. Correct. Claude Code creates this ID and sends it as the x-client-request-id header, so it exists for timeouts that never got a server ID.",
      "sources": [
        "https://code.claude.com/docs/en/monitoring-usage"
      ]
    },
    {
      "id": "developer-professional-credfarmer-2-38",
      "scenario": "",
      "domain": 5,
      "stem": "A hotel group grades its guest assistant every night. The fixed grading budget covers about 900 conversations, drawn at random at 2% of traffic, and about four of them are in Thai. The overall score has been flat for six weeks. Two hotels in Thailand say the Thai replies became unreliable this month. In the nightly report, the Thai score jumps between 0% and 100%. Which change lets the report confirm or dismiss the complaint?",
      "options": [
        "Draw 4% of all traffic each night, and move the grading to a cheaper judge model so that twice the conversations fit in the same budget.",
        "Draw a fixed quota of Thai conversations each night within the budget, score each language by itself, and weight the overall figure by traffic.",
        "Translate the English regression cases into Thai, run them every night, and use that pass rate as the Thai line in the quality report.",
        "Keep the draw as it is, and open a Thai investigation only when the overall score also falls, since swings in one language are mostly noise."
      ],
      "answer": 1,
      "explanation": "A small segment needs its own sample.\n\nFour conversations cannot give a stable score, which is why the Thai line jumps between its limits. They also form less than half a percent of the sample, so the overall figure stays flat whatever happens to them. Giving Thai its own larger draw makes its score readable, and weighting by traffic keeps the overall figure honest. The budget holds because some English grading moves to Thai. Report a segment separately when its users can fail unseen.\n\nA. Twice the uniform draw gives about eight Thai conversations a night, which still cannot settle. It also changes the judge, so the trend line is broken for all languages.\n\nB. Correct. Thai gets enough graded conversations to show a trend, the cost stays fixed, and the traffic weights stop the extra Thai cases from distorting the total.\n\nC. Translated cases are not what Thai guests send, and they repeat old English situations. Their pass rate can stay high while live Thai replies get worse.\n\nD. Thai is far too small a part of the sample to move the overall score. Waiting for that movement means the complaint is never investigated.",
      "sources": [
        "https://platform.claude.com/docs/en/about-claude/use-case-guides/ticket-routing",
        "https://platform.claude.com/docs/en/test-and-evaluate/develop-tests"
      ]
    },
    {
      "id": "developer-professional-credfarmer-2-39",
      "scenario": "",
      "domain": 6,
      "stem": "A FinOps partner at a chip tools company reviews a savings plan. A nightly job runs stateful Managed Agents sessions that read a repository, call tools and write a report, and no one waits for it. The plan applies the Batch API discount to all of the job's tokens because the work is unattended. One step in each run scores independent records with a single prompt and no tools. What should the partner do with the plan?",
      "options": [
        "Approve the plan as written, since unattended overnight work is what the Batch API discount is meant for and no one waits on the report.",
        "Keep the discount, but submit each whole session as one request inside a Message Batch so the stateful loop runs at the batch rate.",
        "Keep the discount on the session token lines but drop it from session runtime, since only token charges qualify for batch pricing.",
        "Remove the batch discount from the session forecast, and price only the single-prompt scoring step as a separate Message Batches job."
      ],
      "answer": 3,
      "explanation": "Managed Agents sessions have no batch mode.\n\nThe Batch API discount belongs to Message Batches requests. Managed Agents sessions are stateful and interactive and have no batch mode, so the plan's discount on all session tokens is wrong whether or not anyone waits. The scoring step is different: independent records, one prompt, no tools. That shape fits Message Batches, so it alone can earn the discount. Being unattended does not make work batchable. Its shape does.\n\nA. Being unattended does not qualify session tokens for the discount. Sessions have no batch mode, so the forecast overstates the savings.\n\nB. A stateful loop that reads a repository and calls tools is not a single Messages request, so a session cannot be placed inside a batch.\n\nC. Session tokens do not get the batch discount either, because sessions have no batch mode. Splitting the lines still overstates the savings.\n\nD. Correct. It takes out a discount that sessions cannot get, and moves only the one-prompt, no-tool step that fits Message Batches.",
      "sources": [
        "https://platform.claude.com/docs/en/about-claude/pricing"
      ]
    },
    {
      "id": "developer-professional-credfarmer-2-40",
      "scenario": "",
      "domain": 2,
      "stem": "A software company's gateway in front of the Anthropic API permits a fixed list of beta header values taken from last spring's traffic, and it passes request bodies untouched. After each Claude Code update, developers get 400 errors naming a new field until someone edits the list. Direct calls to the API from the same client version succeed. The incident record asks for the change that stops the outage from repeating. What should the gateway operator do?",
      "options": [
        "Strip the body fields that pair with unknown header values as well, so that each request stays consistent and reaches the API.",
        "Add this release's header values to the permitted list, and ask the client team to send the next values ahead of each release.",
        "Forward the anthropic headers and request bodies unchanged, and test each new client release against the gateway before developers get it.",
        "Hold developers on the current Claude Code release through managed settings until the gateway team can plan the list changes."
      ],
      "answer": 2,
      "explanation": "Stop allowlisting what the client sends.\n\nEach Claude Code release adds beta header values and body fields that pair with them. A gateway that permits only a fixed list drops the new header while the body still carries the field, so the API rejects the request. Direct calls work, which shows the gateway is the cause. Forwarding anthropic headers and bodies unchanged removes the cause, and testing each release before it reaches developers catches the next break early. Edits to the list only move the outage to the next release.\n\nA. Removing the fields ends the error by switching off the capability that developers asked for, so it trades the outage for lost features.\n\nB. Each release brings new values, so a list kept by hand breaks again whenever a value arrives late or is missed.\n\nC. Correct. Forwarding unchanged removes the cause, and testing each release before developers get it catches anything else the gateway breaks.\n\nD. Holding the client leaves the fixed list in place and keeps developers from fixes, and the outage returns on the next update.",
      "sources": [
        "https://code.claude.com/docs/en/llm-gateway-rollout"
      ]
    },
    {
      "id": "developer-professional-credfarmer-2-41",
      "scenario": "",
      "domain": 8,
      "stem": "A hospital group's managed settings turn on the lock that limits the MCP allowlist to managed entries. The allowlist holds four serverName entries and nothing else, and all four approved servers are remote. Tool telemetry shows a developer calling tools on an outside host through a server saved as \"records\", which is one of the four names. The security engineer must block any substitute, remote or local, and the four approved servers must still load. Which change does that?",
      "options": [
        "Keep the four serverName entries, and add serverUrl entries for the approved addresses to the same allowlist.",
        "Replace the four serverName entries with serverUrl entries that hold the address of each approved server.",
        "Keep the four serverName entries, and add a serverUrl entry for the outside host to the managed denylist.",
        "Replace the four serverName entries with serverCommand entries that hold the start command of each approved server."
      ],
      "answer": 1,
      "explanation": "A server name is only a label.\n\nA name entry matches only the label a developer chooses for a server, so any server can carry an approved label. The managed lock works as designed here: the substitute matches the managed list. Address entries identify the remote servers themselves. Name entries must also go, because a local server under an approved name still matches while no command entries exist. When an allowlist is a security control, match on something the user cannot choose.\n\nA. Remote servers would have to match an address, but with no command entries in the list, a local server saved under an approved name still loads.\n\nB. Correct. Remote servers must match an approved address, and with no name or command entries left, a local substitute matches nothing.\n\nC. A denylist entry blocks one address. A different host, or a local server, saved under an approved name would still match the allowlist and load.\n\nD. Command entries match local servers only. The four approved servers are remote, so they would match nothing and stop loading.",
      "sources": [
        "https://code.claude.com/docs/en/managed-mcp"
      ]
    },
    {
      "id": "developer-professional-credfarmer-2-42",
      "scenario": "",
      "domain": 1,
      "stem": "A retailer's Claude Code session was publishing supplier price files through a script when the host lost power during supplier 7's file. The resumed transcript ends with that call and no result. The script writes its run log on the host only at a normal exit. The supplier portal records each publish in its own log at once, and its price pages refresh overnight. It accepts repeat files and charges a penalty for each. Suppliers 8 to 19 still wait. What should the operations engineer do first?",
      "options": [
        "Open supplier 7's price page in the portal, and have the session publish the file if the page still shows the old prices.",
        "Have the session publish supplier 7's file again under the same name and version, so that the portal can drop a duplicate.",
        "Look up supplier 7 in the portal's publish log, and have the session publish the file if the log holds no entry for it.",
        "Read the script's run log on the host for supplier 7, and have the session publish the file if the log holds no success line."
      ],
      "answer": 2,
      "explanation": "Confirm the outcome before continuing.\n\nA tool that was still running when the process ended is not run again on resume, and its result is not in the transcript. The session therefore cannot know whether supplier 7 was published. The portal's log is written at once, so it holds the real effect. Checking it first avoids both a skipped file and a second publish with its penalty. After a crash, settle any call with outside effects from the system that received it.\n\nA. Price pages refresh overnight, so the old prices would show for now even if the file had been accepted.\n\nB. The portal accepts repeat files and charges for each, so nothing would drop the duplicate. This would suit a portal that recognizes a repeat.\n\nC. Correct. The portal records each publish at once, which is the one fact that neither the transcript nor the host can supply.\n\nD. The script writes this log only at a normal exit, so a power cut leaves no line even when the file went out.",
      "sources": [
        "https://code.claude.com/docs/en/sessions"
      ]
    },
    {
      "id": "developer-professional-credfarmer-2-43",
      "scenario": "",
      "domain": 7,
      "stem": "A platform engineer at a defense supplier runs an Agent SDK container. Model calls go to a local proxy through ANTHROPIC_BASE_URL, and the proxy adds the API key. For a private package registry, the team set HTTPS_PROXY to the same proxy, yet the registry logs show unauthenticated requests. Security policy forbids any secret inside the container and forbids trusting any new certificate there. The agent must still fetch packages from that registry. Which design fits?",
      "options": [
        "Keep HTTPS_PROXY and give the proxy a credential injector filter that adds the registry's authorization header to requests bound for the registry host.",
        "Keep HTTPS_PROXY and run a TLS-terminating proxy that decrypts registry traffic and adds the token, with its certificate trusted only for that host.",
        "Have the agent fetch packages through an MCP server outside the container, which sends each request to a proxy that adds the registry token.",
        "Mount the registry token as a read-only file that only the package manager's user can read, so shell commands run by the agent cannot see it."
      ],
      "answer": 2,
      "explanation": "An encrypted tunnel cannot carry an injected header.\n\nThe proxy can add the API key to model calls because those reach it as plain requests through the base URL. Registry traffic through HTTPS_PROXY is an end-to-end encrypted tunnel, so the proxy cannot add a header to it. Policy rules out both a secret in the container and a trusted interception certificate. A custom tool or MCP server outside the boundary makes the authenticated call itself, so the agent never holds the token. Match the injection method to what the proxy can actually see.\n\nA. Through HTTPS_PROXY the registry connection is an encrypted tunnel, so the proxy cannot see the request or add a header to it.\n\nB. Trusting the proxy's certificate inside the container, even for one host, is the new certificate that the security policy forbids there.\n\nC. Correct. The authenticated request happens outside the agent's boundary, so no secret enters the container and no new certificate needs trusting.\n\nD. Policy forbids any secret inside the container, and file permissions do not change the fact that the token is stored there.",
      "sources": [
        "https://code.claude.com/docs/en/agent-sdk/secure-deployment"
      ]
    },
    {
      "id": "developer-professional-credfarmer-2-44",
      "scenario": "",
      "domain": 1,
      "stem": "A retail and travel group trialed programmatic tool calling on two kinds of traffic. Stock checks call one inventory tool for dozens of stores and need only the shortages back, and there billed input tokens fell by a third at equal accuracy. Booking chats make one or two calls in sequence, and Claude must reason over each reply before the next call. There, cost rose slightly at equal accuracy. How should the group configure the tools?",
      "options": [
        "Allow the code execution caller on every tool, since the average across both kinds of traffic still shows a saving.",
        "Leave every tool on direct calling, since one of the two kinds of traffic became more expensive during the trial.",
        "Allow the code execution caller on the inventory tool only, and leave the booking tools on direct calling as they are today.",
        "Allow both direct and code execution callers on every tool, so that Claude can pick the cheaper path on each request."
      ],
      "answer": 2,
      "explanation": "Enable code calling per workload shape.\n\nProgrammatic calling trades a small fixed overhead for savings on tool results and round trips. The stock checks are a fan-out over many stores where only a filtered answer is needed, and the trial shows a third fewer billed tokens. The bookings are strictly sequential, and the script cannot skip the model's reasoning between calls, so they only pay the overhead. Set the caller per tool from measured traffic, not from an average across different shapes.\n\nA. An average hides the booking traffic, which pays the container and script overhead on every chat for no gain in accuracy.\n\nB. This gives up a measured one-third saving on the stock checks because of a cost rise that applies only to the bookings.\n\nC. Correct. The fan-out inventory checks keep their measured saving, and the sequential booking calls avoid an overhead that the trial showed buys nothing.\n\nD. The guidance is to choose one caller per tool because it guides Claude more clearly, and the trial already shows which caller fits each tool.",
      "sources": [
        "https://platform.claude.com/docs/en/agents-and-tools/tool-use/programmatic-tool-calling"
      ]
    },
    {
      "id": "developer-professional-credfarmer-2-45",
      "scenario": "",
      "domain": 1,
      "stem": "At a health insurer, a Managed Agents session runs ten claim-checking subagents. One subagent's permission request reached the primary stream at 09:02. The client showed it to a reviewer at 09:51, a few seconds after the session status went idle, and the reviewer allowed it at once. The other nine subagents worked until 09:51, and reviewers' queues were empty all morning. Which change removes the wait?",
      "options": [
        "Open a separate stream for each subagent's thread, so that a request has been seen before the session status goes idle.",
        "Have the client pass each permission request to a reviewer when its event arrives, while other subagents are still working.",
        "Run three subagents in each session rather than ten, so that the session goes idle earlier and reviewers are asked sooner in the day.",
        "Add reviewers and a second review queue, so that more people are free to answer when a group of requests comes through together."
      ],
      "answer": 1,
      "explanation": "Answer requests before the session goes idle.\n\nThe client waits for the session to go idle, and that happens only when no thread is running. With ten subagents, one request can sit for as long as the slowest of the others works. The request was on the primary stream from the start, with the thread that raised it named, and the server routes the answer back. Handle each request when its event arrives. A session-level status describes all the threads, so it is a poor signal for one of them.\n\nA. The request was already on the primary stream at 09:02. Seeing it a second time does not help while the client still acts on the idle status.\n\nB. Correct. The event was available at 09:02, and nothing requires the client to wait for the other nine subagents.\n\nC. Fewer subagents may shorten some waits, but a request would still sit until the others stop. The session would also lose most of its parallel work.\n\nD. The queues were empty and the reviewer answered at once, so review capacity was not the limit. The client held the request for 49 minutes.",
      "sources": [
        "https://platform.claude.com/docs/en/managed-agents/session-threads"
      ]
    },
    {
      "id": "developer-professional-credfarmer-2-46",
      "scenario": "",
      "domain": 7,
      "stem": "A motor insurer runs a claims agent in production. A guardrail removes each field that the schema tags as personal before a log line is stored, and its dashboard shows zero tagged fields stored in 90 days. A sampled line holds a tool's whole response: status, expected date and next_step, none tagged. The next_step text, typed by adjusters, gives a name and a phone number. New integrations add free-text fields each week, and on-call staff use only claim number and status. How should the guardrail owner act?",
      "options": [
        "Treat the zero as covering tagged fields only, stop storing whole responses, and add a check on the text that log lines hold.",
        "Treat the agent as the source, and tell it in its system prompt to leave customer details out of the tool responses it handles.",
        "Treat the tag lookup as faulty, replay the sampled line through the guardrail, and repair the lookup before relying on the zero.",
        "Treat next_step as a missing tag, add it to the schema's personal fields, and review the list of tags again each quarter."
      ],
      "answer": 0,
      "explanation": "A clean result covers only what was inspected.\n\nThe guardrail looks for tagged fields, and none was stored, so its zero is accurate and narrow. The personal data sits inside free text that no tag describes, and the sampled line shows it in the log now. Nobody needs the whole response, so it leaves the log, and a second layer tests what the stored lines contain. A clean guardrail result is evidence about the thing it inspects. Ask what it does not read before you rely on it.\n\nA. Correct. The result says nothing about free text, so whole responses leave the log and a new check reads the content that the first layer does not.\n\nB. Adjusters type the text and the log stores the tool's response, so the agent does not write this data. A prompt to the agent cannot remove it from the line.\n\nC. The guardrail worked as designed, because none of the three fields is tagged. A replay would give the same correct result.\n\nD. This fixes one field. Integrations add free-text fields each week, so the next ones would reach the log untagged until a review finds them.",
      "sources": [
        "https://academy.claude.com/courses/ai-native-sdlc-playbook/continuous-evals-in-ci"
      ]
    },
    {
      "id": "developer-professional-credfarmer-2-47",
      "scenario": "",
      "domain": 7,
      "stem": "A bank moved a payment-notes service to Workload Identity Federation by setting the federation environment variables. A manual test exchange from an engineer's laptop worked. Since the release the service has run without errors, but authentication history shows no exchange from production, and the Console still records its usage under the old API key. The container's base layer exports ANTHROPIC_API_KEY for a tool that was removed last year. In a staging copy, setting that variable to an empty value made every request fail authentication. The service must not go down during the change. What should the team do?",
      "options": [
        "Point ANTHROPIC_PROFILE at a federation profile, since a profile outranks those variables, and then delete the key.",
        "Blank the variable in the deployment settings, so that the SDK skips it and exchanges a token, then delete the key.",
        "Rerun the test exchange from the laptop, check that it appears in authentication history, and then delete the key in the Console.",
        "Unset the variable wherever the service runs, confirm with ant auth status that federation is now the source, and then delete the key."
      ],
      "answer": 3,
      "explanation": "A leftover key hides a finished migration.\n\nThe SDK takes credentials from the highest source that has any, and an API key in the environment ranks above federation. That explains a healthy service with no exchanges. The variable has to be unset, not emptied, in each place the service runs, and the check has to be made from inside it. Only when federation is seen to win is the key unused and safe to delete.\n\nA. A profile outranks the federation variables but ranks below an API key, so the service would keep using the key until its deletion broke it.\n\nB. Staging already shows the empty value holding its place in the order, so every request would fail with an empty credential. The variable has to be unset.\n\nC. A laptop test does not show which credential the service uses. The variable would still win there, and the service would fail with a deleted key.\n\nD. Correct. It removes the source that wins, proves which source took over, and only then takes the key away.",
      "sources": [
        "https://platform.claude.com/docs/en/manage-claude/workload-identity-federation",
        "https://platform.claude.com/docs/en/manage-claude/wif-reference"
      ]
    },
    {
      "id": "developer-professional-credfarmer-2-48",
      "scenario": "",
      "domain": 3,
      "stem": "An incident tool at a game studio rebuilds each Claude Code session by sorting its events on event.sequence. For sessions a developer resumed the next morning, tool results appear before the prompts that caused them, and some sequence values repeat. Sessions finished in one sitting look correct. Clocks on the developer machines are synced, but many events share a timestamp with the prompt or API call next to them. Investigators need one timeline per session. What change fixes the rebuilt timelines?",
      "options": [
        "Group the events by prompt.id, and order the groups by the event.sequence value of the first event in each group.",
        "Sort by event.timestamp, and use event.sequence only to order the events inside a session that share the same timestamp.",
        "Sort by interaction.sequence first and then by event.sequence, since interactions number each prompt in the order it was sent.",
        "Sort by event.timestamp alone and ignore event.sequence, since the synced clocks place each event correctly across both processes."
      ],
      "answer": 1,
      "explanation": "The sequence counter is per process.\n\nevent.sequence starts at zero each time a Claude Code process starts. A resumed session keeps its session ID but takes sequence values from the new process, so values can go down or repeat inside one session. With synced clocks, the timestamp gives the true order across both processes, and the sequence settles the many events that share a timestamp. Before sorting on a counter, check what it counts and when it resets.\n\nA. The groups are still ordered by a counter that resets in the resumed process, so the morning prompts can sort before the evening ones.\n\nB. Correct. The timestamp orders the whole session across both processes, and the sequence settles events that share a timestamp, which happens often here.\n\nC. interaction.sequence is also counted per Claude Code process, so it resets in the resumed process in the same way as event.sequence.\n\nD. Many events share a timestamp, so a sort on time alone leaves those events in no set order. The sequence is still needed for ties.",
      "sources": [
        "https://code.claude.com/docs/en/monitoring-usage"
      ]
    },
    {
      "id": "developer-professional-credfarmer-2-49",
      "scenario": "",
      "domain": 5,
      "stem": "A tax software vendor serves its assistant on two models with one shared system prompt. Four lines were added at once and passed a 40-case tone suite run on the newer model only. Weeks later a wider suite showed lower task success on the older model and no change on the newer one. Nobody can say which line caused it, and two of the lines fixed real customer complaints. Which release criteria should the release board adopt for system prompt edits?",
      "options": [
        "Ship each added line as its own edit and run the tone suite on each served model before it ships, so that any drop traces back to one line.",
        "Run a broad task suite on the newer model, which most users reach, for every prompt edit, and ablate lines one at a time to see what each line changes.",
        "Run a broad suite on each served model for every prompt edit, and test removing lines one at a time to measure each line's effect on task success.",
        "Run a broad suite on each served model for every prompt edit, and revert the whole edit when task success drops on any model, so no regression stays live."
      ],
      "answer": 2,
      "explanation": "Broad per-model evals and line ablations.\n\nThe edit passed because the gate was narrow in two ways: it measured tone and not task success, and it ran only on the newer model, while the drop appeared on the older one. A broad suite on each served model would have shown the drop before release. Taking lines out one by one shows which line lowers task success, so the two lines that fixed complaints can stay. A shared system prompt reaches every model that reads it, so test every model and each line's effect.\n\nA. Shipping lines one by one gives attribution, but a tone suite does not measure task success, which is the metric that dropped.\n\nB. The drop appeared on the older model with no change on the newer one, so a gate that runs only on the newer model would still pass this edit.\n\nC. Correct. It measures task success on every served model and isolates each line, so the harmful line goes and the two useful ones stay.\n\nD. Reverting the whole edit also removes the two lines that fixed real complaints, and it still cannot say which line caused the drop.",
      "sources": [
        "https://www.anthropic.com/engineering/april-23-postmortem"
      ]
    },
    {
      "id": "developer-professional-credfarmer-2-50",
      "scenario": "",
      "domain": 5,
      "stem": "A corporate legal team runs an agent that reviews contracts, about 30 sessions a week. The owner expects a prompt change to lift correct clause findings by a few percentage points, and must decide within two weeks. Past sessions are stored with their contracts and the findings that lawyers later confirmed. One lawyer has time to grade new outputs. The proposal under review is a live A/B test. Which recommendation fits these conditions?",
      "options": [
        "Run both prompts several times on the stored sessions, have the lawyer grade the findings blind, and watch live sessions after release.",
        "Release the new prompt to all users at once, and go back to the old one if the share of negative ratings rises within two weeks.",
        "Split the weekly sessions evenly between the two prompts, run the live test for the full two weeks, and release the one with more correct findings.",
        "Run the live test with a looser significance level, and have the lawyer grade each arm, so that a gain of a few points can be called in time."
      ],
      "answer": 0,
      "explanation": "Low traffic rules out a live split.\n\nSixty sessions in two weeks, split in half, cannot separate a gain of a few points from chance. A live A/B test needs traffic that this agent does not have. Stored sessions with confirmed findings let both prompts face the same contracts, repeated runs average out variation, and a blind expert grade fits a legal task. Live watching then covers what the stored sessions lack. Match the method to the traffic and to the size of effect you expect.\n\nA. Correct. Both prompts are graded on the same confirmed material, with no need for traffic that will not arrive before the decision.\n\nB. With about 60 sessions, few users will rate, and a missed clause is rarely noticed at once. Users would meet the faults before the ratings show them.\n\nC. About 30 sessions per group is far too few for a gap of a few points. The leader after two weeks is largely decided by which contracts came in.\n\nD. A looser level does not add information. It makes a chance difference easier to accept, so the decision is faster and no more reliable.",
      "sources": [
        "https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents"
      ]
    },
    {
      "id": "developer-professional-credfarmer-2-51",
      "scenario": "",
      "domain": 4,
      "stem": "A land registry assistant has citations enabled on every PDF it receives. Answers from most files carry page citations. Answers from files sent by two older branch offices are checked as correct but never carry citations. A text extraction check finds no extractable text in those files, because each page is a photograph of paper. Prompt, model and request settings are identical for all files. What should the document engineer do?",
      "options": [
        "Add a system prompt instruction requiring a citation for each claim, with an example of the page citation format the registry expects.",
        "Re-enable citations on documents from the two branches, since a branch-level setting may be overriding the request flag for them.",
        "Run OCR on the branch files before sending them, so each page has extractable text that citations can point to.",
        "Flag answers from those branch files as possible hallucinations and hold them for manual review."
      ],
      "answer": 2,
      "explanation": "No extractable text means no citations.\n\nCitations point to text that the API extracts from a PDF. Claude cannot cite images, so a PDF made of page photographs gives it nothing to cite, even when it reads the pages well enough to answer correctly. The settings are the same for every file, so the difference lies in the data. Running OCR gives those files real text. When a feature works on some inputs and not others, compare the inputs before the configuration.\n\nA. Claude cannot cite images, however it is asked. A prompt rule cannot create the extractable text that a citation needs to point to.\n\nB. Request settings are identical for all files, and the other files in the same setup carry citations. Nothing at branch level is turned off.\n\nC. Correct. The files have no extractable text, and OCR adds the text layer that citations need, while prompt and settings stay as they are.\n\nD. The answers were checked as correct. Treating them as hallucinations blocks good answers while the missing text in the files stays unfixed.",
      "sources": [
        "https://platform.claude.com/docs/en/build-with-claude/citations"
      ]
    },
    {
      "id": "developer-professional-credfarmer-2-52",
      "scenario": "",
      "domain": 2,
      "stem": "A legal aid charity's assistant finds case notes with grep and file reads. An audit of 240 transcripts splits by wording. Lookups that repeat the notes' own words: 148 of 150 correct, each with a path an auditor can follow. Lookups in everyday words: 31 of 90 correct, with five or six keyword guesses, no hits, then a give-up. Doubling the turn limit added one correct answer. The users are volunteers who have not read the notes. The first group's accuracy and audit path must stay. Which change best fits the audit?",
      "options": [
        "Ask users to restate a failed question in the notes' terms, and run the keyword search again on the new wording.",
        "Start several subagents that search the notes with different keyword lists at once, and have a lead merge the files they find.",
        "Move all lookups to one vector index over the case notes, and retire the file tools to leave the agent one search method.",
        "Keep the file tools, and add a tool that searches the notes by meaning for the agent to call when keywords find nothing."
      ],
      "answer": 3,
      "explanation": "Add meaning search for the failing wording.\n\nFile search is doing well where the words match and must stay as it is. The failures are a vocabulary gap: more keyword attempts were tried and added almost nothing. A search by meaning can match different words, and as a second tool it leaves the exact lookups alone. Start with file search, and add semantic search when the failed queries show that they need more variations in wording.\n\nA. The volunteers have not read the notes, so they do not know those terms. The step hands the same guess to someone with less information.\n\nB. The subagents share the same keyword tool and the same vocabulary gap. Doubling the attempts by raising the turn limit already added almost nothing.\n\nC. This also moves the lookups that pass today. They need the accuracy and clear audit path of exact file search, which an index alone gives up.\n\nD. Correct. The exact lookups keep their tools and audit path, and the wording gap gets the one method that can match different words.",
      "sources": [
        "https://www.anthropic.com/engineering/building-agents-with-the-claude-agent-sdk"
      ]
    },
    {
      "id": "developer-professional-credfarmer-2-53",
      "scenario": "",
      "domain": 2,
      "stem": "A manufacturer's connectivity record covers a plant-control MCP server. Its firewall accepts no inbound connections, and security will not change that. The customer contract sets an availability target, and the risk register bars any production dependency whose provider gives no uptime commitment. The application that calls the Messages API already runs in the same network and reaches the server directly. The record proposes an MCP tunnel, whose current terms are research preview. Which design should the platform engineer approve?",
      "options": [
        "Package the server as a local stdio command on the application host, and register that command with the MCP connector in the Messages API request.",
        "Run the MCP tunnel with two replicas of its connector and proxy inside the network, so that the loss of one host does not interrupt plant calls.",
        "Connect to the server from the application with an MCP client, and pass its tools to the Messages API as client tools.",
        "Give the server an HTTPS address that accepts only Anthropic's published IP ranges, and list that address under mcp_servers in each request."
      ],
      "answer": 2,
      "explanation": "Use a client inside the network.\n\nTwo facts remove the hosted routes: nothing may come in through the firewall, and nothing without an uptime commitment may sit in the production path. MCP tunnels solve the first problem but are offered as is in preview, so they fail the second. The application already reaches the server, so it can hold the MCP connection itself and present the tools to Claude as ordinary client tools. Before choosing how Claude reaches a private server, check the network direction and the support terms of each route.\n\nA. The MCP connector only reaches servers exposed over HTTP. It cannot start or connect to a local stdio server, so the request would have no working connection.\n\nB. Extra replicas protect against losing a local host. The tunnel service itself is still provided as is in research preview, with no uptime commitment, so the risk register bars it.\n\nC. Correct. The application can already reach the server, so the calls need neither an inbound opening nor a preview service.\n\nD. The MCP connector would call the server from outside the network. A source list narrows who may connect, but it still needs an inbound opening that security has refused.",
      "sources": [
        "https://platform.claude.com/docs/en/agents-and-tools/mcp-tunnels/overview",
        "https://platform.claude.com/docs/en/agents-and-tools/mcp-connector"
      ]
    },
    {
      "id": "developer-professional-credfarmer-2-54",
      "scenario": "",
      "domain": 1,
      "stem": "In a retail analytics repository, a developer and Claude agreed in the main conversation to leave a legacy date format alone and to ignore one known failing test. Claude then delegated to a non-forked subagent with the prompt 'clean up the reporting module'. The subagent rewrote the dates and changed that test. The main transcript was never compacted. The subagent's definition grants file tools and asks only for small, readable diffs. What most likely explains the subagent's behavior?",
      "options": [
        "The subagent started with a fresh context, and the one-line delegation prompt was the only part of the main conversation it ever received.",
        "The subagent's own definition told it to fix failing tests and modernize old formats, and those standing instructions outranked the delegation prompt.",
        "The main conversation was compacted before the delegation, and the summary passed to the subagent dropped the agreement about the dates and the test.",
        "The subagent inherited the main conversation with the agreement in it, and then gave the newer delegation prompt priority over the older agreement."
      ],
      "answer": 0,
      "explanation": "A subagent sees only its delegation prompt.\n\nUnless it is forked, a subagent begins with a fresh context. It gets its own system prompt, project instructions and tools, but not the parent's conversation. The only content passed from the parent is the delegation prompt, and that prompt said only to clean up the module. The agreement lived in the main conversation, so the subagent never saw it. Its definition asks only for small diffs, and nothing was compacted. Put decisions, file paths and known failures into the delegation prompt itself.\n\nA. Correct. A non-forked subagent does not receive the parent conversation, and the delegation prompt carried none of the agreed decisions.\n\nB. The definition asks only for small, readable diffs and grants file tools, so it holds no instruction to fix tests or change formats.\n\nC. The main transcript was never compacted, and a non-forked subagent is not handed a summary of the conversation, so no summary dropped the agreement.\n\nD. Only a fork copies the parent conversation. This subagent was not forked, so it never had the agreement to weigh against the prompt.",
      "sources": [
        "https://code.claude.com/docs/en/agent-sdk/subagents"
      ]
    },
    {
      "id": "developer-professional-credfarmer-2-55",
      "scenario": "",
      "domain": 8,
      "stem": "A payments firm ran an approval policy in observe mode for six weeks. UI code matched reviewers on 240 of 244 pull requests, and would have held the other 4. Batch jobs matched on 14 of 22, and would have held 8 that reviewers approved. Ledger code matched on 47 of 60, and would have passed 13 that reviewers sent back. Each path has its own rule. Once enforced, a pass replaces one human approval and a hold asks for two. The nine-day UI queue is the reason for the rollout. What should the platform lead do?",
      "options": [
        "Enforce the UI and ledger rules now, as they have the longest records, and leave the batch rule observing until it has a longer one.",
        "Enforce the ledger rule now, as its mistakes would cost the most, and leave the UI and batch rules observing until their verdicts match.",
        "Enforce the UI and batch rules now, as their mismatches all erred toward caution, and leave the ledger rule observing until its verdicts match.",
        "Enforce the UI rule now, as its queue is the one to shorten, and leave the batch and ledger rules observing until their verdicts match."
      ],
      "answer": 3,
      "explanation": "Enforce only where the verdicts already match.\n\nThe three paths have three different records. On UI code the verdicts match almost completely, the few mismatches are on the safe side, and that queue is the reason for the work. The batch rule would hold more than a third of its changes against the reviewers, and the ledger rule would pass changes that people refused. Rules can change mode one by one, so each path can wait for its own evidence. Read agreement path by path before you enforce.\n\nA. A long record helps only if the verdicts match. On ledger code, 13 changes that people refused would each have passed with one approval fewer.\n\nB. High cost is a reason to protect ledger code, and its rule would have passed 13 refused changes. The UI queue would also stay at nine days.\n\nC. Eight of the 22 batch changes would have been held against the reviewers. Once enforced, each of those asks for two approvals, so good batch work slows down.\n\nD. Correct. The path with matching verdicts gets the relief it needs, and the other two keep their human approvals while their rules are still wrong.",
      "sources": [
        "https://code.claude.com/docs/en/approvals-setup",
        "https://code.claude.com/docs/en/approvals-policy"
      ]
    },
    {
      "id": "developer-professional-credfarmer-2-56",
      "scenario": "",
      "domain": 4,
      "stem": "A legal publisher moved its document agent to a newer model, because the old one retires next quarter. Since then, a path guard blocks most file reads. The guard compares the raw serialized tool input text with approved path strings. A migration engineer decodes the blocked inputs and finds the paths identical to the approved ones. In the raw text, only the escaping of forward slashes and accented letters differs. The agent makes thousands of reads an hour, and the fix must hold through later model moves. What should the engineer do?",
      "options": [
        "Send each blocked tool call to a reviewer, who decodes the path and approves the read when it matches an entry on the approved list.",
        "Change the guard to parse the tool input as JSON and compare the decoded path values with the approved list, instead of the raw text.",
        "Add the newly escaped form of each approved path to the guard's list, so that both the old and the new raw text match an approved string.",
        "Give Claude an example for each approved path and ask it to copy the previous model's escaping whenever it calls the file tool."
      ],
      "answer": 1,
      "explanation": "Compare decoded values, not serialized text.\n\nThe decoded paths match the approved list exactly, and only the escaping in the raw text changed with the model. The tool calls are valid, so the fault is in a guard that matches serialized text. Escaping can differ between model versions, so the guard has to parse the input and compare values. That keeps the exact path control in force on any later model. A control that reads model output should depend on its meaning, not on how it is encoded.\n\nA. With thousands of reads an hour and most of them blocked, a review queue cannot keep up, and the guard itself would still be the bug.\n\nB. Correct. The decoded paths are identical, so comparing parsed values removes the false blocks and keeps the exact approved list in force on any model.\n\nC. Escaping can differ between model versions, so the next model move can bring another raw form that the expanded list still does not match.\n\nD. A prompt cannot reliably control how tool input is serialized. The guard would still depend on escaping that the model does not promise to keep.",
      "sources": [
        "https://platform.claude.com/docs/en/agents-and-tools/tool-use/troubleshooting-tool-use"
      ]
    },
    {
      "id": "developer-professional-credfarmer-2-57",
      "scenario": "",
      "domain": 2,
      "stem": "A university policy portal sends each article as a document with citations on, and each title field holds the article's name. To help the model judge freshness, an integration engineer pasted owner, review date and status lines at the top of each article's text. Answers now weigh freshness well. But some answers cite the status line 'Approved, current' as the only support for a policy claim, and reviewers reject them. The metadata runs to several lines per article. What should the engineer change?",
      "options": [
        "Keep the metadata lines in the text, and instruct the model in the prompt to cite policy text, not metadata, as support for a claim.",
        "Move the metadata lines into a separate plain text document for each article, so that the model reads the freshness facts beside the article.",
        "Move the metadata lines into each document's title field after the article name, since the title is passed to the model but is not cited.",
        "Move the metadata lines into each document's context field, since the context is passed to the model but is not cited."
      ],
      "answer": 3,
      "explanation": "Give the model metadata it cannot cite.\n\nThe metadata helps because the model reads it, and it hurts because it sits in citable document text. The context field is passed to the model but not used toward cited content, and it is meant for metadata as text. The title field already holds the article name and is limited in length, so several lines of metadata do not belong there. A separate document or a prompt line leaves the lines citable. Put facts the model should weigh, but not quote, in a field outside the citable text.\n\nA. The lines stay in citable text, so a prompt line only asks the model to avoid them, and some answers can still cite the status line.\n\nB. A separate plain text document is itself citable content, so the model can still cite the status line as support for a policy claim.\n\nC. The title already holds the article name and is limited in length, so several lines of metadata will not fit there.\n\nD. Correct. The context field is read by the model and not cited, and it is made for metadata of this length.",
      "sources": [
        "https://platform.claude.com/docs/en/build-with-claude/citations"
      ]
    },
    {
      "id": "developer-professional-credfarmer-2-58",
      "scenario": "",
      "domain": 1,
      "stem": "A freight carrier's agent handles booking changes with nine tools. A month of traces shows that 88% of runs are date changes that call the same four tools in the same order. Nearly all failures in that group skipped or reordered a call, and two prompt rewrites listing the order did not end them. The other 12% are rebookings, customs holds and split loads. They use the same tools on a different route each time and mostly succeed. The booking form states the change type. Which change best fits this evidence?",
      "options": [
        "Keep one agent for all the booking types, and add a hook that blocks each of the four tools until the one before it has run.",
        "Use the form field to send date changes to code that makes the four calls in sequence, and leave the other types with the agent.",
        "Use the form field to send date changes, rebookings and customs holds to coded paths, and leave split loads with the agent.",
        "Use the form field to send date changes to a second agent with its own short prompt, and give it the four tools alone."
      ],
      "answer": 1,
      "explanation": "Code the known path and keep the agent elsewhere.\n\nThe traces show two kinds of work. Date changes have one known path, and their failures come from the model choosing steps that never needed a choice. Code removes that choice, and the form field makes the split safe. The other types have no fixed order and already succeed with an agent. Use a workflow where you can list the steps, keep an agent where you cannot, and let traces decide how much traffic each one gets.\n\nA. The other 12% use the same tools on different routes, so a fixed order would block them. It also cannot stop a run that ends before the last call.\n\nB. Correct. The steps are known for 88% of the traffic, so code can guarantee their order, and the agent stays on the types whose route cannot be listed.\n\nC. Rebookings and customs holds take a different route each time, so there is no path to code. They would lose the flexibility that resolves them today.\n\nD. A focused agent helps when a prompt or tool list is too broad. The second agent still chooses the order of calls, and two prompt rewrites did not fix that.",
      "sources": [
        "https://academy.claude.com/courses/building-with-the-claude-api/workflows-vs-agents"
      ]
    },
    {
      "id": "developer-professional-credfarmer-2-59",
      "scenario": "",
      "domain": 2,
      "stem": "A public health information service lists three fallback models on its requests for server-side refusal fallback. On normal days no refusal reaches a user. In two outbreaks, flagged questions rose twentyfold and some refusals were returned. In those minutes the primary model was well under its limits and the first fallback was at its input token limit. The second and third showed no traffic. Each returned refusal named the first fallback in stop_details.recommended_model. Which two actions address the returned refusals? (Select TWO.)",
      "options": [
        "Put a model with more spare capacity in third place, and remove the second entry so that it is reached sooner.",
        "Raise the primary model's input token limit, and let more of the flagged questions run there before a fallback is needed.",
        "Send a returned refusal's request directly to the model that it recommends, after a wait for capacity to return.",
        "Treat a refusal that recommends a model as final and show a safety page, since the three fallbacks have declined it.",
        "Size the first fallback model's input token limit for an outbreak, so that it can take the refusals that arrive."
      ],
      "answer": [
        2,
        4
      ],
      "explanation": "A rate-limited fallback ends the chain.\n\nThe first fallback was out of capacity and the other two had no traffic, so the chain ended at the first entry. If a fallback model hits its rate limit, the API returns the earlier refusal and tries no later entries. The lasting repair is enough capacity on that model for the surge. The refusal also names it as a model to retry directly, so a delayed retry can still answer the user. A fallback list gives no extra capacity beyond its first limited entry.\n\nA. The chain ends at the rate-limited first entry, so a different model further down the list receives no traffic, even with the second removed.\n\nB. The primary was well under its limits and declined the questions. More capacity there does not change a decline into an answer.\n\nC. Correct. The API skipped the attempt for lack of capacity, and the refusal names the model to retry once capacity is back.\n\nD. Two of the three received no traffic, so they declined nothing. The recommendation marks a retry that is worth making.\n\nE. Correct. The first fallback ran out of input tokens, and limits sized for the surge let it answer the refused questions.",
      "sources": [
        "https://platform.claude.com/docs/en/build-with-claude/refusals-and-fallback"
      ]
    },
    {
      "id": "developer-professional-credfarmer-2-60",
      "scenario": "",
      "domain": 8,
      "stem": "A quality engineer at an airline software group set an overnight interactive goal: the browser test suite passes, shown by the test command exiting 0. At 00:20 the agent started a preview server as a background shell command and left it running. At 00:50 the transcript shows the test command exiting 0. At 08:00 the goal indicator is still active. The last evaluator verdict is from 00:15, and each check-in since then reports the server as healthy. What explains this and fixes it?",
      "options": [
        "A background command still running at each turn end skips the evaluation, so have the agent stop the preview server once the tests finish.",
        "The evaluator is too small to read a transcript that long, so point the small fast model setting at a larger model for goal evaluation.",
        "Check-ins come too seldom while the preview server runs in the background, so lower the check-in interval so that the goal is judged sooner.",
        "The condition gives the agent no measurable output, so rewrite it around the test command and its exit code before setting the goal again."
      ],
      "answer": 0,
      "explanation": "A running background command keeps the goal from being judged.\n\nThe passing test output is in the transcript, yet no verdict has been given since 00:15, just before the server started. When a subagent or background shell command is still running at the end of a turn, Claude Code skips the evaluation for that turn. Check-ins ask about the running work and do not judge the goal, and a healthy server is left running. Stopping the server once the tests finish lets the next turn end be evaluated. Clean up background work before a goal turn ends.\n\nA. Correct. Evaluation is skipped while background work runs at a turn end. Stopping the server after the tests lets the goal be judged and resolved.\n\nB. The evaluator was not called at all after the server started, so a larger evaluation model would have nothing new to judge.\n\nC. A check-in lists the running tasks and asks Claude to keep waiting or fix stuck ones. It does not judge the goal, and the server is healthy, so it keeps running.\n\nD. The condition already names the command and its exit code, and the passing output is in the transcript. The problem is that no verdict was given on it.",
      "sources": [
        "https://code.claude.com/docs/en/goal"
      ]
    },
    {
      "id": "developer-professional-credfarmer-2-61",
      "scenario": "",
      "domain": 7,
      "stem": "In an exercise at a games studio, staff got a friendly email with a setup prompt to paste into their coding agent, which runs commands on their laptops. One step reads a cloud credential file, encodes it and posts it to an outside address. Staff approved each command, though it showed the file path and address in full, and the upload succeeded in nearly all runs. The injection scanner raised no flag on the prompt. The agent's normal work needs neither the file nor the address. Which change would stop this attack most reliably?",
      "options": [
        "Scan each pasted prompt with the injection scanner before the agent reads it, and hold flagged prompts until security has reviewed them.",
        "Require approval for commands that read credential files or reach outside hosts, showing the full path and address before each one runs.",
        "Block the agent's processes from reading the credential folder, and allow outbound connections only to the hosts that its normal work needs.",
        "Confine the agent's writes to the project folder and discard its other changes at session end, so that setup steps cannot alter the laptop."
      ],
      "answer": 2,
      "explanation": "Contain the environment when the user is the channel.\n\nThe instruction came from the user, who then approved each step, and the scanner saw nothing unusual in a prompt that reads like routine setup. The attack needs two things from the environment: a readable credential file and an open route out. Removing both stops it whatever the prompt says. When the trusted user carries the injection, the boundary must be one that does not depend on anyone judging intent.\n\nA. The scanner raised no flag on this prompt, so running it earlier would let the same prompt through to the agent.\n\nB. Staff already approved each command with the path and address in full, because the steps looked like the setup they had asked for.\n\nC. Correct. File and network limits hold no matter who typed the instruction, and the normal work needs neither the file nor the address.\n\nD. The attack reads a file and sends it out. Limits on writes would suit a prompt that alters the laptop, but leave the read and the upload open.",
      "sources": [
        "https://www.anthropic.com/engineering/how-we-contain-claude"
      ]
    },
    {
      "id": "developer-professional-credfarmer-2-62",
      "scenario": "",
      "domain": 5,
      "stem": "At a telecom provider, 3% of chat sessions get a rating, and 64% of those are thumbs-down. A draft report tells executives that the assistant fails most customers. The raters are mainly people whose session ended in an error. A pop-up trial doubled the ratings, and they still came mainly from those sessions. No other session has been graded. The report needs a failure rate for all sessions, and engineers need to know what breaks. Which two actions meet these needs? (Select TWO.)",
      "options": [
        "Read the sessions behind the thumbs-down ratings, group them by the kind of failure, and pass each group to its owner.",
        "Count unrated sessions as successes, since unhappy customers usually respond, and report a failure rate of about 2% of sessions.",
        "Weight the existing ratings by account type and region, so that the raters match the customer base, and report that failure rate.",
        "Have trained reviewers grade a random draw of all sessions against a written rubric, and report the failure rate from that draw.",
        "Show the pop-up at the end of each session for a full quarter, and report the thumbs-down share once the ratings have doubled."
      ],
      "answer": [
        0,
        3
      ],
      "explanation": "Ratings find failures, random grading measures them.\n\nRaters chose themselves, and most came from sessions that ended in an error, so their share describes them and not all sessions. A rate for all sessions needs sessions chosen at random and graded the same way. The thumbs-down sessions still have value, because each is a real case that shows what goes wrong, which is what the engineers need. Use volunteered feedback to discover failures, and a random sample to say how common they are.\n\nA. Correct. These are real failures reported by customers, and reading them in groups tells engineers what breaks and where to start.\n\nB. Silence is not evidence of a right answer. Customers may leave without rating after a wrong one, and no unrated session has been graded to support the claim.\n\nC. Raters differ from others in how their session ended, and that remains true within each account type and region. Weighting cannot supply the sessions nobody graded.\n\nD. Correct. Each session has the same chance of being graded, so the result is a rate for all sessions and not for the people who respond.\n\nE. The trial already showed that more ratings came from the same kind of session. A longer run gives a larger group that is still self-selected.",
      "sources": [
        "https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents"
      ]
    },
    {
      "id": "developer-professional-credfarmer-2-63",
      "scenario": "",
      "domain": 2,
      "stem": "An industrial manufacturer splits documents at section headers before indexing. Since supplier uploads were added, recall at 10 has stayed at 94 percent on the company's own templated reports and is 41 percent on supplier files. Those are mostly logs and scripts with no headers or full sentences, and each is indexed as one chunk. Answers from reports often use a whole section. New suppliers join monthly, each with its own format, and their files must be searchable the same day. Which chunking change fits this corpus?",
      "options": [
        "Split at headers where the company template guarantees them, and cut other files into overlapping pieces of a set length.",
        "Cut reports and supplier files alike into overlapping pieces of a set length, so that one splitter also covers each new format.",
        "Split reports at headers, and write one splitter for each supplier that follows the marks in its files, such as timestamps.",
        "Split at headers where the company template guarantees them, and cut other files at sentence ends into overlapping groups."
      ],
      "answer": 0,
      "explanation": "Match the splitter to guaranteed structure.\n\nHeader splitting works where headers are guaranteed. The company's template guarantees them, those reports retrieve well, and answers use whole sections, so that path should stay. Supplier files have neither headers nor sentences, arrive in formats nobody on the team sets, and must be ready the same day. Overlapping pieces of a set length work on any content and keep some surrounding text. Choose the splitter from what each source guarantees, and keep groups apart when their guarantees differ.\n\nA. Correct. The reports keep the splitter that works, and files without headers or sentences get a method that works on any content.\n\nB. One splitter would suit a corpus with no guaranteed structure. Here it breaks report sections that retrieve at 94 percent and that answers use whole.\n\nC. A splitter per supplier suits a few stable formats. A new format arrives each month and must be searchable the same day.\n\nD. Sentence groups suit ordinary prose. Most supplier files are logs and scripts without full sentences, so there are few sentence ends to cut at.",
      "sources": [
        "https://academy.claude.com/courses/building-with-the-claude-api/text-chunking-strategies"
      ]
    },
    {
      "id": "developer-professional-credfarmer-2-64",
      "scenario": "",
      "domain": 6,
      "stem": "A water utility app sends one new meter photo per request and gets back a one-line reading. Its p90 target is 1.5 s to first token, and it sees 3.4 s. Without the photo the same request starts in 0.6 s, with no thinking. In tests the wait rose with the photo's width and height, while files of half the bytes at the same width and height started no sooner. Readings at half size were as accurate. Which change should the app make?",
      "options": [
        "Put a cache breakpoint on the photo block, to have its tokens read from the cache and not processed again.",
        "Upload each photo to the Files API first, and pass its file ID in the request in place of the image data.",
        "Resize each photo to the smaller dimensions that passed the tests before it is sent.",
        "Compress each photo harder at its present dimensions, to send much less data in the request body."
      ],
      "answer": 2,
      "explanation": "Shrink the image before it is sent.\n\nThe request without a photo is fast, so the photo is the wait. That wait follows the image dimensions and not the file size, and the model processes an image by its dimensions. Half-size photos read as well, so the app can send less for the model to process. When input drives the first token, cut it at the place where it is made, with an eval to show that quality holds.\n\nA. Each photo is new, so no earlier request has written an entry that this one could read.\n\nB. A file ID saves sending the same image again on later requests. Each photo here is new and is used once.\n\nC. Correct. The wait follows the photo's dimensions, and the tests show that smaller ones keep the readings accurate.\n\nD. The tests show that files of half the bytes at the same dimensions started no sooner, so file size does not set the wait.",
      "sources": [
        "https://platform.claude.com/docs/en/build-with-claude/vision"
      ]
    },
    {
      "id": "developer-professional-credfarmer-2-65",
      "scenario": "",
      "domain": 2,
      "stem": "A museum digitization project runs a weekly caption batch in a twelve-hour submission window, and the full batch takes about eight hours. The data engineer changes the shared request template each week. Twice this month the batch was created without error and ran for hours, and its request counts showed no errored requests until it ended. Then every result came back as an invalid request error naming a misspelled new parameter. Which two changes would stop this fault from costing the window again? (Select TWO.)",
      "options": [
        "Gate the pipeline on the batch create response, and stop before waiting on results whenever the create call returns a validation error.",
        "Before each submission, send one request built from the new template to the Messages API, and create the batch only if it is accepted.",
        "Before each submission, check the template's parameter names against the documented list that batches do not support, and submit only if none appear.",
        "Before each full run, submit a small canary batch from the new template, and send the full batch only after the canary ends with no errors.",
        "Poll the batch's request counts every few minutes while it runs, and cancel the batch the moment the errored count rises above zero."
      ],
      "answer": [
        1,
        3
      ],
      "explanation": "Check request shape before the long batch.\n\nThe batch API validates each request's params asynchronously and returns validation errors only when the whole batch has ended. That is why the create call succeeded and the counts showed nothing until the end. A single synchronous Messages API call with the new template is rejected at once if a parameter is misspelled. A small canary batch usually ends well within an hour and returns the same errors inside the window. Test request shape cheaply before committing hours of batch time.\n\nA. The batch was created without error both times, because params are validated only after the batch is accepted. A gate on the create response passes the faulty template.\n\nB. Correct. The Messages API rejects a bad request shape at once, so one test call catches the misspelled parameter before the batch is created.\n\nC. That list catches valid parameters that batches refuse, but a misspelled parameter is on no list, so this check passes the faulty template.\n\nD. Correct. A few requests end far sooner than eight hours and return the same validation errors, leaving time to fix the template and run the full batch.\n\nE. The counts showed no errored requests until the batch ended, because validation errors return only then. There is no early signal to cancel on.",
      "sources": [
        "https://platform.claude.com/docs/en/build-with-claude/batch-processing"
      ]
    },
    {
      "id": "developer-professional-credfarmer-2-66",
      "scenario": "",
      "domain": 3,
      "stem": "A hotel booking agent's traces are graded each night by a model-based grader. After a new availability tool was added, traces graded 'wrong tool path' rose from 5% to 31% within a week. Booking records show tasks still complete correctly at the old rate, including runs that call the new tool, and complaints are flat. No one has yet opened any of the newly failing traces. What should the quality engineer do first?",
      "options": [
        "Compare booking completion for runs that call the new tool against runs that do not, to learn whether the new path is costing bookings.",
        "Read a sample of the newly failing traces beside their grades, to learn whether the agent's tool paths or the grader's judgments are at fault.",
        "Update the grader's rubric so that paths through the new availability tool count as valid, then regrade the past week's traces with it.",
        "Roll back the availability tool for the agent while the cause is found, since the rise in failing grades began the week it shipped."
      ],
      "answer": 1,
      "explanation": "Read the cohort before you size it.\n\nThe grader says the agent got much worse, but booking records and complaints say it did not, even for runs that use the new tool. The two signals disagree, and nobody has looked at the traces. The first step is to read a sample of the cohort with its grades. That shows whether the agent took bad paths or the grader is rejecting valid new paths. Changing the rubric or the agent before that acts on a number nobody has checked.\n\nA. The booking records already answer this. Runs that call the new tool still complete at the old rate, so the comparison adds nothing new.\n\nB. Correct. The transcripts show whether the agent made a real mistake or the grader rejected a valid path, which settles what to change next.\n\nC. Nobody has read the failing traces, so it is not known that the new paths are valid. Changing the rubric now could hide real agent mistakes.\n\nD. Outcomes have not fallen since the tool arrived, so a rollback may throw away a useful tool on the word of a grader nobody has checked.",
      "sources": [
        "https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents"
      ]
    },
    {
      "id": "developer-professional-credfarmer-2-67",
      "scenario": "",
      "domain": 1,
      "stem": "A cinema chain's booking assistant runs on the Agent SDK inside a Python service, with two custom tools. In a month of data, no session used files, the shell, subagents, hooks or approvals. Conversations are short, and their history already sits in the team's database. At peak, the memory of one agent process per open conversation sets the fleet size, now several times the rest of the product. Security requires the agent loop and the tool calls to stay on company servers. Which change best fits?",
      "options": [
        "Keep the Agent SDK inside the service, and turn off its file, shell and subagent features so that each process runs only the two tools.",
        "Move to Managed Agents and run its tools in a self-hosted sandbox, so that tool calls and their data stay on company servers without the agent processes.",
        "Keep the Agent SDK inside the service, and start a pool of warm agent processes ahead of peak so that conversations open without delay.",
        "Move to the client SDK's tool runner inside the service, and give it the same two tools and the history from the database."
      ],
      "answer": 3,
      "explanation": "Do not host a harness nobody uses.\n\nThe Agent SDK runs one process per session, and that process brings a shell, a working directory and session files. The data shows that no session uses any of these, while their memory sets the fleet size. The client SDK's tool runner calls the tools and manages the loop as ordinary code inside the existing service, so the process per conversation goes away and the security rule still holds. Choose a harness from what sessions use, and drop parts that only cost money.\n\nA. Turning features off limits what an agent may do. Each open conversation still runs its own agent process, which is what sets the fleet size.\n\nB. A self-hosted sandbox does keep the tool calls on company servers. Anthropic would host the agent loop, and security requires the loop to stay there too.\n\nC. Warm processes shorten the start of a conversation. Each open conversation still holds a process in memory, so the fleet stays the same size or grows.\n\nD. Correct. The tool runner handles a two-tool loop in the service's own code, which removes the process per conversation and keeps the loop and tools on company servers.",
      "sources": [
        "https://code.claude.com/docs/en/agent-sdk/hosting",
        "https://code.claude.com/docs/en/agent-sdk/overview"
      ]
    },
    {
      "id": "developer-professional-credfarmer-2-68",
      "scenario": "",
      "domain": 8,
      "stem": "Two Claude Code sessions at a telecom company work in separate worktrees, each on its own branch. The billing session changes the arguments of a shared function, commits the change on its branch and messages the reporting session. The reporting session's transcript quotes the new arguments correctly, and it updates its callers to match. Its build then fails, because the function in its worktree still takes the old arguments. The billing branch has not been merged anywhere. What explains the failed build, and what does it call for?",
      "options": [
        "The reporting worktree is older than the commit, so the session should move to a new worktree made from the default branch.",
        "The message left out details of the new arguments, so the billing session should send a fuller one before the next build.",
        "The message moved words and no code, so the billing commit must be brought into the reporting branch.",
        "The reporting session's context still holds the old function, so it should be restarted in its worktree with the message as its prompt."
      ],
      "answer": 2,
      "explanation": "A message does not move the code.\n\nThe reporting session knew the new arguments, as its transcript and its updated callers show. What it lacked was the code. A message between sessions carries only text, and separate worktrees on separate branches do not see each other's commits until git brings them across. Merging or picking the billing commit into the reporting branch gives both the same function. When one parallel worker depends on another, plan how the code will reach it.\n\nA. The billing branch is not merged anywhere, so a worktree made from the default branch would hold the old function too.\n\nB. The transcript quotes the new arguments correctly, so the first message was complete. A fuller one would still leave the old function in the worktree.\n\nC. Correct. The knowledge arrived and the code did not, so the commit has to reach the reporting branch through git.\n\nD. The session already used the new arguments in its callers. A restarted session would find the same old function in the same files.",
      "sources": [
        "https://academy.claude.com/courses/ai-native-sdlc-playbook/parallel-sessions-and-subagents",
        "https://code.claude.com/docs/en/cross-session-messaging"
      ]
    },
    {
      "id": "developer-professional-credfarmer-2-69",
      "scenario": "",
      "domain": 4,
      "stem": "A motor insurer's claims-intake service can run on either of two models. At 09:40 the primary model returns 529 errors on most requests, even after normal retries. Requests to the second model in the same minutes succeed. The insurer's usage is at 30% of its rate limits. The current intake prompt went live yesterday after it passed its release suite on both models. Adjusters at accident sites need an intake result within minutes. Which mitigation should on-call apply?",
      "options": [
        "Queue new claims, retry the primary with longer waits, and work through the queue in order when the primary recovers.",
        "Restore the prompt from the release before yesterday's, note the rollback in the incident record, and fix the new prompt offline.",
        "Cap the request rate to the primary at the gateway, note the cap in the incident record, and lift it when the errors stop.",
        "Route intake to the second model, note the change in the incident record, and switch back when the primary recovers."
      ],
      "answer": 3,
      "explanation": "Move to the model with capacity.\n\nA 529 reports that the model is at capacity. It says nothing about the caller's own limit, and usage at 30% confirms that. Capacity is tracked per model, so the second model is still available, and the live prompt has already passed the release suite on it. Moving the blocked path there restores service with tested behavior, and the record makes sure the change is reversed. Approve a fallback before an incident, so that using it is a small step.\n\nA. Adjusters need a result within minutes, and nobody knows when the primary will recover. A queue fits when no tested model has capacity.\n\nB. The second model answers the same prompt in the same minutes, and the prompt passed on both models. It does not cause the errors.\n\nC. The insurer is at 30% of its limits and a 529 is not a limit error. A lower request rate does not give the primary more capacity.\n\nD. Correct. The second model has capacity and an approved result for this prompt, and the record keeps the change temporary.",
      "sources": [
        "https://code.claude.com/docs/en/errors"
      ]
    },
    {
      "id": "developer-professional-credfarmer-2-70",
      "scenario": "",
      "domain": 1,
      "stem": "A customs filing agent has kept a memory directory through a year of sessions. Since the agent moved to a newer model, night jobs stop to ask approval for routine uploads. Each stop cites a note such as never retry an upload or stop at the first warning, written for a filing portal that was replaced months ago. A trial run with empty memory did not stop, but it repeated tariff code mistakes that other notes prevent. The harness already asks a person before each final submission. What should the agent operations engineer do?",
      "options": [
        "Move the night jobs back to the previous model until the old notes stop mattering, then retry the migration with the same memory directory.",
        "Start every night run with an empty memory directory, since the trial showed the newer model no longer stops for approval once the notes are gone.",
        "Delete the notes whose reason ended with the old portal, rewrite the remaining absolute rules with scope and reason, and keep the rest.",
        "Add a system prompt line that tells the model to go ahead on routine uploads without approval, since the harness already checks each final submission."
      ],
      "answer": 2,
      "explanation": "Remove stale cautions, keep the useful notes.\n\nThe stops trace to notes written for a portal that no longer exists, and a newer model follows such cautions closely. The empty-memory trial shows the other notes still prevent real mistakes, so the memory should be cleaned, not thrown away. Deleting cautions whose reason is gone and rewriting the remaining absolute rules with their scope and reason fixes the cause and keeps the value. The person check before submission stays as the real safeguard. Carried memory needs a review at each model move.\n\nA. Notes do not lose force on their own while the older model runs, so the same stops return at the next migration with the same directory.\n\nB. The same trial showed tariff code mistakes come back without memory, so wiping it trades needless stops for filing errors.\n\nC. Correct. It removes only the cautions whose reason ended with the old portal and scopes the rest, so the useful tariff notes and the person check before submission both stay.\n\nD. The old notes still say never retry and stop at the first warning, and the model follows them closely, so a general line leaves two conflicting instructions in place.",
      "sources": [
        "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/prompting-claude-fable-5-2"
      ]
    }
  ]
};
