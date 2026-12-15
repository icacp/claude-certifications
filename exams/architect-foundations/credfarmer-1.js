// Claude Certified Architect – Foundations · Cred Farmer mock 1
// Source: Cred Farmer, https://credfarmer.com/ (unofficial practice material)
window.EXAM_DATA = {
  "id": "architect-foundations/credfarmer-1",
  "name": "Cred Farmer mock 1",
  "kind": "mock",
  "title": "Claude Certified Architect – Foundations",
  "subtitle": "Cred Farmer mock 1 · 60 questions",
  "timeLimitSec": 7200,
  "passScaled": 720,
  "note": "Unofficial CCAR-F practice by Cred Farmer: 60 questions in 120 minutes, like the real exam, weighted by the exam guide's domains.",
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
    "name": "Cred Farmer",
    "url": "https://credfarmer.com/"
  },
  "questions": [
    {
      "id": "architect-foundations-credfarmer-1-1",
      "scenario": "",
      "domain": 5,
      "stem": "Your research coordinator sends each topic to four search subagents, then writes a report. All test runs so far had every source working. Retry limits, one-off timeouts and empty results already have subagent tests. You want evidence that a search failing for good will not quietly spoil a report. Which test should you add?",
      "options": [
        "Make one source return zero matches, then check that the report says that source found nothing.",
        "Fail one source on every call, then check what the coordinator gets and the report's gap note.",
        "Fail one source on its first call only, then check that the retry recovers and the report completes.",
        "Fail one source on every call, then check that the subagent stops retrying at its set limit."
      ],
      "answer": 1,
      "explanation": "Make a failure happen before you trust the handling.\n\nThe guide's exercise for error propagation simulates a subagent timeout and verifies that the coordinator gets a structured error naming the failure type, the query and any partial results. It then checks that the coordinator carries on and marks coverage gaps in the report. Retry limits, one-off timeouts and empty results already have tests inside each subagent, and none of them follows a lasting failure up to the report. Only a failure that does not recover, checked at the coordinator and in the report, shows the path you need to see.\n\nA. A zero-match test fits checking that a valid empty result is reported as such. That handling already has tests, and an empty result is not a failed search.\n\nB. Correct. A failure that never recovers shows whether the coordinator gets the failure type, the query and partial results, and whether the report marks the gap.\n\nC. A one-off failure tests transient recovery, which already has its own tests. It ends with a complete report and never shows a search that fails for good.\n\nD. Checking the retry cap fits a subagent whose retry limits are untested. They already have tests, and this check stops at the subagent without showing what reaches the report.",
      "sources": [
        "guide:ccar-f",
        "https://www.anthropic.com/engineering/multi-agent-research-system"
      ]
    },
    {
      "id": "architect-foundations-credfarmer-1-2",
      "scenario": "",
      "domain": 5,
      "stem": "Your extraction service auto-approves fields scored above 0.92, a cutoff set last spring from a hand-labeled validation sample. The service now runs on a newer model, whose confidence scores come out higher across the board. Nothing else changed. What should happen before the 0.92 cutoff is trusted again?",
      "options": [
        "Keep the 0.92 cutoff unchanged.",
        "Raise the cutoff to 0.97, matching the general rise in the scores.",
        "Send every field to review until reviewers report that the errors have dropped.",
        "Score the labeled sample with the new model, and reset the cutoff from it."
      ],
      "answer": 3,
      "explanation": "A new model needs its threshold measured again.\n\nThe guide has you set review thresholds by calibrating the model's field-level confidence scores on a labeled validation set. That calibration belongs to the model that produced the scores. A newer model scores differently, so 0.92 no longer marks the same error rate, and higher scores across the board may mean overconfidence rather than better fields. Rescoring the labeled sample on the new model and resetting the cutoff from those results restores the link between score and accuracy. Keeping the old number or shifting it by eye are guesses, and reviewing everything wastes scarce reviewer time.\n\nA. A more capable model can still be overconfident. The old cutoff was measured on the old model's scores and says nothing about what 0.92 means now.\n\nB. Moving the cutoff by the average rise is a guess. The labeled sample shows where the new model's errors actually sit, which the average does not.\n\nC. Reviewing every field is safe but spends limited reviewer time on fields that may be fine, and the labeled sample can answer the question in one run.\n\nD. Correct. Scoring the labeled sample with the new model shows which cutoff now gives the error rate you accept, so auto-approval rests on measured accuracy again.",
      "sources": [
        "guide:ccar-f"
      ]
    },
    {
      "id": "architect-foundations-credfarmer-1-3",
      "scenario": "",
      "domain": 5,
      "stem": "Your document analyst finds two headcounts for one company, 1,200 in its annual report and 1,450 in a later press release, and passes on only the higher one. The report's ranking table needs one figure per company, and only the coordinator holds the brief that says which reporting date counts. Which change best fits?",
      "options": [
        "Have the synthesis agent print both headcounts in that company's table cell, each with its source and date.",
        "Tell the analyst to keep the figure from the most recent document, and to note in its output which document it used.",
        "Have the coordinator drop any company whose sources disagree, and keep only the figures that a single source gives.",
        "Have the analyst pass on both headcounts with sources and dates, for the coordinator to pick one before synthesis."
      ],
      "answer": 3,
      "explanation": "Pass conflicts on for the coordinator to settle.\n\nThe guide has document analysis complete with conflicting values included and annotated, and lets the coordinator decide how to reconcile them before synthesis. Here the analyst picked the higher figure by its own rule, although only the coordinator holds the brief that says which reporting date counts. Passing on both values, each with its source and date, lets the coordinator choose the right one for the table. Printing both in a table that needs one figure, keeping the newest by rule, or dropping disputed companies all decide without the brief.\n\nA. Showing both values keeps the conflict visible, but this table needs one figure per company, and the brief that says which one counts is with the coordinator.\n\nB. A later document often supersedes an earlier one, but here the brief decides which reporting date counts, and the analyst does not hold it.\n\nC. Dropping disputed companies removes valid data from the ranking, when the brief could settle which of the two figures to use.\n\nD. Correct. The analyst hands on both values, each labeled with where and when it was published, and the coordinator, which holds the brief, decides which one the table uses.",
      "sources": [
        "guide:ccar-f"
      ]
    },
    {
      "id": "architect-foundations-credfarmer-1-4",
      "scenario": "",
      "domain": 4,
      "stem": "Developers dismiss most comment-accuracy findings from your automated pull request review but few of its security findings, and many now skip the review altogether. Telling the review to report only high-confidence findings changed nothing. What should you do first?",
      "options": [
        "Turn off the comment-accuracy category while you rewrite its criteria.",
        "Require a confidence score of 90 percent or higher on every finding the review reports.",
        "Switch the whole review off until every category's prompt has been rewritten and tested.",
        "Keep all categories and ask developers to record a reason for every dismissal."
      ],
      "answer": 0,
      "explanation": "Pause a noisy category to restore trust.\n\nThe guide notes that high false-positive categories undermine trust in accurate ones, and lists temporarily disabling such categories to restore trust while their prompts improve. It also notes that \"be conservative\" or high-confidence instructions fail to raise precision compared with specific criteria, such as flagging a comment only when its claimed behavior contradicts the code. Turning everything off loses the trusted security findings, and logging dismissals delays the fix. Recent models also take a vague be conservative instruction literally and leave out real findings. Self-rated confidence is a safe routing signal only after it is compared with labeled outcomes.\n\nA. This removes the noisy category so developers trust the rest again, and the rewrite can use a specific criterion, such as a comment that contradicts the code.\n\nB. The team already tried confidence-based filtering, and it failed. The guide says confidence filtering does not improve precision the way specific criteria do.\n\nC. Security findings are trusted and useful. Turning them off with the rest gives up value while only one category is the problem.\n\nD. Dismissal reasons may help later, but developers keep ignoring the review in the meantime, and trust keeps falling.",
      "sources": [
        "guide:ccar-f"
      ]
    },
    {
      "id": "architect-foundations-credfarmer-1-5",
      "scenario": "",
      "domain": 1,
      "stem": "One support prompt handles billing disputes, technical faults and general questions. Each time the team tunes it for billing, technical answers get worse, and the reverse. The three kinds of request are easy to tell apart from the first message. How should you restructure the workflow?",
      "options": [
        "Keep one prompt, and add worked examples for each kind.",
        "Classify each first message, then send it to a prompt built for that kind of request.",
        "Run all three specialized prompts on every request, and send back the longest.",
        "Move the whole prompt to a larger model, keeping one set of instructions for every request."
      ],
      "answer": 1,
      "explanation": "Separate the request types before handling them.\n\nThe guide has you choose a decomposition pattern that fits the workflow. Anthropic's guide to agent patterns describes routing: classify an input, then send it to a specialized follow-up prompt. It suits distinct categories that are better handled apart and easy to classify, because tuning one prompt for every kind of input can hurt the others. That trade-off is what the team keeps hitting. Examples or a larger model keep all three jobs in one set of instructions, and running every prompt triples the cost without a better answer.\n\nA. Examples help one prompt with cases it misreads. Here tuning for one type hurts another, and examples for all three still share one set of instructions.\n\nB. Correct. A classifier sends each request to a prompt tuned for its type, so improving billing answers no longer changes the technical ones.\n\nC. Running several prompts suits voting on one hard question. Each request here needs one kind of answer, and the longest one is not the best, so this triples the cost.\n\nD. A larger model can follow more complex instructions. The conflict comes from one set of instructions serving three jobs, which stays the same on any model.",
      "sources": [
        "guide:ccar-f",
        "https://www.anthropic.com/engineering/building-effective-agents"
      ]
    },
    {
      "id": "architect-foundations-credfarmer-1-6",
      "scenario": "",
      "domain": 3,
      "stem": "Three CI workflows run Claude Code with -p on fresh checkouts, each pasting its own drifting copy of the team's review criteria. You want every CI run and every local session in this repository to apply one copy to all code. Developers also work in repositories with other criteria. Where should the criteria live?",
      "options": [
        "In a CLAUDE.local.md at the repository root, which Claude Code loads in every session there.",
        "In a skill kept in the repository's .claude/skills/ folder, whose description tells Claude to load it for every review.",
        "In the project CLAUDE.md at the repository root, committed together with the code it reviews.",
        "In the user CLAUDE.md on each developer machine and in the CI runner image's home folder."
      ],
      "answer": 2,
      "explanation": "One committed CLAUDE.md gives every run the criteria.\n\nThe guide names CLAUDE.md as the mechanism for giving CI-invoked Claude Code its project context, review criteria included. A project CLAUDE.md committed to the repository arrives with every fresh checkout and loads at the start of every session, so the workflows and local sessions read one copy. A local file is gitignored, a skill loads only when invoked or when Claude judges it relevant, and a user file applies to every repository on that machine. This holds for runs without --bare, which skips CLAUDE.md.\n\nA. A CLAUDE.local.md fits personal notes for one project and is kept out of git. Fresh CI checkouts would not contain it, and each developer would keep a separate copy.\n\nB. A skill fits a procedure Claude pulls in when a task calls for it. Its content loads when invoked or when Claude judges it relevant to the prompt, so the criteria would not be sure to reach every session for all code.\n\nC. Correct. One committed project file arrives with every checkout and loads in every CI run and local session, so all of them apply the same criteria from one copy.\n\nD. User files fit preferences that follow one person across projects. Here they would apply these criteria in the other repositories too, and each machine would hold its own copy.",
      "sources": [
        "guide:ccar-f",
        "https://code.claude.com/docs/en/github-actions",
        "https://code.claude.com/docs/en/memory"
      ]
    },
    {
      "id": "architect-foundations-credfarmer-1-7",
      "scenario": "",
      "domain": 2,
      "stem": "Your headless agent, built on the Agent SDK, connects a GitHub MCP server through the mcpServers option and runs with permissionMode acceptEdits. File edits go through, but every call to the server's tools is refused, and nobody is there to approve prompts. What should you change?",
      "options": [
        "Switch permissionMode to bypassPermissions for every run.",
        "Move the GitHub server into a project .mcp.json file kept beside the agent's own code.",
        "Describe each GitHub tool in the system prompt, telling the agent that it may call them.",
        "Add mcp__github__* to allowedTools, approving that server's tools and nothing more."
      ],
      "answer": 3,
      "explanation": "Approve the server's tools by name, not by mode.\n\nThe guide covers integrating MCP servers into agent workflows. The Agent SDK docs say acceptEdits auto-approves file edits and filesystem commands but not MCP tools, and they advise allowedTools over permission modes for MCP access: a wildcard such as mcp__github__* approves exactly that server's tools. bypassPermissions would also approve them, but it lifts most other safety prompts, which is far broader than the fix needs. A .mcp.json file changes where the server is defined, not whether its calls are approved, and a prompt line grants no permission.\n\nA. bypassPermissions does approve MCP calls. It also lifts most other safety prompts for every tool, which is much broader than approving one server.\n\nB. A .mcp.json file is another place to define the server. The calls are refused for lack of approval, and moving the definition does not approve them.\n\nC. A prompt line can tell the agent which tools to use. Permission is decided outside the model, so the calls are still refused however the prompt reads.\n\nD. Correct. The wildcard in allowedTools approves every tool of the GitHub server and no other tool, so the headless runs can call them without a prompt.",
      "sources": [
        "guide:ccar-f",
        "https://code.claude.com/docs/en/agent-sdk/mcp"
      ]
    },
    {
      "id": "architect-foundations-credfarmer-1-8",
      "scenario": "",
      "domain": 3,
      "stem": "Your lead moved the root CLAUDE.md into .claude/CLAUDE.md to tidy the repository root. Since then, fresh clones get none of its instructions, though the lead's sessions still follow them. The repository's .gitignore lists the whole .claude/ folder to keep local settings out. What should you change?",
      "options": [
        "Change .gitignore to skip only .claude/settings.local.json, and commit .claude/CLAUDE.md.",
        "Copy .claude/CLAUDE.md into each engineer's ~/.claude/CLAUDE.md as part of the onboarding steps.",
        "Add a root CLAUDE.md whose only line is @.claude/CLAUDE.md, importing the moved file for every clone.",
        "Move the instructions into docs/CLAUDE.md, a folder that git already tracks for the whole team."
      ],
      "answer": 0,
      "explanation": "Project-level files are shared only once committed.\n\nThe guide names two project-level locations, the root CLAUDE.md and .claude/CLAUDE.md, and project-level instructions reach teammates through version control. The move kept the right level but put the file in an ignored folder, so only the lead's working copy has it. Committing the file, and ignoring only the local settings file, restores sharing without another move. Current docs agree that project instructions in either location are shared with team members via source control.\n\nA. Correct. .claude/CLAUDE.md is a project-level location, and committing it shares it through version control, while the local settings file stays private.\n\nB. Personal files fit one engineer's preferences. Team instructions copied there are not versioned, so each copy drifts and the next change reaches nobody.\n\nC. An import works when the imported file is in the repository. Clones still lack .claude/CLAUDE.md, so the new line points at a file that is not there.\n\nD. A tracked folder fixes the sharing, but a CLAUDE.md in docs/ is a directory-level file, so sessions working elsewhere in the repository would miss it.",
      "sources": [
        "guide:ccar-f",
        "https://code.claude.com/docs/en/memory",
        "https://code.claude.com/docs/en/settings"
      ]
    },
    {
      "id": "architect-foundations-credfarmer-1-9",
      "scenario": "",
      "domain": 5,
      "stem": "Your assistant spent the morning building a migration map of a payments monorepo with an engineer, and the session is still accurate. The engineer now asks which of 900 packages import a deprecated currency helper, and how often. The assistant can run the read-only scan, but it prints thousands of lines. How should it answer?",
      "options": [
        "Run the scan in this session, then send /compact with instructions to keep the migration map.",
        "Run the scan in this session, sorting its output by count with the busiest packages first.",
        "Spawn a subagent with only that question, returning each importing package and its count.",
        "Start a fresh session with the migration map pasted in first, and run the scan there."
      ],
      "answer": 2,
      "explanation": "Send a narrow question to a subagent.\n\nThe guide's skill is spawning subagents to investigate specific questions while the main agent keeps high-level coordination. A scan that prints thousands of lines fills the context with output the migration map does not need, however it is sorted. A subagent runs it in its own context window and sends back only the packages and their counts. Anthropic's best practices add that each subagent costs extra tokens, but they still name keeping noisy output out of the way as a good use.\n\nA. Compaction suits a session already full of discovery output. Here the scan has not run yet, and running it here first means the summary has to save the map from the noise.\n\nB. Sorting helps when the output is short enough to read in place. This scan prints thousands of lines, and all of them still land in the main session.\n\nC. Correct. The verbose scan stays inside the subagent, which hands back a short list of packages with counts, while the main session keeps the migration map intact.\n\nD. A fresh session helps when the current one has degraded. This one is still accurate, and the new session would fill with the same scan output and lose the morning's context.",
      "sources": [
        "guide:ccar-f",
        "https://code.claude.com/docs/en/sub-agents",
        "https://code.claude.com/docs/en/best-practices"
      ]
    },
    {
      "id": "architect-foundations-credfarmer-1-10",
      "scenario": "",
      "domain": 3,
      "stem": "Your repository has Python code in many folders. Every script in tools/export/ follows logging conventions that apply nowhere else. The engineers who own that folder want the conventions in a file inside tools/export/ itself, committed for the whole team, that Claude reads only when working there. Where should the conventions go?",
      "options": [
        "A rules file in the root .claude/rules/ folder whose paths pattern is \"tools/export/**\".",
        "A logging conventions file inside tools/export/, imported with an @ line from the root CLAUDE.md.",
        "A CLAUDE.md inside tools/export/ that holds the logging conventions for that folder's scripts.",
        "A CLAUDE.local.md inside tools/export/ that holds the logging conventions for those scripts."
      ],
      "answer": 2,
      "explanation": "A directory file suits a convention kept in one folder.\n\nThe guide's case for path-scoped rules over directory-level CLAUDE.md files is conventions that span multiple directories. Here every script sits in one folder, and the owners want a committed file inside that folder that loads only for work there. A CLAUDE.md in tools/export/ does all three, since a subdirectory file loads when Claude works on files in its folder. A local file is personal and gitignored, a root import loads for every task, and a root rule sits outside the folder.\n\nA. A path-scoped rule fits a convention spread across many folders, and it loads only for matching files. It lives in the root rules folder, not inside tools/export/ where the owners want it.\n\nB. An import fits splitting a long root CLAUDE.md into parts. Imported files load with the file that imports them, so these conventions would load for every task.\n\nC. Correct. A CLAUDE.md in tools/export/ is committed beside the scripts and loads when Claude opens or changes a file in that folder, which holds every script it covers.\n\nD. A CLAUDE.local.md fits one engineer's private preferences and is added to .gitignore. The owners want the conventions committed for the whole team, so a local file misses that.",
      "sources": [
        "https://code.claude.com/docs/en/memory"
      ]
    },
    {
      "id": "architect-foundations-credfarmer-1-11",
      "scenario": "",
      "domain": 4,
      "stem": "Your expense tool's schema has a category enum of eight values. Staff now file coworking day passes, conference streaming fees and visa costs, which fit none of them, and the model forces each into the closest value, so finance reports misstate spending. New kinds of expense appear every quarter. What schema change fits best?",
      "options": [
        "Add the three new kinds to the enum, and more each quarter.",
        "Replace the enum with a free-text category the model words in its own way for each expense.",
        "Keep the eight values, and add a prompt rule to pick the closest one for anything new.",
        "Add an 'other' value to the enum, with a detail string that says what the expense was."
      ],
      "answer": 3,
      "explanation": "Give the enum a place for what it lacks.\n\nAmong its schema design choices, the guide lists an 'other' value plus a detail string for categories that keep growing. An enum with no such value makes the model choose one of the eight even when none fits, which is how coworking passes end up in the wrong category. 'other' with a detail field records an honest category and says what the expense was, and finance can review those entries and add a value when a kind keeps recurring. Chasing each new kind in the enum lags behind, free text loses the fixed categories, and a closest-value rule keeps the error.\n\nA. Adding values fits a list that changes rarely. New kinds appear every quarter, so each one is misfiled until someone notices and the schema is changed.\n\nB. Free text records any expense, but every report then has to group dozens of wordings by hand, and the eight known categories lose their fixed values.\n\nC. A closest-value rule describes what the model already does. It keeps forcing new kinds into the wrong category, which is the fault finance reports.\n\nD. Correct. An expense that fits no value is filed as 'other' with a detail saying what it was, so known categories stay exact and new ones stay visible.",
      "sources": [
        "guide:ccar-f"
      ]
    },
    {
      "id": "architect-foundations-credfarmer-1-12",
      "scenario": "",
      "domain": 5,
      "stem": "Three search subagents send figures to your synthesizer, which has little context to spare. Each figure carries its source and year. Two 2025 surveys put clinic telehealth use at 22% and 41%, and the report calls it a contradiction, but one survey counted only rural clinics. What should each subagent's structured output add?",
      "options": [
        "A relevance score and a short reason for each figure, for ranking.",
        "Each survey's exact publication date and the passage it comes from, letting the synthesizer prefer the newer.",
        "The number of other surveys reporting each figure, letting the synthesizer weigh the two conflicting ones.",
        "How each figure was measured, such as the population surveyed, with the passage it comes from."
      ],
      "answer": 3,
      "explanation": "Say how each figure was measured.\n\nThe guide has subagents include metadata, such as dates, source locations and methodological context, in their structured outputs to support accurate downstream synthesis. Both figures already carry a year, and it is the same year. What the synthesizer lacks is how each was measured: a count of rural clinics and a count of all clinics do not contradict each other. A short method note and a pointer to the passage fix this without filling its limited context, and both figures can be reported accurately.\n\nA. A relevance score fits a synthesizer that must choose which findings to keep. It says nothing about what each survey measured, so the false contradiction stays.\n\nB. Exact dates help when two figures differ because one is newer. Both surveys are from 2025 and both are right, so preferring one would drop a valid figure.\n\nC. Corroboration counts help settle a real conflict between sources. These figures measured different groups of clinics, so weighing them still loses one valid figure.\n\nD. Correct. With the method and passage beside each figure, the synthesizer can see the surveys counted different clinics and report both accurately.",
      "sources": [
        "guide:ccar-f",
        "https://www.anthropic.com/engineering/multi-agent-research-system"
      ]
    },
    {
      "id": "architect-foundations-credfarmer-1-13",
      "scenario": "",
      "domain": 3,
      "stem": "Claude Code added a command-line tool. You find three problems: a typo in the help text, a log file written to the wrong folder, and a network call with no timeout. They sit in different files and none affects the others. A teammate suggests sending them in one message. What should you do?",
      "options": [
        "Send all three problems in one detailed message and ask Claude Code to fix them together.",
        "Switch to plan mode and have Claude Code propose one plan that covers all three fixes.",
        "Fix the problems one at a time, checking each change before you send the next problem.",
        "Write out sample inputs with the output you expect for each problem, then ask for the fixes."
      ],
      "answer": 2,
      "explanation": "Fix independent problems one at a time.\n\nThe guide says independent problems are fixed sequentially, and only problems that interact belong together in one message. The typo, the log folder and the timeout live in different files and do not affect each other, so each fix is small and can be checked on its own. If something breaks, you know which change did it. The teammate's idea is the right move for interacting problems, and plan mode and input and output examples fit other situations.\n\nA. One detailed message suits problems that interact, where fixing one changes the others. These three are unrelated, and a combined change makes it harder to tell which edit caused a new failure.\n\nB. Plan mode suits large or architectural changes with several valid approaches. Three small, unrelated fixes with clear causes need no shared plan.\n\nC. Correct. Each problem stands alone, so you fix and check one before sending the next, and any new failure points to a single change.\n\nD. Sample inputs and outputs settle a transformation that prose keeps getting wrong. A typo, a folder path and a missing timeout are clear faults, not unclear transformations.",
      "sources": [
        "guide:ccar-f",
        "https://code.claude.com/docs/en/common-workflows"
      ]
    },
    {
      "id": "architect-foundations-credfarmer-1-14",
      "scenario": "",
      "domain": 4,
      "stem": "You extract renewal terms from service contracts. In some contracts the cover summary gives a 12-month renewal term while the renewal clause says 24 months. Your legal team has set no rule on which part governs, and reviewers decide from the extracted record without opening the contract. What should the extraction return for those contracts?",
      "options": [
        "A null renewal_term with needs_review set, for a reviewer to open the contract and supply the term.",
        "Both stated terms, each with its section, and conflict_detected set to true for a reviewer to settle.",
        "The term a second pass settles on once the validator returns the mismatch.",
        "The renewal clause's 24 months as renewal_term, applying the common rule that a contract body overrides its summary."
      ],
      "answer": 1,
      "explanation": "Flag inconsistent source data instead of choosing.\n\nThe guide adds a conflict_detected boolean for inconsistent source data. These contracts state two different terms, and the legal team has set no rule on which one wins, so the honest record keeps both values, notes where each appears and raises the flag for someone who can decide. Reviewers work from the record alone, so it must carry both figures. Choosing the clause applies a precedence rule nobody gave, a null leaves reviewers nothing to decide from, and a second pass cannot settle a conflict printed in the document.\n\nA. A null with a review flag fits a term the extraction cannot read. Here both terms are printed, and reviewers never open the contract, so they get nothing to decide from.\n\nB. Correct. Keeping both values with their sections and setting conflict_detected gives reviewers the whole disagreement in the record they actually read.\n\nC. A second pass with the error fits a value the model misread. The document itself disagrees, so the pass can only push the model to drop one of two printed values.\n\nD. Choosing the clause fits when the legal team has said the body overrides the summary. No such rule exists here, so the extraction would be making a legal call on its own.",
      "sources": [
        "guide:ccar-f",
        "https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations"
      ]
    },
    {
      "id": "architect-foundations-credfarmer-1-15",
      "scenario": "",
      "domain": 1,
      "stem": "Your claims agent has a PreToolUse hook that denies pay_claim unless check_policy_status was called in the session. An audit finds 14 claims paid on lapsed policies. Hook logs show it ran and allowed each call. In each, check_policy_status had returned \"lapsed\" or a timeout error, and the agent called pay_claim anyway. What should you change?",
      "options": [
        "Set onFailure to block on the hook's matcher, denying pay_claim whenever the hook callback throws or fails.",
        "Retry check_policy_status with backoff after each timeout, and let the hook allow pay_claim once a reply returns.",
        "Make check_policy_status return an error result for a lapsed policy, in place of a normal status reply.",
        "Change the hook to allow pay_claim only when check_policy_status returned an active status for that policy."
      ],
      "answer": 3,
      "explanation": "A prerequisite gate must check the verified result.\n\nThe guide's skill is a programmatic prerequisite that blocks a downstream call until the prerequisite step has returned a verified result. This hook only checks that check_policy_status was called, so a \"lapsed\" answer or a timeout still opens the gate. Keying the hook on the returned status closes the gap. The other moves fix different faults: a transient timeout, a result the agent might misread, or a guard that crashes. The logs show the hook ran, and timeouts already came back as errors.\n\nA. Blocking on failure is worth adding when the guard itself crashes. The logs show the hook ran and allowed the calls as written, so the fault is what it checks.\n\nB. A retry fits a check that fails for a transient reason. Some checks here returned \"lapsed\", a real answer, and the hook would still let pay_claim through once any reply came back.\n\nC. An error result fits an agent that misreads a status reply. The timeouts here already came back as errors, and the agent still called pay_claim after them.\n\nD. Correct. The hook now reads what check_policy_status returned, so a lapsed policy or a timeout leaves pay_claim blocked. That is the verified-result prerequisite the guide describes.",
      "sources": [
        "guide:ccar-f",
        "https://code.claude.com/docs/en/agent-sdk/hooks"
      ]
    },
    {
      "id": "architect-foundations-credfarmer-1-16",
      "scenario": "",
      "domain": 1,
      "stem": "Your agent has your own get_account tool and the server-side web search tool. The loop looks for a function in your code for every tool call and returns a result for each. It has none for web search and returns 'tool not found', so searched answers come back thin. What should the loop do?",
      "options": [
        "Write your own web search function, and return its results for every web search call.",
        "Answer only your own tool_use blocks, and let the API run web search.",
        "Remove web search, and add a line telling Claude that it has no internet access at all.",
        "Return an empty tool_result for each web search call, marked as a successful search."
      ],
      "answer": 1,
      "explanation": "Your loop answers only your own tools.\n\nIn the guide's loop, your code runs each tool Claude asks for and sends back its result for the next turn. That applies to client tools, the ones your code defines. Web search is a server tool: the API runs it and adds its result block itself, and the docs say to reply with tool_result blocks only for your client tools. Answering the search with 'tool not found' tells Claude it failed. Writing your own search replaces a working tool, removing it gives up search, and an empty success hides results that were never fetched.\n\nA. A search function of your own fits when no server tool exists. Web search already runs on the API's side, and this duplicates it with code you must maintain.\n\nB. Correct. The loop runs only client tool_use blocks and returns their results, the API runs web search and adds its result, and searches reach Claude intact.\n\nC. Removing search fits a task that never needs the web. These questions need it, and this trades thin answers for answers with no current facts at all.\n\nD. An empty success tells Claude the search ran and found nothing. That hides results the API would have returned and can lead Claude to say nothing exists.",
      "sources": [
        "guide:ccar-f",
        "https://platform.claude.com/docs/en/agents-and-tools/tool-use/handle-tool-calls"
      ]
    },
    {
      "id": "architect-foundations-credfarmer-1-17",
      "scenario": "",
      "domain": 2,
      "stem": "Your order agent's cancel_orders MCP tool takes a list of order IDs, and each order cancels on its own. When three of five cancel and the payment service times out on two, the tool returns isError with \"Operation failed\". The agent retries all five or tells customers nothing was canceled. How should the tool respond?",
      "options": [
        "Report the three orders as canceled, and the two failures with a permanent errorCategory and isRetryable false.",
        "Report the three orders as canceled, and the two failures with a transient errorCategory and isRetryable true.",
        "Roll back the three cancellations and return one transient, retryable error that covers all five orders.",
        "Return isError for the whole call, marked transient in errorCategory, with isRetryable set to true."
      ],
      "answer": 1,
      "explanation": "Report what succeeded and which parts can be retried.\n\nThe guide asks for structured error metadata, an errorCategory, an isRetryable boolean and a readable description, so the agent can make the right recovery decision and does not waste retries. A uniform \"Operation failed\" hides that three orders are already done. Reporting each order's outcome lets the agent retry only the two timeouts and tell the customer the truth. A timeout is a transient fault, so it should be marked retryable. MCP itself defines only the isError flag, and errorCategory and isRetryable are fields you add, as the guide recommends.\n\nA. A permanent, not retryable category fits a fault such as an order that no longer exists. A payment service timeout is transient, so the agent would give up on two orders it could still cancel.\n\nB. Correct. Each order's outcome is clear, the two timeouts carry a transient category and a retry flag, and the agent retries only those two while it reports the three cancellations.\n\nC. Undoing work fits an action that must succeed or fail as a whole. Here each order cancels on its own, so a rollback throws away three good results and forces a full retry.\n\nD. These metadata fields fit a call where nothing went through. Applied to the whole call, they invite the agent to resend all five orders, including the three already canceled.",
      "sources": [
        "guide:ccar-f",
        "https://modelcontextprotocol.io/specification/2026-07-28/server/tools"
      ]
    },
    {
      "id": "architect-foundations-credfarmer-1-18",
      "scenario": "",
      "domain": 2,
      "stem": "Your billing agent uses two MCP tools you maintain. get_account_summary returns balance, plan and the last 10 transactions. get_transactions fetches any range. The summary's description says only \"Returns an account overview.\" Most questions concern one of the last few charges, yet the agent calls both tools, doubling latency and backend load. What should you change?",
      "options": [
        "Let the agent issue both calls in parallel on each question, cutting the wait to the slower one.",
        "Merge both into one get_account tool whose description covers the balance, the plan and the full transaction history.",
        "Add a system prompt rule to call get_transactions only for charges older than the last 10.",
        "Rewrite the summary tool's description to say it returns the last 10 transactions and when get_transactions is needed."
      ],
      "answer": 3,
      "explanation": "Say what a tool already returns.\n\nThe guide treats the description as the main thing the model selects tools on, and asks each description to state the tool's outputs and when to use it instead of a similar tool. A one-line overview hides that the summary already carries recent transactions, so the agent fetches them again to be safe. Stating what the summary returns, and when get_transactions is still needed, removes the extra call where the choice is made. You maintain both tools, so the fix belongs in the definition, not in a workaround around it.\n\nA. Parallel calls fit lookups the agent truly needs at once. For a recent charge the second call adds nothing, so it still spends tokens and backend load.\n\nB. A merge fits tools that are nearly always needed together. Most questions here need only recent charges, so one tool that returns the full history bloats every response.\n\nC. A prompt rule is the fallback when you cannot edit a tool you consume. You maintain these tools, and the rule leaves the summary's description as vague as before.\n\nD. Correct. Once the description says the summary holds the last 10 transactions, the agent can see that a recent charge needs no second call, and when an older one does.",
      "sources": [
        "guide:ccar-f",
        "https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools"
      ]
    },
    {
      "id": "architect-foundations-credfarmer-1-19",
      "scenario": "",
      "domain": 5,
      "stem": "Two credible surveys give the share of remote workers in one country for the same year as 12 percent and 31 percent. One counts only people who work remotely every day, the other anyone remote at least one day a week. Your synthesis agent marked them as a conflict. How should the report present them?",
      "options": [
        "As two measures of different things, each with its definition.",
        "As one conflict between the surveys, with both figures, both sources and a note that they disagree.",
        "As the average of the two figures, with both of the sources cited beside it.",
        "As the larger survey's figure alone, with the other figure noted in a footnote."
      ],
      "answer": 0,
      "explanation": "Keep each figure's method beside it.\n\nThe guide has you preserve original source characterizations and methodological context in reports, and annotate a conflict where credible sources really disagree. These surveys measure different things: daily remote work and any remote work in a week. Presented with their definitions, the 12 and 31 percent figures are both right and both tell the reader something. Calling them a conflict suggests one is wrong, averaging blends two measures into a number neither survey reports, and keeping only one discards a valid finding.\n\nA. Correct. With each figure tied to its definition and source, readers see two answers to two questions, and neither survey is wrongly cast as mistaken.\n\nB. Annotating a conflict fits credible sources that measure the same thing and disagree. These measure different things, and the label tells readers one is wrong.\n\nC. An average blends a daily rate and a weekly rate into a figure that neither survey measured, and it hides the difference that explains the gap.\n\nD. Keeping one figure fits when the other source is unreliable. Both surveys are credible, and dropping one loses a valid measure of a different thing.",
      "sources": [
        "guide:ccar-f"
      ]
    },
    {
      "id": "architect-foundations-credfarmer-1-20",
      "scenario": "",
      "domain": 2,
      "stem": "Your single operations agent has grown to 18 tools covering billing, shipping, returns and account changes, several with similar names. It now picks the wrong tool on about one request in ten, though each description is accurate. Requests fall cleanly into those four areas. What change best improves tool selection?",
      "options": [
        "List in the prompt which tools serve each area.",
        "Merge the 18 tools into one general tool that takes an action name and a set of arguments.",
        "Rename every tool with a prefix for its area, keeping all 18 on one agent.",
        "Split the work across four specialist agents, each holding only its own area's tools."
      ],
      "answer": 3,
      "explanation": "Fewer tools per agent, chosen by role.\n\nThe guide notes that giving one agent too many tools, such as 18 instead of 4 or 5, makes tool selection less reliable, and it has you give each agent only the tools its role needs. Requests here split cleanly into four areas, so four specialist agents with four or five tools each face a much smaller choice. A routing line in the prompt and clearer prefixes both leave all 18 options in front of the model, and one merged tool moves the same choice into an argument.\n\nA. A mapping line helps when a few tools are easily confused. With 18 tools still in front of the model, every request is still a choice among all of them.\n\nB. One merged tool removes the choice between tools but moves it into the action argument, where the same confusion between similar actions remains.\n\nC. Prefixes make the names clearer, but all 18 tools still sit in front of one agent, and the choice among them stays just as large.\n\nD. Correct. Each specialist sees only the four or five tools of its area, so its choice is smaller and similar names from other areas are out of reach.",
      "sources": [
        "guide:ccar-f"
      ]
    },
    {
      "id": "architect-foundations-credfarmer-1-21",
      "scenario": "",
      "domain": 1,
      "stem": "Your coordinator gives three search subagents the same brief, a narrow question about whether a 2023 rule cut supplier payment times. Each searches government data, academic studies and trade press, and most sources come back three times, tripling search cost. The question cannot be split, and all three must run at once. What should change?",
      "options": [
        "Split the question into three subtopics, such as payment terms, supplier size and timing, and give one to each subagent.",
        "Have the synthesis subagent remove repeated sources before writing, and cite each source only once in the final report.",
        "Give each subagent one kind of source for the whole question, such as official data, research papers or industry news.",
        "Run the subagents one after another, and pass each one the sources found so far with an instruction to skip them."
      ],
      "answer": 2,
      "explanation": "Split a narrow question by source type.\n\nThe guide has the coordinator partition research scope across subagents to minimize duplication, by giving each one distinct subtopics or source types. Here the three briefs are identical and every subagent searches every kind of source, so most sources are found three times. The question cannot be split into subtopics, and the subagents must run in parallel, so a split by source type is the partition that fits. Removing repeats after the search leaves the cost in place, and running the subagents in turn gives up the parallel run.\n\nA. Splitting by subtopic is the right partition for a broad topic, but this question cannot be split, so the subtopics would be artificial and still overlap.\n\nB. Removing repeats at synthesis tidies the report, but every source is still searched and read three times, and the tripled search cost stays.\n\nC. Correct. Each subagent covers one kind of source for the whole question, the guide's partition by source type, and no source is fetched three times.\n\nD. Passing earlier results forward does cut repeats, but the searches then run one after another, and the stem says all three must run at once.",
      "sources": [
        "guide:ccar-f"
      ]
    },
    {
      "id": "architect-foundations-credfarmer-1-22",
      "scenario": "",
      "domain": 4,
      "stem": "Your support triage prompt tells Claude to 'flag urgent tickets.' Agents say half the flags are routine questions from angry customers, while some outages reported calmly are missed. The team knows which situations need an agent within the hour: an outage, a security issue or a payment failure. What prompt change fits best?",
      "options": [
        "Ask Claude to flag only the tickets it is highly confident are truly urgent, and skip the rest.",
        "Score each ticket's tone, and flag the tickets that read as angry or upset.",
        "Spell out the ticket types that count as urgent, and flag only those.",
        "Ask Claude to think step by step about urgency before it flags each ticket."
      ],
      "answer": 2,
      "explanation": "Name the situations that count as urgent.\n\nThe guide has you replace vague instructions with explicit criteria, and it notes that general instructions such as only reporting high-confidence findings do not improve precision. 'Flag urgent tickets' leaves Claude to judge urgency by tone, which explains both the angry routine flags and the calm missed outages. The team already knows the three situations that need an agent within the hour, so writing them in as the criteria targets exactly those tickets. A confidence filter, tone scoring and step-by-step thinking all keep the vague definition.\n\nA. A confidence bar helps once the criteria are clear. With 'urgent' still undefined, Claude is only more sure of the same tone-based judgment.\n\nB. Tone tells you how a customer feels, not what broke. It would keep the angry routine flags and still miss outages that customers report calmly.\n\nC. Correct. With the three ticket types written in as the criteria, Claude flags a ticket for what it reports, so calm outage reports are caught and angry routine questions are not.\n\nD. Step-by-step reasoning helps a model apply criteria it has. Here there are none, and it would reason at length about a word the prompt never defines.",
      "sources": [
        "guide:ccar-f"
      ]
    },
    {
      "id": "architect-foundations-credfarmer-1-23",
      "scenario": "",
      "domain": 1,
      "stem": "A customer writes that a replacement router is late, asks to update the account email, and wants the order canceled if it cannot arrive by Friday. Your agent can check delivery estimates, update accounts and cancel orders, and it splits requests with several concerns into items. How should it handle this request?",
      "options": [
        "Update the email and check the delivery estimate, and escalate the cancellation to a human agent.",
        "Update the email and check the estimate in parallel, then settle the cancellation from it in one reply.",
        "Update the email, then ask the customer to confirm the cancellation before you check the delivery estimate.",
        "Investigate all three items in parallel, cancel the order right away, and send one combined reply."
      ],
      "answer": 1,
      "explanation": "Decompose the request and respect the dependency.\n\nThe guide asks you to decompose a request with several concerns into distinct items, investigate them in parallel using shared context, and then give one unified resolution. Parallel work suits items that stand on their own, as the email change and the delivery check do here. The cancellation depends on the delivery estimate, so it waits for that finding and is decided from it before the single reply goes out. The traps ignore the condition, ask for what the customer already said, or hand off a decision the agent's own tools can settle.\n\nA. Escalation fits a case outside the agent's permissions or policy. This agent can check estimates and cancel orders, and the condition is checkable, so a handoff adds delay with no gain.\n\nB. Correct. The two independent items run in parallel, the cancellation is decided from the delivery finding they share, and the customer gets one unified resolution, as the guide describes.\n\nC. A confirmation question fits a request whose intent is unclear. Here the customer already stated the condition, so asking delays the answer and the estimate check that would settle it.\n\nD. Running everything at once fits concerns that are independent of each other. The customer wants a cancellation only if the router misses Friday, so canceling first may undo an order that would arrive.",
      "sources": [
        "guide:ccar-f",
        "https://academy.claude.com/courses/building-with-the-claude-api/parallelization-workflows"
      ]
    },
    {
      "id": "architect-foundations-credfarmer-1-24",
      "scenario": "",
      "domain": 5,
      "stem": "Your support agent’s case notes record a refund request. The customer later wrote, “I’ll take a replacement if it arrives by Friday. Otherwise refund me.” A handoff summary says they accepted a replacement. The carrier has confirmed Friday dispatch only. Which instruction should the next agent carry forward?",
      "options": [
        "Use Friday dispatch as the cutoff for a replacement, with a refund for later dispatches.",
        "Check whether delivery by Friday is possible before choosing a replacement, keeping the refund as the fallback.",
        "Keep the refund as the sole requested outcome, since it was entered before the handoff.",
        "Arrange the replacement now and revisit the refund if the customer later reports a missed delivery."
      ],
      "answer": 1,
      "explanation": "Keep the condition attached to the revised request.\n\nThe customer narrowed the refund request by allowing a replacement on one condition. Dispatch on Friday gives no assurance of arrival that day. The next agent needs the delivery condition and the fallback to judge a carrier estimate against what the customer actually agreed to.\n\nA. The deadline applies to receipt of the replacement. A Friday dispatch might arrive the following week.\n\nB. Correct. This retains both parts of the updated request while the actual delivery date is still unknown.\n\nC. The original entry leaves out the alternative the customer subsequently agreed to accept.\n\nD. Sending first would rely on the incomplete handoff. The customer made timely arrival a condition of accepting a replacement.",
      "sources": [
        "guide:ccar-f",
        "https://platform.claude.com/cookbook/misc-session-memory-compaction"
      ]
    },
    {
      "id": "architect-foundations-credfarmer-1-25",
      "scenario": "",
      "domain": 4,
      "stem": "A weekly bot pull request renames local variables inside function bodies across 30 files to match your style guide, and no signature, export or shared type changes. Your review runs a pass on each file and a later integration pass, which has never reported anything on these pull requests. What should you change?",
      "options": [
        "Keep both passes on these pull requests, as a break between files is what the integration pass is for.",
        "Keep both passes, and move the integration pass to a smaller, cheaper model.",
        "Replace both passes with a single pass that reads all 30 files together.",
        "Skip the integration pass on these pull requests, and keep the pass on each file."
      ],
      "answer": 3,
      "explanation": "Each pass earns its cost through its own question.\n\nThe guide gives local issues to per-file passes and data flow between files to its own integration pass. Each pass is worth running for the question it owns. These pull requests change names inside function bodies only, so nothing that moves between files changes, and the integration pass has no question to answer, as its empty record shows. The per-file passes still check each rename for local slips, such as a name that now hides another. Keep the integration pass for pull requests that change what files share.\n\nA. Keeping both passes fits a change to an interface, a shared type or data that one file hands to another. Here none of those changes, so the pass has nothing to check.\n\nB. A cheaper model fits a pass that still has a job, only an easy one. Here the pass has no job on these pull requests, so a cheaper run still buys nothing.\n\nC. One pass fits a small change of a few files. Thirty files in one pass spread its attention thin, which is the dilution the per-file passes exist to avoid.\n\nD. Correct. Local renames leave every signature, export and shared type alone, so the integration pass has nothing to trace, and the per-file passes still catch local slips.",
      "sources": [
        "guide:ccar-f",
        "https://code.claude.com/docs/en/code-review-costs"
      ]
    },
    {
      "id": "architect-foundations-credfarmer-1-26",
      "scenario": "",
      "domain": 4,
      "stem": "Your invoice extraction checks each record in code, and a failed check triggers one retry. The retry resends only the line 'Your last answer failed validation, try again', and about half of retried records fail on the same field. The validator names the field and the rule it broke. What should the retry send?",
      "options": [
        "The same request again, unchanged, trusting a second attempt to come out differently.",
        "The same line, with a stronger instruction to check every field.",
        "The original invoice, the failed record and the validator's errors naming each broken field and rule.",
        "A shorter request holding only the failing field, asking the model to extract that value again."
      ],
      "answer": 2,
      "explanation": "A retry should say exactly what failed.\n\nThe guide's retry-with-error-feedback pattern resends the document together with the failed record and the exact errors the validator reported, so the model can correct what broke. 'Try again' gives none of that, which is why half the retries fail on the same field. The validator already names each field and rule, so passing those errors back is the missing piece. An unchanged resend only hopes for a different answer, a stronger instruction is still vague, and a request without the invoice and record loses the context needed to fix the value.\n\nA. An unchanged resend gives the model no idea what was wrong, and the new answer is as likely to fail on the same field as the first.\n\nB. A stronger instruction asks for more care without saying where. The model still cannot see which field and rule failed, the facts it needs to change.\n\nC. Correct. With the invoice, its failed record and the named errors, the model can see what it got wrong and where to look, and correct that field.\n\nD. Asking for one value alone drops the invoice and the rule it broke, and the model may return the same wrong value again or a new wrong one.",
      "sources": [
        "guide:ccar-f"
      ]
    },
    {
      "id": "architect-foundations-credfarmer-1-27",
      "scenario": "",
      "domain": 2,
      "stem": "Claude Code must change the return line of apply_discount in pricing.py. That line, return round(total, 2), also ends five other functions in the file. The def line of apply_discount, three lines above it, appears only once, and only this one function should change. What should Claude Code do?",
      "options": [
        "Edit with replace_all set to true, so the new rounding reaches all six functions ending this way.",
        "Edit with an old_string running from the unique def line of apply_discount to its return line.",
        "Read the whole file, then Write it back with only the apply_discount return line changed.",
        "Read the file for its line number, then rewrite that line with sed."
      ],
      "answer": 1,
      "explanation": "Make the Edit anchor unique before falling back.\n\nThe guide pairs Edit with targeted modifications that rely on unique text matching, and keeps Read plus Write as the fallback for when Edit cannot find unique anchor text. Here the return line repeats, but the def line above it is unique, so an old_string that spans both pins down the one change. A full rewrite falls back too early, replace_all changes all six functions, and a line number goes stale. Current Edit docs describe the same choice between a longer string and replace_all.\n\nA. replace_all fits a change that every occurrence should get, such as a rename. Only apply_discount should change, and five other functions share this return line.\n\nB. Correct. The longer old_string includes the unique def line, so it matches exactly once, and Edit changes only this function's return line.\n\nC. Read then Write is the guide's fallback when no unique anchor exists near the change. A unique def line sits three lines above, so a targeted Edit still works here.\n\nD. A line-number edit fits a scripted change where nothing matches text. Here Edit can match unique text, while a line number goes stale if the file shifts.",
      "sources": [
        "guide:ccar-f",
        "https://code.claude.com/docs/en/tools-reference"
      ]
    },
    {
      "id": "architect-foundations-credfarmer-1-28",
      "scenario": "",
      "domain": 2,
      "stem": "Your subscription agent's change_plan MCP tool blocks downgrades during an annual contract, and support policy is to explain that rule to customers. It returns isError, isRetryable false, an errorCategory of business and the description \"ERR_4471 CONTRACT_TERM_LOCK\". Customers now receive that code or a reason the agent guessed. What should you change?",
      "options": [
        "Have the agent reply only that the plan change is not allowed right now.",
        "Change the errorCategory to permission, so the agent hands each blocked request to a person.",
        "Log ERR_4471 with the account for support staff, and return only the category and the flag.",
        "Rewrite the description as a plain sentence naming the contract rule and what the customer can do."
      ],
      "answer": 3,
      "explanation": "Business errors need a description the customer can hear.\n\nThe guide pairs a retryable flag of false on business rule violations with a customer-friendly explanation, so the agent can communicate appropriately. The category and flag here already stop retries, but an internal code gives the agent nothing true to say, so it repeats the code or invents a reason. A plain description of the rule, and of what the customer can do, fixes both. MCP itself defines only the isError flag, and errorCategory and isRetryable are fields you add, as the guide recommends.\n\nA. A bare refusal fits a reason that must stay confidential. Support policy here is to explain the contract rule, so the customer would still not hear why.\n\nB. A permission category fits a request the account lacks access for, where a person may need to step in. This is a contract rule the agent can explain, and relabeling it misleads the agent.\n\nC. Keeping the code in logs fits a description that leaks internal detail. Here the customer needs a reason, and the agent would be left with none to give.\n\nD. Correct. The category and flag already stop retries, and a plain description of the rule and the customer's options gives the agent an accurate explanation to pass on.",
      "sources": [
        "guide:ccar-f",
        "https://modelcontextprotocol.io/specification/2026-07-28/server/tools"
      ]
    },
    {
      "id": "architect-foundations-credfarmer-1-29",
      "scenario": "",
      "domain": 3,
      "stem": "Your UI conventions sit in a .claude/rules/ file whose paths pattern matches .ts files in every folder under src/ui/. Claude Code skips them when it edits the .tsx React components there. The src/email/ folder also holds .tsx templates, and the conventions are for UI code only. What is the most appropriate fix?",
      "options": [
        "Delete the paths field, and let the UI rule load in every session.",
        "Add \"**/*.tsx\" as a second pattern in the rule's paths list, beside the existing .ts pattern.",
        "Add \"src/ui/**/*.tsx\" as a second pattern in the rule's paths list, beside the existing one.",
        "Replace the pattern with \"src/ui/*.{ts,tsx}\" to cover both of the file types in one line."
      ],
      "answer": 2,
      "explanation": "Make the glob match every file the rule covers.\n\nThe guide's path-scoped rules carry a paths field of glob patterns, and the rule loads only when working with matching files. A pattern that ends in .ts matches that extension and nothing else, so editing a .tsx component never brings the rule in. A second pattern for .tsx under src/ui/ fixes the match and keeps the rule out of the email templates. The other fixes reach too far, give up the scoping, or narrow the folder match to the top level.\n\nA. Removing paths makes the rule load in every session, so the .tsx edits get it, but so does all the non-UI work. That fits a topic file meant to apply everywhere.\n\nB. A repository-wide .tsx pattern fits a project where every .tsx file is UI code. Here it also loads the UI conventions for the email templates, which they do not cover.\n\nC. Correct. The paths field accepts several glob patterns, and a ** pattern for .tsx under src/ui/ matches the components in every subfolder and nothing outside the UI code.\n\nD. A brace group is valid, but a single * matches only files directly in src/ui/, so the components in subfolders still miss the rule, and so do the hooks below the top level.",
      "sources": [
        "https://code.claude.com/docs/en/memory"
      ]
    },
    {
      "id": "architect-foundations-credfarmer-1-30",
      "scenario": "",
      "domain": 4,
      "stem": "Your team allows 72 hours from upload to reporting each extraction outcome. A batch takes up to 24 hours. Checking results takes up to 2 hours after every batch. Failed requests get one resubmission, then any remaining failures are reported. How long can an upload wait before its first submission?",
      "options": [
        "Up to 20 hours, leaving two full batch windows and two rounds of checking.",
        "Up to 22 hours, leaving two full batch windows and one round of checking.",
        "Up to 66 hours, planning on batches that end within about an hour, as most do.",
        "Up to 46 hours, leaving one full batch window and one round of checking."
      ],
      "answer": 0,
      "explanation": "Budget a full window for every attempt.\n\nThe guide sets batch submission timing from the SLA and the batch processing window. Here the promise must also hold a second attempt, so subtract two full windows and two rounds of checking: 72 minus 26 minus 26 leaves 20 hours. Planning for one attempt gives 46, dropping a check gives 22, and a typical one-hour finish is not something a promise can rest on. If the second request also expires, its reported outcome is a failure.\n\nA. Correct. Two 24-hour windows and two 2-hour checks take 52 of the 72 hours, so an upload can wait at most 20 hours before it is submitted.\n\nB. Twenty-two hours would fit if second-batch results went straight into the report. Checking follows each batch, so the second round needs its 2 hours too.\n\nC. Most batches do end within an hour, which suits a best-effort target. A promise has to survive the slowest case, the full 24-hour window each time.\n\nD. Forty-six hours fits a job with no resubmission. Here failed documents need a second batch, which can take another full window before the report is due.",
      "sources": [
        "guide:ccar-f",
        "https://platform.claude.com/docs/en/build-with-claude/batch-processing"
      ]
    },
    {
      "id": "architect-foundations-credfarmer-1-31",
      "scenario": "",
      "domain": 2,
      "stem": "Your scheduling agent has 12 calendar tools, such as get_events_today, get_events_this_week, get_events_for_attendee and get_events_in_range. Each has a detailed description that names its neighbors. Logs still show the agent choosing among them inconsistently, and sometimes calling three of them to answer one question. What should you change?",
      "options": [
        "Replace them with one get_events tool whose parameters take a date range and optional attendee and room filters.",
        "Add example questions to each get_events description, and say when a neighboring tool would fit better.",
        "Prefix every tool name with calendar_ to set the twelve tools apart from the email and task tools the agent also has.",
        "Add a routing step that classifies each question and exposes only the one calendar tool it needs."
      ],
      "answer": 0,
      "explanation": "Merge near-duplicate tools into one with parameters.\n\nThese twelve tools are one operation, reading calendar events, split by filter. Their descriptions are already detailed and name each other, yet the agent still picks inconsistently, so the overlap itself is the cause. Anthropic's tool guidance is to group related operations into one tool with parameters, since a smaller set of broader tools leaves less to confuse. One tool with a date range and filters leaves nothing to choose between. More description text repeats what has not worked, a shared prefix separates services rather than near-duplicates, and a classifier still has to choose among them.\n\nA. Correct. The tools differ only in their filters, so one tool with a range and filters removes the choice that the agent keeps getting wrong.\n\nB. Richer descriptions fix minimal ones that leave similar tools hard to tell apart. These already say when to use each neighbor, and the overlap remains.\n\nC. A service prefix helps when tools from several services sit side by side. The confusion here is among calendar tools, which would all share the prefix.\n\nD. A classifier that narrows the tool list suits a large library across many domains. It still has to choose among near-duplicate calendar tools, and it adds a layer.",
      "sources": [
        "https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools",
        "guide:ccar-f"
      ]
    },
    {
      "id": "architect-foundations-credfarmer-1-32",
      "scenario": "",
      "domain": 4,
      "stem": "Your nightly Message Batches job extracts records from 12,000 permits, and each permit's fields can be read section by section. In the results, 40 requests errored because their permits exceed the context limit, and 15 errored with an internal server error. What should tonight's follow-up batch contain?",
      "options": [
        "The 40 oversized permits split into chunks, and the 15 server-error requests resent unchanged.",
        "The 15 server-error requests resent unchanged, and the 40 oversized permits held for manual review.",
        "All 55 errored requests resent unchanged, with chunking saved for any permit that fails a second time.",
        "The 40 oversized permits split into chunks, and the 15 server-error requests held until their cause is found."
      ],
      "answer": 0,
      "explanation": "Match each resubmission change to its cause.\n\nThe guide handles batch failures by sending only the failed documents again, found by custom_id, with the change each one needs. A permit that exceeds the context limit fails the same way until it is chunked, and these permits can be read section by section. The batch docs treat an internal server error as a request that can be retried directly, so those 15 go again as they were. Each change follows the cause of its failure.\n\nA. Correct. Each failure gets the change its cause needs: chunking for the permits that overran the context, and nothing for requests the server failed on.\n\nB. Manual review fits documents that lose their meaning when split. These permits can be read section by section, so chunking handles them in tonight's batch.\n\nC. Resending first fits a failure whose cause is unclear. These 40 permits are known to exceed the context limit, so they would fail the same way a second time.\n\nD. Holding fits an invalid request whose body must be fixed first. An internal server error is not a fault in the request, and the docs say it can be retried directly.",
      "sources": [
        "guide:ccar-f",
        "https://platform.claude.com/docs/en/build-with-claude/batch-processing"
      ]
    },
    {
      "id": "architect-foundations-credfarmer-1-33",
      "scenario": "",
      "domain": 1,
      "stem": "Your agent works through very long case files. Some responses stop for the reason model_context_window_exceeded, and your loop shows their text to users as finished answers, though the text stops partway. The loop already handles tool_use, end_turn and max_tokens. What should it do on this stop reason?",
      "options": [
        "Treat it as truncated, and send less context next time.",
        "Treat it like end_turn, and show the reply text to the user as a finished answer.",
        "Raise max_tokens on the request, and send the same full case file again unchanged.",
        "Run any tool the reply text mentions, then continue the loop like a tool_use stop."
      ],
      "answer": 0,
      "explanation": "Read every stop_reason, not just two.\n\nThe guide's agentic loop inspects stop_reason to decide what happens next. The stop reasons docs say model_context_window_exceeded means the response filled the model's context window and should be treated as truncated. Here the input itself is too large, so the fix is to send less: trim or summarize the case file before trying again. Showing the text as finished presents a cut answer as complete, raising max_tokens cannot add room the window does not have, and running tools named in text guesses at a request Claude never made.\n\nA. Correct. The loop marks the answer as incomplete and reduces what it sends, such as trimming the case file, so the next response has room to finish.\n\nB. end_turn means Claude finished. This stop means the window ran out, and showing the text as final gives users an answer that stops partway.\n\nC. Raising max_tokens helps when the output limit cut the reply. Here the context window is full, and the same file leaves no more room than before.\n\nD. Tools run on tool_use blocks, not on words in the text. This response ended because the window filled, and it holds no tool request to run.",
      "sources": [
        "guide:ccar-f",
        "https://platform.claude.com/docs/en/build-with-claude/handling-stop-reasons"
      ]
    },
    {
      "id": "architect-foundations-credfarmer-1-34",
      "scenario": "",
      "domain": 1,
      "stem": "Your research coordinator runs three refinement rounds, checking the synthesis against the brief's listed aspects and re-delegating queries for gaps. Narrow topics are covered after one round. Broad topics reach the writer with aspects uncovered, yet a round with few new sources often precedes one that fills a gap. When should the coordinator stop?",
      "options": [
        "Stop when a gap check of the synthesis finds each aspect the brief lists covered.",
        "Keep three rounds, and pass any listed aspect still uncovered to the writer to report as an open question.",
        "Have each search subagent report when it judges its own query covered, and let the coordinator stop then.",
        "Stop once a round of targeted queries returns few sources that earlier synthesis rounds had not found."
      ],
      "answer": 0,
      "explanation": "The coverage check decides when refinement stops.\n\nThe guide's refinement loop has the coordinator evaluate the synthesis for gaps, re-delegate targeted queries and re-invoke synthesis until coverage is sufficient. Here the brief lists its aspects, so coverage of those aspects is the stopping test. A fixed count wastes rounds on narrow topics and ends broad ones early. Few new sources did not mean coverage, since in broad topics such a round was often followed by one that filled a gap. Anthropic's research system also leaves its loop once the lead agent judges it has gathered enough. A round cap can stay as a safety net.\n\nA. Correct. The coordinator stops when its own check shows each listed aspect is covered, so narrow topics stop after one round and broad ones keep going until their gaps close.\n\nB. Stating open gaps is right when no further query can fill them. These gaps can be filled by targeted queries, and the fixed count still wastes rounds on narrow topics.\n\nC. A subagent's own judgment fits a task where one subagent owns the whole question. Each one here sees only its query, not which aspects of the brief the synthesis still lacks.\n\nD. Fewer new sources is a fair signal for an open sweep with no set aspects. Here a round with few new sources is often followed by one that fills a listed gap, so it would stop too early.",
      "sources": [
        "guide:ccar-f",
        "https://www.anthropic.com/engineering/multi-agent-research-system"
      ]
    },
    {
      "id": "architect-foundations-credfarmer-1-35",
      "scenario": "",
      "domain": 1,
      "stem": "Your TypeScript service uses the Agent SDK to label 200,000 support emails a day, one query() call per email, and no email ever needs a follow-up turn. The servers' disks keep filling with session transcript files that nobody reads. What should you change?",
      "options": [
        "Set persistSession: false on each call, keeping sessions in memory only.",
        "Pass continue: true on every call, reusing one shared session across all 200,000 of the emails.",
        "Fork one base session per email, and delete each fork afterwards.",
        "Run a nightly job that deletes transcript files from each server."
      ],
      "answer": 0,
      "explanation": "Do not save sessions nobody will resume.\n\nThe guide has you manage session state and choose when to resume a session and when to start fresh. A saved session is worth keeping when someone will continue it. Here every email is a one-shot task, so the transcripts are only disk use. The Agent SDK docs say a stateless task that should write nothing to disk can set persistSession: false in TypeScript, and the session then exists only in memory for the call. Continuing one session would pile every email into a single history, and forking or nightly cleanup still writes each transcript first.\n\nA. Correct. With persistSession: false, each one-shot call keeps its session in memory and writes no transcript, which fits work that is never resumed.\n\nB. Continuing one session suits a conversation with follow-ups. Here it would pile every email into one history, where earlier emails could sway later labels and the context would fill.\n\nC. A fork suits trying two directions from one shared analysis. These emails share nothing, and each fork still writes a transcript before you delete it.\n\nD. A cleanup job removes files after they are written. The servers would still write 200,000 transcripts a day that nobody reads.",
      "sources": [
        "guide:ccar-f",
        "https://code.claude.com/docs/en/agent-sdk/sessions"
      ]
    },
    {
      "id": "architect-foundations-credfarmer-1-36",
      "scenario": "",
      "domain": 1,
      "stem": "To cut tool-selection errors, you replaced your research coordinator's default Agent SDK tool preset with an explicit tool list: WebSearch, Read and your MCP tools. Its AgentDefinitions are unchanged. Since then it never delegates, does all the searching and analysis itself, and raises no permission prompts. What is the fix?",
      "options": [
        "Add WebSearch and Read to the tools field in each subagent's AgentDefinition, beside its other tools.",
        "Rewrite each subagent's description in its AgentDefinition to say which requests the coordinator should hand it.",
        "Add the Task tool to the coordinator's tool list, keeping WebSearch, Read and your MCP tools beside it.",
        "Add the coordinator's MCP tools to its permission allow rules, letting those calls run without approval."
      ],
      "answer": 2,
      "explanation": "Without the Task tool a coordinator cannot spawn.\n\nThe guide names the Task tool as the way a coordinator starts subagents, so the coordinator's tools must include it. The new list left it out, so the AgentDefinitions still exist but nothing can start them. Subagent tools and descriptions matter only once a spawn is possible. No permission prompts appear, so approval is not the block. Current Claude Code releases call this tool Agent and still accept Task as an alias.\n\nA. Giving subagents the tools they need is right when a spawned subagent fails for lack of one. No subagent starts here, so their tools never come into play.\n\nB. Clear descriptions fix a coordinator that picks the wrong subagent or skips one it could start. Here it cannot start any of them, however well each is described.\n\nC. Correct. With the Task tool back in its tool list, the coordinator can spawn the subagents its AgentDefinitions describe, and the list still stays short.\n\nD. Allow rules fit calls that stall waiting on approval. No prompts appear here, and pre-approving the MCP tools does not give the coordinator a way to spawn.",
      "sources": [
        "guide:ccar-f",
        "https://code.claude.com/docs/en/sub-agents"
      ]
    },
    {
      "id": "architect-foundations-credfarmer-1-37",
      "scenario": "",
      "domain": 3,
      "stem": "Your team's /compare-branches skill takes two branch names, as in /compare-branches release-3.2 main. Its body says 'Compare the two branches the user gave and list what the first has that the second lacks,' and Claude sometimes swaps them or asks again which is which. What should you change in SKILL.md?",
      "options": [
        "Use $0 and $1 in the body where the first and second branch names belong.",
        "Add a longer description telling Claude which of the two branches is the newer one.",
        "Add context: fork to the skill.",
        "Add allowed-tools listing only git commands, limiting the skill to reading branches."
      ],
      "answer": 0,
      "explanation": "Put each argument where the skill needs it.\n\nThe guide covers configuring custom slash commands and skills. Claude Code's skills docs give placeholders for arguments in SKILL.md: $ARGUMENTS for the whole string, and $0, $1 and so on for each argument by position. With $0 and $1 in the body, the first and second branch names land in their places, and Claude no longer has to work out which is which. A description shapes when the skill is used, context: fork changes where it runs, and allowed-tools limits its tools, and none of them says which argument comes first.\n\nA. Correct. Claude Code replaces $0 with the first argument and $1 with the second, so the body names each branch in its role before Claude reads it.\n\nB. The description decides when Claude reaches for the skill. Which branch is newer changes from run to run, and the description says nothing about argument order.\n\nC. context: fork suits a skill whose output would crowd the main session. A forked comparison reads the same unclear body and can swap the branches just the same.\n\nD. allowed-tools limits what a skill may call while it runs. The swap comes from the body's wording, and limiting tools leaves that wording unchanged.",
      "sources": [
        "guide:ccar-f",
        "https://code.claude.com/docs/en/skills"
      ]
    },
    {
      "id": "architect-foundations-credfarmer-1-38",
      "scenario": "",
      "domain": 5,
      "stem": "A customer tells your support agent: 'I want a person, not a bot.' Her issue is a wrong shipping address, which the agent could fix in one step. Today it looks up her order, asks two questions and offers the fix, transferring her only if she asks again. What should you change?",
      "options": [
        "Keep the flow, and open with an apology to her.",
        "Have the agent fix the address first, then offer her the transfer once the fix is done.",
        "Transfer her to a person at once, passing on the details she has already given.",
        "Transfer only when a sentiment score shows she is upset, and resolve the rest."
      ],
      "answer": 2,
      "explanation": "Asked for a person, the agent hands over.\n\nThe guide separates two cases. When a customer explicitly asks for a human, the agent honors the request immediately, without first investigating. Offering a fix and escalating only if the customer repeats herself is for someone who is upset yet still wants the agent's help. She asked plainly, so the lookup, the questions and the offer all delay what she asked for. Passing on what she has already said spares her repeating it. An apology keeps the delay, fixing first overrides her choice, and sentiment is an unreliable trigger.\n\nA. An apology suits a customer who is upset but wants the agent's help. She asked for a person, and an apology before more questions still keeps her from one.\n\nB. Resolving first fits an upset customer who still wants the agent's help. She asked plainly for a person, and fixing the address before transferring her overrides her request.\n\nC. Correct. The agent transfers her as soon as she asks, with the address problem and what she has said, and the person can fix it without starting over.\n\nD. The guide calls sentiment an unreliable trigger for escalation. Her request is explicit, and it should be honored whether or not a score reads her as upset.",
      "sources": [
        "guide:ccar-f"
      ]
    },
    {
      "id": "architect-foundations-credfarmer-1-39",
      "scenario": "",
      "domain": 4,
      "stem": "Your extraction tool uses a strict schema whose weight_kg field is a number, and every response parses. Shipping documents state weights in kilograms or pounds. Records copy each number as printed, so the freight system books a 40 pound crate as 40 kilograms. It reads only weight_kg and cannot change. What should you add?",
      "options": [
        "A retry that resends each record with its validation errors attached, until its weight in kilograms passes the schema.",
        "A rule in the prompt that says to convert each weight to kilograms from the unit its document states.",
        "A required weight_unit field in the schema, filled with the unit each document states, for the freight system to read.",
        "A higher effort setting, so the model reads each document's weight and unit more carefully before it answers."
      ],
      "answer": 1,
      "explanation": "The schema checks the type, a rule sets the unit.\n\nThe guide has you include format normalization rules in the prompt alongside strict output schemas to handle inconsistent source formatting. The strict schema guarantees that weight_kg holds a number, and that is all it checks, so the model copies whatever number the document prints. A rule to convert each weight to kilograms from its stated unit tells the model what the number must mean. Every response already passes the schema, the freight system cannot read a new field, and more effort adds no rule the prompt never gave.\n\nA. A retry with validation errors fits records that fail the schema. Every response here already parses and passes it, so nothing is resent and the pound values stay as they are.\n\nB. Correct. The rule tells the model to turn each stated unit into kilograms before it fills weight_kg, so the strict schema still holds and the number now means what the freight system reads.\n\nC. A unit field fits a consumer that can read units and convert them. This freight system reads only weight_kg and cannot change, so it still books pounds as kilograms.\n\nD. More effort helps when the model misreads hard documents. Here it reads each number correctly and copies it as printed, because nothing tells it to convert.",
      "sources": [
        "guide:ccar-f"
      ]
    },
    {
      "id": "architect-foundations-credfarmer-1-40",
      "scenario": "",
      "domain": 4,
      "stem": "Your CI review has a pass for each changed file and an integration pass across the change. Most integration comments repeat per-file comments on the same lines, and last week a return value that changed from cents to dollars broke a caller in another file without a comment. What should you change?",
      "options": [
        "Drop the per-file passes and let the integration pass report local issues as well.",
        "Limit the integration pass's prompt to values and calls that cross between files.",
        "Merge repeated comments in a final step before posting, and keep both passes as they are.",
        "Run the integration pass on a larger model with room to cover every kind of issue."
      ],
      "answer": 1,
      "explanation": "Give the integration pass one question.\n\nThe guide pairs per-file passes for local issues with a separate integration pass for data flow between files. The split works because each pass has one question. This integration pass is reviewing everything again, so its attention goes to local issues the per-file passes already found, and the unit change between two files gets lost. Giving it only the cross-file question restores the split and stops the repeats at their source, and the per-file passes keep the local issues.\n\nA. One pass for everything fits a change of a few files. Across a whole change it brings back the diluted attention the split was built to avoid, and local findings get thinner too.\n\nB. Correct. With one question, the integration pass spends its attention on what moves between files, such as the cents value, and leaves local issues to the per-file passes.\n\nC. Merging repeats fits two passes that overlap a little by design. Here it would tidy the comments, but the integration pass would still spend its attention on local issues and miss the next break.\n\nD. A larger model fits a pass with one job that is too hard for it. Here the fault is the pass's scope, and a stronger model would still divide its attention between local and cross-file questions.",
      "sources": [
        "guide:ccar-f",
        "https://code.claude.com/docs/en/code-review"
      ]
    },
    {
      "id": "architect-foundations-credfarmer-1-41",
      "scenario": "",
      "domain": 2,
      "stem": "Your team committed a docs MCP server to the project's .mcp.json, and teammates' Claude Code sessions use it every day. A new engineer says her sessions never call its tools, and claude mcp list shows the server as pending approval. What should she do?",
      "options": [
        "Copy the server's entry into her own ~/.claude.json at user scope, keeping both entries.",
        "Run claude in the repository, and approve the server when asked.",
        "Add a CLAUDE.md line telling Claude Code to use the docs server's tools for every question.",
        "Delete the local clone, then clone the repository again into a new folder."
      ],
      "answer": 1,
      "explanation": "Project servers need each user's approval.\n\nThe guide places shared team servers in a project-level .mcp.json file. Claude Code's docs add that, for security, it asks for approval in interactive sessions before using project-scoped servers from .mcp.json, and claude mcp list shows an unapproved one as pending approval. Her teammates approved it, and she has not yet. Running claude in the repository shows the prompt. A user-scope copy duplicates the shared entry, a CLAUDE.md line cannot call a tool that is not connected, and a fresh clone changes nothing about the approval.\n\nA. A user-scope entry fits a personal server. This one is shared on purpose, and a second copy would drift from the team's entry while the project one stays pending.\n\nB. Correct. Running claude interactively in the repository brings up the approval prompt, and once she approves the server, her sessions connect to it as her teammates' do.\n\nC. A CLAUDE.md line can steer Claude toward a tool it has. A pending server is not connected, so its tools are not offered to Claude at all.\n\nD. A fresh clone fits a damaged checkout. Nothing is damaged here: the server waits for her approval, and a new clone would ask for it again.",
      "sources": [
        "guide:ccar-f",
        "https://code.claude.com/docs/en/mcp"
      ]
    },
    {
      "id": "architect-foundations-credfarmer-1-42",
      "scenario": "",
      "domain": 2,
      "stem": "Your agent uses adaptive thinking on a model that accepts forced tool use, and forces classify_claim on the first turn. Its categories are worse than in tests where the model reasoned first, and the forced responses hold no thinking block. A code check already retries any reply without the call. What should change?",
      "options": [
        "Set tool_choice to any on the first turn, keeping a required tool call while leaving the model free to think first.",
        "Set tool_choice to auto on the first turn, and ask in that turn's user message for a call to classify_claim.",
        "Raise the effort level on the first turn, giving the model a larger budget for reasoning before the forced call.",
        "Move the forced classify_claim call to the second turn, after a first turn that gathers the claim records."
      ],
      "answer": 1,
      "explanation": "Use auto when the model must think before the call.\n\nOn a model that accepts forced tool use, a forced call skips thinking: the response starts with the tool_use block, so no reasoning comes first. The docs say that to keep reasoning ahead of the call, you use auto and ask for the call in the prompt. The code check already catches a reply with no call, so auto loses nothing here. Setting any puts a tool call first as well, a higher effort level does not help a call that skips thinking, and a forced call on a later turn skips thinking there too.\n\nA. With any the response must also start with a tool call, so thinking is skipped just as it is when one tool is forced.\n\nB. Correct. With auto the model can think before it calls classify_claim, and the existing code check retries any reply that leaves the call out.\n\nC. A higher effort level does not help here. With a forced call the tool_use block comes first, and thinking is skipped whatever the effort.\n\nD. A forced call skips thinking on whichever turn it is made, so moving it to the second turn moves the same problem with it.",
      "sources": [
        "https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools",
        "guide:ccar-f"
      ]
    },
    {
      "id": "architect-foundations-credfarmer-1-43",
      "scenario": "",
      "domain": 1,
      "stem": "Your coordinator briefs each web search subagent with a fixed procedure: run five listed queries, open the top three results of each and summarize every page. Topics come from users, so their shape is unknown ahead. Niche topics return thin, off-topic findings, and broad ones miss whole subtopics. How should you rewrite the briefs?",
      "options": [
        "Keep the fixed procedure, and have the coordinator tune the five listed queries to each topic's breadth.",
        "Add a fallback step that lists extra queries to run when fewer than three results are on topic.",
        "Have the coordinator split each topic into subtopics, and brief one searcher per subtopic with its queries.",
        "State what each search must establish and what a usable source looks like, and let it choose queries."
      ],
      "answer": 3,
      "explanation": "Goals and quality criteria let the searcher adapt.\n\nThe guide asks for coordinator prompts that set research goals and quality criteria rather than step-by-step procedures, so that subagents can adapt. A fixed procedure fails in two directions here: it cannot widen a niche search that finds little, and it cannot notice a subtopic no listed query reaches. Topics come from users, so the coordinator cannot plan either case ahead. A brief that says what the findings must establish and what counts as a good source lets the searcher judge its results and change course.\n\nA. Tuned query lists fit topics whose shape the coordinator knows ahead. These topics come from users, and the searcher still cannot react to what its results show.\n\nB. A scripted fallback fits one predictable failure, such as thin results. It may help niche topics but does nothing for the subtopics broad searches miss.\n\nC. Splitting into subtopics fits broad topics the coordinator can map. It does nothing for thin niche results, and subtopics the coordinator cannot foresee still go unsearched.\n\nD. Correct. With the goal and the standard its sources must meet, the searcher can broaden a thin search and follow subtopics the coordinator did not foresee.",
      "sources": [
        "guide:ccar-f",
        "https://www.anthropic.com/engineering/multi-agent-research-system"
      ]
    },
    {
      "id": "architect-foundations-credfarmer-1-44",
      "scenario": "",
      "domain": 1,
      "stem": "Your assistant mapped a legacy billing service and planned tests by priority: invoicing first, then refunds, then tax. While writing invoicing tests, it finds that all three areas call one undocumented rounding module with no tests, and that module's behavior decides most of their results. What should happen to the plan?",
      "options": [
        "Finish the invoicing tests as planned, and log the rounding module as a gap for later cleanup.",
        "Keep the planned order, and stub the rounding module in every test of the three areas.",
        "Drop the current plan and map the whole service again, module by module, before the assistant writes any more tests.",
        "Test the rounding module first as a new subtask, then re-rank the rest of the plan."
      ],
      "answer": 3,
      "explanation": "An adaptive plan changes when a dependency appears.\n\nFor open-ended work such as adding tests to a legacy codebase, the guide has you map the structure, identify high-impact areas, then build a priority-ranked plan that is revised as new dependencies come to light. The rounding module is such a discovery: three high-impact areas depend on it, so testing it first is now the highest-impact step. The trap is treating the first plan as fixed, by stubbing the dependency, deferring it, or throwing away a map that is still mostly right.\n\nA. Deferring fits a low-impact gap. This module shapes most results in all three priority areas, so leaving it for later keeps the riskiest logic untested longest.\n\nB. Stubbing fits a dependency that is slow, external or not under test, such as a payment gateway. Here the module's behavior decides the results, so stubbing it hides exactly the logic that most needs tests.\n\nC. Mapping again fits when a finding shows the map itself is wrong. This finding adds one dependency to a map that still holds, so starting over discards useful work.\n\nD. Correct. The plan grows a new subtask from what the work revealed: the module whose behavior drives all three areas is tested ahead of them, and the rest is re-ranked.",
      "sources": [
        "guide:ccar-f",
        "https://www.anthropic.com/engineering/building-effective-agents"
      ]
    },
    {
      "id": "architect-foundations-credfarmer-1-45",
      "scenario": "",
      "domain": 3,
      "stem": "A new CI job runs claude \"write tests for the changed files\" on each pull request. In the log, Claude Code writes the tests, then the job sits idle until it is killed at its 60-minute timeout, and the step is marked failed. Which change fixes the job?",
      "options": [
        "Raise the job's timeout to three hours, and give Claude Code fewer changed files to cover in each run.",
        "Add --output-format json to the command, and have the next step read the new test files from its result.",
        "Add the -p flag to the command, running the prompt in non-interactive mode and exiting when it is done.",
        "Add --max-turns to the command, stopping Claude Code after a set number of agentic turns on each run."
      ],
      "answer": 2,
      "explanation": "Run Claude Code in CI with the -p flag.\n\nThe guide runs Claude Code in CI with the -p flag to prevent interactive input hangs. Without it, claude with a prompt starts an interactive session: it does the work, then waits for the next message, which in CI never comes. With -p, Claude Code handles the one prompt, prints its result and exits, and the job finishes. A longer timeout only waits longer, JSON output and a turn limit are print mode options, and neither ends a session that is waiting for input.\n\nA. The tests are already written, and the session is waiting for input that never comes, so a longer timeout only makes the job wait longer.\n\nB. JSON output is for a print mode run whose result a script parses. This session is interactive and never returns a result to parse.\n\nC. Correct. The -p flag runs the prompt without an interactive session and exits when it is done, which is how the guide runs Claude Code in CI.\n\nD. A turn limit stops a print mode run that loops too long. This session has finished its work and is idle at the prompt, taking no turns.",
      "sources": [
        "guide:ccar-f",
        "https://code.claude.com/docs/en/cli-reference"
      ]
    },
    {
      "id": "architect-foundations-credfarmer-1-46",
      "scenario": "",
      "domain": 1,
      "stem": "Your coordinator spawns the document analyst to extract each study's methods from four papers. After reading its report, it spawns the analyst again with the prompt \"Rank those methods by rigor.\" After one turn, well under its limit, the second run replies that it has no methods to rank. Neither run errors. What should change?",
      "options": [
        "Put the first run's extracted methods, labeled by paper, into the second run's Task prompt with the request.",
        "Send the extraction and the ranking as two Task calls in one coordinator response, run side by side.",
        "Raise the analyst's turn limit, letting the second run reread the papers.",
        "Rewrite the analyst's description to say it handles both the extraction and the ranking of study methods."
      ],
      "answer": 0,
      "explanation": "Each new subagent run starts from its prompt alone.\n\nThe exam guide says subagent context must be given explicitly in the prompt, because a subagent starts without the parent's context and keeps no memory from one invocation to the next. The second spawn is a new run of the same definition, so the first run's report reached the coordinator and nowhere else. The coordinator has to pass those findings on, with the paper each one came from. Routing, parallel calls and turn limits do not move the methods into the new run.\n\nA. Correct. The coordinator holds the first report, and putting its findings in the second prompt, labeled by paper, gives the new run everything the ranking depends on.\n\nB. Parallel Task calls suit independent work. The ranking depends on the extraction's output, so running both at once still leaves the ranker with nothing to rank.\n\nC. A higher turn limit helps a run that stops partway through. This run ended after one turn, well under its limit, and its prompt never named the papers.\n\nD. A clearer description fixes a coordinator that sends work to the wrong subagent. Here the analyst was chosen both times and still lacked the methods.",
      "sources": [
        "guide:ccar-f",
        "https://code.claude.com/docs/en/agent-sdk/subagents"
      ]
    },
    {
      "id": "architect-foundations-credfarmer-1-47",
      "scenario": "",
      "domain": 3,
      "stem": "You approved a plan for moving 40 files from an old HTTP client to a new one, and Claude Code is carrying it out by direct execution. Halfway through, it finds that a code generator also emits calls to the old client, which the plan never considered. What should you do?",
      "options": [
        "Let it finish the remaining files as planned, and handle the generator in a later change.",
        "Have it edit the generated files directly, along with the rest of the planned files.",
        "Return to plan mode, revise the plan to cover the generator, then carry on.",
        "Revert every change, and start again in a new session."
      ],
      "answer": 2,
      "explanation": "A broken assumption sends the work back to planning.\n\nThe guide has you combine plan mode for investigation with direct execution for implementation, and it puts design decisions in plan mode. A generator that emits the old client raises a new design question: whether to change the generator, its templates or its output. Going back to plan mode settles that and updates the plan before more edits land. Finishing as planned leaves the old client in every regenerated file, editing generated files is undone at the next generation, and starting over discards work that is still correct.\n\nA. Deferring fits a finding outside the change's scope. The generator emits the very calls being removed, so the migration would be incomplete and the next generation would add more.\n\nB. Editing output by hand fits files nobody regenerates. Generated files are rewritten by the generator, and these edits would vanish at its next run.\n\nC. Correct. In plan mode Claude can look at the generator and settle how to cover it before editing, then direct execution resumes on a plan that matches the code.\n\nD. Starting over fits a plan that was wrong from the start. Most of this plan still holds, and reverting throws away correct edits to fix one missing piece.",
      "sources": [
        "guide:ccar-f"
      ]
    },
    {
      "id": "architect-foundations-credfarmer-1-48",
      "scenario": "",
      "domain": 1,
      "stem": "You are adding two rules to your support agent. Product wants it to offer store credit before a cash refund, but customers may decline and the agent may skip the offer for upset customers. Finance requires every refund to go to the order's original payment method. How should you implement the two rules?",
      "options": [
        "Put the store-credit offer in the system prompt, and deny refunds to other payment methods in a PreToolUse hook.",
        "Enforce both in PreToolUse hooks: deny process_refund until store credit was offered, and deny any other payment method.",
        "State both rules in the system prompt, marking the payment rule mandatory and adding examples of refused requests.",
        "State both rules in the system prompt, plus a PostToolUse hook that flags refunds to another payment method."
      ],
      "answer": 0,
      "explanation": "Hooks for guarantees, the prompt for judgment calls.\n\nPer the guide, a hook gives a deterministic guarantee while a prompt instruction gives only probabilistic compliance. The payment rule must hold on every refund, so a hook that intercepts process_refund and denies any other payment method is the fit. The store-credit offer is a preference the agent applies with judgment, so it belongs in the prompt, and a hard gate would block refunds the policy allows. Current docs add one limit: a hook callback that crashes lets the call go ahead unless its matcher is set to block on failure.\n\nA. Correct. The judgment call stays in the prompt, where the agent can adapt to each customer, and the hook stops every refund to another payment method before it runs.\n\nB. A hard gate fits an offer that is a required compliance step. Here customers may decline and the agent may skip the offer, so this hook would block refunds the policy allows.\n\nC. Prompt wording fits a rule where an occasional miss is acceptable. The payment rule needs a guarantee, and even firm wording with examples can still be missed on some refunds.\n\nD. Flagging after the fact fits a breach that can be reviewed and undone. A PostToolUse hook runs once the refund is issued, so the money has already gone to the wrong method.",
      "sources": [
        "guide:ccar-f",
        "https://code.claude.com/docs/en/agent-sdk/hooks"
      ]
    },
    {
      "id": "architect-foundations-credfarmer-1-49",
      "scenario": "",
      "domain": 3,
      "stem": "You are splitting a 700-line root CLAUDE.md into topic files under .claude/rules/. The security rules, such as keeping secrets out of logs and using parameterized queries, apply to every change in any folder or language, including shell scripts and infrastructure files. How should you set up security.md so Claude has these rules from launch?",
      "options": [
        "Turn the security rules into a project skill that Claude loads when a task touches security.",
        "Give security.md a paths field that lists src/**/*.py and src/**/*.ts, the two main languages.",
        "Import security.md with an @ line from the CLAUDE.md of each package that handles user data.",
        "Leave the paths field out of the frontmatter of security.md, and keep the file in .claude/rules/."
      ],
      "answer": 3,
      "explanation": "Rules for all work need no paths field.\n\nThe guide offers topic files in .claude/rules/ as an alternative to one monolithic CLAUDE.md. A topic file with no paths field is not scoped, so it loads at launch, which is right for rules that apply to all work. Scoping by paths, importing per package or turning the rules into a skill each fits a narrower rule. Current docs agree that rules without paths frontmatter load at launch with the same priority as .claude/CLAUDE.md.\n\nA. A skill fits guidance needed only for certain tasks. These rules shape every change, and a skill loads only when Claude judges a task to be about security.\n\nB. A paths field fits rules tied to certain files, such as React conventions for .tsx files. These rules also cover shell scripts and infrastructure files, which those two patterns miss.\n\nC. Importing per package fits standards that only some packages need. Security rules apply everywhere, and work outside those packages would load none of them.\n\nD. Correct. A rules file without a paths field loads at launch with the same priority as the project CLAUDE.md, which suits rules that hold for all work.",
      "sources": [
        "guide:ccar-f",
        "https://code.claude.com/docs/en/memory"
      ]
    },
    {
      "id": "architect-foundations-credfarmer-1-50",
      "scenario": "",
      "domain": 2,
      "stem": "An engineer new to a legacy billing service asks your assistant how an invoice gets finalized, from the POST /invoices/finalize route down to the database write. The service holds about 400 files and has no architecture notes. How should the assistant build that understanding?",
      "options": [
        "Read every file in the service up front, then answer from the complete picture of the code.",
        "Grep for the finalize route to locate its handler, then Read along the imports from there.",
        "Glob for files with invoice in their names, then Read each match in full before answering.",
        "Grep for invoice and finalize across the service, then Read every file the search returns."
      ],
      "answer": 1,
      "explanation": "Start at the entry point and follow imports.\n\nThe guide's skill is building codebase understanding incrementally: start with Grep to find entry points, then use Read to follow imports and trace flows, rather than reading all files upfront. The route string leads to its handler, and the handler's imports lead to each next step down to the database write. Only the files on that path enter the context. The traps load the whole service, the files named for the topic, or every file that mentions it. Recent Claude Code builds switch the Grep and Glob tools off by default for macOS, Linux and WSL users and search with Bash instead, until you enable the tools.\n\nA. Reading everything up front fits a service of a few files. With about 400 files, the context fills up with code the flow never touches, which the guide warns against.\n\nB. Correct. The route is the entry point, and following its imports traces the flow one file at a time, as the guide describes.\n\nC. Glob fits finding files by a naming pattern. Files named for invoices may sit off the path, and the handler or the database layer may carry other names.\n\nD. A broad search fits a rare term with a few hits. Invoice appears all over a billing service, so reading every match loads most of it without showing the order of the flow.",
      "sources": [
        "guide:ccar-f",
        "https://code.claude.com/docs/en/tools-reference"
      ]
    },
    {
      "id": "architect-foundations-credfarmer-1-51",
      "scenario": "",
      "domain": 1,
      "stem": "Your agentic loop runs each tool Claude asks for and resends the conversation. The rejected request shows the user's question, then a message holding only the tool outputs, each tied to the right call. The error says the results have no matching tool use. What should you change?",
      "options": [
        "Add Claude's response, with its tool_use blocks, to the history ahead of the results message.",
        "Put the tool results first in their message, ahead of any text that is sent along with them.",
        "Copy the id of each tool_use block in Claude's response into the result that answers that call.",
        "Send the tool outputs to Claude as plain text instead of as structured results."
      ],
      "answer": 0,
      "explanation": "Results answer the turn that requested them.\n\nThe guide's loop sends a request, runs the tools Claude asked for and returns their results for the next iteration, appended to the conversation history. Every result answers a call Claude made in the response right before it, so that response has to be in the history too. Here the outputs are tied to the right calls and the message holds nothing else, so the missing piece is Claude's own response. The other changes fix real formatting faults, just not this one.\n\nA. Correct. A tool result has to follow the assistant turn whose tool_use block it answers, so Claude's response goes into the history before the message with the results.\n\nB. Results must come before any text in their message, and a text-first message is rejected. This message holds only the tool outputs, so their order is not the fault.\n\nC. A missing or wrong id does break the match, and copying it would fix that. The logged request shows each output already tied to the right call.\n\nD. Plain text suits data your code fetched without any tool call. Claude asked for these tools, so each call still needs a structured result, and the turn that made the calls is still missing.",
      "sources": [
        "guide:ccar-f",
        "https://platform.claude.com/docs/en/agents-and-tools/tool-use/handle-tool-calls"
      ]
    },
    {
      "id": "architect-foundations-credfarmer-1-52",
      "scenario": "",
      "domain": 4,
      "stem": "Your CI pipeline proposes tests for each pull request, with the existing tests early in a short context. Its prompt defines a coverage gap as a branch no test runs. Proposals still retest covered main paths, while production bugs sit in untested branches, such as an empty-list early return. Which change helps most?",
      "options": [
        "Add examples of past diffs, each paired with tests that together run every line the diff changed.",
        "Add examples of past diffs, each naming a branch no existing test runs and giving a test for it.",
        "Expand the prompt's definition of a coverage gap with a list of branch types, such as early returns.",
        "Move the existing tests ahead of the diff in the prompt, so the model reads what is covered first."
      ],
      "answer": 1,
      "explanation": "Demonstrate the gap you want found.\n\nThe guide names branch-level test coverage gaps as an ambiguous case that few-shot examples help the model handle. The prompt already defines a gap, and the model still settles on main paths, so more definition is unlikely to change its behavior. The tests already sit early in a short context, so their position is not the problem. Examples that name an untested branch and a test for it show the judgment directly. Demonstrate the hard case when a definition alone has not worked.\n\nA. Line-by-line tests fit a team gated on line coverage. A line can run while one of its branches never does, so the empty-list return can stay untested.\n\nB. Correct. Each example shows a change, the branch no existing test runs, and a test for it, so the model learns to look for that gap in new diffs.\n\nC. A longer definition fits a prompt whose idea of a gap is vague. This prompt already defines one clearly, and the model still ignores it, so more wording repeats what failed.\n\nD. Moving the tests up fits a long context where they get lost. Here they already sit early in a short context, so the model sees them and still retests main paths.",
      "sources": [
        "guide:ccar-f",
        "https://academy.claude.com/courses/building-with-the-claude-api/providing-examples"
      ]
    },
    {
      "id": "architect-foundations-credfarmer-1-53",
      "scenario": "",
      "domain": 3,
      "stem": "You must replace a deprecated date library used in 64 files with one of two candidates that handle time zones differently, and the team has not chosen yet. On the last migration, a dependency nobody had mapped forced the team to throw away days of edits. How should you run the task in Claude Code?",
      "options": [
        "Start in plan mode to map the dependencies and settle the library, then carry out the plan by direct execution.",
        "Use direct execution in batches of about ten files, and run the test suite after each batch before the next one.",
        "Stay in plan mode for the whole migration, and approve a separate plan for each file before Claude edits it.",
        "Use direct execution with one prompt that names all 64 files and the candidate you prefer, and stop at any conflict."
      ],
      "answer": 0,
      "explanation": "Plan first, then execute the plan.\n\nThe guide selects plan mode for library migrations across many files and for tasks with several valid approaches, and it combines plan mode for investigation with direct execution for the planned work. Here the library choice is still open and an unmapped dependency once cost days of edits, so mapping and choosing come first. Once the plan is agreed, direct execution carries it out. Starting with edits repeats the old failure, even in batches, and planning every file on its own never settles one design for the whole migration.\n\nA. Correct. Plan mode maps the dependencies and settles the choice between the two libraries, and direct execution then carries out the agreed plan, the combination the guide describes.\n\nB. Batches with tests suit a settled, well-understood change. Here the library is not chosen, and a hidden dependency found in a later batch can undo the earlier ones.\n\nC. A plan per file adds overhead and never produces one design for the whole migration. The guide pairs one planning phase with direct execution.\n\nD. One detailed prompt suits a change whose approach is settled. The team has not chosen a library yet, and nothing maps the dependencies before edits begin.",
      "sources": [
        "guide:ccar-f"
      ]
    },
    {
      "id": "architect-foundations-credfarmer-1-54",
      "scenario": "",
      "domain": 1,
      "stem": "Your booking agent calls a reservations API through a create_booking tool, and the API accepts phone numbers only in E.164 form, such as +14155550123. About one call in fifty passes a number like (415) 555-0123, which the API rejects. The prompt already asks for E.164. What is the most reliable fix?",
      "options": [
        "Repeat the phone rule in create_booking's description, with three examples of the format.",
        "Retry each failed call once with the API's error message.",
        "Ask every customer to type their number in E.164 form before the agent books anything.",
        "Add a PreToolUse hook that rewrites each call's phone number to E.164 through updatedInput."
      ],
      "answer": 3,
      "explanation": "Fix the call's input in code, before it runs.\n\nThe guide covers hooks that intercept outgoing tool calls, and it has you choose hooks over prompt instructions when a rule must hold every time. In the Agent SDK, a PreToolUse hook can return updatedInput, which replaces the tool's arguments before the call runs. Converting each phone number to E.164 in code makes every call valid, however the model wrote it. The prompt already asks for the format, so another instruction or a description example only lowers the miss rate, and a retry spends a failed call first.\n\nA. A description example helps when the model does not know the format. It already does, and one call in fifty still slips, so more wording lowers the rate without ending it.\n\nB. A retry with the error fixes many calls on the second try. Each one still fails once first, and the second attempt is again left to the model to get right.\n\nC. Asking customers to change how they write fits a form with a phone field. In a conversation it adds friction, and some customers will still write numbers their own way.\n\nD. Correct. The hook rewrites the number before create_booking runs, so every call reaches the API in E.164 form, whatever the model passed.",
      "sources": [
        "guide:ccar-f",
        "https://code.claude.com/docs/en/agent-sdk/hooks"
      ]
    },
    {
      "id": "architect-foundations-credfarmer-1-55",
      "scenario": "",
      "domain": 5,
      "stem": "Your coordinator gives four subagents one billing module each, keeping their verbose detail out of its context. Each exports its state to a folder listed in the coordinator's manifest. A crash stops every subagent partway and loses their sessions. On restart the coordinator loads the manifest, yet each subagent redoes finished steps. What should change?",
      "options": [
        "On restart, put each subagent's recorded findings and finished steps from the manifest into its own prompt.",
        "On restart, resume each subagent's earlier session by the session ID recorded in the manifest.",
        "On restart, have the coordinator read the manifest and finish each module's remaining steps itself.",
        "On restart, relaunch only the subagents the manifest lists as unfinished, each with its original prompt."
      ],
      "answer": 0,
      "explanation": "Inject saved state into prompts on resume.\n\nThe guide's design for crash recovery has every agent save its state where the coordinator can find it, then has the coordinator load the manifest on resume and put it into the agents' prompts. Here the exports and the manifest exist, but nothing passes them on, so every subagent starts from its original prompt and repeats finished work. Putting each subagent's recorded findings and completed steps into its restart prompt closes that gap. Session resume needs sessions that survived, and the coordinator doing the work defeats the split.\n\nA. Correct. The manifest already holds what each subagent finished. Putting that record into each restart prompt lets every subagent continue from its last completed step.\n\nB. Resuming a session fits when the session survived the failure. The crash lost these sessions, so only the exports listed in the manifest still hold the progress.\n\nC. The coordinator could take over one small step. Finishing four modules in its own context fills it with the verbose detail the subagents were there to hold.\n\nD. Relaunching only unfinished subagents is right when those made no progress. Every subagent here was partway through, and its original prompt carries none of that progress.",
      "sources": [
        "guide:ccar-f",
        "https://platform.claude.com/docs/en/agents-and-tools/tool-use/memory-tool"
      ]
    },
    {
      "id": "architect-foundations-credfarmer-1-56",
      "scenario": "",
      "domain": 2,
      "stem": "While testing, an engineer added the team's docs MCP server to Claude Code at local scope, pointing at a staging endpoint. The team later committed the production endpoint to .mcp.json under the same server name. Her sessions still reach staging, while her teammates reach production. What should she do?",
      "options": [
        "Add the production endpoint at user scope as well, giving her the same definition in every project on her machine.",
        "Put the endpoint in a ${DOCS_URL} reference in the committed .mcp.json, and export the production URL in her shell.",
        "Run claude mcp reset-project-choices, then approve the project's docs server again when her next session starts.",
        "Remove her own earlier entry for that server name, and the committed definition then loads."
      ],
      "answer": 3,
      "explanation": "A local entry outranks the project's definition.\n\nWhen one server name is defined in more than one scope, Claude Code connects once, using the definition from the highest-precedence source, and local scope ranks above project and user scope. Her testing entry has the same name, so it wins on her machine and the committed production entry never loads. The docs say to keep the endpoint you want and remove the others with claude mcp remove. A user-scope copy ranks lower still, variable expansion changes only the committed entry, and approvals do not decide which definition loads.\n\nA. User scope ranks below local scope, so her staging entry still wins. A user-scope server suits a personal tool she wants in every project, not this conflict.\n\nB. Variable expansion suits a value that differs by machine or holds a secret. It changes only the committed entry, and her local entry still outranks it.\n\nC. Approval decides whether a project server may load at all, not which of two definitions with one name wins, and local scope ranks first.\n\nD. Correct. Local scope has the highest precedence, so removing her entry lets the committed production definition load, as the docs advise for a name defined in two scopes.",
      "sources": [
        "https://code.claude.com/docs/en/mcp",
        "guide:ccar-f"
      ]
    },
    {
      "id": "architect-foundations-credfarmer-1-57",
      "scenario": "",
      "domain": 3,
      "stem": "Your team shares a project skill, /release-notes, and one engineer wants a terse, bullet-only version for an internal channel. She edited the shared SKILL.md, and the next day everyone's customer notes came out as bullets. How should she keep her format without affecting anyone else?",
      "options": [
        "Revert the shared skill and add a section for internal notes to the project CLAUDE.md file.",
        "Revert the shared skill and create a personal skill in ~/.claude/skills/ under a new name.",
        "Revert the shared skill and add context: fork to its frontmatter.",
        "Revert the shared skill and set allowed-tools in its frontmatter to limit it to file writes."
      ],
      "answer": 1,
      "explanation": "Personal skill variants take a different name.\n\nThe guide's answer for personal customization is a personal variant in ~/.claude/skills/ with a different name, so teammates keep loading the shared skill unchanged. The shared SKILL.md goes back to its original format first. A CLAUDE.md section would apply to everyone's sessions, context: fork isolates the skill's context but not its format, and allowed-tools only changes what the skill is permitted to call, not what it writes. Keep the new name: a personal skill with the same name as a project skill runs in its place.\n\nA. Project CLAUDE.md loads for every engineer, and her internal format would leak into everyone's sessions, the same problem in a new place.\n\nB. Correct. A personal skill under a different name lives only in her home directory, and the team's /release-notes stays as it was for everyone else.\n\nC. context: fork runs the skill in an isolated context. It does nothing about which format the shared skill produces for her or for anyone else.\n\nD. allowed-tools sets which tools a skill is permitted to call during a run. It changes nothing about the format the skill writes, for her or for anyone else.",
      "sources": [
        "guide:ccar-f",
        "https://code.claude.com/docs/en/skills"
      ]
    },
    {
      "id": "architect-foundations-credfarmer-1-58",
      "scenario": "",
      "domain": 4,
      "stem": "You extract repair records from technicians' notes, and the measurement field must hold each size as the technician gave it. Notes often say \"about a thumb's width\" or \"a bit over an inch\", yet the records show values such as 19 mm. The prompt already says not to estimate. What should you add?",
      "options": [
        "A second field for the technician's own phrase, while the measurement field keeps the converted millimeter value for later math.",
        "A nullable measurement field, plus examples that leave it empty when a note gives no exact size.",
        "Examples where informal sizes are copied word for word and exact sizes keep their stated unit.",
        "Examples where informal sizes become a millimeter range and exact sizes keep their stated unit."
      ],
      "answer": 2,
      "explanation": "Show the informal case, not only the rule.\n\nThe guide names informal measurements as a case where few-shot examples reduce hallucination in extraction. The instruction says what not to do but never shows the target, so the model still turns a rough phrase into a precise number. Examples that keep \"about a thumb's width\" as written, beside an exact size kept with its unit, show the target directly and carry over to phrases the examples never named. A range, an empty field or a converted value each still puts something other than the technician's size in the field.\n\nA. Keeping the phrase in a second field fits a system that needs a number for later math. The measurement field would still hold an invented millimeter value, which is the fault the records show.\n\nB. An empty field fits a record that may hold only measured values. This field must keep what the technician said, and leaving it empty throws the informal size away.\n\nC. Correct. The examples show both cases side by side, so the model learns to copy a rough size as written and to keep an exact one with its unit.\n\nD. A range fits a field meant to hold an estimate with its spread. This field must hold the size as the technician gave it, and a range is still a number the note never stated.",
      "sources": [
        "guide:ccar-f",
        "https://academy.claude.com/courses/building-with-the-claude-api/providing-examples"
      ]
    },
    {
      "id": "architect-foundations-credfarmer-1-59",
      "scenario": "",
      "domain": 1,
      "stem": "You run two Claude Code investigations in parallel and named their sessions flaky-test and flaky-tests. Yesterday you resumed the wrong one by name, and Claude Code built on findings from the other investigation. You will switch between the two all week. What is the most appropriate change?",
      "options": [
        "Start a fresh session each morning, seeded with a summary of the previous day's findings for that investigation.",
        "Run claude --continue each morning to open your most recent session.",
        "Rename both sessions to say what each one investigates, then keep resuming each by its new name.",
        "Fork the session you meant to resume each morning, and work in the fork with the original kept as a fallback."
      ],
      "answer": 2,
      "explanation": "Name parallel sessions so each resumes cleanly.\n\nThe guide uses --resume with session names to continue named investigations across work sessions. That only works when each name points clearly at one investigation, and two names a letter apart invite the mistake you made. Renaming each session after what it investigates keeps resuming by name safe for the rest of the week. The other options either pick a session by recency, throw away valid context, or keep the same confusing names in play.\n\nA. A fresh start with a summary is for prior tool results that have gone stale. The trouble here is picking the wrong session, and a daily fresh start drops each investigation's working context.\n\nB. Opening the most recent session fits when you work on one investigation. With two in parallel, the most recent one is often the other investigation.\n\nC. Correct. A name that says what the session investigates is hard to confuse, and resuming by that name returns the right conversation with its context intact.\n\nD. Forking is for exploring a different approach from a shared baseline. It leaves the confusing names in place, so the next wrong pick happens again, now with more sessions.",
      "sources": [
        "https://code.claude.com/docs/en/sessions"
      ]
    },
    {
      "id": "architect-foundations-credfarmer-1-60",
      "scenario": "",
      "domain": 3,
      "stem": "Claude Code rewrote your invoice export. Your first review finds three problems: amounts are rounded before currency conversion, the totals row adds those rounded amounts, and tax is computed from that total. Each fix changes the next step's numbers, so finance's expected totals can check only all three together. How should you send the fixes?",
      "options": [
        "Ask Claude Code to interview you on the rules, then write a spec first.",
        "Send all three problems in one message that explains how they interact and gives finance's expected totals.",
        "Send the rounding problem first, check the output, then send the totals and tax problems one by one.",
        "Run /clear, then restate the export request with the rounding, totals and tax rules in full."
      ],
      "answer": 1,
      "explanation": "Send problems that interact together in one message.\n\nThe guide separates two cases: problems that interact go together in a single message, and independent problems are fixed one at a time. Here the rounding feeds the totals and the totals feed the tax line, and finance's expected totals can check only the finished chain. One message that names the chain and gives those totals lets Claude Code fix all three at once and shows what fixed looks like. Sequential fixes, an interview or a fresh start each suit a different situation.\n\nA. The interview pattern suits an unfamiliar domain where design choices are still open. You already know the rounding and tax rules and have found the exact faults.\n\nB. Correct. The three problems share one chain of numbers, so one message lets Claude Code fix them together, and the expected totals say what fixed looks like.\n\nC. Fixing one at a time suits problems that do not touch each other. Here each fix changes numbers the next step uses, and no single fix can be checked against finance's totals.\n\nD. Starting fresh helps after repeated failed corrections clutter a session. This is your first review, and restating the rules still says nothing about how the three problems interact.",
      "sources": [
        "guide:ccar-f",
        "https://code.claude.com/docs/en/best-practices"
      ]
    }
  ]
};
