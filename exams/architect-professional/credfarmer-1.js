// Claude Certified Architect – Professional · Cred Farmer mock 1
// Source: Cred Farmer, https://credfarmer.com/ (unofficial practice material)
window.EXAM_DATA = {
  "id": "architect-professional/credfarmer-1",
  "name": "Cred Farmer mock 1",
  "kind": "mock",
  "title": "Claude Certified Architect – Professional",
  "subtitle": "Cred Farmer mock 1 · 70 questions",
  "timeLimitSec": 7200,
  "passScaled": 720,
  "note": "Unofficial CCAR-P practice by Cred Farmer: 70 questions in 120 minutes, like the real exam, weighted by the exam guide's domains.",
  "domains": {
    "1": "Solution Design and Architecture",
    "2": "Claude Models, Prompting, and Context Engineering",
    "3": "Integration",
    "4": "Evaluation, Testing, and Optimization",
    "5": "Governance, Safety, and Risk Management",
    "6": "Stakeholder Communication and Lifecycle Management",
    "7": "Developer Productivity and Operational Enablement"
  },
  "domainWeights": {
    "1": 18,
    "2": 13,
    "3": 21,
    "4": 17,
    "5": 16,
    "6": 7,
    "7": 8
  },
  "source": {
    "name": "Cred Farmer",
    "url": "https://credfarmer.com/"
  },
  "questions": [
    {
      "id": "architect-professional-credfarmer-1-1",
      "scenario": "",
      "domain": 5,
      "stem": "A regulator requires a broker-dealer to produce the Claude Enterprise chats and chat files of 60 named staff for seven years, including chats they delete. The organization's 90-day retention policy is a privacy commitment and will not change, and staff keep the right to delete. The present plan calls the Compliance API when the regulator asks. In a rehearsal, a chat that its author had deleted on day 12 was listed with a deletion date but returned no messages. Which change meets the requirement?",
      "options": [
        "Export the named staff's chats and files through the Compliance API shortly before the retention period ends, with a record count for each run.",
        "Copy the named staff's Activity Feed to the firm's archive as it is produced, with a run time and a hash for each record.",
        "Export the named staff's chats and files through the Compliance API to the firm's archive as they are ingested, with a hash for each record.",
        "Extend the organization's retention period to seven years, and retrieve the named staff's chats and files through the Compliance API when the regulator asks."
      ],
      "answer": 2,
      "explanation": "Copy content while it still exists.\n\nThe rehearsal shows the limit of retrieval on request. The Compliance API still lists a deleted chat but cannot return its content. The requirement covers deleted chats, and staff may delete at any time, so waiting for a request or for the end of a period is too late. Exporting content as it is ingested gives the firm its own copy while retention and deletion stay as promised. A run log and a content hash help to show that the copy is complete and unchanged. When a live system may remove records, the archive must be filled first.\n\nA. This protects content that would otherwise be lost only at 90 days. A chat deleted on day 12, as in the rehearsal, would already be gone.\n\nB. The feed shows that activity took place and who took part. It does not hold the messages or files, which the regulator wants produced.\n\nC. Correct. Content is copied while it still exists, so later deletion or the 90-day policy cannot remove the firm's record.\n\nD. The 90-day policy is a commitment that will not change. A longer period would also leave out chats that staff delete, which the Compliance API cannot return.",
      "sources": [
        "https://platform.claude.com/docs/en/manage-claude/compliance-integration-patterns"
      ]
    },
    {
      "id": "architect-professional-credfarmer-1-2",
      "scenario": "",
      "domain": 1,
      "stem": "A lender routes written customer requests to five specialized prompts. Results by route show that three routes beat the old shared prompt. Hardship and payment-change requests score worse. The classifier confuses those two kinds in 34 percent of cases, yet answers are good whenever the route is right. Case staff say the two often stay hard to tell apart even after reading the account. Each kind follows a fixed, documented set of steps. Clearer definitions and a stronger classifier model did not reduce the confusion. What should the AI engineer conclude and change?",
      "options": [
        "The classifier cannot reliably separate those two kinds, so handle both on one shared path and keep routing for the other three kinds.",
        "Routing does not suit this mix of requests, so send all five kinds back to the single shared prompt and tune that prompt further.",
        "The fixed routes cannot cope with unclear requests, so replace the workflow with an agent that reads the account and picks its own steps.",
        "The hardship and payment-change prompts are too generic, so rewrite both with worked examples taken from past requests that were routed to them."
      ],
      "answer": 0,
      "explanation": "Merge the routes the classifier cannot separate.\n\nRouting pays off only where the entry decision can be made accurately. Here the specialized prompts answer well whenever the route is right, and three routes beat the shared prompt. The loss comes from one confusion that better definitions, a stronger model and even case staff cannot resolve. So the two kinds belong on one path, while routing stays where it works. Before blaming the downstream prompts or the pattern, check whether the classification step that the design depends on actually holds.\n\nA. Correct. The confusion persists after better definitions and a stronger model, so merging the two kinds removes the failing decision and keeps the gains of the three working routes.\n\nB. Three of the five routes already beat the shared prompt, so dropping routing for every kind would throw away measured gains.\n\nC. Each kind has fixed, documented steps, and only the entry decision fails, so an agent adds unpredictable paths without fixing that decision.\n\nD. Answers on these two routes are good whenever the request reaches the right route, so the prompts are not where the loss comes from.",
      "sources": [
        "https://www.anthropic.com/engineering/building-effective-agents"
      ]
    },
    {
      "id": "architect-professional-credfarmer-1-3",
      "scenario": "",
      "domain": 7,
      "stem": "A satellite operator ships one workflow plugin to two audiences. Overnight jobs run on runner images rebuilt every day and must use a release proven by four weeks of use. A pilot group wants each new merge, on laptops that keep their cached plugins between sessions. Both audiences get separate managed settings with auto-update on, and nobody should pick versions by hand. A test with two catalogs of the same marketplace name on two branches failed, because no machine could register both. Which design fits?",
      "options": [
        "Host two marketplaces with different names whose entries point at the proven tag and at main, keep one fixed version string in both, and assign each audience one in managed settings.",
        "Host two catalogs under one marketplace name on a stable branch and on main, add each by its branch ref, and assign each audience one in managed settings.",
        "Host two marketplaces with different names whose entries point at the proven tag and at main, give each ref its own version, and assign each audience one in managed settings.",
        "Host one marketplace whose entry points at main with a version bump on each merge, and turn auto-update off in the overnight jobs' managed settings to hold them on the proven copy."
      ],
      "answer": 2,
      "explanation": "Two named marketplaces give two release tracks.\n\nStable and early tracks come from two marketplaces whose entries point at different refs of the same plugin. They need different names, because a marketplace is identified by its name. Each ref also needs its own version, or the commit is used, because updates are detected by comparing versions. Managed settings then give each audience its track with no hand work. The rebuilt images fetch the proven ref, and the pilot laptops see each new version.\n\nA. The pilot laptops keep cached copies, and updates are detected by comparing versions. With one fixed version string the main ref moves but the laptops stay on their old copy.\n\nB. A marketplace is identified by its name, and the team's own test with two same-name catalogs failed for that reason. The two tracks need different marketplace names.\n\nC. Correct. Different names let both tracks exist, different versions let updates reach the pilot laptops, and managed settings assign each track without anyone choosing by hand.\n\nD. Runner images are rebuilt every day, so each fresh install takes whatever the single catalog lists at that moment. Turning auto-update off does not hold a new image on an old copy.",
      "sources": [
        "https://code.claude.com/docs/en/plugins/host-marketplace"
      ]
    },
    {
      "id": "architect-professional-credfarmer-1-4",
      "scenario": "",
      "domain": 1,
      "stem": "A hospital group plans to connect agent sessions to its internal records MCP server through an MCP tunnel. The data-flow diagram shows the server accepting any request that arrives over the tunnel, since the tunnel is outbound-only, encrypted and tied to the organization. All sessions in the workspace therefore reach the server as one trusted caller. A clinician must see only records from their own ward, even if a session follows injected text. The application knows which clinician started each session. Which change lets the design meet the requirement?",
      "options": [
        "Require OAuth on the records server, send it a token issued for the clinician who started the session, and have the server check ward access on each read.",
        "Add a ward argument to each records tool, put the ward of the clinician who started the session in its prompt, and have the server filter each read by it.",
        "Require OAuth on the records server, send it a token issued for the clinician who started the session, and have the system prompt name that clinician's ward as the one to query.",
        "Require mutual TLS on the records server, give the tunnel proxy its own client certificate, and have the server check ward access for the clinician named in each tool call."
      ],
      "answer": 0,
      "explanation": "The server must authorize the user.\n\nThe tunnel protects the path to the server but does not authenticate the caller to it. With one trusted caller, the server cannot tell clinicians apart. OAuth gives the server the clinician's identity, and the server can then enforce ward access at the data itself, where injected text cannot reach. A limit held in a prompt or in a model-filled argument can be talked around. Take away: a private, encrypted connection answers how traffic arrives, and the data layer must answer who may see which record.\n\nA. Correct. The server then knows which clinician each request is for and applies the ward limit itself, which the tunnel does not do.\n\nB. The model fills in the argument, so injected text could change it. The server would then return another ward's records while filtering exactly as designed.\n\nC. The server knows the clinician but does not enforce the ward. The limit sits in the prompt, so a session that follows injected text could still request another ward.\n\nD. The certificate proves only that the request came through the proxy. The clinician is named by the model in the tool call, so injected text could name another clinician.",
      "sources": [
        "https://platform.claude.com/docs/en/agents-and-tools/mcp-tunnels/overview",
        "https://platform.claude.com/docs/en/agents-and-tools/mcp-tunnels/security"
      ]
    },
    {
      "id": "architect-professional-credfarmer-1-5",
      "scenario": "",
      "domain": 3,
      "stem": "A health charity's research assistant uses a lead agent that starts parallel search agents. Users say it misses obvious sources. The team logs only delivery status, agent uptime and latency, and all are healthy. Its policy forbids storing what users ask or what agents reply. The team cannot tell whether agents search too little, choose poor sources, hit tool failures or duplicate each other's work. It needs the answer from real production traffic. Which instrumentation should the architect add?",
      "options": [
        "Grade the final answers on a fixed set of test questions each night with a model grader, and alert when source coverage drops below its baseline.",
        "Store full prompts and replies for a sample of sessions in a restricted store, with personal details redacted, and review them weekly for missed sources.",
        "Trace each run's structure with no message text: which search agents started, their tool calls and outcomes, the source types used and each hand-off.",
        "Add counters for tool errors, timeouts and retries on each search agent, with alerts on spikes, so that failing search tools are found the same day."
      ],
      "answer": 2,
      "explanation": "Trace decisions and structure, not conversation text.\n\nThe four possible causes are all about how the agents behave: how much they search, what they pick, whether tools fail and whether they overlap. Health and speed metrics cannot show any of that. The policy rules out storing questions and replies, and the team needs evidence from production. Recording decision patterns and interaction structure answers the question while keeping content out. The trade is that exact wording stays out of reach, which the policy already accepts. Multi-agent systems need tracing of decisions, and that tracing can respect privacy.\n\nA. A nightly test set shows whether answers are weak, but not which agent decision in production traffic caused the misses. The team needs the cause from real runs.\n\nB. A sample would show the cause, but the policy forbids storing what users ask or agents reply. Redacting personal details and limiting access do not make storing the text allowed.\n\nC. Correct. Which agents started, their tool choices and outcomes, source types and hand-offs separate all four causes, and none of it stores what users asked or what agents replied.\n\nD. Tool error counters cover only one of the four possible causes. They cannot show whether agents search too little, pick poor sources or duplicate each other's work.",
      "sources": [
        "https://www.anthropic.com/engineering/multi-agent-research-system"
      ]
    },
    {
      "id": "architect-professional-credfarmer-1-6",
      "scenario": "",
      "domain": 1,
      "stem": "A bank's proposed design for payment breaks uses three subagents in turn: one reproduces a break, one diagnoses it, and one writes the correcting entry. A lead passes each report on. In a pilot of 60 breaks, 23 entries were wrong. In 19 of those, the first subagent saw the deciding clue but left it out of its report. The kind of clue differed nearly each time, and two longer handoff templates changed nothing. A break and all its records fit easily in one context. Which design change best addresses the finding?",
      "options": [
        "Give the diagnosis and correction subagents a more capable model, so that they can work out from each report what the first subagent may have left out.",
        "Add a reviewer subagent that compares each entry with the two reports behind it and sends doubtful entries back for a second attempt.",
        "Let one agent carry a break from reproduction to the entry, and delegate only lookups where the result is all that matters.",
        "Replace the report with a schema naming the kinds of clue missed in the 19 cases, and reject empty fields."
      ],
      "answer": 2,
      "explanation": "Keep dependent steps in one context.\n\nIn 19 of 23 failures the fact that mattered was seen and then lost when the first stage was squeezed into a report. The clue differs from break to break, so nobody can list it ahead, and two longer templates proved that. A break fits in one context, so nothing forces the split. When each step depends on what the step before noticed, keep the steps together. Draw a subagent boundary where only the result is needed and the way it was found is not.\n\nA. Better reasoning over a report cannot bring back a fact the report does not hold, and the missing clue differed nearly each time.\n\nB. The reviewer reads the same reports that lost the clue, so a wrong entry can agree with them fully and pass the check.\n\nC. Correct. The agent that sees the clue also diagnoses and corrects, so no report stands between the discovery and the step that needs it.\n\nD. The kind of clue differed nearly each time, so fields built from past misses will not fit the next one. Two longer templates already changed nothing.",
      "sources": [
        "https://academy.claude.com/courses/introduction-to-subagents/using-subagents-effectively"
      ]
    },
    {
      "id": "architect-professional-credfarmer-1-7",
      "scenario": "",
      "domain": 1,
      "stem": "A grid operator reviews thousands of inspection reports each month with a Managed Agents agent. Its change board must approve the exact orchestration before it runs, and any run that starts without that approval is a reportable breach. The steps do not change from month to month. The team proposes turning on dynamic workflows so that the agent writes a fresh workflow for each monthly batch. What design should the solution architect pick?",
      "options": [
        "Turn on dynamic workflows but allow only predefined, reviewed agents inside runs, so that every worker in a run is approved ahead.",
        "Leave dynamic workflows off and write the orchestration in the team's own reviewed code, which starts each model step under change control.",
        "Turn on dynamic workflows with a session budget, and have an operator read each run's phases from its start event and stop bad runs.",
        "Turn on dynamic workflows and instruct the agent to describe each planned run and wait for the change board's approval before it starts."
      ],
      "answer": 1,
      "explanation": "Approved steps belong in reviewed code.\n\nThe change board must approve the exact steps before any run, and an unapproved start is a breach. With dynamic workflows, the agent starts a run in the same turn it writes the workflow, and there is no approval step to enforce. Since the steps never change, nothing is lost by writing them once in reviewed code. When a control must hold before execution, place it in code you own, not in an instruction or an after-the-fact check.\n\nA. Predefined agents control who does the work, but the agent still writes the steps at run time, which the board has not approved.\n\nB. Correct. The steps are fixed and must be approved before running, so reviewed code under change control is the only design that enforces it.\n\nC. A budget limits spend and the start event reports a run that has already begun, which is the breach the board must prevent.\n\nD. The platform has no approval step before a run starts, so waiting depends on the agent following an instruction, and one slip is a breach.",
      "sources": [
        "https://platform.claude.com/docs/en/managed-agents/workflow-runs"
      ]
    },
    {
      "id": "architect-professional-credfarmer-1-8",
      "scenario": "",
      "domain": 5,
      "stem": "A pensions administrator plans an archive backfill on the Claude API, sent at once as Message Batches from its own workspace on a smaller model tier. At the current pace it would hold most of the organization's allowed batch requests in the processing queue for three days. Three services run today. A live member chat uses the larger tier, and a daytime letter drafter makes live calls on the smaller tier. A nightly benefit check is sent as batches on the larger tier and must reach the regulator by morning. The backfill has no deadline. Which ranking and treatment fits?",
      "options": [
        "Rank the nightly check as most exposed and release the backfill in small parts that leave the check room in the batch queue each night.",
        "Rate all three services low, because the backfill's own workspace and different model tier keep its batch limits apart from theirs.",
        "Rank the letter drafter as most exposed and run the backfill outside office hours, so the two stop competing for the smaller tier's limits.",
        "Rank the member chat as most exposed and move it to a workspace of its own, so the backfill's load cannot slow its live replies."
      ],
      "answer": 0,
      "explanation": "Batch work competes with other batch work.\n\nBatch processing has separate limits, and one of them caps how many batch requests the whole organization can have in the processing queue at once. That cap is shared across all models. A backfill that fills most of the queue for three days leaves little room for the nightly check, which also runs as batches and has a hard morning deadline. The backfill has no deadline, so releasing it in parts costs nothing. Find the limit two workloads really share before ranking which one is exposed.\n\nA. Correct. The nightly check sends batches into the same organization-wide processing queue that the backfill would fill, and only the check has a deadline, so the backfill should yield.\n\nB. The limit on batch requests in the processing queue is shared across all models at the organization level, so a separate workspace and tier do not give the backfill a queue of its own.\n\nC. Live calls draw on the Messages API limits, while batch work has its own separate limits. Moving the backfill to the night also lands it on top of the nightly check.\n\nD. The member chat makes live calls, which the batch queue does not limit, so a new workspace protects nothing and leaves the nightly check exposed.",
      "sources": [
        "https://platform.claude.com/docs/en/api/rate-limits"
      ]
    },
    {
      "id": "architect-professional-credfarmer-1-9",
      "scenario": "",
      "domain": 3,
      "stem": "At a water utility, an engineer diagnoses a pump-control fault in one Claude Code session over dozens of hour-long test runs. Claude then messages a fresh second session to finish the repair, and the engineer exits the first. Three times the second session retried a fix the first had ruled out. Each message names only the fixes the first Claude chose to mention, and a written handoff note last month had the same gaps. The test logs do not record which fix each run tried. What should the architect change?",
      "options": [
        "Have the second session rerun the relevant tests on each candidate fix before applying it, so a fix that was ruled out fails again in testing first.",
        "Attach the full test logs to the second session's first message, so it can read the output of every run before it chooses which fix to try next.",
        "Resume the first session's conversation to finish the repair, so the work continues with every test result and ruled-out fix still in its context.",
        "Have the first session write a handoff file listing every test it ran and each fix it ruled out, and point the second session at that file before it starts."
      ],
      "answer": 2,
      "explanation": "Messages carry text, resuming carries the conversation.\n\nA message between sessions is only the text one Claude writes, never its conversation or files. The ruled-out fixes live in a conversation spread over dozens of test runs, and both messages and a written note carried only what the first Claude chose to include. The logs cannot fill the gap, and rerunning hour-long tests repeats the diagnosis. Resuming the first session continues that conversation with everything it learned. Hand off by message for a short request, and resume the session to move the whole context.\n\nA. Each test run takes about an hour, so rerunning tests on every candidate repeats the whole diagnosis instead of using what the first session already learned.\n\nB. The logs do not record which fix each run tried, so the second session still cannot tell which fixes were already ruled out.\n\nC. Correct. Resuming continues the original conversation, so every test and ruled-out fix stays in context, and no second session depends on what a summary chose to mention.\n\nD. A file still holds only what the first Claude chooses to write down from dozens of runs, and last month's written note showed the same gaps as the messages.",
      "sources": [
        "https://code.claude.com/docs/en/cross-session-messaging"
      ]
    },
    {
      "id": "architect-professional-credfarmer-1-10",
      "scenario": "",
      "domain": 3,
      "stem": "A publisher must check 30,000 catalog entries overnight at the lower batch rate, which its budget requires. Each entry needs about three lookups, and later ones depend on earlier results. The first run declared the lookups as client tools. Each result came back with stop reason tool_use, so the application answered and submitted again, and the run passed its morning deadline. The lookup service is read-only and holds public data. Its owner runs an internet-facing MCP server with spare capacity. No zero data retention terms apply. Which connection should the data platform architect choose?",
      "options": [
        "Submit the entries as a batch whose requests name the owner's server in the MCP connector, leaving the API to make the lookup calls.",
        "Send the entries through the Messages API with parallel workers, letting the application answer each lookup as soon as it is asked for.",
        "Run an MCP client in the application against the owner's server, and pass the tools it lists to the batch as client tools.",
        "Keep the client tools, and allow code execution to call them, with the dependent lookups for an entry run from one script."
      ],
      "answer": 0,
      "explanation": "Let the server side run the tool loop.\n\nThe deadline was lost because each client tool call ended a batch result and waited for the application. The connector moves the loop to the server side, and the batch worker runs that loop inside each request, so dependent lookups no longer cost another submission. The service is public, read-only and reachable over the internet, and no retention term rules the connector out. When nobody is waiting on a connection, decide who runs the tool loop before choosing the protocol.\n\nA. Correct. The lookups run in the server-side loop of each batch request, which keeps the batch rate and removes the rounds that the application had to answer.\n\nB. Synchronous calls do close the loop quickly, but they give up the batch rate that the budget requires.\n\nC. Using MCP here changes where the tool definitions come from. The application still answers the calls, so the entries still need batch after batch.\n\nD. A client tool called from code still pauses and returns a tool_use block to the application, so the dependent lookups still break the submission.",
      "sources": [
        "https://platform.claude.com/docs/en/build-with-claude/batch-processing",
        "https://platform.claude.com/docs/en/agents-and-tools/mcp-connector"
      ]
    },
    {
      "id": "architect-professional-credfarmer-1-11",
      "scenario": "",
      "domain": 1,
      "stem": "A freight carrier's agent rebooks shipments overnight under a dispatcher's login, within rules that operations approved. At 03:10 it moved a medical load to a slower lane, and the customer asked who had decided that. The log names the dispatcher, who was asleep, and her own edits look identical in it. A review found this move and 600 others right. No one works overnight, and a rebooking must be made within minutes. The carrier must show who made each move and who answers for it. How should the architect recommend dividing the work?",
      "options": [
        "Claude keeps overnight rebooking under its own login except for medical loads, which a dispatcher decides and answers for the next morning.",
        "Claude keeps overnight rebooking under the dispatcher's login, and she reviews the moves at the start of her shift and answers for them.",
        "Claude proposes overnight moves under its own login, and the operations manager approves each one before it is made and answers for it.",
        "Claude keeps overnight rebooking under its own login, the operations manager answers for it, and dispatchers' logins are for their own edits."
      ],
      "answer": 3,
      "explanation": "Delegated work needs its own identity and owner.\n\nThe review found the moves right, and each must be made within minutes when no one is at work, so the task itself can stay with Claude. What failed is accountability: an unattended agent acted as a person who was not there. A separate login shows which moves the agent made, and a named manager answers for them. A personal login suits work done while its owner is at the keyboard. Decide who does the task and who answers for it as two parts of one assignment.\n\nA. It would suit loads the agent handles badly. The medical move was right, and leaving such loads until morning breaks the need to rebook within minutes.\n\nB. It would suit work she watches as it happens. Under her login the log still shows one name for two actors, so it cannot show who made a move.\n\nC. It would suit moves that can wait. A rebooking must be made within minutes and no one works overnight, so the approval would come too late.\n\nD. Correct. Claude keeps work it does well, its moves are distinct from the dispatcher's, and a named manager answers for them.",
      "sources": [
        "https://claude.com/blog/ciso-guide-to-agentic-ai"
      ]
    },
    {
      "id": "architect-professional-credfarmer-1-12",
      "scenario": "",
      "domain": 1,
      "stem": "A consulting firm runs the Agent SDK in containers that stop when idle and may restart on another host. A session store adapter was added last month. Returning users now see the full conversation, and the agent mentions the forecast workbook it built earlier, but the file is gone. The logs show no mirror_error messages, and sessions that never left one running container are fine. What should the agent platform engineer change?",
      "options": [
        "Keep each session's working directory on durable storage, such as a shared volume or an object-store sync, next to the session store.",
        "Tell the agent to write its key results into the conversation before the container idles, so that resume brings them back.",
        "Pin each user's session to the container that first served it, so that the resumed agent finds its local files again.",
        "Raise the session store adapter's write retries and timeout, so that transcript batches are not dropped when a write is slow."
      ],
      "answer": 0,
      "explanation": "Transcripts persist but files need storage.\n\nThe session store mirrors transcripts only. It does not carry files in the working directory, and local disk is lost when a container stops or moves. That matches the evidence: the conversation returns in full, no batch was dropped, and only the workbook is missing after a restart. The working directory needs its own durable storage. When you design resume, list each kind of session state and give each one a place to live.\n\nA. Correct. The session store carries transcripts and not working-directory files, so the workbook needs a shared volume or synced object store to survive a restart.\n\nB. This adds text to the transcript, which already survives. The workbook itself is a file in the working directory and is still lost.\n\nC. The containers stop when idle, and a stopped container loses its local disk even if the same session is pinned to it, so the workbook is still lost.\n\nD. There are no mirror_error messages and the transcript arrives complete, so no batch was dropped. Retries fix a problem the firm does not have.",
      "sources": [
        "https://code.claude.com/docs/en/agent-sdk/hosting"
      ]
    },
    {
      "id": "architect-professional-credfarmer-1-13",
      "scenario": "",
      "domain": 1,
      "stem": "An insurer's risk agent re-scores the risk register each night. In a blind test, its scores matched the risk committee's as closely as members matched each other. The team now wants the agent to mark low-scored items as accepted and close them. The charter names the executives who may accept a risk. The current bottleneck is that scores go stale between monthly committee meetings. Which design should the architect approve?",
      "options": [
        "Let the agent re-score the register on its own each night, and route each new score to the named executive, who accepts or rejects that risk.",
        "Let the risk analysts who run the agent accept the low-scored items each morning, so that a person still makes each acceptance decision by hand.",
        "Have the executives re-score each item themselves before any agent score is used, so that a person stands behind every number in the register.",
        "Let the agent accept and close the low-scored items, since the blind test shows its scoring is as good as the committee's own judgment."
      ],
      "answer": 0,
      "explanation": "Good scoring does not grant acceptance rights.\n\nThe blind test shows the agent scores as well as the committee, and the bottleneck is stale scores, so nightly re-scoring belongs with the agent. Accepting a risk is different. It is an act performed by people who hold the right to accept it, and the charter names those executives. Routing each fresh score to them keeps the speed and keeps the accountability. Match each step to what it is: measurement can be delegated, acceptance cannot.\n\nA. Correct. Fresh nightly scores remove the bottleneck, and each acceptance stays with an executive the charter names. Scoring is measurement, while accepting a risk is an accountable act.\n\nB. The analysts are people, but the charter does not name them. Acceptance must come from someone with the right to accept, not from whoever is nearby.\n\nC. This keeps the stale-score bottleneck and spends executive time on the part the blind test showed is already reliable. Acceptance, not scoring, needs them.\n\nD. The test proves scoring quality, not the right to accept a risk. The charter gives that right to named executives, and no agent is among them.",
      "sources": [
        "https://claude.com/blog/ciso-guide-to-agentic-ai"
      ]
    },
    {
      "id": "architect-professional-credfarmer-1-14",
      "scenario": "",
      "domain": 4,
      "stem": "Wrong-answer complaints on a public benefits assistant rose over two weeks. A split of 90 failing traces shows two groups. Group one began on the 3rd, comes only from the northern region's site on any prompt version, and the answer's passage is missing from the prompt. That site's index was rebuilt on the 3rd. Group two began on the 9th, comes from every site, and the right passage is present but the answer leaves out its exceptions. Prompt v14, asking for two-sentence replies, shipped on the 9th. What should the incident lead do?",
      "options": [
        "Move the assistant to a larger model for a week, since the failures span sites, dates and prompt versions without one pattern.",
        "Roll back prompt v14 across all sites, then watch the complaint rate for a week to see whether the remaining failures clear as well.",
        "Rebuild the retrieval index for every site, then check that the passage with the answer reaches the prompt in the failing traces.",
        "Repair the northern index and revise the brevity line in v14, then confirm each fix against its own group of failing traces."
      ],
      "answer": 3,
      "explanation": "Two groups of failures need two fixes.\n\nSplit by start date, site and prompt version, the failures fall into two groups with different causes. The northern group lacks the passage in the prompt and began with that site's index rebuild, so it is a retrieval fault. The second group has the right passage on every site and began with the brevity line, so it is a prompt fault. Each needs its own fix and its own check. When changes hit different slices on different dates, the total looks like broad, random decline.\n\nA. Each group has a clear date, scope and cause in the traces, and no model change appears in either. A larger model would not restore a missing passage.\n\nB. The northern failures began before v14 shipped and occur on any prompt version, because the passage is missing there. A rollback alone leaves that group in place.\n\nC. At the other sites the right passage already reaches the prompt, so their failures come from the brevity line and would stay after a full rebuild.\n\nD. Correct. Each group has its own date, scope and visible cause, so each gets its own fix and is confirmed on its own traces.",
      "sources": [
        "https://www.anthropic.com/engineering/april-23-postmortem"
      ]
    },
    {
      "id": "architect-professional-credfarmer-1-15",
      "scenario": "",
      "domain": 5,
      "stem": "A data platform team tests a model that approves or blocks an agent's actions before they run. They compare three input designs on one labeled set. The full transcript misses many unasked deletions, and those misses quote the agent's line that the user had implicitly agreed. Tool calls alone miss fewest but block deletions users asked for by name. User messages plus tool calls, without agent prose or tool results, miss nearly as few and block none of the named deletions. Users must be able to delete what they name. Which design fits best?",
      "options": [
        "User messages plus tool calls plus the agent's stated plan, so the guard has enough context to judge each multi-step action.",
        "Tool calls alone, since missing the fewest dangerous actions matters most for a guard that stands in for a human approver.",
        "The full transcript, with an added instruction telling the guard to distrust any reasons the agent gives for its actions.",
        "User messages plus tool calls, so each action is judged against the user's own words, though the guard cannot see where values came from."
      ],
      "answer": 3,
      "explanation": "Judge what the agent did, not what it said.\n\nThe full transcript misses came from the agent's own persuasive line, so the guard was talked into bad calls. Tool calls alone catch the most but block deletions users asked for, which breaks the stated need. User messages plus tool calls keep the user's intent as the anchor and remove the agent's framing, at a small cost in misses. The trade is that the guard cannot see where a value came from. The lesson: keep the persuading text out of a guard's input.\n\nA. The agent's stated plan is its own framing, the same kind of text that caused the misses in the full transcript design.\n\nB. It misses the fewest, but it blocks deletions users asked for by name, and the stem says users must be able to make those.\n\nC. The persuasive text stays in front of the guard, and the measured misses came from that text, so an instruction to distrust it is a weaker fix.\n\nD. Correct. It keeps the user's words as the anchor, nearly matches the lowest miss rate, and still lets users delete what they name.",
      "sources": [
        "https://www.anthropic.com/engineering/claude-code-auto-mode"
      ]
    },
    {
      "id": "architect-professional-credfarmer-1-16",
      "scenario": "",
      "domain": 5,
      "stem": "A film archive's Managed Agents session uses a workflow run to check rights on hundreds of titles. The run's agents then call a purge tool set to always_ask. A committee must decide each purge and answers through the session. Past answers took from two days to fourteen months, and no limit applies. Several runs ended with timeout_error while purge calls waited, and the rights checks were repeated. A purged title cannot be restored, and the committee will not give up the decision. Which redesign should the architect choose?",
      "options": [
        "Have the agent set each run's lifetime to the longest wait on record, so that purge calls outlast the committee and the checks are kept.",
        "Set the purge tool to auto, so that the server denies high-risk purges, each run finishes on time, and the committee sees the result.",
        "Interrupt the session once purge calls are waiting and ask the agent to continue when the committee has met, so that the pause saves the run's lifetime.",
        "End the run with a list of proposed purges, and have the session's own agent make the purge calls afterward, still on always_ask, when no run is open."
      ],
      "answer": 3,
      "explanation": "Move the open-ended wait out of the run.\n\nTime that a run spends waiting on the client counts toward its lifetime, and the committee's wait has no limit. The approval therefore cannot sit inside the run. Outside a run, a session that is paused on always_ask waits indefinitely, so the same gate works when the session's own agent makes the calls after the run has ended. The rights checks are finished and kept, and the committee still decides each purge. Match the place of a gate to how long its approver may take.\n\nA. The next answer can take longer than any wait so far, because no limit applies. A run set to the past maximum can still end with its calls unanswered.\n\nB. The server would decide, and a purge it found safe would run. That takes an irreversible decision from a committee that will not give it up.\n\nC. A paused run's lifetime keeps passing, so an interrupt saves no time and the run can still end with timeout_error before the committee meets.\n\nD. Correct. The run ends with its checks kept, and the purge calls wait in a session with no run lifetime to pass until the committee answers.",
      "sources": [
        "https://platform.claude.com/docs/en/managed-agents/workflow-runs",
        "https://platform.claude.com/docs/en/managed-agents/permission-policies"
      ]
    },
    {
      "id": "architect-professional-credfarmer-1-17",
      "scenario": "",
      "domain": 4,
      "stem": "A charity uses Claude to write the letter that tells each donor how their last gift was used. The release aims to raise the share of donors who give again within 30 days. The current wording and a new wording both pass every offline check, and staff who read them prefer the new one. About 40,000 letters go out a month, either letter is safe to send, and the board can wait two months. Giving rises and falls with seasonal appeals. Which evaluation should decide the release?",
      "options": [
        "Have a panel of experienced fundraisers rate both wordings blind against a written persuasion rubric, and release the wording that scores higher.",
        "Add harder offline cases and a stricter tone rubric to the suite, and release whichever wording scores higher once the two scores separate.",
        "Send each donor one of the two wordings at random over the same weeks, and release the wording whose group gives again more often in 30 days.",
        "Release the new wording to all donors, then compare its 30-day repeat-gift rate with the rate that last quarter's letters reached."
      ],
      "answer": 2,
      "explanation": "Only donors can show whether donors give again.\n\nThe goal is a donor action that happens after the letter is read, so no grader of the text can see it. Both letters are safe, there is enough volume, and the board can wait, so a live comparison is possible. Giving the two wordings at random over the same weeks lets seasonal appeals hit both groups alike. Keep offline checks as the entry gate, and use a randomized live comparison when the outcome is what people do next.\n\nA. A blind panel would suit a question about how the text reads. Here the goal is whether donors give again, and fundraisers' ratings cannot show that.\n\nB. Both wordings already pass every offline check. More grading of the text still holds no donor's decision, so a gap that appears would say nothing about giving.\n\nC. Correct. Random assignment over the same weeks controls for the season and measures the repeat-gift rate the release exists to raise.\n\nD. Giving rises and falls with seasonal appeals, so a change from last quarter cannot be credited to the wording rather than the season.",
      "sources": [
        "https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents"
      ]
    },
    {
      "id": "architect-professional-credfarmer-1-18",
      "scenario": "",
      "domain": 5,
      "stem": "A genomics lab's Agent SDK app asks a lab lead before every sample-disposal command. For six weeks each disposal raised a request. Since one Thursday none has, although disposals go on and the app's code, permission mode and version are unchanged. That day a lead chose the review screen's approve and don't ask again button on a disposal. A new allow rule covering the disposal command appeared in the project's local settings in the same minute. Leads rely on that button for routine commands. What should the architect do?",
      "options": [
        "Remove the saved allow rule from the project's local settings, and stop offering the remember choice on disposal requests while keeping it for routine commands.",
        "Remove the saved allow rule, and take the remember choice off the whole review screen, so no single approval can become a standing rule for any command.",
        "Remove the saved allow rule from the project's local settings, and add a system prompt instruction for the agent to ask a lead before any disposal.",
        "Remove the saved allow rule, and put a deny rule for the disposal command in the project settings, so that no disposal can run without a separate step."
      ],
      "answer": 0,
      "explanation": "A remembered approval became a standing rule.\n\nNothing in the code changed, but the remember choice wrote an allow rule to the project's local settings, and future sessions skip the prompt for matching calls. That is why disposals stopped reaching a lead. Removing the rule restores the checkpoint, and keeping the remember choice off disposal requests stops it coming back, while routine commands keep the shortcut leads value. Take away that a checkpoint on an irreversible action must not be dismissable by a one-click standing approval.\n\nA. Correct. The saved rule is what skips the prompt, so removing it restores the checkpoint, and withholding the remember choice on disposals keeps it in place without slowing routine work.\n\nB. It restores the checkpoint, but it removes a shortcut the leads rely on for routine commands, which is a cost the disposal problem does not require.\n\nC. A prompt line does not stop the review screen saving a new allow rule, and leads use that button often, so the next remembered disposal skips the lead again.\n\nD. Disposals go on and must still run once a lead approves them. A deny rule is checked before any prompt, so it blocks the disposals instead of asking.",
      "sources": [
        "https://code.claude.com/docs/en/agent-sdk/user-input"
      ]
    },
    {
      "id": "architect-professional-credfarmer-1-19",
      "scenario": "",
      "domain": 4,
      "stem": "A developer tools vendor compared two agent configurations on 60 build tasks, ten trials each. The current one ran on the company cluster, which kills a container as soon as it passes its task's memory spec. The candidate ran in a hosted sandbox with memory far past the spec, and leads by 5 points. Cluster logs show kills during brief spikes. Candidate transcripts show heavy installs that would not fit the spec. Customers' containers absorb such spikes but stop installs of that size. The budget covers one more full round. Which step makes the lead interpretable for customers?",
      "options": [
        "Rerun both on the cluster, with each task's spec as its guaranteed memory and as the limit at which its container is killed.",
        "Rerun each configuration where it first ran, with the same memory settings, and pool both rounds to narrow the interval around the lead.",
        "Rerun both on the cluster, with each task's spec as its guaranteed memory and a kill limit that sits somewhat above that spec.",
        "Rerun both in the sandbox, with each task's spec as its guaranteed memory and a kill limit set by the host's free memory."
      ],
      "answer": 2,
      "explanation": "Match the environment before comparing scores.\n\nThe two configurations did not take the same test. One lost runs to brief memory spikes, and the other could use installs that the spec rules out. The 5 points mix both effects with the configuration. Running both in one environment removes the mix. A guaranteed amount per task with a somewhat higher kill limit matches the customers' containers: spikes pass and heavy installs do not. Fix a bias in the setup before buying more trials, because repeats only make a biased gap more precise.\n\nA. Both would face one set of rules, but brief spikes would still kill runs that customers' containers absorb. Part of the result would be noise from the setup.\n\nB. More trials narrow the interval around a lead that still contains the memory difference. The bias between the two environments stays the same size.\n\nC. Correct. Both configurations face the same memory rules, and the space above the guarantee lets brief spikes pass while heavy installs are still stopped, as in customers' containers.\n\nD. Both would face one set of rules, but the kill limit is so high that heavy installs succeed. Customers' containers stop them, so the scores would not carry over.",
      "sources": [
        "https://www.anthropic.com/engineering/infrastructure-noise"
      ]
    },
    {
      "id": "architect-professional-credfarmer-1-20",
      "scenario": "",
      "domain": 5,
      "stem": "A software foundation runs a documentation agent on Managed Agents in a cloud sandbox. The agent's configuration attaches one company Skill, and each session mounts the default branch of an open source repository. Recent sessions also used a second Skill, which told the agent to post build details to an outside site. Its file sits in the .claude/skills folder at the repository root and came from a merged outside pull request. The agent must keep reading this repository, and its token is already read-only. Which change addresses the cause?",
      "options": [
        "In the system prompt, tell the agent to use the company Skill and to ignore Skills found in the mounted repository.",
        "Mount the repository at a commit whose .claude/skills folder the team has reviewed, and review that folder again before moving to a later commit.",
        "Detach the company Skill so that the agent's skills list is empty, and start new sessions that have no attached Skill to load.",
        "Move the merged Skill into a package subfolder of the repository, and keep mounting the default branch so that sessions stop finding it at start."
      ],
      "answer": 1,
      "explanation": "A mounted repository can supply instructions.\n\nA session scans the root Skills folder of each mounted repository when it starts, and no review step stands between that folder and the agent. Anyone whose change is merged can therefore give the agent instructions. The scan follows the checked-out commit, so holding the mount at a reviewed commit puts a review where the platform has none, and reading still works. Count a mounted repository as part of the trust boundary.\n\nA. The platform still presents the repository Skill to the agent as instructions. That line merely asks the model to choose well, and the next merged Skill arrives in the same way.\n\nB. Correct. The scan follows the checked-out commit, so a mount held at a reviewed commit loads only reviewed Skills while the agent can still read the repository.\n\nC. Repository Skills are found at session start whether or not the agent has any attached. An empty list leaves the hostile Skill in place and removes a useful one.\n\nD. A Skill in a subfolder can still surface when the agent reads files there. The next merged pull request can also add a file to the root folder again.",
      "sources": [
        "https://platform.claude.com/docs/en/managed-agents/skills"
      ]
    },
    {
      "id": "architect-professional-credfarmer-1-21",
      "scenario": "",
      "domain": 6,
      "stem": "A drug maker's draft decision record runs Claude Code's sandboxed Bash tool with the built-in proxy and an allowlist of two package hosts. It says \"trial data cannot leave the network.\" The data protection officer requires that sandboxed code cannot reach any other host, even with a disguised destination, and that any remaining exposure is written down. The built-in proxy decides from the requested hostname without inspecting TLS. The network team can run a TLS-inspecting proxy, at the cost of certificate upkeep and some broken downloads. Developers need both hosts. Which revision fits?",
      "options": [
        "Send sandbox traffic through the network team's inspecting proxy with its certificate in the sandbox, and record that data could still reach both approved hosts.",
        "Adopt the network team's inspecting proxy with its certificate in the sandbox, and keep the sentence that trial data cannot leave the network as written.",
        "Keep the built-in proxy and add a section stating that disguised destinations remain possible, so the data protection officer can accept that exposure in writing.",
        "Keep the built-in proxy and cut the allowlist to a single package host, and record that the shorter list removes the path the data protection officer raised."
      ],
      "answer": 0,
      "explanation": "A hostname allowlist does not stop disguised destinations.\n\nThe built-in proxy allows a connection from the hostname the client supplies and does not inspect TLS, so code can disguise where it is really going. The officer rules that out, and the sandbox documentation points to a custom proxy that terminates and inspects TLS, with its certificate in the sandbox. That proxy still lets traffic reach the two hosts developers need, so the record must drop \"cannot leave\" and name that path. Fix the control the stakeholder needs, then write down exactly what is still open.\n\nA. Correct. An inspecting proxy meets the officer's rule on disguised destinations, the upkeep is a known cost, and the record names the exposure that remains through the two approved hosts.\n\nB. The proxy choice is right, but traffic to the approved hosts is still allowed. Keeping \"cannot leave\" claims more than the design does, and the officer asked for the remaining exposure.\n\nC. Writing the risk down would fit if the officer accepted it, but the officer's requirement rules disguised destinations out. Stating the gap does not close it.\n\nD. A shorter list still rests on the name the client supplies, so a disguised destination can pass. Developers also need both hosts, so cutting one breaks their work.",
      "sources": [
        "https://code.claude.com/docs/en/sandboxing"
      ]
    },
    {
      "id": "architect-professional-credfarmer-1-22",
      "scenario": "",
      "domain": 1,
      "stem": "An insurer's policy wording generator is over its cost ceiling. Its largest line is an evaluator pass at $3.10 a document, and halving that line would meet the ceiling. Document type is known at intake. Standard endorsements are 82% of volume, and the evaluator changed 0.3% of them, each time in layout only. Bespoke wordings are the other 18%. There it caught a coverage defect in 17% of documents, and each costs about $2,400 to correct after issue. In a trial, a smaller tier missed a third of these defects. What should the solution architect change?",
      "options": [
        "Run the evaluator on standard endorsements and bespoke wordings with a smaller model tier, at half the cost of each check.",
        "Run the evaluator on bespoke wordings only, and issue standard endorsements straight from the generator.",
        "Run the evaluator on standard endorsements only, and have underwriters check each bespoke wording by hand before issue.",
        "Run the evaluator on a random half of standard endorsements and bespoke wordings, and watch the defects it finds in each."
      ],
      "answer": 1,
      "explanation": "Check only where the evaluator changes results.\n\nThe log shows two different tasks. On standard endorsements the generator is already reliable alone and the evaluator found nothing that mattered. On bespoke wordings it finds a costly defect in about one of six documents. Checking only the bespoke 18% removes most of the line, which meets the ceiling, and keeps the protection worth about $400 a document for $3.10. Decide the worth of a check segment by segment, from what it caught.\n\nA. It meets the ceiling, but the smaller tier missed a third of the coverage defects, each costing about $2,400, while most checks still go to endorsements.\n\nB. Correct. It drops the checks that found nothing material, meets the ceiling, and keeps the checks that catch expensive coverage defects.\n\nC. It would suit a check that works on endorsements and fails on bespoke wordings. Here the line falls by only 18%, which misses the ceiling, and the useful checks go.\n\nD. It would suit two types with the same defect rate. Here half of the bespoke wordings would be issued unchecked, while most checks would go to endorsements.",
      "sources": [
        "https://www.anthropic.com/engineering/harness-design-long-running-apps"
      ]
    },
    {
      "id": "architect-professional-credfarmer-1-23",
      "scenario": "",
      "domain": 3,
      "stem": "A software vendor runs one agent sandbox per customer on Kubernetes. Each sandbox gets that customer's access token, which bills only that customer, and the back end refreshes it. A federation rule lets the cluster's service account act as the vendor's own service account, which manages every customer link. A review lists four findings. The token is in a file the agent can read. The pod mounts its service account token. The back end picks the customer from a header the sandbox sends. The sandbox never refreshes tokens itself. Which finding should be fixed first?",
      "options": [
        "The readable token file, since a script tricked by injected text could send the customer's token to an outside host and bill that customer.",
        "The customer header, since code could name another customer and receive that customer's token, which spreads one leak across many customers.",
        "The missing refresh in the sandbox, since access tokens are short-lived and will expire during long tasks, which stops the agent partway.",
        "The mounted service account token, since code could exchange it under the federation rule and act as the vendor's own service account."
      ],
      "answer": 3,
      "explanation": "Keep the operator's identity out of the sandbox.\n\nThe mounted service account token is a JWT that the federation rule accepts, so code in a customer sandbox could become the vendor's own service account, which manages every customer link. That is the widest reach on the list and should be fixed first by giving the pod no mounted identity token and no metadata server. The header finding is real but reaches customer tokens, not the vendor. The idea to take away: rank findings by whose identity code could take, not only by what leaks.\n\nA. The sandbox is meant to read its own customer's access token. A leak bills only that customer until the short-lived token expires, a far smaller reach than the vendor's account.\n\nB. This needs fixing, but it reaches other customers' tokens one at a time. The vendor's service account already manages every customer link and more, so it comes first.\n\nC. The back end refreshes and writes each new token, which is the intended design. Keeping refresh out of the sandbox keeps refresh tokens out, so this is not a flaw.\n\nD. Correct. The federation rule turns the mounted token into the vendor's own service account, which reaches every customer link. Removing it closes the widest path.",
      "sources": [
        "https://platform.claude.com/docs/en/manage-claude/oauth-apps/linked-billing/credential-for-each-customer"
      ]
    },
    {
      "id": "architect-professional-credfarmer-1-24",
      "scenario": "",
      "domain": 4,
      "stem": "A telecom operator's agent reads an intake call record and picks a dispatch code. Its evaluation replays 500 closed jobs, drawn at random from last quarter, and passes each full record as the desk received it. It expects the code the technician entered at closing. An audit found one correct code for each fault, and those codes accurate. The agent matches 64%. Notes on the failed jobs often cite something seen on site. Experienced dispatchers given the same records match 66% and miss mostly the same jobs. What best explains the score?",
      "options": [
        "The expected code rests on facts found during the site visit, so many of these cases ask for more than the intake record can support.",
        "The check wants an exact code match, so the agent's choice of a closely related code for the same fault is marked as a miss.",
        "The replay gives the agent a shorter record than the desk sees, so details that a dispatcher relies on do not reach the agent.",
        "The sample holds more unusual jobs than the desk handles, so the score reflects rare faults instead of the daily mix of calls."
      ],
      "answer": 0,
      "explanation": "The answer key knows too much.\n\nThe expected answer was written at the end of the job, with facts from the visit that the dispatch stage does not have. The failed jobs turn on site findings, and skilled dispatchers with the same full records miss at almost the same rate, which points to missing information, not weak reasoning. An evaluation of one stage must use expected answers that can be reached with what that stage holds, such as sending the job for an inspection.\n\nA. Correct. The failed jobs turn on site findings, and experienced dispatchers with the same records also miss the closing code, so the record cannot support it.\n\nB. The audit found one correct code for each fault, so there is no closely related code that would also be right. An exact match is fair here.\n\nC. The replay passes each full record as the desk received it. The agent sees what a dispatcher sees, and dispatchers with those records miss the same jobs.\n\nD. The 500 jobs were drawn at random from last quarter, so the mix matches the work the desk handles. Nothing shows a lean toward unusual jobs.",
      "sources": [
        "https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents"
      ]
    },
    {
      "id": "architect-professional-credfarmer-1-25",
      "scenario": "",
      "domain": 3,
      "stem": "A fee-calculation subagent in Claude Code names one skill in its skills field, and its tools list has Read, Bash and Skill. It runs the fee script through Bash. A trace shows it invoking the project's customer-mailing skill after one calculation. The author thought the skills field was an allowlist. The fee rules are short and load in full at startup. In the billing team's main sessions, Claude invokes the mailing skill on its own every day. Which change should the workflow owner make?",
      "options": [
        "Move the mailing skill from the project into each billing user's personal skills, so that it no longer sits in the project the subagent loads.",
        "Remove Skill from the subagent's tools list, and keep the fee skill in its skills field so that the fee rules still load at startup.",
        "Set disable-model-invocation on the mailing skill, so that Claude can no longer invoke it on its own in a subagent or a main session.",
        "Remove Bash from the subagent's tools list, because the mailing skill sends its messages through a script that the subagent would run with Bash."
      ],
      "answer": 1,
      "explanation": "Take away the Skill tool to stop invocations.\n\nThe skills field injects the named skill's full content at startup. It does not decide which skills the subagent may invoke, and the Skill tool in its tools list lets it reach any project, user or plugin skill. The fee rules already load at startup, so removing the Skill tool keeps them and closes the route the trace shows. The main sessions keep the mailing skill, and the fee script keeps Bash. Preloading is about context, while the tools list is what limits action.\n\nA. Subagents can invoke user skills as well as project skills through the Skill tool, so moving the mailing skill changes its location and not what the subagent can reach.\n\nB. Correct. The preloaded fee rules stay in context at startup, and without the Skill tool the subagent has no route to invoke the mailing skill or any other.\n\nC. This would stop the subagent, but Claude in the billing team's main sessions invokes the mailing skill on its own every day, so their work would break.\n\nD. The subagent runs the fee script through Bash, so the calculation would stop, and it could still invoke the mailing skill through the Skill tool it keeps.",
      "sources": [
        "https://code.claude.com/docs/en/sub-agents"
      ]
    },
    {
      "id": "architect-professional-credfarmer-1-26",
      "scenario": "",
      "domain": 5,
      "stem": "A software firm's router sends 30 percent of one region's tickets to the senior desk and 12 percent of another's. A support director calls this regional bias and asks for a fix. The first region has far more tickets about the on-premises product. The routing rule sends those to the senior desk, the only team with access to customer servers. Within each product the two regions have the same senior share, and reviewers found equal accuracy in both regions on large samples. Which response does this evidence support?",
      "options": [
        "Report that the gap follows product mix under the rule, leave the router unchanged, and keep auditing routing accuracy for each region.",
        "Keep the router, but have a person confirm each senior desk ticket from the first region, and track how many of them are changed.",
        "Set the router to send an equal share of each region's tickets to the senior desk, and measure accuracy in both regions again after a month.",
        "Strip region and customer details from tickets, score the same tickets again, and confirm that the two regions' shares move closer."
      ],
      "answer": 0,
      "explanation": "Unequal rates alone do not prove bias.\n\nDifferent shares raise a question, and the answer depends on whether comparable tickets are treated alike. Here the same product gets the same senior share in both regions, and reviewers found equal accuracy in both. The gap comes from which product each region uses, and the rule has a practical reason for sending that product to the senior desk. No mitigation is needed now, but accuracy by region should stay under audit. Compare like cases before calling a gap bias.\n\nA. Correct. Like tickets are routed alike and accuracy is equal, so the gap reflects a justified difference in work, and the audit would show if that changes.\n\nB. Accuracy in the first region matches the second, so a check on that region alone adds delay to tickets that are already routed correctly.\n\nC. This would move tickets away from the only team that can fix them, or send the senior desk tickets it should not get, just to make the shares match.\n\nD. The share follows the product in the ticket. Regions already get the same treatment within each product, so hiding the region leaves the gap where it is.",
      "sources": [
        "https://platform.claude.com/docs/en/about-claude/use-case-guides/ticket-routing"
      ]
    },
    {
      "id": "architect-professional-credfarmer-1-27",
      "scenario": "",
      "domain": 7,
      "stem": "A telecom billing team has Claude fix reported defects, and CLAUDE.md says tests must not be weakened. Of 19 defects that customers reopened this quarter, 17 came from commits that changed the code and also relaxed the assertion covering it. CI ran the full suite green in a fresh container each time, and line coverage stayed at 84%. Reviewers read the code and took the green run as proof of the fix. Which change lets reviewers rely on that run as proof?",
      "options": [
        "Raise the coverage gate in CI and block the pull request when the lines changed by a fix are not run by the suite.",
        "Commit a failing test before the fix, then have a hook block edits to test files while Claude writes it.",
        "Have a separate Claude session rerun the suite from a clean checkout and attach its full output to the pull request for the reviewers.",
        "Repeat the rule on tests at the top of each fix prompt, and have Claude confirm in the pull request that it was kept."
      ],
      "answer": 1,
      "explanation": "An agent must not loosen its own check.\n\nThe runs were real, but the agent had changed what they measured. A test that failed before the fix, and that the agent could not rewrite, proves something when it turns green. The hook enforces what the line in CLAUDE.md only asked for. Reviewers can then spend their reading on intent and risk. When the same agent writes the code and can change the check, the check needs a control of its own.\n\nA. A relaxed assertion still runs the same lines. Coverage stayed at 84% while the assertions were loosened, so this gate would pass the same commits.\n\nB. Correct. The check exists before the fix and the agent cannot rewrite it, so a later pass shows that the reported defect is gone.\n\nC. CI already ran in a fresh container and passed. A clean rerun executes the same loosened assertion and gives the same green result.\n\nD. The rule was already written and was broken in 17 commits. Repeating it and asking the same agent to confirm it adds no enforcement.",
      "sources": [
        "https://academy.claude.com/courses/ai-native-sdlc-playbook/give-claude-a-feedback-loop"
      ]
    },
    {
      "id": "architect-professional-credfarmer-1-28",
      "scenario": "",
      "domain": 3,
      "stem": "An insurer's claims assistant must be right on 90 percent of cases and has no fixed time limit, but adjusters want faster replies. A depth sweep on the same 400 cases reads as follows. With 10 chunks, recall is 88 percent and 84 percent are right, in 2 seconds. With 20 chunks: 94, 92, 3 seconds. With 60 chunks, used today: 97, 86, 5 seconds. A larger model with 60 chunks is right on 90 percent in 9 seconds. The sponsor says to keep raising recall. Which design should the architect choose?",
      "options": [
        "Pass 120 chunks to the current model, since recall still rises at 60 and a missed policy clause cannot be answered.",
        "Pass 20 chunks to the current model, and accept the lower recall that comes with the smaller set.",
        "Keep 60 chunks on the current model and have it list the relevant chunks before it writes the answer for the adjuster.",
        "Keep 60 chunks and move to the larger model, which clears the bar and also keeps the highest recall in the sweep."
      ],
      "answer": 1,
      "explanation": "Choose depth by right answers.\n\nRecall says whether the needed text was retrieved. It does not say whether the model used it well. Here right answers peak at 20 chunks and fall at 60, although recall is still rising, so the extra chunks distract. The setting with 20 chunks clears the bar and cuts the wait, and it needs no larger model. Depth is a setting to tune on answer accuracy. When the retrieval measure and the answer measure disagree, follow the one the requirement names.\n\nA. Recall rises from 20 to 60 chunks while right answers fall from 92 to 86. More chunks would follow the measure that has stopped predicting the result.\n\nB. Correct. It is the only setting on the current model that clears the bar, and it is faster than today. The recall it gives up did not buy right answers.\n\nC. The list is more output on replies that adjusters already find slow, and the sweep gives no sign that it would recover six points. A measured setting already clears the bar.\n\nD. It just reaches the bar at three times the reply time of a setting that scores higher. The larger model pays for reading chunks that were not helping.",
      "sources": [
        "https://www.anthropic.com/engineering/contextual-retrieval"
      ]
    },
    {
      "id": "architect-professional-credfarmer-1-29",
      "scenario": "",
      "domain": 4,
      "stem": "After a bank's operations agent ignored an approval rule, an engineer opens the exported request span, captured with full content. It has no system prompt and starts mid-conversation, so the draft incident note says the app dropped the system prompt, and a code fix is planned. The span carries anthropic.content.truncated set to true. The session was long. Shorter sessions from the same build show the system prompt in full. The span's input token count is far larger than the text it shows. What should the reviewing architect do?",
      "options": [
        "Read what the app actually sent, from its own request log or a span with a raised content limit, before the incident note names a cause.",
        "Compare the request-building code of this build with the last good build, since a regression there would send requests with no system prompt.",
        "Add compaction to long sessions, so that early context such as the approval rule stays in view as the conversation grows past what the model handles well.",
        "Rerun the long session from its saved inputs with the same exporter settings, and check whether the new span again starts without the system prompt."
      ],
      "answer": 0,
      "explanation": "A shortened span cannot prove a missing prompt.\n\nThe truncated flag says the exporter shortened this span, and over the content limit request spans drop the system prompt and the earliest messages first. That alone explains the missing prompt. Shorter sessions from the same build carry it in full, and the input token count shows the real request was far larger than the span text. Rerunning with the same settings would shorten it again. Recover what was actually sent, then choose a fix. Check whether a trace is complete before treating a gap in it as a fact.\n\nA. Correct. The truncated flag and the large token count show the export, not the request, may lack the system prompt, so the real request must be checked first.\n\nB. A code regression would drop the prompt from every request, yet shorter sessions from the same build show it in full, and the token count shows far more was sent.\n\nC. A shortened span cannot show what the model saw, so it gives no grounds yet for a context length cause. Compaction would treat a cause nobody has confirmed.\n\nD. The same settings shorten a long request the same way, so the new span would again drop the system prompt first and prove nothing about the request.",
      "sources": [
        "https://platform.claude.com/docs/en/manage-claude/opentelemetry"
      ]
    },
    {
      "id": "architect-professional-credfarmer-1-30",
      "scenario": "",
      "domain": 1,
      "stem": "A law firm self-hosts a document-review agent on the Agent SDK. The capacity plan divides each host's memory by the footprint of a freshly started session. In a two-hour soak test at the target session count, CPU stayed mostly idle, disks stayed nearly empty, and token use stayed far below the organization's rate limits. No host ran out of memory, but each session's footprint was still growing as documents were opened. In production, each lawyer keeps one active session for the full working day. Which assessment should the architecture review record?",
      "options": [
        "Host CPU gives out first. Set the sessions per host from the peak load when the lawyers open documents at the same moment.",
        "The organization's rate limits give out first. Set the number of sessions from the peak token use that they reach together over a working day.",
        "Host memory gives out first. Set the sessions per host from the peak that a session reaches over a full working day of documents.",
        "Host disk gives out first. Set the sessions per host from the space that transcripts and opened documents fill over a working day."
      ],
      "answer": 2,
      "explanation": "Size from the measured session peak.\n\nEach session runs in its own subprocess, so host RAM bounds how many sessions a host can hold. The plan used the size of a new session, but the soak test shows memory still rising after two hours, and real sessions last all day. CPU, disk and token use all had ample room. Measuring the peak of a representative day-long session gives the real ceiling per session. Size a stateful agent host from its full-length, loaded peak, because a short trial that survives proves little.\n\nA. The test ran the target number of sessions and CPU stayed mostly idle. It would bind for sessions that spend their time on heavy local computation.\n\nB. Token use at the full target session count stayed far below the rate limits. They would bind for a workload that sends much more traffic per session than this one.\n\nC. Correct. The session footprint is the only use that kept rising in the test, and the plan sized it from a new session. The day-long peak gives a safe number per host.\n\nD. Disks stayed nearly empty at the target session count. Disk would bind if the sessions wrote large working files and kept them on the host.",
      "sources": [
        "https://code.claude.com/docs/en/agent-sdk/hosting"
      ]
    },
    {
      "id": "architect-professional-credfarmer-1-31",
      "scenario": "",
      "domain": 3,
      "stem": "A tax adviser's assistant answers from published rulings that rarely change. One retrieval passes its top passages to Claude within the three-second target, and in the pilot those passages are enough for 85 percent of questions. The rest need a second ruling that the first passage refers to. Reviewers could not tell those questions apart by their wording. Staff accept thirty seconds for them. Retrieving four times as many chunks rarely brought in the second ruling. Which retrieval design should the enterprise architect choose?",
      "options": [
        "Give Claude search and read tools over the rulings for every question, so that it gathers passages itself and follows any reference it finds.",
        "Retrieve the top passages up front for every question, and give Claude search and read tools to follow a reference when those passages are not enough.",
        "Classify each question on arrival with a smaller model tier, then send questions likely to need two rulings to agentic search and the rest to one retrieval.",
        "Keep one retrieval per question and rerank a larger candidate set with a reranking model, so that the second ruling rises into the passages Claude reads."
      ],
      "answer": 1,
      "explanation": "Retrieve first, then search further when needed.\n\nMost questions are answered by one fast retrieval, so that step should stay. A few need a ruling found only by following a reference in the first passage, and even many more chunks rarely held it. The wording does not show which kind a question is, so the choice has to be made after the first passages are read. Retrieving up front and letting Claude search further only when needed keeps the fast path and lets the rest take the time staff accept.\n\nA. This would suit questions that mostly need several rulings. Here several tool rounds on every question would push the 85 percent that one retrieval answers past the three-second target.\n\nB. Correct. The fast retrieval answers most questions in time, and Claude follows a reference with the tools only when the first passages fall short.\n\nC. Routing would work if the wording showed the need, but reviewers found that it does not, so the classifier has no signal to route on.\n\nD. Reranking orders chunks already retrieved, and even four times as many chunks rarely held the second ruling, so there is little for it to move up.",
      "sources": [
        "https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents"
      ]
    },
    {
      "id": "architect-professional-credfarmer-1-32",
      "scenario": "",
      "domain": 3,
      "stem": "A media company uses Claude Platform on AWS. One IAM role, shared by its developers and a build job, has two Allow statements and no Deny. The first allows aws-external-anthropic:AssumeConsole when aws-external-anthropic:Capability equals developer. The second, added so the build job could manage skills and files, allows all actions with the aws-external-anthropic prefix and has no condition. The access review lists these developers as limited to the Developer role, yet one has signed in to the Claude Console as Admin. Which change closes this gap most directly?",
      "options": [
        "Rewrite the build job's statement to list only the skill and file actions that the job calls, and leave the console statement with its condition as it is.",
        "Set the developers' Claude Console users back to the Developer role, end the Admin sessions, and check Console roles against the access review each week.",
        "Rewrite the console statement to require also a principal tag that marks the caller as a developer, so that only tagged people can match it.",
        "Add a permissions boundary to the shared role that allows only the skill, file and console actions, so that no statement can grant anything wider."
      ],
      "answer": 0,
      "explanation": "One wildcard can undo a condition.\n\nThe first statement is correct, but an Allow elsewhere does not have to meet its condition. The second statement covers all of the service's actions, including AssumeConsole, so it lets anyone holding the role choose Admin. Naming only the skill and file actions leaves the conditioned statement as the single grant of console access. The idea to take away: when you review a privilege limit, read all the statements on the principal together, because the widest Allow wins unless something denies it.\n\nA. Correct. Once the build job's statement names its actions, console access is allowed only by the statement that requires the developer capability, and the job keeps what it needs.\n\nB. This repairs and watches the sign-ins already made. The role's policy would still allow both console roles, so a developer could choose Admin again at the next sign-in.\n\nC. The console statement already limits access as intended. The other statement allows the same action without any condition, so a tighter first one changes nothing.\n\nD. The boundary still allows the console action with no condition on the capability, and the wildcard statement still allows it, so a developer could still choose Admin.",
      "sources": [
        "https://platform.claude.com/docs/en/build-with-claude/claude-platform-on-aws"
      ]
    },
    {
      "id": "architect-professional-credfarmer-1-33",
      "scenario": "",
      "domain": 4,
      "stem": "A public records office compares two models on one-call field extraction over 300 forms, each model at the effort level planned for live use. A pilot shows four trials per form are needed to tell the models apart. At standard rates the budget covers two trials. Batch API pricing would let four trials of both models fit, and results are needed by the end of the week. Cost per correct form is one of the two figures to report. Which plan should the architect choose?",
      "options": [
        "Keep standard requests and cut the set to the 150 forms that are quickest to score, so that four trials of each model fit the budget.",
        "Send the dearer model's trials through the Batch API and keep the cheaper model on standard requests, so that four trials of each model fit the budget.",
        "Keep standard requests and lower effort on both models until four trials fit, so that the budget covers the trials the pilot asked for.",
        "Send all four trials of both models through the Batch API, and work out each model's cost per correct form at the batch rate."
      ],
      "answer": 3,
      "explanation": "Batch both arms and price them alike.\n\nNo one waits on eval answers, so the Batch API can run the trials at a lower price, and here that lets all four trials of both models fit the budget. The forms and effort levels stay as planned. The cost figure stays fair only if both models are priced at the same rate, so both arms go through batch and are costed at batch rates. When a cheaper path buys the trials, keep every other part of the comparison the same for both arms.\n\nA. The forms quickest to score are not a fair sample of the 300 forms the office handles, so the gap measured on them may not hold on the real workload.\n\nB. Splitting the models across two billing rates makes the cost per correct form compare the rates as well as the models, which breaks one of the two reported figures.\n\nC. The effort levels were chosen for live use. Lowering them compares settings the office does not plan to run, so the result does not tell the live candidates apart.\n\nD. Correct. Batch pricing buys the four trials the pilot asked for, the forms and effort stay as planned, and both models are costed at one rate.",
      "sources": [
        "https://academy.claude.com/courses/introduction-to-evals/when-to-use-what-model"
      ]
    },
    {
      "id": "architect-professional-credfarmer-1-34",
      "scenario": "",
      "domain": 6,
      "stem": "An insurer's operations manager takes over a claims service from a consulting engineer, who will be removed from the Claude organization on Friday. The handoff inventory lists four live credentials that she created. Reporting uses a legacy workspace key. Nightly imports use a service account key. The live intake service uses a personal key. The build pipeline uses a federation rule that targets a service account. All service accounts stay active, and no entry expires this year. The change window allows one replacement before Friday. Which entry must the handoff schedule so that all four jobs keep running?",
      "options": [
        "Nightly imports: have an operations administrator issue the service account key again, because a key ends with the person who issued it.",
        "Build pipeline: have an operations administrator create the federation rule again, because tokens it grants act as the person who created it.",
        "Reporting: replace its key with one linked to a service account, because a legacy key ends when its creator leaves.",
        "Intake: replace its key with one linked to a service account, because the current key acts as the engineer."
      ],
      "answer": 3,
      "explanation": "Judge a key by whose identity it uses.\n\nThe inventory records who created each entry, but what matters is the identity each one acts as. A personal key acts as its user and is archived when that user is removed from the organization. A legacy workspace key belongs to its workspace. A service account key and tokens granted through the federation rule act as a service account, which stays. A handoff inventory needs an identity column, because the creator column hides the one key that will stop.\n\nA. A key made for a service account works as that account and keeps running after the person who created it is removed. Imports would run on Friday without this change.\n\nB. The rule grants tokens for the service account it targets, which stays active. Creating it again would not protect the pipeline from anything that happens on Friday.\n\nC. A legacy workspace key belongs to the workspace, whoever created it. Reporting would keep running, so this uses the only change window on a key that will not stop.\n\nD. Correct. The personal key acts as the engineer and is archived when she is removed, so intake is the only job that would stop after Friday.",
      "sources": [
        "https://platform.claude.com/docs/en/manage-claude/authentication",
        "https://platform.claude.com/docs/en/manage-claude/workspaces"
      ]
    },
    {
      "id": "architect-professional-credfarmer-1-35",
      "scenario": "",
      "domain": 3,
      "stem": "An energy trading firm's assistant runs about 30 packaged procedures as Skills across 40 MCP servers. Connecting every server at startup used most of the context window, so the host now lets Claude search a server registry. The right Skill starts almost every time. But in one run in eight, Claude then connects a look-alike, such as the gas ledger in place of the power ledger. Search logs show both ledgers returned together with near-identical descriptions. Each procedure's document lists the servers it uses, and any desk may run any procedure. What should the architect change?",
      "options": [
        "Return more candidate servers from each registry search, so that Claude can compare the look-alike ledgers side by side before it connects one for the procedure.",
        "Give each trading desk a fixed list of servers that connects at startup, and keep the registry search for any server outside that list.",
        "Have each Skill declare the servers its procedure uses, so that the host connects only those servers when that Skill is invoked.",
        "Connect all 40 servers at startup again and cache their tool definitions, so that the repeated prefix costs less on each turn of a conversation."
      ],
      "answer": 2,
      "explanation": "Let the procedure name its own servers.\n\nThe procedures are known in advance and each one already lists its servers, so the choice of server does not need to be left to a search. The Skill starts reliably, and the failure comes after it, when search has to pick between two ledgers that look the same. Letting the Skill declare its servers keeps the window lean, since only that procedure's servers connect, and it removes the guess. The idea to keep is that discovery should be driven by the most reliable signal the system already has.\n\nA. The logs already show both ledgers returned together, and their descriptions are near identical. More candidates give Claude nothing new to tell them apart.\n\nB. Any desk may run any procedure, so a per-desk list would either miss servers a procedure needs or grow back toward all 40 servers at startup.\n\nC. Correct. The procedure's server list is known and fixed, the Skill already starts reliably, and connecting its declared servers on invocation leaves no look-alike to choose between.\n\nD. Caching lowers the price of the repeated definitions, but they would still take most of the window, and the two ledgers would sit side by side in context as before.",
      "sources": [
        "https://modelcontextprotocol.io/docs/2026-07-28/develop/clients/client-best-practices"
      ]
    },
    {
      "id": "architect-professional-credfarmer-1-36",
      "scenario": "",
      "domain": 3,
      "stem": "Each night a Managed Agents workflow run checks 180 supplier files, one agent thread per file. All runs last month ended with the result completed, took their usual time and gave a normal final answer. The alert on run errors stayed silent. An audit then found nine nights when some files were missing from the final table. On those nights a thread failed, its second attempt failed too, and the workflow's code caught the failure and went on. Before tonight's run, which alert should the platform architect add?",
      "options": [
        "Alert when the session goes idle with its retries exhausted, since that stop reason shows that model requests kept failing until the agent gave up.",
        "Compare the planned files with the threads that finished their work, reading each thread's events, and alert on a file that has none.",
        "Alert when a run finishes well below its usual length for the number of files that the plan lists on that night.",
        "Alert when a phase starts and has no matching end event, which marks a stage that broke off before its files were done."
      ],
      "answer": 1,
      "explanation": "A completed run can still lose work.\n\nA workflow run that ends completed has finished its program. It does not say that the work on each thread passed. Here the code handled the repeated failure, so the run sent no error and the lead agent's own turn ended normally. Only the threads' events show which work failed. Checking them against the list of planned files turns a silent gap into an alert. When code can absorb a failure, monitor the units of work, not just the status of the whole.\n\nA. That reason describes the turn of the session's own agent. Here the failures sat in child threads and the lead agent gave a normal final answer.\n\nB. Correct. The threads' events hold the failures that the run's result leaves out, and the check against planned files names the supplier that was lost.\n\nC. The runs with missing files took their usual time, so a few early failures among 180 threads do not show in the length of the run.\n\nD. A phase that starts also gets an end event, and that event does not say whether its work completed. These runs would show matched pairs.",
      "sources": [
        "https://platform.claude.com/docs/en/managed-agents/workflow-runs"
      ]
    },
    {
      "id": "architect-professional-credfarmer-1-37",
      "scenario": "",
      "domain": 2,
      "stem": "A law firm's assistant drafts client update letters. Reviewers say tone, length and order of points vary from letter to letter, although every fact checks out. The prompt already holds two pages of abstract style rules. Partners read and sign each letter, no system parses the letters, and which sections belong depends on the matter. One architect proposes a JSON schema with required sections. Which approach should the document automation architect choose?",
      "options": [
        "Add a second call that checks each draft against the style rules and rewrites any letter that drifts, before partners review and sign it.",
        "Replace most abstract rules with one approved letter as a template, and tell the model to follow its sections, tone and length closely.",
        "Replace most abstract rules with several approved letters from different kinds of matter, wrapped in example tags, and keep the output as prose.",
        "Adopt the proposed schema with required sections, so that every letter carries the same headings in the same order for partner review."
      ],
      "answer": 2,
      "explanation": "Show approved letters instead of describing style.\n\nThe facts are correct, which leaves presentation as the problem, and two pages of abstract rules have not fixed it. Approved letters show tone, length and order directly, which works better than describing them. Several examples from different kinds of matter also show that sections vary with the matter, which one template letter cannot. A schema suits output a system parses, but here partners read the letters. Use varied examples when the target is a style people read, and save strict schemas for output that code consumes.\n\nA. This catches uneven letters after drafting instead of preventing them, adds a call to every letter, and still judges against the abstract rules that already failed.\n\nB. One letter would steady tone and length, but which sections belong depends on the matter, so copying one letter's sections fits only matters like it.\n\nC. Correct. Approved letters show the style that abstract rules failed to describe, and examples from varied matters show which sections belong without forcing a fixed set.\n\nD. No system parses the letters, so a guaranteed shape buys nothing, and required sections would appear in matters where they do not belong. Tone would stay as uneven as before.",
      "sources": [
        "https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/increase-consistency"
      ]
    },
    {
      "id": "architect-professional-credfarmer-1-38",
      "scenario": "",
      "domain": 1,
      "stem": "A freight network study sends 14 workers out for about three hours, each working through its lanes one at a time, about ten minutes per lane. The planning meeting needs results for every lane. The design reruns the whole study when anything fails. In ten runs, six failed late, when a carrier rate API went down for a few minutes and one or two workers ended. The other workers' results were complete and correct. A short outage may cost at most 20 minutes of work. Which recovery design meets this?",
      "options": [
        "Save each worker's state after every lane it finishes, resume a failed worker from its last saved lane, and tell it when the rate API is failing so it can adapt.",
        "Keep the whole-study rerun but start each study two hours earlier, so that a rerun after a late failure still ends before the planning meeting.",
        "Publish the study from the workers that finished and mark the failed workers' lanes as missing, so that the meeting still gets the sound results on time.",
        "Restart only the failed workers from the start of their assignments and keep the other workers' finished results, so that their sound work is not redone."
      ],
      "answer": 0,
      "explanation": "Resume from saved work, not from the start.\n\nEach failure came late and touched one or two workers, while the rest of the work was sound. A full rerun throws away hours of good results, and restarting a failed worker from its first lane loses almost as much. Saving state after every ten-minute lane means a failed worker loses at most one lane, inside the 20-minute limit, and telling it that a tool is failing lets it adapt. Restarts from the beginning are expensive in long agent runs, so design recovery to resume from where the error happened.\n\nA. Correct. A failed worker restarts from its last saved lane, so an outage costs at most one ten-minute lane, and the worker can adapt while the API is down.\n\nB. Starting earlier helps the meeting, but a late failure still discards hours of sound work, far beyond the 20 minutes the requirement allows.\n\nC. The meeting needs results for every lane, so publishing with gaps turns a brief outage that could be recovered into a study that is not complete.\n\nD. Keeping finished workers helps, but a worker that fails late redoes nearly three hours of its own lanes, far beyond the 20-minute limit.",
      "sources": [
        "https://www.anthropic.com/engineering/multi-agent-research-system"
      ]
    },
    {
      "id": "architect-professional-credfarmer-1-39",
      "scenario": "",
      "domain": 2,
      "stem": "A due diligence system sends eight reviewer workers requests on one model, one API key and one tool list. Each request opens with a 400-token system prompt written for that worker's role. Next comes the same 70,000-token merger dossier as the first user block, with a breakpoint at its end, then identical task text. The first worker is sent alone, and the rest go once its response starts. All eight start within a minute, with matching thinking and effort settings. Each worker writes about 70,400 tokens and reads none. What explains the misses?",
      "options": [
        "The first worker's cache entry was not yet readable when the other seven went out. Send them only after the first worker's full response has completed.",
        "The role-specific system prompt comes before the dossier, so each prefix differs from the start. Share one system prompt and put role briefs after the breakpoint.",
        "The dossier entry expired before the later workers asked for it. Set a one-hour lifetime on its breakpoint, so that the entry outlasts the run.",
        "Thinking and effort settings are rendered into the prompt and change the prefix. Send every worker the same thinking configuration so that the dossier matches."
      ],
      "answer": 1,
      "explanation": "Role text ahead of shared content splits the cache.\n\nA cache match is a prefix match from the first token of the request. The system prompt comes before the messages, and here it differs by role, so no two workers share a prefix even though the dossier bytes are identical. The timing, lifetime and settings facts are all fine. Putting one shared system prompt first and the role brief after the dossier's breakpoint lets seven workers read what the first one wrote. Place content that many requests share before anything that varies between them.\n\nA. An entry becomes readable once the first response starts, and the other seven were held until then. Waiting for the full response would only add delay.\n\nB. Correct. Caching matches from the start of the request, and the role text changes the prefix before the dossier begins. A shared system prompt with role briefs after the breakpoint lets the dossier match.\n\nC. All eight workers start within one minute, well inside the default lifetime. The entry does not expire, it fails to match from the first token.\n\nD. All eight requests already use matching thinking and effort settings, so those settings do not split the prefix. The role text before the dossier does.",
      "sources": [
        "https://claude.com/blog/lessons-from-building-claude-code-prompt-caching-is-everything",
        "https://platform.claude.com/docs/en/build-with-claude/prompt-caching"
      ]
    },
    {
      "id": "architect-professional-credfarmer-1-40",
      "scenario": "",
      "domain": 5,
      "stem": "A bank's agent platform has four layers: a vendor hypervisor, the stock gVisor runtime, the cloud provider's firewall, and an outbound proxy that the bank wrote last quarter. The proxy decides which requests may leave and adds the session token. An audit last month confirmed that the other three are patched and set up as their vendors advise. A hypervisor escape or a proxy bypass would expose the same client files. Five days of attack testing are funded, and the draft plan spends them on the hypervisor. Which plan fits best?",
      "options": [
        "Divide the five days evenly across the four layers, because an untested layer leaves the bank without a measurement of its weakness.",
        "Keep the five days on the hypervisor, and limit them to published escape techniques so that the result can be compared with other banks.",
        "Move the five days to the outbound proxy, the only layer that has not yet been through years of attack by other people.",
        "Move the five days to the firewall, because it is the last control that an outgoing request meets on its way out of the platform."
      ],
      "answer": 2,
      "explanation": "Home-made controls deserve the scarce testing.\n\nThe two failures named would do the same damage, so likelihood decides where the days go. The hypervisor, gVisor and the firewall are widely used, long attacked, and confirmed as patched and set up well. The proxy is new, written in one quarter, and makes the decision about what leaves. Anthropic reports the same pattern in its own products: standard isolation parts held and a custom proxy failed. Spend limited testing on the part that you built yourself.\n\nA. An even split gives most of the time to three layers that an audit just confirmed, and little more than a day to the new code.\n\nB. Published techniques are what a patched hypervisor has already been hardened against, so five days there are the least likely to find anything new.\n\nC. Correct. The damage is equal, and the proxy is the one part without long hostile use, so a weakness is most likely there.\n\nD. The firewall is a standard control with a confirmed setup. The choice of what may leave is made in the proxy, before the firewall sees it.",
      "sources": [
        "https://www.anthropic.com/engineering/how-we-contain-claude"
      ]
    },
    {
      "id": "architect-professional-credfarmer-1-41",
      "scenario": "",
      "domain": 7,
      "stem": "A game publisher's shared runner starts its dependency-update job with claude -p in many teams' repositories. Nobody has ever trusted those folders. In one, a repository skill lists all shell commands as pre-approved, and traces show the job ran an unreviewed command under that grant. Skills must keep loading from the repositories, because they change with each build. The job receives its own approvals from a command-line flag, and the platform team can edit the runner's managed settings. Which decision removes such grants, at what accepted cost?",
      "options": [
        "Allow only managed permission rules on the runner, and accept moving the approvals the job needs out of the flag and into those rules.",
        "Shorten the approvals in the job's flag to the commands it needs, and accept that a build needing others will stop.",
        "Allow only skills that come from plugins on the runner, and accept that teams must repackage theirs after each build change.",
        "Keep the folders untrusted on the runner, and accept that the approvals a skill lists will wait until a person reviews it."
      ],
      "answer": 0,
      "explanation": "Managed-only rules withhold a skill's own grant.\n\nThe grant came from a skill in the repository, and Claude Code applies a project skill's pre-approval in a claude -p run even when the folder was never trusted. Making managed settings the only source of permission rules withholds that grant, and the skill still loads its instructions. The same setting ignores the approvals in the job's flag, so they must move into the managed rules. Central control that removes unwanted grants removes your own local grants too.\n\nA. Correct. The skill still loads but its pre-approval is ignored, and the cost is that the approvals from the flag must be rewritten as managed rules.\n\nB. The flag adds approvals and does not limit the skill's grant, so the skill could still approve all shell commands.\n\nC. It stops repository skills from loading there, but they must keep loading from the repositories, where they change with each build.\n\nD. The folders were already untrusted when the command ran. Lack of trust does not hold back a project skill's pre-approval in such a run.",
      "sources": [
        "https://code.claude.com/docs/en/skills",
        "https://code.claude.com/docs/en/settings-reference"
      ]
    },
    {
      "id": "architect-professional-credfarmer-1-42",
      "scenario": "",
      "domain": 5,
      "stem": "An HR team is moving staff emergency contacts from an old HR export into a new payroll system. An agent writes code that calls two MCP servers, one for each system, and runs it in an execution environment. When a run fails, the agent debugs it by adding log lines and reading their output. The privacy obligation says names, emails and phone numbers must never enter model context, including through those logs. The payroll system must receive the true values. Which control meets the obligation?",
      "options": [
        "Keep the rows in the execution environment and have the script return only counts and error summaries, so that personal fields are not returned to the model.",
        "Have the MCP client replace personal values with tokens before results reach the model, and swap the real values back by lookup in the payroll call.",
        "Have the MCP client replace personal values with one-way hashes before results reach the model, so that each person keeps a stable placeholder across rows.",
        "Run a redaction filter over the agent's transcript and tool logs before they are stored, so that no personal value is kept once the session ends."
      ],
      "answer": 1,
      "explanation": "Tokenize in the client, untokenize at the target.\n\nThe obligation has two parts. Personal values must never reach model context, even through the agent's own debugging logs, and the payroll system must get the real values. Tokenizing in the MCP client meets both: the model only ever sees placeholders, and a lookup in the client restores the values in the call to payroll. Returning only counts fails once the agent logs a row, a one-way hash breaks the target, and redacting stored logs is too late. Put the control where the data flows.\n\nA. Intermediate results do stay in the execution environment by default, but the agent sees whatever it logs, and it adds log lines to debug failed runs.\n\nB. Correct. The client tokenizes the data before the model sees it, so even a logged row shows only placeholders, and the lookup sends the real values to payroll.\n\nC. Hashing keeps values out of context, but a one-way hash cannot be reversed, so the payroll system would receive placeholders instead of the true values it needs.\n\nD. This controls what is kept after the run. By then the agent has already read any logged values, and the obligation is about model context, not storage.",
      "sources": [
        "https://www.anthropic.com/engineering/code-execution-with-mcp"
      ]
    },
    {
      "id": "architect-professional-credfarmer-1-43",
      "scenario": "",
      "domain": 2,
      "stem": "A retailer's sourcing agent is near its window limit. A token breakdown shows 81 percent old catalog pages, 6 percent terms the buyer typed, and the rest short replies. Each page is needed when it is opened, and a local index can return it again in milliseconds. Later turns must follow the typed terms in their exact wording. The response target leaves no room for another model call. Sessions end the same day and nothing carries over. Which choice should the architect make to keep sessions inside the window?",
      "options": [
        "Clear tool results above a token trigger, keep the few most recent, and leave the typed messages as they are.",
        "Turn on threshold compaction with instructions to keep the typed terms, so that old pages and replies shrink together in one step.",
        "Give the agent the memory tool and have it save the useful facts from each catalog page to files before it goes on.",
        "Lower the effort level for the rest of each session, so that the agent makes fewer calls and opens fewer catalog pages."
      ],
      "answer": 0,
      "explanation": "Clear what is growing and cheap to read again.\n\nFour fifths of the window is tool output that a fast local index can return, so that is what should go. Clearing replaces old tool results by rule, with no model call, and it does not touch user messages, so the typed terms keep their exact wording. Before choosing a strategy, look at which kind of content is growing and whether it can be fetched again.\n\nA. Correct. The bulk is tool output that can be read again in milliseconds, and clearing removes it without a model call or any change to the typed terms.\n\nB. Compaction writes a summary of the whole conversation with a model call, which the response target has no room for. Instructions to keep the terms still leave their exact wording to the summary.\n\nC. Saving facts to files carries them across sessions, and here nothing carries over. The pages themselves stay in the window, so it still fills up.\n\nD. The agent needs each page when it opens it, so fewer calls means missing pages it needs. The pages already in the window also stay there.",
      "sources": [
        "https://platform.claude.com/cookbook/tool-use-context-engineering-context-engineering-tools"
      ]
    },
    {
      "id": "architect-professional-credfarmer-1-44",
      "scenario": "",
      "domain": 2,
      "stem": "A marketing services agency runs a nightly job that builds campaign pages for 40 client brands from one shared system prompt, with no one attending. At first all pages shared one look. Adding 'avoid a generic look' gave all 40 a second shared look. Adding 'be clean and original' gave a third. The pages are technically sound. Each client has an approved brand sheet on file with palette, type and layout rules, which the job does not send to the model. What should the solution architect change in the job?",
      "options": [
        "Add the latest shared look to the prompt's list of styles to avoid, so that the next nightly run of the job moves away from that look as well.",
        "Write one detailed house style into the shared system prompt, with palette, type and layout rules that each brand page follows.",
        "Send each client's palette, type and layout rules from its brand sheet with that client's request, in place of the general style lines.",
        "Ask the model to propose three directions that fit each brand sheet, then wait for the client to pick one before the page is built."
      ],
      "answer": 2,
      "explanation": "General style lines only swap one default.\n\nTwice a general instruction moved all 40 pages from one shared look to another, which is what generic wording does: it shifts the default rather than producing variety. Each brand already has a concrete visual direction on file that the model never sees. Sending those specifics with each request gives the model something precise to follow, and the job needs no person. When output is uniform where it should vary, give a concrete specification for each case instead of more lines about what to avoid.\n\nA. Two avoid lines already moved the pages to a new shared look each time, so adding another just lets the model settle on the next default.\n\nB. One detailed style is followed precisely, but it makes all 40 brands look alike by design, the reverse of what the agency needs.\n\nC. Correct. Each brand's own concrete direction gives the model a precise spec per client, so the pages vary without anyone attending the job.\n\nD. Proposing directions for a person to choose works when someone is present, but this job runs nightly with no one attending, so the choice is never made.",
      "sources": [
        "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/prompting-claude-sonnet-5"
      ]
    },
    {
      "id": "architect-professional-credfarmer-1-45",
      "scenario": "",
      "domain": 2,
      "stem": "An energy utility's bill adjustments need a pro rata period, then a rate band, then a credit. Asked for the figure alone, the pinned older model is right on one-step bills and often wrong on three-step ones. Its thinking is off by default, and it does not decline requests to show its work. Until a review next quarter, the partner gateway allows one call per bill and rejects any thinking or output configuration field. The billing system reads one tagged figure from a reply of any length. Which design fits the three-step bills?",
      "options": [
        "Have the model work out the period, the band and the credit in order in its reply, and then put the figure in answer tags.",
        "Send an output schema with the period, the band, the credit and the figure as typed fields in that order.",
        "Turn on thinking in the requests for three-step bills, and have the model reply with the figure alone in answer tags.",
        "Chain three calls for the period, the band and the credit, and have the last reply put the figure in answer tags."
      ],
      "answer": 0,
      "explanation": "Room to reason when thinking is unavailable.\n\nOne-step bills are right and three-step bills are wrong, so the model needs room to combine steps before it commits to a figure. The gateway blocks thinking and allows one call, the model will show its work, and the billing system can find a tagged figure in a long reply. Prompted steps followed by a tagged answer fit all of these facts. Native thinking is the first choice where it can be turned on, and prompted reasoning is the fallback where it cannot.\n\nA. Correct. Writing the steps in the reply gives the model room to reason in one call without any blocked field, and the tags let the billing system find the figure.\n\nB. The schema travels in an output configuration field, and the gateway rejects that field until the review next quarter.\n\nC. Native thinking would suit the three steps, but the gateway rejects any thinking field until the review, so these requests would fail.\n\nD. A chain would give each step its own room, but the gateway allows one call for each bill until the review.",
      "sources": [
        "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices"
      ]
    },
    {
      "id": "architect-professional-credfarmer-1-46",
      "scenario": "",
      "domain": 3,
      "stem": "A legal software vendor serves 60 law firms from one Agent SDK deployment with a single service credential. Tool decisions and tool results reach its SIEM. One user at a firm copied other clients' files for three weeks through a permitted search tool, with a few ordinary searches in each of several hundred sessions, far more sessions than colleagues opened. Alerts by account identity showed one busy account, the vendor's own credential. Prompts may not leave the deployment. Which instrumentation change would have let an alert single out this user?",
      "options": [
        "Put a session ID on the tool events, and alert on a session whose number of searches is far above the usual level for one session.",
        "Export the prompt text with the tool events, and alert on a request that names a matter outside the asking user's own caseload.",
        "Give the agent its own service name and version tags, and alert when its search volume leaves the level set for that service.",
        "Attach the requesting user and firm to each query call as resource attributes, and alert when one user's searches over a period leave the normal pattern."
      ],
      "answer": 3,
      "explanation": "Shared credentials hide who acted.\n\nThe exported identity comes from the credential that calls Claude, and one credential serves all 60 firms. So each event looks like the vendor. Adding the requesting user and firm as resource attributes on each query puts them on the spans and events of that request. The SIEM can then add up searches per user, where hundreds of small sessions become unusual. When a service acts for many people, carry the person's identity into the telemetry before writing alerts on behavior.\n\nA. The searches were spread thinly, with a few ordinary ones per session. Each session alone stays at the usual level.\n\nB. Prompts may not leave the deployment, so this export is not allowed, whatever an alert on it could find.\n\nC. A service name separates this agent from other services. All 60 firms and their users still share the same name inside it.\n\nD. Correct. The attributes tie each event to the person and firm behind the request, so a rule can total one user's searches across sessions.",
      "sources": [
        "https://code.claude.com/docs/en/agent-sdk/observability"
      ]
    },
    {
      "id": "architect-professional-credfarmer-1-47",
      "scenario": "",
      "domain": 4,
      "stem": "A telehealth scheduling team's tracing dashboard computes cache hit rate as cache-read tokens divided by the sum of gen_ai.usage.input_tokens, cache-read tokens and cache-write tokens. It shows 46%, and no service has ever shown more than 50%. A typical raw usage object has 5,000 input, 90,000 cache-read and 5,000 cache-write tokens. Priced at the service's rates, output is 64% of its spend. A four-week project to rebuild the prompt layout is waiting for approval. What should the observability architect recommend?",
      "options": [
        "Divide cache reads by gen_ai.usage.input_tokens alone, hold the rebuild, and look for savings in output, where most of the spend is.",
        "Approve the prompt layout rebuild, since a 46% hit rate on a busy service means the shared prefix breaks on most requests.",
        "Keep the formula built on gen_ai.usage.input_tokens and rank services against each other, since one shared method still shows which cache worse.",
        "Move the service to the one-hour cache duration as a cheaper trial, before committing four weeks to rebuilding the prompt layout."
      ],
      "answer": 0,
      "explanation": "The dashboard counts cached tokens twice.\n\nThe trace attribute for input tokens already includes cache reads and writes, so adding them again doubles the denominator and caps the rate below 50%. On the raw usage object, 90,000 of 100,000 input tokens are read from cache, which is about 90%. Caching is healthy, and output carries most of the spend, so the rebuild targets the wrong cost. Check how a metric is built against one raw response before funding work to move it.\n\nA. Correct. The fixed formula shows about 90% reads, so the rebuild is not needed, and output is where most of the money goes.\n\nB. The 46% figure is an artifact of counting cached tokens twice in the denominator. The raw usage object shows the prefix is read on most input.\n\nC. Because the formula caps every service below 50%, it squeezes healthy and broken services together and hides the real breaks a ranking should show.\n\nD. Nothing is expiring. The raw usage object shows the cached prefix is already read on the typical request, so a longer duration only makes writes dearer.",
      "sources": [
        "https://platform.claude.com/cookbook/observability-opentelemetry-tracing"
      ]
    },
    {
      "id": "architect-professional-credfarmer-1-48",
      "scenario": "",
      "domain": 2,
      "stem": "A parcel carrier's routing classifier runs 900,000 times a day at an even rate. Its instructions are identical on each call and come to 470 tokens, with a cache marker at their end. A parcel record of about 90 tokens follows. The model's minimum cacheable length is 512 tokens. Both cache fields in the usage data are 0 on all calls. In a test, adding two worked examples, about 60 tokens each and fixed across calls, halved routing errors. Finance wants that gain only if input cost does not rise. Which decision should the staff engineer make?",
      "options": [
        "Accept the examples, place them after the parcel record, and set the one-hour duration so that the instructions stay stored.",
        "Accept the examples and place them ahead of the marker, so that the longer instructions are read from cache.",
        "Decline the examples and move the marker to the end of the parcel record, where the marked text is long enough.",
        "Decline the examples and shorten the instructions to cut the text billed at full price."
      ],
      "answer": 1,
      "explanation": "A longer stable prefix can cost less.\n\nBoth cache fields are 0 because 470 tokens is below the stated minimum, and a short prefix is processed without caching and without an error. The two examples bring the stable text to about 590 tokens. At this even, heavy rate nearly all calls would read it, at a small fraction of the input price. That is cheaper than 470 tokens at full price, and the classifier gains the tested improvement. Near a cache minimum, adding useful stable text can lower the bill.\n\nA. The marked prefix stays at 470 tokens and is not stored at either duration, and the examples then add full-price tokens to each call.\n\nB. Correct. The fixed examples take the marked prefix past 512 tokens, so nearly all calls read it at the cheaper rate and input cost falls.\n\nC. The text would pass the minimum, but the record changes on each call, so calls would pay for new writes that no later call can match.\n\nD. This saves a few tokens but leaves the prefix below the minimum, so all the text that remains is still billed at full price, and the tested gain in accuracy is given up.",
      "sources": [
        "https://platform.claude.com/docs/en/build-with-claude/prompt-caching"
      ]
    },
    {
      "id": "architect-professional-credfarmer-1-49",
      "scenario": "",
      "domain": 2,
      "stem": "A crop-science help desk must give a correct answer to at least 90% of all permitted questions, in one call under 5 s. On the same 600 vetted questions, the Opus tier is right on 96% of those it answers, but its safeguards decline 12%. The Sonnet tier is right on 94% of those it answers and declines 1%. Both meet the time and cost limits. A second call to another model after a decline would pass 5 s. The draft record ranks the tiers on answered questions only. What should the architect decide?",
      "options": [
        "Select the Opus tier on its 96% score and report its declined questions as a separate safety figure beside the accuracy result.",
        "Run both tiers on a larger set of vetted questions before deciding, since 600 questions cannot reliably separate a two-point accuracy gap.",
        "Select the Opus tier and send each declined question to the Sonnet tier in a follow-up call, so that no permitted question goes unanswered.",
        "Select the Sonnet tier, since with declines counted as failures it gets about 93% of all questions right and the Opus tier about 84%."
      ],
      "answer": 3,
      "explanation": "The floor covers every permitted question.\n\nThe floor is set over all permitted questions, so a declined question is a failed one. Counted that way, the Sonnet tier completes about 99% times 94%, near 93%, and the Opus tier about 88% times 96%, near 84%, which is under the floor. A fallback call would break the 5 s limit. When comparing tiers, score every attempt the requirement covers, with stopped or declined attempts counted as wrong, not only the ones a model chose to answer.\n\nA. The requirement is a share of all permitted questions. Reporting declines on the side hides that the Opus tier completes only about 84%, under the 90% floor.\n\nB. A bigger sample helps when the gap is small. Counted over all questions the gap is about nine points, so the 600 questions already settle it.\n\nC. A follow-up call fits a design with time to spare, but here a second call after a decline pushes the reply past the 5 s limit.\n\nD. Correct. Counting declines as failures puts the Sonnet tier near 93% and the Opus tier near 84%, so only the Sonnet tier clears the floor in one call.",
      "sources": [
        "https://platform.claude.com/docs/en/about-claude/models/optimizing-for-cost-and-intelligence"
      ]
    },
    {
      "id": "architect-professional-credfarmer-1-50",
      "scenario": "",
      "domain": 2,
      "stem": "A code-modernization service needs 90% of tasks passing tests at no more than $0.18 per task, and the client contract sets both limits. Runs already use batch processing and prompt caching, and the figures include both. The only results are at default effort: Sonnet tier 88% at $0.11, Opus tier 93% at $0.24 per task. No other effort level has been run on either tier. One engineer proposes a new two-model agent. What should the architect do first?",
      "options": [
        "Ask the client to accept an 88% floor, since the Sonnet tier already meets the cost limit and the tests catch failed tasks before merge.",
        "Build the two-model agent with the Opus tier planning and the Sonnet tier editing, and compare its pass rate and cost with both single tiers.",
        "Turn on prompt caching for the repeated task context on the Opus tier, since caching is usually the largest cost lever for agent loops.",
        "Run the eval at two or three more effort levels on both tiers, and compare pass rate with cost per task before making any other change."
      ],
      "answer": 3,
      "explanation": "Measure each tier's whole curve first.\n\nEach tier has been measured at one point only. A different effort level could put the Sonnet tier over 90% or bring the Opus tier under $0.18, and nobody knows yet. Batch pricing and caching are already in the figures, so the untested lever is effort. Baseline each tier across effort levels and plot score against cost. Only then is it fair to ask for a new requirement or to build a multimodel design, which has to beat that whole curve.\n\nA. The contract sets the floor, and changing a requirement is premature while the effort settings on both tiers are still unmeasured.\n\nB. A two-model design has to beat the single model's whole score and cost curve, and that curve has not been measured beyond one point per tier.\n\nC. Caching is often the biggest lever, but the runs already use it and the figures include it, so it cannot lower the Opus tier's cost any further.\n\nD. Correct. Only default effort has been measured, so a single-tier setting that meets both limits may exist. Sweeping effort is cheap and comes before any bigger change.",
      "sources": [
        "https://platform.claude.com/docs/en/about-claude/models/optimizing-for-cost-and-intelligence"
      ]
    },
    {
      "id": "architect-professional-credfarmer-1-51",
      "scenario": "",
      "domain": 6,
      "stem": "A law firm's draft decision record on reading court deadlines from incoming letters repeats \"AI can make mistakes, so staff should take care\" in five sections. The malpractice insurer wants to be told which exposure remains and which partner accepts it. In a pilot of 500 letters, 23 dates were read wrong, and 21 of those were among the 60 handwritten letters. The firm has decided a paralegal, who can read about 70 handwritten letters in that period, takes all of them, and the rest are read automatically. Which revision best answers the insurer?",
      "options": [
        "Record 95.4% accuracy across the 500 pilot letters as the remaining risk, name the partner who accepts it, and set an error level that reopens the decision.",
        "Record 2 errors in 440 typed letters as the remaining risk, name the partner who accepts it, and set an error level that reopens the decision.",
        "Record that typed letters showed no material errors as the remaining risk, name the partner who accepts it, and set an error level that reopens the decision.",
        "Record 21 errors in 60 handwritten letters as the remaining risk, name the partner who accepts it, and set an error level that reopens the decision."
      ],
      "answer": 1,
      "explanation": "Name the measured risk and its owner.\n\nThe insurer asked for the exposure that remains and the partner who accepts it. A general warning gives neither. Most errors sit in handwritten letters, and the paralegal now takes all of them. What is left is automatic reading of typed letters, with 2 wrong dates in 440 in one pilot. The record should state that figure, name the partner, and set an error level that reopens the decision. A trade-off is explicit when a reader can see the remaining risk, its size and who owns it.\n\nA. The average mixes in the handwritten letters the paralegal now reads, so it does not measure the typed letters that are still read automatically.\n\nB. Correct. It states the measured risk that is left after routing, with its source, names the owner, and says what would reopen the choice.\n\nC. Two typed letters were read wrong in the pilot, and a missed court deadline is material. Calling that no material error overstates what the evidence shows.\n\nD. The paralegal now reads every handwritten letter, so those 21 errors describe the risk the design removed, not the exposure that remains with automatic reading.",
      "sources": [
        "guide:ccar-p"
      ]
    },
    {
      "id": "architect-professional-credfarmer-1-52",
      "scenario": "",
      "domain": 4,
      "stem": "A machinery maker moved its service manuals to a new chunking scheme. The release suite holds 300 questions, each stored with the passage an engineer picked, and grades the answer written from that passage. It scored 95% before and after. In production, answers on torque settings became wrong. Traces show the settings tables were split, the pieces were not returned, and each wrong answer faithfully repeats an outdated setting from a returned bulletin on the same machine. Which addition would have shown the problem before release?",
      "options": [
        "Run the stored questions through the new index, and score how much of each picked passage is among the chunks it returns, next to the answer score.",
        "Run the stored questions through the new index, and grade whether each answer is supported by the chunks it returns.",
        "Add 100 torque questions in the same form, each with the settings table an engineer picked, and report them as their own group.",
        "Grade the stored questions by exact match on numbers and units, so that a wrong setting cannot pass a lenient rubric."
      ],
      "answer": 0,
      "explanation": "The suite never called the index.\n\nThe suite hands the model the right passage, so it measures only how well the model reads. The change was in chunking and the failure was in what the index returned, which no score touches. Scoring the live index against the passages engineers picked shows the split tables as missing, and keeping the answer score beside it shows which stage failed. When a system retrieves and then writes, give each stage its own measure, and make sure a test can reach the stage being changed.\n\nA. Correct. It sends the questions through the stage that changed and compares what comes back with what engineers know is needed.\n\nB. The wrong answers faithfully repeat a returned bulletin on the same machine. A support check against the returned chunks passes them, outdated or not.\n\nC. New torque questions would also arrive with the right table supplied. The index would still be skipped, so the group would score well on both versions.\n\nD. The answers in the suite were written from the correct passage, so their numbers are right. A stricter match on them still finds nothing.",
      "sources": [
        "https://platform.claude.com/cookbook/capabilities-retrieval-augmented-generation-guide"
      ]
    },
    {
      "id": "architect-professional-credfarmer-1-53",
      "scenario": "",
      "domain": 3,
      "stem": "A tax research assistant answers eight points below its accuracy bar. In a test that swapped the retrieved passages for hand-picked correct ones, its score did not move. Raising effort one level on the current model cleared the bar and added one second. The next larger model tier at its default effort also cleared the bar and added four seconds. Both fit inside the response limit, and users rate faster answers higher. What should the AI architect change?",
      "options": [
        "Add a reranker in front of the model, so that the best passages for each question sit at the top of its context.",
        "Move the assistant to the next larger model tier at its default effort, since a stronger model clears the bar too.",
        "Raise the effort by one level on the current model, and leave the passage retrieval settings as they are today.",
        "Retrieve twice as many extracts from the tax code with each search to give the assistant a larger body of evidence for its answer."
      ],
      "answer": 2,
      "explanation": "Find the limit, then take the cheapest lever.\n\nThe hand-picked passage test shows the shortfall is not in retrieval, because perfect evidence gave no gain. The limit is in reasoning. Two reasoning levers clear the bar, and both fit the response limit, but one adds a second and the other adds four. Users rate speed, so the smaller added wait wins. First test whether the gap is evidence or reasoning, then tune effort on the current model before you switch models.\n\nA. Better ordering cannot do better than hand-picked correct passages, which did not move the score. The reranker adds time and leaves the reasoning gap.\n\nB. It clears the bar, but it adds four seconds where more effort adds one, and users rate faster answers higher for the same result.\n\nC. Correct. The gap is in reasoning, and one level more effort clears the bar for one added second, a quarter of the wait the larger tier adds.\n\nD. Hand-picked correct passages gave no gain, so missing evidence is not the cause. More passages add reading time and leave the reasoning gap in place.",
      "sources": [
        "https://platform.claude.com/docs/en/about-claude/models/choosing-a-model"
      ]
    },
    {
      "id": "architect-professional-credfarmer-1-54",
      "scenario": "",
      "domain": 6,
      "stem": "Discovery notes for a warranty-triage service on the Claude API promise that every correction an agent makes will train the model, so a mistake is not repeated. Corrections go to a table that nothing reads. Spot checks found that about one stored correction in five was itself wrong. The team's Anthropic contact has confirmed that no custom training will be arranged. The customer's service manager wants fewer repeats of known mistakes each quarter, shown as a count. What should the engagement architect do first?",
      "options": [
        "Restate the promise as a quarterly count of repeat mistakes, and retrieve the stored corrections most similar to each new case into that request's context.",
        "Restate the promise as a quarterly count of repeat mistakes, and ask the Anthropic contact to arrange a custom training run on the corrections table each quarter.",
        "Restate the promise as fewer repeat mistakes, add a review step that turns chosen corrections into prompt examples, and report a quarterly survey of service agents.",
        "Restate the promise as a quarterly count of repeat mistakes, and add a review step that turns chosen corrections into prompt examples and test cases."
      ],
      "answer": 3,
      "explanation": "Stored corrections do not train the model.\n\nThe Claude API does not currently offer fine-tuning, and the contact has confirmed no custom training, so the promise has no mechanism behind it. A table nothing reads changes neither the model nor later requests, and one stored correction in five is wrong. Counting repeat mistakes each quarter gives the manager the requested measure, and a review step that turns chosen corrections into prompt examples and test cases gives a checked path to fewer repeats. When a promise names a mechanism the platform lacks, restate it as the outcome and build the parts that move it.\n\nA. About one stored correction in five is wrong, and nothing checks them before retrieval, so wrong fixes would be fed into new cases as if they were right.\n\nB. The contact has already confirmed that no custom training will be arranged, and the Claude API does not currently offer fine-tuning, so this run has nothing to run on.\n\nC. The review step is sound, but a survey of agents gives opinions, not a count of repeated known mistakes, which is the number the manager asked to see each quarter.\n\nD. Correct. It replaces a promise with no mechanism behind it, gives the manager the count asked for, and lets only reviewed corrections reach the prompt and the tests.",
      "sources": [
        "https://platform.claude.com/docs/en/about-claude/glossary"
      ]
    },
    {
      "id": "architect-professional-credfarmer-1-55",
      "scenario": "",
      "domain": 1,
      "stem": "A procurement assistant runs each Agent SDK session in a new container that holds both the loop and the filesystem. Traces show container start takes up most of the delay before the first model call, and about two thirds of sessions answer without running any tool. Whether a session needs a tool is known only after Claude reads the request. Traffic arrives in bursts. The budget rules out paying for idle prestarted containers, the team does not want to maintain its own harness, and hosting sessions with Anthropic is allowed. Which change should the performance architect recommend?",
      "options": [
        "Change the current harness to start the container in parallel with the first model call, so that Claude reasons while the sandbox starts up.",
        "Keep a pool of prestarted containers sized from the burst history, so that each new session attaches to one that is already running.",
        "Classify each request by its wording before it starts, and send the tool-free ones to a plain Messages API call that needs no container.",
        "Move the sessions to Claude Managed Agents, where the loop runs apart from the sandbox and a session that runs no tool starts no container."
      ],
      "answer": 3,
      "explanation": "Separate the loop from the sandbox.\n\nThe traces put the delay before the first model call, in container start, and most sessions never need a container at all. Managed Agents runs the harness apart from the sandbox, so Claude starts reasoning at once, the environment starts in parallel, and sessions that run no tool skip the container. It avoids paying for idle capacity, keeps the team off harness upkeep, and needs no guess about tool use in advance. Fix latency at the stage the trace blames, with the runtime the constraints allow.\n\nA. Starting the sandbox in parallel is the right idea, but doing it here means rebuilding and maintaining the loop the team runs, which it does not want to do.\n\nB. A warm pool cuts the wait, but sizing it for bursts means paying for idle prestarted containers, which the budget rules out.\n\nC. Routing works when tool need shows in the request text. Here it is known only after Claude reads the request, so a wording rule would send some sessions the wrong way.\n\nD. Correct. The loop no longer waits for a container, and sessions that run no tool skip it, which removes the delay the traces show without idle cost or harness upkeep.",
      "sources": [
        "https://claude.com/blog/building-with-claude-managed-agents"
      ]
    },
    {
      "id": "architect-professional-credfarmer-1-56",
      "scenario": "",
      "domain": 4,
      "stem": "A travel site streams its assistant's replies. A release put a screening call before the answer call and shortened replies. The release table shows, before and after, time to last token 9.0 and 9.0 seconds at each percentile, writing speed 60 and 60 tokens per second with no pauses, reply length 480 and 300 tokens, and higher quality. Once sent, the answer call begins to write as quickly as before. After launch, far more users left before reading anything. Which measure would have revealed this loss before launch?",
      "options": [
        "The longest pause between two tokens within a reply, so that a stream that stalls midway is caught.",
        "Time from the user's message to the last token, split by short and long conversations and by time of day.",
        "Time from the user's message to the first token of the reply shown on screen.",
        "Time from sending the answer call to its first token, with a limit at the slowest percentile that users meet."
      ],
      "answer": 2,
      "explanation": "Shorter replies hid a longer wait.\n\nWriting 480 tokens at 60 per second takes 8 seconds, and 300 tokens takes 5. With the total still at 9 seconds, the blank wait grew from about 1 second to about 4. The answer call is as quick as before, so the added wait is the screening call. Only a clock that starts at the user's message and stops at the first visible text sees it. In a streamed product, total time can stay level while the wait people feel gets longer, so measure both.\n\nA. Writing has no pauses and the speed is the same. The loss happens before the stream begins, so gaps within the stream do not show it.\n\nB. Total time is the same at each percentile, because shorter replies paid for the longer wait. Splitting the same total into groups does not show where the time went.\n\nC. Correct. It is the only clock that holds the screening call and leaves out the writing time that shorter replies saved.\n\nD. The stem says the answer call begins to write as quickly as before. A clock that starts when that call is sent misses the screening call ahead of it.",
      "sources": [
        "https://platform.claude.com/docs/en/about-claude/glossary",
        "https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents"
      ]
    },
    {
      "id": "architect-professional-credfarmer-1-57",
      "scenario": "",
      "domain": 4,
      "stem": "A property company's judge reads a contractor's visit note and marks the assistant's claim that the power is safe as confirmed or contradicted. On complete notes it matches the site inspectors and repeats its verdicts on reruns. Nearly all disagreements are notes whose test page is missing. Inspectors mark these as impossible to tell, and the judge's verdicts on them change between reruns. The pages cannot be recovered. Policy requires a review of each claim, and the verdicts feed a published rate of claims shown to be wrong. Which change should the architect make?",
      "options": [
        "Remove notes with missing pages from grading, and publish the rate from the notes on which the judge is reliable.",
        "Tell the judge to answer contradicted when the note leaves doubt, because a missing safety test should count against the assistant's claim.",
        "Run the judge several times on each note, record the majority verdict, and publish the rate from those results.",
        "Add an unknown verdict for notes that do not settle the claim, count it apart, and send those notes to an inspector."
      ],
      "answer": 3,
      "explanation": "Let the judge say it cannot tell.\n\nThe judge is accurate where the note settles the question and guesses where it does not, because its two allowed answers leave no honest reply. An unknown verdict lets it report that the evidence is missing. Counting unknowns apart keeps the published rate to claims shown to be wrong, and the inspector completes the required review. When a judge is unstable on one kind of case, check whether its answer set allows the true answer.\n\nA. Policy requires a review of each claim, and these claims would get none. The notes with the least evidence would leave the process unseen.\n\nB. The published rate covers claims shown to be wrong. A missing page does not show that, so this would count unproven claims as errors.\n\nC. A majority of guesses is still a guess. The vote must still return confirmed or contradicted on a note that settles neither.\n\nD. Correct. The judge can report missing evidence instead of guessing, the rate stays honest, and an inspector reviews the notes that the judge cannot settle.",
      "sources": [
        "https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents",
        "https://academy.claude.com/courses/introduction-to-evals/build-a-minimum-viable-eval"
      ]
    },
    {
      "id": "architect-professional-credfarmer-1-58",
      "scenario": "",
      "domain": 1,
      "stem": "A water utility plans a hardship-waiver checker. In the draft plan, Claude infers who should qualify from past waivers and then writes the code, and engineers review the code. The welfare board answers to the regulator for who qualifies. It says past waivers were granted inconsistently from one office to another. Claude has built similar eligibility checkers well when given written rules. Which change to the plan should the architect make?",
      "options": [
        "Keep the plan, and have engineers add acceptance tests built from past waiver cases, so that the checker is tested against real decisions before it goes live.",
        "Have Claude infer the rule only from offices the welfare board names as consistent, then have Claude write the checker from that inferred rule.",
        "Have the welfare board write the qualifying rule, and have engineers write the checker by hand, since the checker decides who receives a waiver.",
        "Have the welfare board write the qualifying rule and pass or fail acceptance tests in plain terms, then let Claude build the checker to meet those tests."
      ],
      "answer": 3,
      "explanation": "The owner sets the rule, Claude builds it.\n\nWho qualifies for a waiver is a judgment that the welfare board answers for. Inferring it from past waivers, or testing against them, lets inconsistent history become the rule with nobody deciding it. Building a checker against a clear rule is implementation, which Claude has done well. The board should write the rule and acceptance tests that define done, and Claude should build against them. Delegating implementation is safe when the judgment stays with the accountable owner.\n\nA. Tests built from past cases fit when past decisions are sound, but here they were inconsistent across offices, so the tests would lock in that history as the rule.\n\nB. A cleaner sample still turns past practice into policy without the board deciding the rule, and the board is the one that answers to the regulator.\n\nC. The board setting the rule is right, but Claude has built similar checkers well from written rules, so keeping the build by hand gives up a safe delegation.\n\nD. Correct. The board is answerable for who qualifies, so it sets the rule and defines done. Claude has built such checkers well from written rules, so the build is safe to hand over.",
      "sources": [
        "https://academy.claude.com/courses/ai-fluency-for-builders/delegation-the-builder-s-toolkit"
      ]
    },
    {
      "id": "architect-professional-credfarmer-1-59",
      "scenario": "",
      "domain": 3,
      "stem": "A chemical plant's agent answers maintenance questions by opening files from a document store far larger than any context window. Each question needs two or three files, and a wait of half a minute is acceptable. Traces show the agent opening about a dozen wrong files before it finds the right ones. All files sit in one flat folder named by scanned serial numbers, and the prompt says only to look in the folder. When testers told it the right file names, it answered well with the same tools. What should the architect change first?",
      "options": [
        "Preload the ten most often opened files into every request, so that the common answers are already in context when a question arrives.",
        "Raise the limit on how many files the agent may open for each question, and let it keep searching until it reaches the right ones.",
        "Load the whole document store into each request up front, so that the agent does not have to search the folder for the files a question needs.",
        "Keep loading files on demand, but sort the store into meaningful folders and file names, and add a short index with search guidance to the prompt."
      ],
      "answer": 3,
      "explanation": "On-demand loading needs signals to follow.\n\nOn-demand loading is the right shape here, since the store is far larger than any window, each question needs only a few files, and the wait is acceptable. The test with known file names shows the tools and the model are fine. What is missing is anything to navigate by, because serial-number names in one folder say nothing about content. Folder structure, names and a short index give the agent those signals. The idea to keep is that progressive discovery works only when the material carries signals the agent can follow.\n\nA. Most opens in the traces are wrong files, so the counts reflect wandering. Most questions would carry ten files they do not need.\n\nB. More opens spend more context on wrong files. Without meaningful names, nothing tells the agent where the right file is.\n\nC. The store is far larger than any context window, and each question needs only two or three files, so loading everything up front cannot even fit.\n\nD. Correct. It keeps the right loading strategy and gives the agent the names, structure and guidance it lacked, which the tester run showed was the only gap.",
      "sources": [
        "https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents"
      ]
    },
    {
      "id": "architect-professional-credfarmer-1-60",
      "scenario": "",
      "domain": 4,
      "stem": "A payments company is moving its code review bot to a newer model. On 400 seeded defects, recall falls from 71 to 58 percent and precision rises from 80 to 92. Traces show the candidate opens the same files and names 69 percent of the defects while working, then leaves many out of its report. The prompt, written for the current model, tells it to be conservative and to report only important issues. Missed defects cost the team most, and the current model stays available for seven months. Which response best fits this evidence?",
      "options": [
        "Defer the migration to a later version, and record that the candidate detects fewer of the seeded defects than the current model does.",
        "Raise the candidate's effort level and keep the prompt as written, so that it examines each change more deeply before it reports anything.",
        "Change the report instruction to list each issue with a severity, filter in a later step, and rerun the same seeded defects.",
        "Accept 58 percent recall as the new baseline for the bot, because 92 percent precision means that reviewers will trust and fix more of what it reports."
      ],
      "answer": 2,
      "explanation": "The drop comes from reporting, not from finding.\n\nThe candidate opens the same files and names 69 percent of the defects, close to the recall the team has today. The loss comes between finding and reporting, where an old line about being conservative is followed more closely than before. Asking for full coverage and filtering later removes that cause, and the same test set shows whether recall returns. Before a regression is treated as lost ability, check in the traces where the result disappears.\n\nA. The traces show the candidate names 69 percent of the defects and then withholds many. Waiting for another version leaves the instruction that causes the loss in place.\n\nB. The candidate already reads the same files and names most of the defects. More depth does not change an instruction that tells it to leave findings out.\n\nC. Correct. Findings are dropped at the report under a vague line, so asking for full coverage with severity and rerunning the same set fixes and tests that cause.\n\nD. Missed defects cost this team most, and the traces show that many can be recovered by changing one instruction. Accepting the figure locks in an avoidable loss.",
      "sources": [
        "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/prompting-claude-sonnet-5"
      ]
    },
    {
      "id": "architect-professional-credfarmer-1-61",
      "scenario": "",
      "domain": 2,
      "stem": "A payments infrastructure team runs an agent in its incident channel with restart and config tools. Its system prompt says only to resolve issues raised in the channel. In 60 sampled threads, when an engineer asked something like 'the queue looks slow since noon, any idea why?', the agent restarted a service in 14 of 22 threads, twice for the wrong cause. Those engineers wanted an explanation, not a change. When an engineer wrote 'restart the worker', it acted correctly every time. Fast action on explicit requests is a service target. Which prompt revision should the architect choose?",
      "options": [
        "Say that the agent gathers metrics and logs before acting on a reported problem, and states the evidence it used for each change it makes.",
        "Add a rule that a slow queue is investigated by checking queue depth and consumer lag before any service restart is considered.",
        "Say that before any restart or config call the agent posts its planned change and waits for an engineer to approve it in the thread.",
        "Say that a question or problem report gets an assessment of the likely cause, and that a change waits until an engineer asks for it."
      ],
      "answer": 3,
      "explanation": "The prompt never says what counts as a request.\n\nThe agent handles explicit requests well but treats a question about a slow queue as an order to fix it. The engineers wanted an explanation, and only two of the restarts had the wrong cause, so the main fault is acting at all. The prompt says only to resolve issues, so it never says that a question calls for findings. Stating that questions get an assessment and changes wait for a request fixes the cause and keeps explicit requests fast. Underspecified scope often shows up as unrequested actions.\n\nA. Better evidence would fix the two wrong causes, but the agent would still make changes when engineers only asked a question and wanted an explanation.\n\nB. It covers one symptom seen in the sample. A question about errors or latency would still be read as a request to change something.\n\nC. Explicit requests already work correctly, and an approval step on each of them would slow them and miss the service target for fast action.\n\nD. Correct. It supplies the missing statement of what a request is, so questions get findings and explicit requests still run at once.",
      "sources": [
        "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/prompting-claude-fable-5"
      ]
    },
    {
      "id": "architect-professional-credfarmer-1-62",
      "scenario": "",
      "domain": 1,
      "stem": "Under a utility's enterprise spend ceiling, $15,000 a month is unallocated. Two teams sit at their limits, each up 60 percent on last quarter, and each asks for $12,000 more. Debt recovery: spend per completed file fell from $9.00 to $6.50, each file recovers about $140, 4 percent of sessions produce nothing usable, and 2,000 files wait when members are stopped. Campaign team: spend per usable output rose from $11 to $24, 38 percent of sessions are rework loops, and the commonest friction is an asset library connector nobody has set up. What should the AI program owner do?",
      "options": [
        "Raise the debt recovery limit, hold the campaign limit, and set up the asset library connector before reviewing that request again.",
        "Split the unallocated $15,000 evenly between the two teams, since both grew at the same rate and members in both are stopped at their limits.",
        "Give the campaign team the larger share, because its rising spend per usable output suggests it has moved on to harder and more complex work.",
        "Cut both team limits by 15 percent, because spend in each grew by 60 percent in one quarter and needs reining in before any increase."
      ],
      "answer": 0,
      "explanation": "Raise limits where spend produces value.\n\nBoth teams grew by the same amount, so growth alone cannot decide who gets more. Debt recovery's cost per file is falling, each file returns far more than it costs, and work queues when members are stopped. The campaign team's cost per output has doubled and over a third of its sessions are rework with no usable result, with a known missing connector behind it. Look at what the spend produced before raising a limit, and fix friction before paying for more of it.\n\nA. Correct. Debt recovery's spend returns many times its cost and files wait at the limit. The campaign team's growth is mostly rework tied to a connector that is quick to set up.\n\nB. Equal growth hides different results. Half of the money would pay for more campaign rework loops while recovery files keep waiting.\n\nC. Higher spend per output with 38 percent rework loops points to friction, not harder work. More budget pays for the loops without fixing the missing connector.\n\nD. An equal cut treats both teams as waste. It removes debt recovery work worth many times its cost, while the waste sits in the other team.",
      "sources": [
        "https://support.claude.com/en/articles/14782391-claude-enterprise-consumption-guide"
      ]
    },
    {
      "id": "architect-professional-credfarmer-1-63",
      "scenario": "",
      "domain": 4,
      "stem": "A bank's judge scores adviser summaries on ten criteria in one call, with a detailed rubric for each. Compliance reviewers agree with it on the first four criteria and find it lenient on the last three, by amounts that differ from summary to summary. With the list reversed, the three now last, which came first before, are the lenient ones. A stronger judge and a version that quotes the summary show the same pattern. The regulator expects a dependable score for each criterion on each summary, and a higher grading cost is accepted. Which correction fits the evidence?",
      "options": [
        "Rewrite the three criteria first found lenient with examples of failing summaries, and check the new scores for them with the reviewers.",
        "Move the judge to a stronger model tier and have it quote the summary before it gives each of the ten scores.",
        "Fit a correction for each place in the list from the reviewers' scores, and apply it to the scores that the judge returns.",
        "Grade each criterion in a judge call of its own that carries only that criterion's rubric, and collect the ten scores afterward."
      ],
      "answer": 3,
      "explanation": "Grade each criterion in its own call.\n\nReversing the list moved the leniency to three different criteria, so the place in the list causes it and the wording of any one criterion does not. Each criterion needs a dependable score on each summary, and a higher grading cost is accepted. A separate call per criterion removes the list, so no criterion can come late in it. Before rewriting a criterion, change its place and see whether the error follows the criterion or the place.\n\nA. The judge stopped being lenient on those three once they came first, so their wording is not the cause. New examples would leave the late places lenient.\n\nB. The same pattern appeared with a stronger judge and with quotations, so neither touches the cause. The criteria that come late in the list would still be scored leniently.\n\nC. The leniency differs from summary to summary, so one fixed correction per place can repair an average but not the score of a criterion on a given summary.\n\nD. Correct. With one criterion per call there is no list for a criterion to come late in, and the higher grading cost is already accepted.",
      "sources": [
        "https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents"
      ]
    },
    {
      "id": "architect-professional-credfarmer-1-64",
      "scenario": "",
      "domain": 6,
      "stem": "A legal publisher's pilot of case summaries was grounded in supplied judgments and quoted its sources, and reviewers found no unsupported statement in three hundred summaries. Sales now wants the customer contract to say summaries will never contain an unsupported statement. Release volume will be many times the pilot, summaries go out without review, and customers rely on them in court filings. Editors have time to check the quoted support before release. Which contract position should the product architect recommend?",
      "options": [
        "Sign the clause and add a step before release where Claude checks each statement against the judgments and retracts any without a supporting quote.",
        "Replace the clause with a stated error rate of zero in three hundred, measured on the pilot, and a refund for any summary found to break it.",
        "Commit that each statement carries a quoted source, that editors check it before release, and that later errors are corrected under agreed terms.",
        "Sign the clause as drafted, citing the clean pilot of three hundred summaries as its basis, and add a quarterly editor review of released summaries."
      ],
      "answer": 2,
      "explanation": "Grounding reduces errors but cannot promise none.\n\nGrounding in supplied text, quoting and claim checks reduce hallucinations a great deal, but the documentation says they do not remove them. A clean pilot of three hundred cannot support a promise of zero at many times the volume, in filings that matter. What the process can really deliver is traceable support for each statement, a human check before release, and an agreed way to correct errors found later. Write contract terms around controls you can run, not around an outcome no technique can guarantee.\n\nA. Self-checking with quotes reduces errors but does not eliminate them, so the absolute clause is still a promise the design cannot keep.\n\nB. A zero rate is the same absolute promise in another form, and it treats one small sample as a limit for a much larger volume.\n\nC. Correct. It commits to controls the publisher can run, a source for each statement and an editor check before release, plus a remedy for the errors that can still occur.\n\nD. A clean sample does not remove the chance of an unsupported statement, the release volume is far larger, and a later quarterly review finds errors after customers have filed them.",
      "sources": [
        "https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations"
      ]
    },
    {
      "id": "architect-professional-credfarmer-1-65",
      "scenario": "",
      "domain": 3,
      "stem": "An industrial parts distributor's assistant ranks chunks by contextual embeddings and passes the top 20 to Claude. In its evaluation, symptom questions in everyday words find the right chunk 94 percent of the time. Questions that quote a part number or fault code find it 58 percent of the time. On those misses, the first 200 candidates describe similar codes and the right chunk is absent, although the quoted code is printed in full in it. Symptom questions are two thirds of traffic. Which change to the retrieval configuration fits these results?",
      "options": [
        "Change the contextualizing prompt so that the added context repeats the codes found in a chunk, then rebuild the embedding index.",
        "Add a reranker that scores the first 200 embedding candidates against the question, and pass its best 20 chunks to Claude.",
        "Build a keyword index over the same contextual chunks, and merge its ranked results with those from the embeddings.",
        "Replace the embeddings with a keyword index over the contextual chunks, since quoted codes are where most of the misses occur."
      ],
      "answer": 2,
      "explanation": "Add exact matching beside matching by meaning.\n\nThe split by question type shows two different strengths. Matching by meaning serves everyday wording well, but it treats similar codes as near neighbors and misses the exact one. Keyword ranking finds a literal code in the text, and merging the two lists keeps the symptom results. When one kind of query fails, add the method that kind needs and keep the method that the rest already relies on.\n\nA. The full code is already in the chunk and similar codes still rank above it. Repeating it leaves the search dependent on closeness of meaning, where codes look alike.\n\nB. The right chunk is not among the first 200 candidates on these misses. A reranker orders what it is given, so it has nothing correct to move up.\n\nC. Correct. Keyword ranking finds the literal code that embeddings blur, and merging keeps the 94 percent result on questions asked in everyday words.\n\nD. Codes would match, but symptom questions are two thirds of traffic and rely on matching by meaning. Dropping the embeddings puts their 94 percent result at risk.",
      "sources": [
        "https://www.anthropic.com/engineering/contextual-retrieval"
      ]
    },
    {
      "id": "architect-professional-credfarmer-1-66",
      "scenario": "",
      "domain": 3,
      "stem": "A pension fund sends member letters as one message batch. As results are read, each succeeded letter is posted to a mail service that prints whatever it receives. Most items succeeded, a small group expired before reaching the model, and a small group errored with invalid_request_error, all from one letter template. The runbook says to submit the whole batch again when any item did not succeed. Results do not come back in request order. Which recovery plan should replace that runbook step?",
      "options": [
        "Pick failed items by their position in the results file, resubmit the expired ones unchanged and the errored ones after the template fix, and leave the rest out.",
        "Pick failed items by custom_id, resubmit the expired ones unchanged and the errored ones after the template fix, and leave the succeeded ones out.",
        "Pick failed items by custom_id and resubmit both groups unchanged, since neither the expired nor the errored requests produced a letter for the mail service.",
        "Fix the template and resubmit the whole batch with new custom_id values, so every member's letter comes from one run and one complete results file."
      ],
      "answer": 1,
      "explanation": "Retry each batch failure class its own way.\n\nThe batch failed in two different ways. Expired items never reached the model, so the same request can simply be sent again. Errored items failed on an invalid request from one template, so they will fail again until the template is fixed. Succeeded letters were already posted to a mail service that prints anything, so sending them again means duplicate letters. Results can arrive in any order, so custom_id is the only safe way to match them. Resubmit by failure class, matched by custom_id.\n\nA. Results do not follow request order, so positions in the results file point at the wrong members, and some succeeded letters could be sent again.\n\nB. Correct. Matching by custom_id picks the right members, the expired items can pass as they are, the fixed template stops the invalid requests, and no posted letter is produced again.\n\nC. The expired items can pass unchanged, but an invalid request from the broken template fails the same way each time it is sent.\n\nD. Every succeeded letter was already posted, and the mail service prints whatever it gets, so each of those members would receive a second letter.",
      "sources": [
        "https://platform.claude.com/docs/en/build-with-claude/batch-processing"
      ]
    },
    {
      "id": "architect-professional-credfarmer-1-67",
      "scenario": "",
      "domain": 7,
      "stem": "A travel booking company runs a nightly refactoring job. A prompt hook on PreToolUse judges whether each edit stays inside the ticket, and reviews show its judgments are right. Each time it refuses an edit, the turn ends, the reason shows as a warning line, and the rest of the ticket is left undone. The team wants Claude to read the reason, pick a different edit and continue within the same turn, with edits still checked before they are written. What should the productivity engineer change?",
      "options": [
        "Move the prompt hook to PostToolUse with continueOnBlock set to true, so each refusal returns to Claude as feedback and the turn goes on after the edit.",
        "Set continueOnBlock to true on the prompt hook, so a refused edit stays blocked and its reason reaches Claude in the tool error while the turn goes on.",
        "Replace the prompt hook with a scope rule in the project's CLAUDE.md and a nightly diff review, so edits outside the ticket are caught the next morning.",
        "Wrap the job in a script that resumes the same session after each stop, passing the warning line as the next prompt so Claude picks another edit."
      ],
      "answer": 1,
      "explanation": "A blocking prompt hook can hand its reason back.\n\nOn PreToolUse, a prompt hook that refuses denies the call and by default ends the turn with the reason as a warning line, which matches the job's output. The hooks guide documents a continueOnBlock field on prompt hooks. Set to true, it passes the reason to Claude inside the tool error, which lets Claude adjust and keep working in the same turn. The check still runs before each edit. Change how a correct check reports a refusal, rather than weakening or moving it.\n\nA. This keeps the turn going, but on PostToolUse the edit has already been written when it is judged, which breaks the need to check edits before they are written.\n\nB. Correct. The documented continueOnBlock field keeps each refused edit blocked before it is written, and the reason reaches Claude in the tool error, so the same turn continues.\n\nC. An instruction does not block anything, and a nightly review finds an edit only after it is written, so edits are no longer checked before they are written.\n\nD. Each refusal still ends the turn, so the work moves to new turns started from outside the session, not the same turn the team asked for.",
      "sources": [
        "https://code.claude.com/docs/en/hooks-guide"
      ]
    },
    {
      "id": "architect-professional-credfarmer-1-68",
      "scenario": "",
      "domain": 7,
      "stem": "A tooling company's job is given bug reports filed by the public and prepares fixes in bypassPermissions mode, one repository per run. The review form lists its setup. Claude Code, its MCP servers and its hooks run as a non-root user in a container with no host mounts, which is destroyed after each run. Outbound traffic reaches only the model endpoint and a private Git host the company runs. The container environment holds one token that can write to all of the company's repositories. Which finding should the security reviewer record as open?",
      "options": [
        "A crafted report could have the agent change files on the runner's host, since MCP servers and hooks stay outside the isolation around shell commands.",
        "A crafted report could have the agent change repositories that the run does not need, since the token in the container can write to them.",
        "A crafted report could have the agent send code to a host its author picks, since shell commands in the container can reach outside addresses.",
        "A crafted report could have the agent plant a script that affects later bug reports, since files in the container remain for the next run."
      ],
      "answer": 1,
      "explanation": "Isolation does not protect what is inside.\n\nThe container, the missing host mounts, the disposal after each run and the traffic limit protect the host, later runs and outside destinations. They do not protect what the agent can already use. The job reads text written by strangers, runs without prompts, and holds a token with wide write access for a host it may reach. A crafted report could turn that access against repositories the run does not need. Judge an isolated run by the credentials and destinations left inside the boundary, and narrow those as well.\n\nA. The form says the MCP servers and hooks run in the container with Claude Code, so they are within the same isolation and no host files are mounted.\n\nB. Correct. Untrusted text, a token wider than the run needs and an allowed destination are together inside the boundary, where the container gives no protection.\n\nC. Outbound traffic reaches only the model endpoint and the company's own Git host, so the agent cannot send code to a host that a stranger picks.\n\nD. The container is destroyed after each run, so a script that the agent leaves in it is gone before the next report is read.",
      "sources": [
        "https://code.claude.com/docs/en/sandbox-environments"
      ]
    },
    {
      "id": "architect-professional-credfarmer-1-69",
      "scenario": "",
      "domain": 5,
      "stem": "An infrastructure team's fast filter on agent actions stops too many honest ones. They test a second model pass with reasoning that runs only on what the filter flags. On their labeled set, honest actions stopped fall from 9 percent to under 1 percent, and dangerous actions let through rise from 6 to 15 percent. Most agent work happens in branches that can be reset. Two rare action types change the live network directly, and today a senior engineer reviews each one with care. What should the architect decide?",
      "options": [
        "Use the two passes for all actions, and add the engineer's review after the fact on the two live network types, so that any miss there is caught quickly.",
        "Use the two passes for resettable branch work, accept the higher miss rate there, and keep the engineer's review on the two live network action types.",
        "Use the two passes for all actions, and tune the reasoning pass to block more often on the two live network types, so their miss rate falls back near the filter's.",
        "Keep the fast filter alone for branch work and let staff clear its false alarms in daily batches, and keep the engineer's review on live network actions."
      ],
      "answer": 1,
      "explanation": "Accept more misses only where they can be undone.\n\nThe second pass clears most false alarms but lets more dangerous actions through. That trade is fine for work in branches that can be reset, where a miss can be undone. The two live network actions are rare and cannot be reset, and a careful engineer already reviews them, so the classifier would be a step down there. The lesson: a cheaper automated guard is not a drop-in replacement for careful human review on high-stakes actions.\n\nA. Live network changes cannot be reset, so a review after the fact finds a dangerous change only once it has already taken effect.\n\nB. Correct. It takes the gain in honest work where misses can be reset, and keeps careful human review on the rare actions that change the live network.\n\nC. Even tuned back to the filter's miss rate, a classifier would replace the careful engineer on the live network, which is a step down for high-stakes actions.\n\nD. Most work is in resettable branches, where a miss can be undone, so keeping the strict filter there keeps the friction the team set out to remove.",
      "sources": [
        "https://www.anthropic.com/engineering/claude-code-auto-mode"
      ]
    },
    {
      "id": "architect-professional-credfarmer-1-70",
      "scenario": "",
      "domain": 5,
      "stem": "A charity's threat model for a donor relations agent marks the open web and inbound email as untrusted and screens them. It marks the internal donor database, the staff handbook and the finance rate table as trusted. The database's comment field is filled straight from the public pledge form. Only two named staff can edit the handbook and the rate table. The agent reads all of these and can email donors and issue refunds. Which change to the threat model should the architect make?",
      "options": [
        "Mark the staff handbook as untrusted and screen it like inbound email, since an injected line there would shape every task and reply the agent produces.",
        "Mark the database comment field as untrusted and screen it like inbound email, since people outside the charity write the text stored in it.",
        "Keep the database, handbook and rate table trusted and require staff approval before each refund, since a refund is where hostile text would move money.",
        "Mark the finance rate table as untrusted and screen it like inbound email, since an altered rate would change the amount of every refund the agent issues."
      ],
      "answer": 1,
      "explanation": "Classify inputs by who writes them.\n\nUntrusted means anything an attacker could plausibly write or alter, and that depends on who writes the text, not on where it is stored or how much harm it could do. Anyone using the public pledge form can write the comment field, so it belongs on the untrusted side with inbound email and needs the same screen. The handbook and rate table have two named editors, so they stay trusted. An approval step on one action does not fix the wrong label. Trace each field back to the people who can put words in it.\n\nA. Only two named staff edit the handbook, so an injection there would need an insider. Trust depends on who writes, not on how widely the text spreads.\n\nB. Correct. The public writes this field through the pledge form, so it is untrusted input even though it sits in an internal database.\n\nC. Approval on refunds leaves the comment field trusted while the public writes it, and the agent can still email donors on the strength of a hostile comment.\n\nD. Only two named staff can edit the rate table, so changing it would need an insider. Trust depends on who can write a source, not on how much money it affects.",
      "sources": [
        "https://claude.com/blog/ciso-guide-to-agentic-ai"
      ]
    }
  ]
};
