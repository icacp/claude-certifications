// Claude Certified Developer – Foundations · Cred Farmer mock 1
// Source: Cred Farmer, https://credfarmer.com/ (unofficial practice material)
window.EXAM_DATA = {
  "id": "developer-foundations/credfarmer-1",
  "name": "Cred Farmer mock 1",
  "kind": "mock",
  "title": "Claude Certified Developer – Foundations",
  "subtitle": "Cred Farmer mock 1 · 70 questions",
  "timeLimitSec": 7200,
  "passScaled": 720,
  "note": "Unofficial CCDV-F practice by Cred Farmer: 70 questions in 120 minutes, like the real exam, weighted by the exam guide's domains.",
  "domains": {
    "1": "Agents and Workflows",
    "2": "Applications and Integration",
    "3": "Claude Code",
    "4": "Eval, Testing, and Debugging",
    "5": "Model Selection and Optimization",
    "6": "Prompt and Context Engineering",
    "7": "Security and Safety",
    "8": "Tools and MCP"
  },
  "domainWeights": {
    "1": 17,
    "2": 20,
    "3": 8,
    "4": 10,
    "5": 12,
    "6": 15,
    "7": 8,
    "8": 10
  },
  "source": {
    "name": "Cred Farmer",
    "url": "https://credfarmer.com/"
  },
  "questions": [
    {
      "id": "developer-foundations-credfarmer-1-1",
      "scenario": "",
      "domain": 2,
      "stem": "A property insurance intake service uploads PDFs, text notes and PNG photos of damage through the Files API, then sends every file_id in a document block. PDFs and notes work. Every photo request fails with a 400 for an invalid file type, including photos uploaded days ago. Each upload succeeded and its metadata shows image/png. Adjusters need Claude itself to look at the photos and describe the damage. What change fixes the photo requests?",
      "options": [
        "Send the photos in container_upload blocks with the code execution tool enabled, so that code in the container can open each image file.",
        "Retry each failed photo request with exponential backoff and a cap, in the same way the service already handles overloaded and rate limit errors.",
        "Choose the content block from each file's stored MIME type, keeping document blocks for the PDFs and notes and sending image blocks for the photos.",
        "Upload each photo again with an explicit image/png content type in the upload request, then resend the same document blocks with the new file_ids."
      ],
      "answer": 2,
      "explanation": "The content block must match the file type.\n\nThe uploads worked and the metadata already says the photos are PNG images, yet only the photo requests fail with an invalid file type. The Files API rejects a file whose type does not match the block it is sent in, such as an image in a document block. Image files belong in image blocks, which is also how Claude sees them directly. Pick the content block from the stored file's MIME type, not from a single default.\n\nA. A container_upload block hands the file to code in the container. The adjusters need Claude itself to look at the photos, which an image block gives.\n\nB. Backoff suits transient errors, but this is a 400 for an invalid file type that also hits photos uploaded days ago, so every retry fails again.\n\nC. Correct. Images go in image blocks, which removes the mismatch between file and block and lets Claude look at the photos directly.\n\nD. This fixes a file stored with the wrong type, but the metadata already shows image/png. The fault is the document block the photos are sent in.",
      "sources": [
        "https://platform.claude.com/docs/en/build-with-claude/files"
      ]
    },
    {
      "id": "developer-foundations-credfarmer-1-2",
      "scenario": "",
      "domain": 1,
      "stem": "A freight broker gets delivery receipts in several hundred layouts and languages. For all of them the steps are the same: read the image, extract the same fields, compare them with the order record, then file or reject. In a test, one extraction prompt read the layouts well. The team wants an agent, arguing that no two receipts look alike. A wrongly filed receipt must be traceable to the step that failed. Which design fits best?",
      "options": [
        "An agent with tools to read, extract, look up and file, which plans its own steps after it sees each receipt.",
        "A coded workflow for each layout, with a router in front that sends each receipt to the one that matches.",
        "An orchestrator that studies each receipt, breaks the work into subtasks and gives each one to a worker.",
        "A coded sequence of calls with a check after each step, where the extraction call deals with the layouts."
      ],
      "answer": 3,
      "explanation": "Varied inputs do not mean varied steps.\n\nThe receipts look different, but the work on them does not change. An agent is useful when the steps cannot be predicted, and here they can be written down now. One prompt already copes with the layouts, so that variety stays inside a single step. Checks between coded steps also show where a wrong filing began. Ask whether the steps vary, and not only whether the inputs do.\n\nA. Only the look of the receipts varies. Free choice of steps adds cost and makes it harder to say which step caused a wrong filing.\n\nB. One prompt already reads the layouts, and the steps are identical. Several hundred copies of the same workflow add upkeep and a routing step with no gain.\n\nC. The subtasks are the same for each receipt, so there is nothing to plan. The extra model step is one more place where a filing can go wrong.\n\nD. Correct. The steps are known, so code holds them and the checks locate a failure, while the model absorbs the layout differences in one step.",
      "sources": [
        "https://academy.claude.com/courses/building-with-the-claude-api/agents-and-workflows"
      ]
    },
    {
      "id": "developer-foundations-credfarmer-1-3",
      "scenario": "",
      "domain": 1,
      "stem": "A bug-fixing agent chains three subagents: one reproduces the bug, one finds the cause and one writes the fix. On 25 tickets the fixer changed the wrong module 18 times. Each time, the reproducer's summary had left out a warning that named the right module. A summary template with a field for warnings fixed only two more tickets, because other findings were then left out. All logs and files for a ticket fill about a third of one context window. Which change should the engineer make?",
      "options": [
        "Extend the summary template with fields for logs, file names and open doubts, so that more of what was seen reaches the next step.",
        "Give each subagent a system prompt that makes it an expert in its step, so that it knows which findings matter.",
        "Drop the chain and keep reproduction, diagnosis and the fix in one thread, since each step depends on what the one before it discovered.",
        "Run the three subagents in parallel on each ticket, and let the fixer combine whatever the other two have reported."
      ],
      "answer": 2,
      "explanation": "Keep dependent steps in one thread.\n\nEach step in this task depends on what the previous step discovered, and a summary passes on only what its writer thought mattered. The chain lost a warning that it had already seen, and the template only changed which findings were lost. All three steps fit easily in one window, so nothing is gained by isolating them. Subagents help when only the result matters. When the intermediate findings matter, the work belongs in one thread.\n\nA. The template was tried, and other findings were then left out. More fields still pass on only what each writer picked, so the handoff keeps losing information.\n\nB. The steps did not lack expertise. The warning was seen and then lost in a handoff, which a persona does not change.\n\nC. Correct. One thread sees the warning directly and needs no handoff, and the whole ticket fits within a third of one context window.\n\nD. The cause-finder needs the reproduced bug and the fixer needs the cause, so parallel runs start steps before their inputs exist.",
      "sources": [
        "https://academy.claude.com/courses/introduction-to-subagents/using-subagents-effectively"
      ]
    },
    {
      "id": "developer-foundations-credfarmer-1-4",
      "scenario": "",
      "domain": 8,
      "stem": "A freight agent answers shipment questions with get_shipment, list_customs_events and list_carrier_notes. Each wraps one API endpoint and takes the shipment number. Traces show the same three calls for nearly all questions, each with a short result and nothing decided between them. The system prompt already says to make all three. In 8 percent of runs one call is skipped, and which one varies, so customs holds are missed. Which change most reliably ends the missed holds?",
      "options": [
        "Merge the three into one shipment tool with an action parameter, so that Claude has a smaller and clearer set of names to select from.",
        "Offer one get_shipment_context tool whose handler makes the three requests, so that Claude gets the combined facts from one lookup.",
        "Rewrite the three descriptions to say what each tool covers and when it applies, so that Claude can tell similar lookups apart.",
        "Trim the response of each tool to the fields that answer questions, so that a customs hold does not get lost among long results."
      ],
      "answer": 1,
      "explanation": "Move the fixed chain into code.\n\nThe three calls run together for nearly all questions, and Claude decides nothing between them. That makes the sequence ordinary code, yet each run depends on the model remembering all of it, and an instruction has not been enough. A tool built around the task makes the three requests in its handler, so no part can be left out. When a chain is fixed, let the tool run it and return the combined result.\n\nA. An action parameter helps when many tool names make selection unclear. Claude would still need one call per action and could leave one out.\n\nB. Correct. The handler makes all three requests whenever the tool is called, so a hold cannot be missed because one lookup was forgotten.\n\nC. Clearer descriptions help when Claude selects the wrong tool. The prompt already asks for all three, and any one of them may be skipped.\n\nD. Trimming helps when long responses bury the important field. These results are short, and the missed holds come from a call that was not made.",
      "sources": [
        "https://www.anthropic.com/engineering/writing-tools-for-agents"
      ]
    },
    {
      "id": "developer-foundations-credfarmer-1-5",
      "scenario": "",
      "domain": 2,
      "stem": "A field service team moved a hand-written client from plain calls to streaming. The client keeps the message object from message_start, fills in its content from the content block events, and saves it when message_stop arrives. Text looks right on screen, tool inputs parse, and the raw event log shows complete streams without errors. In the saved messages stop_reason is null each time, short replies included, so no tool has run since the release. What best explains the null values?",
      "options": [
        "The save runs before the tool input blocks have closed, so the reason for stopping is still waiting on their content.",
        "The saved object keeps the value it opened with and misses the top-level change sent later in the stream.",
        "Streamed replies leave out the stop reason that plain calls return, so the client must infer it from the block types.",
        "The output limit ends the streams before Claude has finished, so the API has no reason to report at the end."
      ],
      "answer": 1,
      "explanation": "Opening event values are not final.\n\nThe message in message_start is a starting point: its content is empty and its stop_reason is null. The client updates content from the block events but takes no top-level change after that, so the null is never replaced. The event log is complete, so the value was sent and dropped by the client. When you build a message by hand, apply each kind of event that changes it, or use the SDK's accumulation helper.\n\nA. The save waits for message_stop, which comes after the content blocks have closed, and the saved tool inputs parse.\n\nB. Correct. The client applies only the content events, so stop_reason stays as it was in message_start although the stream later reported it.\n\nC. Streams do report a stop reason. It arrives in an event that this client does not apply to its stored message.\n\nD. Short replies also show null, and a reply that hits the output limit still reports a stop reason in the stream.",
      "sources": [
        "https://platform.claude.com/docs/en/build-with-claude/handling-stop-reasons",
        "https://platform.claude.com/docs/en/build-with-claude/streaming"
      ]
    },
    {
      "id": "developer-foundations-credfarmer-1-6",
      "scenario": "",
      "domain": 2,
      "stem": "A hospital triage screen fills its boxes from a streamed structured reply, parsing each field as it arrives. The schema's properties list warning first, then diagnosis, then plan. Only diagnosis and plan are in the required list, and both must always be present. The JSON is always valid, yet warning reaches the screen last, after staff have started reading the plan. The screen must keep filling live as tokens arrive. Which change fixes the order?",
      "options": [
        "Add warning to the required list and let it hold an empty value when there is none, so that all three follow the listed order.",
        "Buffer the reply in the client until the JSON is complete, then fill the boxes in schema order with the warning box at the top.",
        "Place the warning box at the top of the screen by its field name, so that it shows above the plan wherever it falls in the stream.",
        "Remove diagnosis and plan from the required list, so that all three fields are optional and follow the order of the properties list."
      ],
      "answer": 0,
      "explanation": "Required properties are emitted before optional ones.\n\nWarning is already listed first, so the listed order is not the problem. Structured outputs keep the defined order with one exception: required properties come first, then optional ones. Warning is optional, so it comes last. Making every property required, with an empty value allowed when there is no warning, restores the listed order, keeps diagnosis and plan guaranteed, and keeps streaming. When field order matters to a live screen, check which fields are required.\n\nA. Correct. Required properties come first and optional ones after, so making all three required lets the listed order hold while the stream stays live.\n\nB. The order on screen becomes right, but nothing shows until the reply ends, which breaks the need for the screen to fill live.\n\nC. The box position changes, but the warning text still arrives last in the stream, after staff have started reading the plan.\n\nD. The order would follow the list, but optional fields can be left out, and diagnosis and plan must always be present.",
      "sources": [
        "https://platform.claude.com/docs/en/build-with-claude/structured-outputs"
      ]
    },
    {
      "id": "developer-foundations-credfarmer-1-7",
      "scenario": "",
      "domain": 7,
      "stem": "A quoting bot's system prompt holds the firm's margin table. A recent release moved the price calculation into a server-side tool that returns only the final price, so the bot no longer reads the table. Testers still draw parts of it out with indirect questions, often as rounded ranges. A prototype with three more rules against revealing the table leaked less often but made more errors on ordinary quotes. What change best reduces the leak?",
      "options": [
        "Move the margin table out of the system prompt into the first user turn, so the bot treats it as reference data and not as instructions.",
        "Ship the prototype with the extra rules, since it leaked less often in testing and its error rate on ordinary quotes can be tuned later.",
        "Delete the margin table from the system prompt, since the pricing tool now returns the final price and the bot has no use for it.",
        "Keep the table and filter each reply for its exact figures before sending, since post-processing catches leaks without touching the prompt."
      ],
      "answer": 2,
      "explanation": "Leave out what Claude does not use.\n\nThe table no longer does any work in the prompt, because the server-side tool computes the price. Anything left in the context can be drawn out, and adding more secrecy rules made ordinary quotes worse. Removing the table ends the leak at its source and costs nothing. The lesson here is that the strongest leak defense for unneeded proprietary detail is to leave it out, not to guard it with more instructions.\n\nA. The table is still in the context in another turn, so the same indirect questions can still draw it out.\n\nB. It still leaks sometimes, and it makes ordinary quotes worse to protect a table that no longer serves any purpose in the prompt.\n\nC. Correct. The tool supplies the price, so the table is unneeded, and text that is not in the context cannot leak out of it.\n\nD. Testers draw the table out as rounded ranges, which an exact-figure filter misses, and the table still sits in the prompt doing nothing.",
      "sources": [
        "https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-prompt-leak"
      ]
    },
    {
      "id": "developer-foundations-credfarmer-1-8",
      "scenario": "",
      "domain": 1,
      "stem": "A tech lead wants one job to give to an agent. Nightly build failures need a different number and kind of steps each time, tests show whether a fix works, and fixes stay on a disposable branch until an engineer reviews them. Invoice coding follows the same four steps. Wire transfers need open-ended judgment, nothing checks them before the funds leave, and they cannot be reversed. Release notes need one pass over a supplied list. Which job is the best fit?",
      "options": [
        "Wire transfers, with Claude weighing the facts of each one, recording its reasons and releasing the funds through a tool.",
        "Invoice coding, with one tool for each of the steps and Claude choosing when to call them.",
        "Nightly build failures, with Claude reading the logs and choosing what to try next until checks pass.",
        "Release notes, with Claude planning how to read the supplied list, then drafting and revising over several turns."
      ],
      "answer": 2,
      "explanation": "Open-ended work with checks suits an agent.\n\nThe build failures have no fixed path that code could hold, which is the main reason to pay for an agent. Tests give it real feedback at each step, and a mistake stays on a branch until a person looks. Two of the other jobs are predictable enough for something simpler. The last one is open-ended, but errors there would be neither caught nor undone. Look for an unpredictable path, feedback and contained mistakes together.\n\nA. The path is open-ended, but nothing checks the result and the money cannot come back. Written reasons do not stop a wrong transfer before it leaves.\n\nB. The four steps do not change between invoices, so code can hold the path. Letting Claude choose the order adds cost and variation to a job with no choice to make.\n\nC. Correct. The steps cannot be known ahead, tests show progress, and a bad fix stays on a branch that an engineer reviews.\n\nD. One call over the supplied list already does this job. Planning and several turns add delay and cost with no unknown steps to find.",
      "sources": [
        "https://www.anthropic.com/engineering/building-effective-agents"
      ]
    },
    {
      "id": "developer-foundations-credfarmer-1-9",
      "scenario": "",
      "domain": 7,
      "stem": "A clinic's scheduling agent on Managed Agents uses four tools from a vendor's MCP server. All four only read data and run without approval. The toolset enables everything the server exposes, and tools without their own policy ask first. After a vendor release, the agent called a new tool, purge_calendar. The call paused and a tired reviewer approved it. The clinic now requires that a tool nobody has reviewed cannot be called at all, even with an approval. Which configuration meets this requirement?",
      "options": [
        "Default policy kept at asking first, with two people confirming a call to any tool outside the four reviewed ones.",
        "Default enabled left at true, with purge_calendar disabled by name and asking first kept for tools without a policy.",
        "Default policy changed to auto, with the server evaluating a call to any tool outside the four reviewed ones.",
        "Default enabled set to false, with the four reviewed tools enabled by name and their present policies kept as they are."
      ],
      "answer": 3,
      "explanation": "New vendor tools stay off until named.\n\nA policy decides when an enabled tool runs. It does not decide whether the tool is available. The clinic needs unreviewed tools to be unavailable, so the default has to be off, with the four reviewed tools turned on by name. A tool the vendor adds later then stays off until somebody reviews and enables it. Prefer a list of what is allowed to a list of what is blocked when another party can add to the set.\n\nA. A second person makes a wrong approval less likely, but the unreviewed tool would still be enabled, and two confirmations would run it.\n\nB. This covers one known tool. The next tool the vendor adds would be enabled, and one approval would run it.\n\nC. Under this policy the server may run a call after evaluating it. A tool that nobody at the clinic has reviewed would still be enabled.\n\nD. Correct. With the default off, a tool added by the vendor is not enabled, so no approval can run it before it is reviewed.",
      "sources": [
        "https://platform.claude.com/docs/en/managed-agents/secure-deployment",
        "https://platform.claude.com/docs/en/managed-agents/permission-policies"
      ]
    },
    {
      "id": "developer-foundations-credfarmer-1-10",
      "scenario": "",
      "domain": 8,
      "stem": "An agent on the API already runs with code execution. Its get_audit_method tool returns the same 70-page method on each call, though a task needs one chapter, and the text crowds out client records. The tool reads no system and changes nothing. Auditors, who write no application code, keep the chapters, two templates and a small checking script in Git. Which change best fits this capability?",
      "options": [
        "Replace the tool with a Skill that packages the method as files, opened as each task needs them.",
        "Serve the same tool from an MCP server that the auditors own, so that they can update the method themselves.",
        "Add prompt caching to the tool's result, so that repeated copies of the method are cheaper to send in later turns.",
        "Move the method into the system prompt and drop the tool, so that Claude has the full text before it plans."
      ],
      "answer": 0,
      "explanation": "Procedure belongs in a Skill.\n\nThe tool fetches nothing live and changes nothing. It only hands over expert procedure, and it hands over all of it. A Skill suits that content: Claude finds it by its description, reads only the chapter it needs, and can use the templates and run the checking script in the code execution container that is already there. The auditors keep the files without application code. Use a tool for live data or actions, and a Skill for procedure.\n\nA. Correct. Claude reads only the chapter a task needs, the script runs in the existing container, and the auditors maintain plain files.\n\nB. Ownership would move to the auditors, along with a service to run, but each call would still return the full method into context.\n\nC. Caching lowers the price of repeated text but does not shorten it. All 70 pages still take context that the client records need.\n\nD. The full method would then sit in each request, including those that need no audit work, so client records have even less space.",
      "sources": [
        "https://platform.claude.com/docs/en/agents-and-tools/agent-skills/overview"
      ]
    },
    {
      "id": "developer-foundations-credfarmer-1-11",
      "scenario": "",
      "domain": 7,
      "stem": "A public sector reporting agent writes SQL against three views, and published reports read the underlying tables live. Its database login can write to every table. A red-team run of 400 injected instructions found no write attempt, and the team wants to ship on that result and a SELECT-only system prompt. The SQL goes straight to a vendor connector whose code the team cannot change, but the team can change the login's grants. What should the tech lead decide?",
      "options": [
        "Hold the release until a check in the connector rejects any statement that is not a single SELECT on the three views, before the statement runs.",
        "Hold the release until the agent's login can read only the three views and nothing else, since the red-team run tested the model, not the login.",
        "Hold the release until a larger red-team run with injection styles from recent incidents also passes, since 400 cases from one set can miss newer attacks.",
        "Ship with an alert on any write by the agent's login and nightly backups, so that an altered record can be found and restored the next morning."
      ],
      "answer": 1,
      "explanation": "Limit the login, not just the model.\n\nThe red-team run measured how the model behaved, and it found no write attempt. It says nothing about the login, which can still write to every table that live reports read. One injection that works would use that access, and model behavior is not a security control. The connector cannot be changed, but the grants can, so the limit belongs in the login: read access to the three views only. Judge a control by what it permits, not by how the model acted in a test.\n\nA. A statement check would be a sound control, but the SQL goes straight to a vendor connector whose code the team cannot change.\n\nB. Correct. The test measured the model's choices, so the fix is a login that can only read the three views, which the team can change through the grants.\n\nC. A larger run gives a better estimate of how often the model declines, but it still leaves a login that can write to every table.\n\nD. Alerts and backups suit records that can be fixed later. Here reports read the tables live, so a bad write is public before the morning restore.",
      "sources": [
        "https://platform.claude.com/docs/en/managed-agents/secure-deployment-risks"
      ]
    },
    {
      "id": "developer-foundations-credfarmer-1-12",
      "scenario": "",
      "domain": 7,
      "stem": "An internet-facing claims assistant runs on a key scoped to the 'Claims' workspace. Finance wants the daily spend of each workspace shown inside the assistant. Test calls from the assistant to the usage and cost endpoints were refused. A pull request adds an Admin API key to the assistant beside its current key. The security standard says that a public-facing process may hold only credentials that serving its users requires. Yesterday's figures are recent enough for finance. What should the reviewer ask for?",
      "options": [
        "Leave the assistant's current key alone, and run a separate scheduled collector with its own administrative credential that stores the figures for it.",
        "Replace both keys with one service account key that is linked to an admin service account and not scoped to a workspace.",
        "Create a key scoped to each workspace, and have the assistant query the usage and cost endpoints with each of them.",
        "Keep both keys in the assistant, but load the Admin API key from a secrets manager, replace it monthly, and give it a short expiration."
      ],
      "answer": 0,
      "explanation": "Spend reporting gets its own service.\n\nThe figures are needed once a day, while an Admin API key held by the assistant could manage the organization at any moment. A separate collector keeps that reach away from the public-facing process, and the assistant reads a stored number that is recent enough. When one task needs wide access and another faces the public, split them into two processes and let only the result cross over.\n\nA. Correct. The assistant keeps only the key its own requests need, the collector alone holds administrative access, and day-old stored figures meet the finance request.\n\nB. One key would work for both jobs, but it carries the admin permissions of its linked account into the public-facing process, which makes the reach of that process wider.\n\nC. These endpoints need an administrative credential. A key scoped to another workspace is refused just as the 'Claims' key was, so finance still has no figures.\n\nD. A secrets manager, monthly replacement and an expiration improve handling, but the running assistant still holds a key that can manage the organization, which serving its users does not require.",
      "sources": [
        "https://platform.claude.com/docs/en/manage-claude/usage-cost-analytics-api",
        "https://platform.claude.com/docs/en/manage-claude/admin-api-keys"
      ]
    },
    {
      "id": "developer-foundations-credfarmer-1-13",
      "scenario": "",
      "domain": 5,
      "stem": "A healthcare analytics vendor's contracts bar the model provider from storing patient data after a response, and they cannot be reopened this year. Its organization uses Legacy ZDR, with no express authorization and no Enterprise Frontier Safeguards. In the eval, where the team requires a score of 90, the top model scores 95, but its documentation says it requires 30-day retention. The next tier is eligible and scores 86 at default effort and 91 at high effort. Production requests contain patient data. Which recommendation should the memo make?",
      "options": [
        "Use the top model, and delete each response from the vendor's own systems once it has been read.",
        "Use the next tier at high effort, and record in the memo that retention terms took the top model out of the choice.",
        "Use the next tier at default effort, and record the missing four points as the price of the retention rule.",
        "Use the top model in its own workspace with 30-day retention turned on, so that other workspaces keep Legacy ZDR."
      ],
      "answer": 1,
      "explanation": "Contract terms remove the top scorer.\n\nThe contracts rule out provider storage of patient data, and the top model needs 30-day retention that this organization has no arrangement to avoid. That removes it, whatever its score. Among the eligible settings, the next tier reaches 91 at high effort, above the required 90, while its default effort does not. Apply the constraint that cannot move first, then find the setting that meets the quality requirement among what is left, and write down why the best scorer was dropped.\n\nA. Deleting the vendor's own copies does not change what the provider must keep for that model, so the contract is still broken.\n\nB. Correct. This choice keeps to the contracts and passes the required score, and the record explains why the highest scorer was left out.\n\nC. This keeps to the contracts but scores 86 against a required 90. The same tier at high effort is also eligible and passes, so the shortfall is not caused by retention.\n\nD. A separate workspace can turn on 30-day retention, but the patient data sent through it would then be stored, which the contracts forbid.",
      "sources": [
        "https://platform.claude.com/docs/en/manage-claude/api-and-data-retention"
      ]
    },
    {
      "id": "developer-foundations-credfarmer-1-14",
      "scenario": "",
      "domain": 6,
      "stem": "A bank's message triage fails three criteria on its scorecard. Replies leave out the case reference number, which the prompt never asks for. Reviewers rate the tone as cold, and the prompt says only to be professional. Time to a complete reply is over target, though the prompt is short, the output is brief, and effort is at its lowest. A faster model passes the same accuracy cases. Which plan addresses all three failures?",
      "options": [
        "Move triage to the faster model, since it passes the accuracy cases, and expect the number and the tone to improve with it.",
        "Revise the prompt for the reference number and the tone, and stream each reply so that the waiting system starts receiving text sooner.",
        "Ask in the prompt for the reference number, describe the warm tone wanted, and tell Claude to keep each reply as short as it can to save time.",
        "Revise the prompt to ask for the reference number and describe the tone, and move triage to the faster model for the time target."
      ],
      "answer": 3,
      "explanation": "Not every failing criterion is a prompt problem.\n\nTwo failures come from gaps in the prompt: it never asks for the reference number and never describes the tone. Those are prompt fixes. The third is speed, and the request is already lean, with brief output and the lowest effort, so more prompt work has little left to cut. The faster model passes the accuracy cases, which makes it the fix for time. Match each failing criterion to the change that controls it.\n\nA. A model change fixes the speed, but the prompt still never asks for the number or describes the tone, so those two failures stay.\n\nB. Streaming improves time to the first text. The target is time to a complete reply, which streaming does not shorten.\n\nC. Asking for shorter replies helps when output length drives the time. The output is already brief, so this adds little and leaves the time over target.\n\nD. Correct. The prompt revision closes the two instruction gaps, and the faster model handles the time that the prompt can no longer reduce.",
      "sources": [
        "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/overview"
      ]
    },
    {
      "id": "developer-foundations-credfarmer-1-15",
      "scenario": "",
      "domain": 5,
      "stem": "An insurer's overnight job summarizes accident reports that are due in two days. Each request has a 2,000-token shared prompt, a 28,000-token report that is sent once, and 3,000 output tokens. Prices per million tokens are $3 for input, $15 for output and $0.30 for cache reads, and batch processing halves them. Input is two thirds of the cost. The team can make one change this month. Which change would cut the cost per report most?",
      "options": [
        "Cache the shared prompt, for a cut of roughly 60% once input is billed as cache reads.",
        "Place a cache breakpoint after the report, for a cut of roughly 60% by the time the second request runs.",
        "Submit the job through batch processing, for a cut of about half on input and output alike.",
        "Ask for summaries half as long, for a cut of about a third from output that costs more per token."
      ],
      "answer": 2,
      "explanation": "Batch reaches all the tokens, caching almost none.\n\nA request costs 9 cents for input and 4.5 cents for output, 13.5 cents in all. Two days leave room for batch, which halves that to 6.75 cents. Caching helps only tokens that repeat, and just 2,000 do. Reading them from cache saves about 0.5 cents, or 4%. The size of a cost line is not the size of the saving. Multiply each lever by the tokens it can reach before choosing.\n\nA. Input is two thirds of the cost, but only 2,000 of 30,000 input tokens repeat. The saving is about 4%, far below the claim.\n\nB. Each report is sent once, so the entry that ends after it is written at a premium and no later request reads it.\n\nC. Correct. The due date allows a batch, and its discount applies to the one-time report and the output as well as to the shared prompt.\n\nD. Output is a third of the cost, so halving it saves about a sixth. That is well below what batch takes off.",
      "sources": [
        "https://platform.claude.com/docs/en/about-claude/models/optimizing-for-cost-and-intelligence",
        "https://platform.claude.com/docs/en/build-with-claude/prompt-caching"
      ]
    },
    {
      "id": "developer-foundations-credfarmer-1-16",
      "scenario": "",
      "domain": 1,
      "stem": "In a brokerage agent, each trade-booking call waits for two PreToolUse callbacks that run at the same time. One checks the trade against client limits and must be able to stop the call, which takes 0.3 seconds. The other copies the request to analytics, which takes 1.8 seconds and affects nothing else. A pull request makes both callbacks return async output, and load tests are faster. What should the reviewer ask for?",
      "options": [
        "Synchronous output for both callbacks, since a callback on a trade-booking call should finish before the call goes ahead.",
        "Async output for both callbacks, with the client limits added to the system prompt so that Claude stays within them.",
        "Async output for the analytics copy alone, with the limit check made synchronous again at a cost of 0.3 seconds per call.",
        "Async output for both callbacks, with the limit check returning a deny as soon as its lookup finishes."
      ],
      "answer": 2,
      "explanation": "Only side effects can be async.\n\nAsync output tells the agent to continue at once, so it can no longer block, change or add to the call. That suits the analytics copy, which affects nothing, and removes most of the wait. The limit check must be able to stop the trade, so the call has to wait for it, and 0.3 seconds is the price of enforcement. Faster load tests show the time saved, not whether the limit still holds. Split callbacks by whether they need to influence the call.\n\nA. The limit check would hold, but the call would wait 1.8 seconds for a copy that influences nothing, which buys no protection.\n\nB. A check that must be able to stop a call would become a request that the model might not follow.\n\nC. Correct. The analytics copy has no say in the call, so it can run behind it. The limit check must finish before the call to be able to stop it.\n\nD. Async output cannot block. By the time the limit check has a result, the agent has already moved on with the trade.",
      "sources": [
        "https://code.claude.com/docs/en/agent-sdk/hooks"
      ]
    },
    {
      "id": "developer-foundations-credfarmer-1-17",
      "scenario": "",
      "domain": 6,
      "stem": "A developer keeps one Claude Code session open all day. The tasks, in order, are to build a report export, write tests for that export from the choices made while building it, fix a flaw those tests reveal, and then reword a password reset email in another module. The window is about 30% full by the last task. Last week, with the same order in one session, Claude gave the email the export's file naming and tone. Where should the developer run /clear?",
      "options": [
        "Once, right after the export is built, so that the tests, the fix and the email all start without the export's history.",
        "Nowhere today, since most of the window is free at the email task and automatic compaction handles any later growth.",
        "Once, just before the email task, so that the export, its tests and the fix share one history while the email task starts clean.",
        "After every task, so that each of the four starts from a clean context with nothing carried over from the work before it."
      ],
      "answer": 2,
      "explanation": "Clear where the history stops helping.\n\nThe first three tasks build on each other: the tests use choices made while building the export, and the fix follows from the tests. The email is unrelated, and last week the export's history leaked into it even though the window was far from full. One /clear before the email keeps the shared history where it helps and removes it where it hurts. Decide where to clear by whether the next task uses the history, not by how full the window is.\n\nA. The tests are written from the choices made while building the export, so clearing here removes the history they depend on.\n\nB. The free space is not the issue, since last week the export history shaped the email even with most of the window free.\n\nC. Correct. The first three tasks share history they need, and the unrelated email starts clean so the export work cannot shape it.\n\nD. The tests and the fix depend on choices made in the earlier tasks, so clearing between them throws away what they need.",
      "sources": [
        "https://code.claude.com/docs/en/best-practices"
      ]
    },
    {
      "id": "developer-foundations-credfarmer-1-18",
      "scenario": "",
      "domain": 2,
      "stem": "An online retailer's nightly pipeline copies each batch result that did not succeed, unchanged, into the next night's batch. Nine nights of logs show three groups. The first is expired results, the second is errored results of type api_error, and the third is errored results of type invalid_request_error. Nearly all requests in the first two groups succeed the next night. The third group fails each time and now fills much of the batch. Every product must get its description in the end. How should the pipeline treat the groups?",
      "options": [
        "Resubmit the first and second groups unchanged, and hold the third group until a developer has corrected its request bodies.",
        "Resubmit the first group unchanged, and hold the second and third groups until a developer has corrected their request bodies.",
        "Resubmit the second group unchanged, and hold the first and third groups until a developer has corrected their request bodies.",
        "Resubmit the three groups unchanged in a separate smaller batch each night, and remove a request after its third failed night."
      ],
      "answer": 0,
      "explanation": "Fix invalid requests before sending again.\n\nThe logs separate failures that pass on a second night from failures that cannot. An expired request was never sent to the model and an api_error is a server-side fault, so both can go again as they are. An invalid request is rejected for its body and will be rejected again until the body is fixed. Sort failed batch results by result type and by error type before deciding what to resend.\n\nA. Correct. The two groups that recover go again as they are, and the third waits for the change to its bodies that it needs.\n\nB. The api_error group has nothing to correct. It is a server-side fault and nearly all of it succeeds the next night, so holding it only delays the work.\n\nC. The expired group was never sent to the model, so its bodies have shown no fault. Nearly all of it succeeds when sent again.\n\nD. A smaller batch does not change a rejected body. The third group would fail three times and then be dropped, so those products would have no description.",
      "sources": [
        "https://platform.claude.com/docs/en/build-with-claude/batch-processing"
      ]
    },
    {
      "id": "developer-foundations-credfarmer-1-19",
      "scenario": "",
      "domain": 2,
      "stem": "Forty repositories call one reusable Claude workflow. It reads an organization secret holding a token that a staff engineer created with claude setup-token, and she leaves next month. The security team wants no Claude credential kept in GitHub secrets at all, rotated or not. The organization calls the Claude API directly through its Console organization and has no cloud provider account. Which authentication should the workflow use?",
      "options": [
        "Workload identity federation, where a Console federation rule lets each run trade its GitHub OIDC token for Claude API access as a service account.",
        "A Claude Console API key in a GitHub environment that needs a reviewer's approval, so that only approved workflow runs can read the key.",
        "OIDC federation to a cloud provider such as Amazon Bedrock, so that each run gets short-lived cloud credentials and reaches Claude through that account.",
        "A Claude Console API key in the organization secret, replaced each month by a scheduled job, so that a leaked key stops working within weeks."
      ],
      "answer": 0,
      "explanation": "Federation removes stored and personal credentials.\n\nThe setup-token token is tied to the subscription of the engineer who made it, so it breaks when she leaves. A Console API key removes that tie but is still a credential kept in GitHub secrets, which security ruled out however it is rotated or guarded. Federation to a cloud provider also stores nothing, but the team has no such account. Workload identity federation trades each run's GitHub OIDC token for Claude API access through a Console service account, so nothing is stored and no person owns it.\n\nA. Correct. No credential is kept in GitHub and no person's subscription is involved. Each run trades its short-lived GitHub OIDC token for access through the service account.\n\nB. An approval gate limits which runs can read the key, but the key is still kept in GitHub secrets, which the security team ruled out.\n\nC. Cloud provider federation would also store nothing, but the organization calls the Claude API directly and has no cloud provider account to federate with.\n\nD. Rotation shortens how long a leaked key works, but a Console API key still sits in GitHub secrets, which the security team ruled out, rotated or not.",
      "sources": [
        "https://code.claude.com/docs/en/github-actions",
        "https://platform.claude.com/docs/en/manage-claude/wif-providers/github-actions"
      ]
    },
    {
      "id": "developer-foundations-credfarmer-1-20",
      "scenario": "",
      "domain": 1,
      "stem": "At a customs broker, five subagents each build a 300-row tariff table. They paste the tables into their replies, and the lead agent retypes them into the final workbook, which must hold every row. Each subagent's own table is correct, but about 2% of figures are changed or dropped whenever an agent retypes a table, even the first one. The lead's context is nearly full by the fourth table, and it needs only the totals for the cover note. Which change fixes both problems?",
      "options": [
        "Have a separate merge subagent collect the five tables and retype them into the workbook, then return only the totals to the lead.",
        "Have each subagent return its rows with a checksum, and have the lead check each table against it before it adds the rows to the workbook.",
        "Have each subagent save its rows to a file and return the file path with its totals, then build the workbook from the five saved files.",
        "Have each subagent return only its totals, and have the lead build both the workbook and the cover note from those five sets of totals."
      ],
      "answer": 2,
      "explanation": "Large results should not pass through the lead.\n\nThe subagents' tables are right, and errors appear whenever an agent retypes rows, even before any context fills. The tables also crowd the lead's context, while the lead needs only the totals. Saving each table as a file and passing back a path with the totals keeps the rows out of the lead conversation. The workbook can then be assembled directly from the saved data. Let subagents store large structured output outside the conversation and return lightweight references.\n\nA. This moves the load off the lead, but errors appear whenever an agent retypes rows, so the merge subagent's workbook still has changed figures.\n\nB. A checksum catches copy slips, but every table still passes through a lead whose context is nearly full, and each failed check adds a redo.\n\nC. Correct. The rows go from the subagent to a file and then to the workbook untouched, and the lead holds only the totals it needs.\n\nD. Totals are enough for the cover note, but the workbook must hold every row, so returning only totals loses the data it needs.",
      "sources": [
        "https://www.anthropic.com/engineering/multi-agent-research-system"
      ]
    },
    {
      "id": "developer-foundations-credfarmer-1-21",
      "scenario": "",
      "domain": 3,
      "stem": "An internal tools team at a public broadcaster keeps a plugin in a git-hosted marketplace. Its plugin.json has said version 1.2.0 since spring, and the team merges changes several times a week. Users who run the update command are told they already have the latest version and still run the spring copy. The marketplace entry sets no version. The team wants each merge to reach users who update, with no release step. What should they change?",
      "options": [
        "Remove the version field from plugin.json and keep it out of the marketplace entry, so each commit identifies the version.",
        "Add a version to the marketplace entry and raise it with each merge, so the catalog shows users a newer release than the one they hold.",
        "Ask users to turn on auto-update for the marketplace, so new merges are fetched in the background after each session starts.",
        "Tag each merge in git using the plugin's name and version convention, so update checks find a newer release to fetch."
      ],
      "answer": 0,
      "explanation": "Omit the version to track commits.\n\nUsers get a new copy only when the computed version changes, and that value comes from plugin.json first. The string has not changed since spring, so every update finds nothing new. Leaving the version out of both plugin.json and the marketplace entry makes the commit identify each version, so every merge reaches users who update. It also needs no release step. Choose between bumping a version on each release and omitting it, and never leave a pinned string unchanged.\n\nA. Correct. With no version in either place the commit identifies each version, so every merge reaches users who update, with no release step.\n\nB. The plugin.json value is used first, so an entry version is ignored while 1.2.0 stays there, and raising it each merge is a release step.\n\nC. Auto-update compares the same computed version, which is still 1.2.0, so it finds nothing new to fetch.\n\nD. Those tags are what dependency version ranges resolve against. They do not change the version that update checks compare.",
      "sources": [
        "https://code.claude.com/docs/en/plugins/host-marketplace"
      ]
    },
    {
      "id": "developer-foundations-credfarmer-1-22",
      "scenario": "",
      "domain": 2,
      "stem": "A voice assistant streams answers and keeps its reasoning private. Users notice a long wait before the first spoken word, and traces show summarized thinking text streaming for most of that wait. A product engineer proposes setting the thinking display to omitted. Finance expects thinking to cost nothing then and has taken the thinking tokens out of its forecast. In an eval, less thinking made answers worse, and quality must not drop. How should the team lead handle the request?",
      "options": [
        "Set the display to omitted, and have finance forecast output from the tokens that the app still receives.",
        "Set a lower effort level, and have finance put the thinking tokens back at the count measured at that level.",
        "Set the display to omitted, and have finance put the thinking tokens back in its forecast at their full count.",
        "Turn thinking off for spoken answers, and have finance leave the thinking tokens out of its forecast as they are."
      ],
      "answer": 2,
      "explanation": "Omitting thinking text saves time, not money.\n\nThe display value controls what is returned, not how much Claude thinks. With omitted, the server skips streaming the thinking text, so the first answer text starts sooner and reasoning is unaffected. The thinking tokens are still generated and charged in full, so the forecast is wrong. Accept a change for the effect it has, and correct the claim it does not support before people plan on it.\n\nA. Charges cover the full thinking tokens that Claude generates, whether or not their text is returned to the app. This forecast would be too low.\n\nB. Lower effort suits a team that can trade some depth for speed and cost. It makes Claude think less, and the eval shows that answers get worse.\n\nC. Correct. The change shortens the wait without affecting reasoning, and the forecast needs the thinking tokens because they are still charged in full.\n\nD. This would make the forecast true and end the wait. It also removes the thinking that answer quality depends on in the eval.",
      "sources": [
        "https://platform.claude.com/docs/en/build-with-claude/thinking"
      ]
    },
    {
      "id": "developer-foundations-credfarmer-1-23",
      "scenario": "",
      "domain": 2,
      "stem": "A product engineer at an education company compares transcripts of one tutoring prompt. In the Claude web app, with memory and web search off, the tone is neutral and facts about current Claude models are right. The shipped app sends the same text to the Messages API. Its request holds only the model ID, the output limit and that user message. Its tone is uneven and its model facts are out of date. Both sides used one model. Which explanation best fits?",
      "options": [
        "Claude in the web app was a newer version than the one named in the API request, so it knew more recent facts.",
        "Claude in the web app read search results that the app fetched, and the API request offers no tool to fetch them.",
        "Claude in the web app read a memory of past chats with the engineer, and the API request starts with no such memory.",
        "Claude in the web app read a system prompt that the app adds, and the API request holds no text of that kind."
      ],
      "answer": 3,
      "explanation": "The app's prompt stays in the app.\n\nThe only difference left is what each surface sends with the text. The Claude web app starts every conversation with a system prompt that carries current facts and guidance on tone. The Messages API sends only what the application puts in the request, and this request has no system field. The team should write the tone rules and the facts it needs into its own system prompt and test that prompt through the API. Results from the web app do not show how the API request will behave.\n\nA. Both sides used one model, so a difference in version cannot account for the tone or the facts.\n\nB. Web search was off in the web app test, so no search results could supply the facts.\n\nC. Memory was off in the web app test, so past chats could not supply the tone or the facts.\n\nD. Correct. The web app sends a system prompt with facts and behavior guidance, and this API request sends no such text.",
      "sources": [
        "https://platform.claude.com/docs/en/release-notes/system-prompts/overview"
      ]
    },
    {
      "id": "developer-foundations-credfarmer-1-24",
      "scenario": "",
      "domain": 6,
      "stem": "A Claude Code session for accounting software opens with a carefully worded agreement on tax rounding that later work must follow to the letter. At a later prompt the developer turned to a build failure, and everything since then belongs to that detour. The failure is fixed. The detour fills most of the context, and replies now cite build logs where rounding rules apply. The fixed files must stay, and later modules need the cause in outline. Which step should the developer take before continuing?",
      "options": [
        "Run /compact with a note to focus on the rounding agreement and to keep the cause of the failure.",
        "Open the rewind menu, pick the prompt that started the build failure work, and choose Summarize from here.",
        "Open the rewind menu, pick the prompt that began the build failure work, and choose Restore conversation.",
        "Open the rewind menu, pick the prompt that started the build failure work, and choose Summarize up to here."
      ],
      "answer": 1,
      "explanation": "Compress the detour, not the agreement.\n\nThe noise is everything from one prompt to the present, and the text that must stay exact comes before that prompt. Summarizing from that prompt compresses the detour, keeps the cause in the summary, leaves earlier messages as they were written, and does not change files. When only one part of a session is noise, choose the action whose range covers that part and nothing else.\n\nA. Compacting the whole session also rewrites the agreement, and later work needs its exact wording.\n\nB. Correct. This compresses only the part after the chosen prompt, so the agreement stays as written, the cause is kept in outline, and files are untouched.\n\nC. This removes the detour from the conversation with no summary, so later modules lose the cause that was found.\n\nD. This compresses what comes before the chosen prompt, so the agreement is rewritten and the build logs stay in full.",
      "sources": [
        "https://code.claude.com/docs/en/checkpointing"
      ]
    },
    {
      "id": "developer-foundations-credfarmer-1-25",
      "scenario": "",
      "domain": 2,
      "stem": "A migration assistant calls apply_patch with a long diff. Some runs end with stop_reason max_tokens, and the last content block is a tool_use block whose input stops partway through the diff. The handler runs the tool on whatever input it received, and half-applied patches have reached staging. Shorter diffs always work. What should the handler do when this happens?",
      "options": [
        "Run apply_patch and return any failure to Claude as an is_error tool result, so the model can see the problem and correct the patch.",
        "Skip running apply_patch, and send the request again with a higher max_tokens so that the full tool call is generated.",
        "Send a user message asking Claude to continue the diff from the last character, then join both parts before running apply_patch.",
        "Close the open JSON string in the client, parse the input, and run apply_patch on the part of the diff that did arrive."
      ],
      "answer": 1,
      "explanation": "Never run a tool call cut off by max_tokens.\n\nThe stop reason and the last block together show the output limit cut the tool call short, which fits the fact that short diffs work. The docs say an incomplete tool use block needs a retry with a higher max_tokens to get the full call. The handler must check for this before it runs the tool. Before executing any tool_use, check that the response did not stop at the output limit.\n\nA. Running the tool on a cut-off diff is how half patches reached staging. Reporting the error afterward does not undo the partial change.\n\nB. Correct. A tool_use cut off by the output limit is incomplete, so the handler should not act on it and should retry with a higher max_tokens.\n\nC. An unfinished tool call has to be generated again in full, and a user message after a tool_use with no result is not a valid continuation.\n\nD. Valid JSON is not a complete diff. The parsed input still lacks the rest of the patch, so the change applied would be partial.",
      "sources": [
        "https://platform.claude.com/docs/en/build-with-claude/handling-stop-reasons"
      ]
    },
    {
      "id": "developer-foundations-credfarmer-1-26",
      "scenario": "",
      "domain": 2,
      "stem": "A payroll team must keep individual salary rows on its own servers and may send out department totals only. A proposed design lets Claude write code in the code execution container that calls the team's salary query tool, so the rows are summed before Claude reads them. The design review note says the rule is met because the rows never enter Claude's context window. Which decision should the security reviewer make?",
      "options": [
        "Add a system prompt rule that Claude's code must print department totals only, so no single row appears in what Claude reads.",
        "Approve the design as written, since the code sums the rows in the container and only the totals enter Claude's context window.",
        "Restrict the salary tool's allowed callers to code execution only, so that Claude cannot call it directly and read salary rows.",
        "Move the summing into the team's own tool handler, so that the salary tool returns department totals and rows stay on its servers."
      ],
      "answer": 3,
      "explanation": "Out of context is not out of the container.\n\nWith programmatic tool calling, the team returns each tool result to the API and the code in the code execution container keeps running with it. The rows stay out of Claude's context window, but they still leave the team's servers and reach a container that Anthropic runs. The rule is about where rows go, not what Claude reads. Summing inside the team's own tool handler means only department totals ever leave. Keeping data out of the context window is a token saving, not a data boundary.\n\nA. A prompt rule limits what the code prints for Claude to read, but the full rows have already been sent to the container as tool results.\n\nB. Every tool result is sent back to the container that runs the code, so rows still leave the team's servers even if Claude never reads them.\n\nC. The allowed callers field guides how Claude calls a tool, and in any case the rows would still go to the container when code calls the tool.\n\nD. Correct. The tool handler runs on the team's servers, so returning only totals from it keeps every salary row inside the company.",
      "sources": [
        "https://platform.claude.com/docs/en/agents-and-tools/tool-use/programmatic-tool-calling"
      ]
    },
    {
      "id": "developer-foundations-credfarmer-1-27",
      "scenario": "",
      "domain": 6,
      "stem": "A procurement service streams a JSON array of supplier risk notes and inserts each note into the vendor file when its closing brace arrives. Twice this month a stream ended with stop_reason refusal after several notes. Those vendor files now hold a few notes and look finished. Each inserted note is valid on its own. The business rule says that at any moment a reader must see a vendor file either complete or untouched. How should the consumer handle the notes?",
      "options": [
        "Hold the parsed notes in memory, and write them to the vendor file in one transaction when the stream ends with end_turn.",
        "Hold the parsed notes in memory, and write those that arrived to the vendor file with the stop reason when the stream closes.",
        "Write each note to the vendor file under the ID of its reply, and delete the notes with that ID after a refusal.",
        "Write each note to the vendor file as it arrives, and have a fallback model supply the missing notes after a refusal."
      ],
      "answer": 0,
      "explanation": "Commit only after a normal end.\n\nA refusal can arrive in the middle of a stream, after records that look complete. Partial output from a declined reply is incomplete and should be discarded. Only the end of the stream shows whether the array is whole, so any insert before that point can break the rule that a file is complete or untouched. Parsing can still start early, but the write waits. Separate reading a stream from committing its results when the result has value only as a whole.\n\nA. Correct. No reader sees a note until the stop reason shows that the whole array arrived, and a declined stream leaves the file untouched.\n\nB. This suits a rule that accepts partial notes with a label. After a refusal the file would be changed and incomplete, which the rule forbids.\n\nC. Deleting later suits readers who can wait for a cleanup. Until the refusal arrives, readers would see a file that is partly written.\n\nD. A fallback suits a file that only has to be complete in the end. Readers would see a partly written file while the rest is on its way.",
      "sources": [
        "https://platform.claude.com/docs/en/build-with-claude/refusals-and-fallback"
      ]
    },
    {
      "id": "developer-foundations-credfarmer-1-28",
      "scenario": "",
      "domain": 6,
      "stem": "A bridge inspection summarizer has one example in its prompt. It lists three defects and ends with a repair order. It was added because written rules alone did not fix section order and tone. Real reports range from zero to nine defects, and about half raise no repair. Outputs now list three defects for nearly every report and add a repair order where none was raised. The instruction already says to list each defect and to skip an unraised repair order. Which revision most directly fixes this?",
      "options": [
        "Remove the example and expand the written rules for section order and tone, since the instruction already covers the defect count and the repair order.",
        "Rewrite the single example to list two defects and no repair order, since that shape is closer to the typical report in the regression set.",
        "Replace the single example with a few short ones from real reports that differ in defect count and in whether a repair order appears.",
        "Keep the example, and add a note under it saying that its three defects and its repair order are only illustrations of the format."
      ],
      "answer": 2,
      "explanation": "One example teaches its own shape.\n\nThe written instruction is already right, yet outputs copy the one example's count and its repair order. With a single example, Claude cannot tell which features are the point and which are accidents of that sample. A few real examples that vary in defect count and in whether a repair order appears show what changes and what stays, and they keep the section order and tone the example was added for. When outputs share a shape the instruction does not ask for, look at what the examples have in common.\n\nA. Rules alone suit a format that words can pin down. Here written rules already failed to fix section order and tone, so removing the example brings that failure back.\n\nB. One example still teaches one shape. Reports range from zero to nine defects, so outputs would copy two defects and no repair order instead.\n\nC. Correct. Examples that differ in exactly the features being copied remove the false pattern and keep the section order and tone the example fixed.\n\nD. The instruction already says the count and the repair order depend on the report. A note repeats that in words while the only pattern shown still has three defects.",
      "sources": [
        "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices"
      ]
    },
    {
      "id": "developer-foundations-credfarmer-1-29",
      "scenario": "",
      "domain": 8,
      "stem": "A property manager's assistant has an update_lease tool that takes row, the position of a lease in the list last shown, and new_rent. Each call passes validation. Traces show that when Claude filters the list before it updates, the same row number points at another lease. Colleagues also add leases during the day, which shifts the rows. The list tool already returns a permanent code for each lease. Which change to update_lease most directly prevents updates to the wrong lease?",
      "options": [
        "Add a warning to the description, asking Claude to list the leases again and to recount the row before it sends an update.",
        "Replace row with a required lease_code argument, which Claude copies from what the list tool returned.",
        "Return the permanent code and the new rent after each update, so that Claude can compare them with what the user asked for.",
        "Turn on strict mode with row as a required integer, so that a call with a missing or malformed position cannot be made."
      ],
      "answer": 1,
      "explanation": "Name the record, not its place.\n\nThe calls are valid, yet the same number means a different lease after a filter or an insertion. The argument depends on state that moves between reading and writing. A permanent code names the lease itself, so no reordering can change its meaning, and the list tool already supplies it. When a well-formed argument can quietly change meaning, change the argument so that the mistake is no longer possible.\n\nA. A recount still sends a position. Colleagues can add a lease between the new list and the update, and the fix depends on Claude recounting correctly.\n\nB. Correct. The code identifies the lease itself, so a filter or a newly added lease cannot make the same argument point somewhere else.\n\nC. The comparison comes after the update has run. It can reveal a wrong lease, but the rent on that lease has already changed.\n\nD. The row numbers are already valid integers and each call passes validation, so strict mode has nothing to reject here.",
      "sources": [
        "https://www.anthropic.com/engineering/building-effective-agents"
      ]
    },
    {
      "id": "developer-foundations-credfarmer-1-30",
      "scenario": "",
      "domain": 1,
      "stem": "A benefits office must show that every eligibility decision ran the same five approved checks in the same order. The rule allows no exceptions, and a decision takes effect at once. In a pilot, a Claude agent resolved more of the unusual cases but reordered or skipped a check in a few runs. A coded workflow kept the order every time and stopped on the unusual cases. Caseworkers have time to run the checks on those by hand. Which design should the backend developer build?",
      "options": [
        "Build the agent with the five checks and their order in its system prompt, and test it until the pilot errors stop.",
        "Build the workflow, and hand each unusual case to the agent for the decision, with its reasons saved.",
        "Build the agent, log each of its runs, and have a caseworker reopen any decision whose log shows a skipped check.",
        "Build the workflow, and pass the cases it cannot finish to the caseworkers to decide."
      ],
      "answer": 3,
      "explanation": "A binding order of steps calls for code.\n\nThe order of the checks is fixed by a rule with no exceptions, so it has to be held by code. The pilot shows the workflow does that and the agent does not. The price is that unusual cases stop, and the caseworkers can take them. A higher resolution rate does not make up for breaking a binding rule, so compare designs on the hard constraint first.\n\nA. The agent would still direct its own steps. A prompt makes the approved order likely, and a clean test run does not show that a later run will keep it.\n\nB. The unusual cases are decided under the same rule. Giving them to the agent puts those decisions back where checks were reordered or skipped.\n\nC. The log finds a skipped check only after the decision has taken effect. The rule allows no such decision, so finding it later does not meet the rule.\n\nD. Correct. Code holds the order for the cases it can finish, and people run the same checks on the rest, so the rule holds for all decisions.",
      "sources": [
        "https://academy.claude.com/courses/building-with-the-claude-api/workflows-vs-agents"
      ]
    },
    {
      "id": "developer-foundations-credfarmer-1-31",
      "scenario": "",
      "domain": 5,
      "stem": "A payments release engineer has a new tier and effort setting that beats the current one on the offline suite for quality, cost and latency, by margins well outside run-to-run noise. The suite was built from logs three months old, and a new customer segment has joined since. The service acts on replies at once, and those actions cannot be undone. The team wants to switch all traffic tonight. What should happen next?",
      "options": [
        "Switch all traffic tonight behind a fast rollback switch, since the new setting won on all three measures, and keep the suite running for regressions.",
        "Rerun the offline suite with more trials per case to tighten the margins, then switch all traffic once the lead holds and keep the suite.",
        "Send a tenth of live users to the new setting for real and watch their outcomes for a week, then widen the rollout and keep the suite.",
        "Run the new setting in shadow on part of the live traffic and compare its decisions, then cut over and keep the suite running for regressions."
      ],
      "answer": 3,
      "explanation": "Check live traffic safely before switching.\n\nThe suite predates a new customer segment, so its win does not cover all of today's traffic. Because the service acts at once and cannot undo actions, any live step that serves real users risks harm before a comparison exists. Running in shadow sees live inputs without acting on them, and keeping the suite after cutover catches later drift. The idea to take away: an offline win on old data earns a shadow run, not a switch.\n\nA. A rollback switch suits a service whose mistakes can be reversed. Here actions taken before the rollback stay done, and the suite never saw the new segment.\n\nB. The margins are already well outside the noise. More trials on the same old cases cannot show how the new segment behaves.\n\nC. A canary is a fine step for services that can undo mistakes. Here those users get actions that cannot be undone before any live comparison exists.\n\nD. Correct. Shadow traffic tests the new setting on today's inputs, including the new segment, without acting on any reply, and the suite keeps running.",
      "sources": [
        "https://platform.claude.com/docs/en/about-claude/models/optimizing-for-cost-and-intelligence"
      ]
    },
    {
      "id": "developer-foundations-credfarmer-1-32",
      "scenario": "",
      "domain": 1,
      "stem": "A marketing tool added a second Claude call that scores each slogan and sends it back for revision, up to four rounds. Logs show the scorer giving different verdicts on the same slogan. In blind ratings, editors prefer the first and last versions equally often. When editors write the notes themselves, Claude's revisions are rated no better either. Cost per slogan has tripled. Which change does this evidence support?",
      "options": [
        "Run three scoring calls on each slogan, and send it back only when at least two of them agree.",
        "Raise the limit on rounds, and stop when the score has not risen between two versions.",
        "Move the scoring call to a stronger model, so that its verdicts become steady and its notes more useful.",
        "Remove the scoring and revision rounds, and give editors the first drafts to choose from."
      ],
      "answer": 3,
      "explanation": "Drop a loop that shows no measured gain.\n\nA generate and evaluate loop is worth its cost when clear feedback makes the output better and the model can give that feedback. Here both signs are missing. The scorer does not agree with itself, and even notes written by editors did not lead to better slogans. The final versions are no better, and the cost is three times higher. Keep added steps only while a measurement shows that they improve the result.\n\nA. A majority vote could steady the verdicts, but the revisions they trigger still bring no version that editors prefer, and each slogan would cost more.\n\nB. More rounds repeat a step with no measured benefit. The stopping test also relies on a score that changes for the same slogan.\n\nC. Better notes are not the gap. Editors already gave the best notes available, and the revisions that followed were rated no better.\n\nD. Correct. Neither sign that justifies the loop is present, so the first draft gives the same result at a third of the cost.",
      "sources": [
        "https://www.anthropic.com/engineering/building-effective-agents"
      ]
    },
    {
      "id": "developer-foundations-credfarmer-1-33",
      "scenario": "",
      "domain": 8,
      "stem": "A parts distributor's server exposes live stock as resources addressed by part number. In its chat host, staff attach resources by hand from a picker, and Claude has no means of reading one itself. Staff name a part partway through a chat, and Claude says it has no stock data. The server log shows resource lists and templates being requested, and no reads. Staff want an answer without opening or choosing anything first. Which change to the server achieves that?",
      "options": [
        "Add a tool that takes a part number and returns the current stock for it.",
        "Give each stock resource a fuller description that says when Claude should read it.",
        "Shorten the freshness time on the stock resources, so that a chat picks up the current figure.",
        "Add a server prompt that tells Claude to read the stock resource before it answers."
      ],
      "answer": 0,
      "explanation": "Let the model call what it must fetch.\n\nThe log shows that no stock resource is ever read. In this host a person has to attach a resource, and Claude cannot read one. The part number appears only in the conversation, so Claude needs something it can call with that number at that moment, and that is a tool. A resource is passive data that the application chooses to include. When the model has to fetch data during a chat, give it a tool.\n\nA. Correct. Claude can call the tool with the part number from the chat, with no step by staff.\n\nB. In this host only staff can attach a resource. A better description does not give Claude any way to read it.\n\nC. Freshness matters only after a resource has been read. The log shows no reads at all, so old data is not the fault.\n\nD. A person has to choose a prompt, which staff do not want, and Claude would still have nothing that reads the resource.",
      "sources": [
        "https://modelcontextprotocol.io/docs/2026-07-28/learn/server-concepts"
      ]
    },
    {
      "id": "developer-foundations-credfarmer-1-34",
      "scenario": "",
      "domain": 6,
      "stem": "A career-coaching agent on the Messages API holds sessions of 200 turns or more. Tool-result clearing is on, and early applied_edits entries show it removing most fetched job pages. For the last 80 turns no edit has been applied, yet input size has doubled. A token breakdown shows 7% tool results and 86% user messages and Claude's own replies. Recall of goals set early is falling, and no later step needs the exact wording of older turns. Which change most directly addresses the growth?",
      "options": [
        "Lower the clearing trigger and reduce keep, so that old fetched job pages are cleared sooner and fewer recent results stay in the window.",
        "Move the job-page fetches into programmatic tool calling, so that a script filters each page before any result reaches Claude's context.",
        "Enable compaction alongside tool-result clearing, so that the conversation history is summarized whenever input nears a set threshold.",
        "Turn on clearing of tool inputs as well as results, so that the arguments of old fetch calls are dropped along with their payloads."
      ],
      "answer": 2,
      "explanation": "Clearing cannot shrink dialogue and reasoning.\n\nClearing has done its job: no edit has been applied for 80 turns, and tool results are only 7% of the context. What keeps growing is the conversation itself, the user messages and Claude's replies. Clearing only replaces tool_result content and leaves dialogue untouched, while compaction summarizes the whole history. Since no later step needs the old turns word for word, a summary is acceptable. Read the token breakdown first, then pick the technique that acts on the part that is growing.\n\nA. Tuning clearing only acts on tool results, which are 7% of the context, so the 86% that is dialogue keeps growing.\n\nB. Filtering results in code helps when large tool results dominate, but here tool results are a small and stable share of the context.\n\nC. Correct. The growth is dialogue and reasoning that cannot be re-fetched, and compaction is the technique that summarizes that part of the history.\n\nD. Clearing inputs removes a little more from the small tool share and still leaves the user messages and replies as they are.",
      "sources": [
        "https://platform.claude.com/cookbook/tool-use-context-engineering-context-engineering-tools"
      ]
    },
    {
      "id": "developer-foundations-credfarmer-1-35",
      "scenario": "",
      "domain": 8,
      "stem": "An airport host application keeps a runway notice panel open all shift. It reads each notice resource once and opens a listen stream for resourcesListChanged only. The server declares listChanged only and sends that message when a notice is added or removed. When an existing notice's text is edited, nothing arrives and the panel keeps the old text. Other systems link to each notice by its URI. Edits must show within seconds. What change most directly fixes this?",
      "options": [
        "Publish each edited notice under a new URI and drop the old one, so that the list changes and the host reads the fresh text.",
        "Declare subscribe on the server, have the host listen for updates on each notice URI, and send a resource updated message on every edit.",
        "Have the host read every notice again whenever a list-changed message arrives, so that the panel picks up new text along with new notices.",
        "Return a ttlMs of zero on each notice read result, so that the host treats its stored copy as stale and reads the notice again."
      ],
      "answer": 1,
      "explanation": "Watch the resource, not the list.\n\nA list-changed message says the set of resources changed. Here the set stays the same and only the text of a notice changes, so no message arrives and the host has no reason to read again. Resource subscriptions cover this case. The server declares subscribe, the client listens on the URIs it cares about, and the server sends a resource updated message when a watched resource changes. The host then reads that notice again. Use list changes for additions and removals, and subscriptions for content edits.\n\nA. Other systems link to each notice by its URI, so changing the URI on every edit breaks those links to fix the panel.\n\nB. Correct. The server tells the host which notice changed, the host reads it again within seconds, and the URIs that other systems link to stay the same.\n\nC. Edits do not change the list, so no list-changed message arrives after an edit. Rereading on that message only helps when notices are added or removed.\n\nD. A freshness hint is checked only when the host next needs the data, and this panel reads each notice once. Nothing tells it to read again.",
      "sources": [
        "https://modelcontextprotocol.io/specification/2026-07-28/server/resources"
      ]
    },
    {
      "id": "developer-foundations-credfarmer-1-36",
      "scenario": "",
      "domain": 2,
      "stem": "A consultancy's workflow runs a few smoke cases on each pull request, and its check turns red when the score is under an agreed line. A pull request reworded the refund section of a billing prompt. Several refund cases failed, the run scored under the line, the check showed red, and a comment listed the failing cases. A developer in a hurry merged it an hour later. Repeat runs gave the same score, and the owner finds the cases and the line right. What should the owner change first?",
      "options": [
        "Mark the smoke eval as a required check on the target branch, so that a pull request waits for a passing score.",
        "Run each smoke case several times and average the scores, so that one unusual answer cannot move a pull request across the line.",
        "End the workflow with a failing exit code when the score is under the line, so that the pull request shows a red check.",
        "Add more refund cases to the smoke set, so that a reworded section is scored on the answers it can affect."
      ],
      "answer": 0,
      "explanation": "A failed check does not block by itself.\n\nThe eval did its work: the refund cases failed, the score fell under the line and the check turned red an hour before the merge. Nothing on the branch stopped a merge with a red check. A branch protection rule that makes this eval a required check turns the failed run into a block. A workflow file can report a result, and the rule on the branch decides whether that result is needed to merge.\n\nA. Correct. The check was red before the merge, and the missing part is a rule on the branch that refuses a merge until the check passes.\n\nB. Averaging helps when scores move from run to run. Repeat runs gave the same score here, so noise did not lead to this merge.\n\nC. This would help if a low score were reported without failing the run. Here the check already showed red an hour before the merge.\n\nD. Extra cases help when a change slips through unscored. The existing cases caught this change, and the pull request could still be merged.",
      "sources": [
        "https://academy.claude.com/courses/introduction-to-evals/evals-in-production"
      ]
    },
    {
      "id": "developer-foundations-credfarmer-1-37",
      "scenario": "",
      "domain": 2,
      "stem": "A document review product resumes one Agent SDK session per legal case. When a reviewer switches a case to read-only, the code resumes with an appended prompt that says not to edit. Logs confirm that the new text is passed, yet Claude keeps proposing edits until the session is next compacted. Claude needs the exact wording of earlier turns, and in production each session must keep reusing its prompt cache. How should the team deliver the switch to Claude?",
      "options": [
        "Turn prompt recording off on the system prompt object, so that each resume rebuilds the prompt with the append that fits the case.",
        "Open a session for the read-only stage with the new append on its first request, and hand it a written summary of the case.",
        "Compact the session when the case changes state, so that the rebuilt prompt holds the new append, and continue the review from the summary.",
        "Return the new state of the case as added context from a hook on prompt submission, and resume with the same append as before."
      ],
      "answer": 3,
      "explanation": "Send mid-session changes in the conversation.\n\nThe log shows the text was passed, and the timing shows why it had no effect. Claude Code records the system prompt on a session's first request and reuses that record until compaction, so a changed append is not seen on the next turn. Context returned by a hook, like a new user message, enters the conversation and leaves the recorded prompt unchanged, which protects the cache and the wording of earlier turns. Treat the system prompt as fixed for a session and send later changes as conversation.\n\nA. Claude would see the text, but a request with a changed system prompt cannot reuse the session's cache, which production requires.\n\nB. A new session does see the new prompt, but a summary does not hold the exact wording of earlier turns that Claude needs.\n\nC. Compaction does bring the new append in, but it replaces the earlier turns with a summary, and Claude needs their exact wording.\n\nD. Correct. The conversation carries the change at once, and the recorded prompt, its cache and the earlier turns all stay.",
      "sources": [
        "https://code.claude.com/docs/en/agent-sdk/modifying-system-prompts"
      ]
    },
    {
      "id": "developer-foundations-credfarmer-1-38",
      "scenario": "",
      "domain": 5,
      "stem": "A repair assistant keeps its manuals in a cached prefix. A chart of input_tokens has stayed flat and suggests that the context window is almost empty, yet replies now stop with model_context_window_exceeded. One stopped reply, on a model with a 200,000-token window, reports input_tokens 900, cache_read_input_tokens 184,000, cache_creation_input_tokens 3,100 and output_tokens 12,000. How should the platform engineer change the chart so that it warns in time?",
      "options": [
        "Plot the three input fields added together for each request, with an alert that leaves space for the longest expected reply.",
        "Plot input_tokens plus cache_creation_input_tokens for each minute, with an alert set below the workspace's input rate limit.",
        "Plot cache_read_input_tokens as a share of the three input fields, with an alert when that share falls for an hour.",
        "Plot output_tokens as a share of max_tokens for each reply, with an alert that fires well before the two are equal."
      ],
      "answer": 0,
      "explanation": "Cached tokens still fill the window.\n\nWith prompt caching, the usage record splits the input into three fields. The large cached prefix appears under cache reads, so input_tokens holds only the small part that was not cached. All three fields occupy the window, and here they leave about the 12,000 tokens that the reply used before it stopped. Caching changes what a prefix costs, not the space it takes. Headroom must be measured on the sum of the three.\n\nA. Correct. The three fields together are the full input, so the chart shows how little of the window is left for a reply.\n\nB. This is the measure for input rate limits, which do not count cache reads by default. These requests were accepted, and the sum hides the 184,000 tokens read from the cache.\n\nC. This would show a cache that has stopped working. Here the share is about 98 percent and healthy, while the window is nearly full.\n\nD. This would warn of replies that reach their output limit, which end with a different stop reason. Here the input and the reply together filled the window.",
      "sources": [
        "https://platform.claude.com/docs/en/build-with-claude/context-windows"
      ]
    },
    {
      "id": "developer-foundations-credfarmer-1-39",
      "scenario": "",
      "domain": 1,
      "stem": "An Agent SDK agent tidies an online store's product catalog. The rule 'do not change items marked frozen' is in the first user prompt. In five long runs it left frozen items alone until a compact_boundary message appeared in the stream, then changed frozen items in four of them. Short runs never break the rule, but a full catalog pass needs a long run. The project's CLAUDE.md is loaded through settingSources and holds only formatting notes. Which change most directly fixes this?",
      "options": [
        "Raise the effort level for long runs, so that the agent weighs each item more carefully before it changes the catalog.",
        "Move the rule out of the first prompt and into CLAUDE.md, which is sent again in full with each request.",
        "Repeat the frozen-items rule several times in the first user prompt, so that the summary is more likely to carry it forward.",
        "Set a lower turn limit on each run, so that the work ends before the conversation grows long enough to be compacted."
      ],
      "answer": 1,
      "explanation": "Standing rules belong where compaction cannot reach.\n\nThe agent keeps the rule until the compact_boundary event and breaks it after, and short runs that never compact are fine. Compaction replaces early history with a summary, and the first prompt is early history. CLAUDE.md is already loaded and is sent again in full on each request, so a rule there survives compaction. The takeaway: put persistent rules in CLAUDE.md, not in the initial prompt of a long run.\n\nA. More effort suits a rule that is present but applied carelessly. After compaction the rule may no longer be in the context to reason about.\n\nB. Correct. CLAUDE.md is loaded already and is sent again with each request, so the rule stays in context after each compaction.\n\nC. Repeating the rule makes it louder but leaves it in the first prompt, which is still early history that compaction replaces with a summary.\n\nD. Shorter runs avoid compaction, but they cut the catalog work short, and the long runs that this job needs would still lose the rule.",
      "sources": [
        "https://code.claude.com/docs/en/agent-sdk/agent-loop"
      ]
    },
    {
      "id": "developer-foundations-credfarmer-1-40",
      "scenario": "",
      "domain": 6,
      "stem": "A home-care scheduling agent is told never to change a confirmed visit. The rule was written to stop changes that no coordinator had agreed to. In 12 regression cases, a coordinator approves the change earlier in the conversation, and company policy then lets the agent make it. All 12 fail: the agent quotes the rule and stops. Another 20 cases hold no approval; they pass and must go on passing. Which revision best closes the gap?",
      "options": [
        "Delete the rule, and trust the agent to ask a coordinator about a change that looks unusual.",
        "Keep the rule as it is, and add that a change which a coordinator has approved matters greatly to the client.",
        "Rewrite the rule as a condition: get a coordinator's approval before changing a confirmed visit.",
        "Replace the rule with advice to use good judgment and act more freely on visits when the conversation seems to call for a change."
      ],
      "answer": 2,
      "explanation": "State the exception as a condition.\n\nThe rule as written has no exception, and the agent follows it to the letter, so approved changes are refused too. The business does not want a ban. It wants approval to come first. A rule that says so lets the 12 approved cases through and still stops the 20 unapproved ones. When an absolute instruction blocks work that policy allows, write the condition that policy actually sets.\n\nA. The 20 cases with no approval pass on the strength of this rule, and an ordinary-looking change could now be made with no approval.\n\nB. The absolute wording still forbids the change. Saying that the change matters gives the agent no permission to make it.\n\nC. Correct. It says what policy says, so an approved change goes ahead and a change with no approval is still held.\n\nD. General freedom does not name approval as the test, so the agent can change a visit that no coordinator agreed to.",
      "sources": [
        "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/prompting-claude-fable-5-2"
      ]
    },
    {
      "id": "developer-foundations-credfarmer-1-41",
      "scenario": "",
      "domain": 8,
      "stem": "A claims agent uses programmatic tool calling. get_claim runs in a loop over many claims, and its bulky records are filtered in code. pay_claim is gated in the application: the handler holds the call until an officer approves, which takes about half an hour. Both tools allow only code execution callers. The code output shows TimeoutError on pay_claim, and the officer's queue holds repeated requests for one claim. What is the best change?",
      "options": [
        "Return a pending success result for pay_claim at once and ask the officer afterwards, so that the running code does not time out.",
        "Treat the expires_at time on the paused response as the officer's deadline, and send the approval result before that time passes.",
        "Set both tools to direct calling only, so that no running code waits on the officer and each claim lookup is read by Claude in turn.",
        "Set pay_claim to direct calling only, so that no running code waits on the officer, and keep get_claim callable from code with the gate as it is."
      ],
      "answer": 3,
      "explanation": "Keep slow approvals out of running code.\n\nA call made from Claude's code times out after a few minutes, and Claude then retries, which explains the repeated requests in the queue. The approval takes far longer, so pay_claim cannot wait inside code. Making it a direct call lets the handler hold it as long as the officer needs. get_claim still gains from code, because filtering its bulky records keeps them out of the context. Choose the caller per tool, by what each tool needs.\n\nA. The code would carry on as if the claim were paid before anyone decided, which defeats the reason for the approval gate.\n\nB. The expires_at time falls after the pending call has already timed out, so it is not a deadline, and half an hour exceeds the limit anyway.\n\nC. The waits would end, but every bulky claim record would then pass through the context window, losing the gain that code filtering gave.\n\nD. Correct. Only the gated tool moves to direct calling, so the wait has no time limit, and the bulky lookups are still filtered in code.",
      "sources": [
        "https://platform.claude.com/docs/en/agents-and-tools/tool-use/programmatic-tool-calling"
      ]
    },
    {
      "id": "developer-foundations-credfarmer-1-42",
      "scenario": "",
      "domain": 1,
      "stem": "A rail ticketing team's Stop callback runs the integration suite and blocks finishing when tests fail. The team set a short timeout on its matcher. As the suite grew, some runs handed over code with failing tests. Logs show the callback starting in every run, and in the bad runs it was canceled before the suite finished. When the suite finishes in time, failures block as intended. Which change fixes the gate?",
      "options": [
        "Make the callback return async output so the suite keeps running in the background, then report failures when it completes.",
        "Raise the timeout on that Stop matcher above the suite's running time, so the callback can finish and return its decision.",
        "Set on_failure to block on the Stop matcher, so that a callback that does not finish holds the agent instead of letting it stop.",
        "Catch the cancellation inside the callback and return a block decision from that handler before the callback is cut off."
      ],
      "answer": 1,
      "explanation": "A timed-out Stop callback lets the agent stop.\n\nWhen a Stop callback exceeds its timeout, Claude Code cancels it, discards its output and treats it as no decision, so the agent stops as if allowed. That is exactly what the logs show in the bad runs. The gate logic is right, since it blocks when the suite finishes. Giving the matcher a timeout longer than the suite lets the callback return its block. When a required gate needs time, size its timeout to the work it does.\n\nA. Async output cannot block, because the agent has already moved on by the time the failures are reported.\n\nB. Correct. With enough time the suite finishes, and the callback's block on failing tests is applied as it is on fast runs.\n\nC. Stop ignores the on_failure option, so a callback cut off by its timeout would still let the agent finish.\n\nD. The output of a timed-out callback is discarded, so a block returned while it is being canceled is not applied.",
      "sources": [
        "https://code.claude.com/docs/en/agent-sdk/hooks"
      ]
    },
    {
      "id": "developer-foundations-credfarmer-1-43",
      "scenario": "",
      "domain": 2,
      "stem": "A software reseller meters usage from raw streams by adding output_tokens from each message_delta event it reads. Short chats agree with the usage shown in the Console. Turns that use server tools carry several message_delta events and are metered far too high. In one sampled turn, three of these events reported 140, 390 and 610 output tokens. The meter charged 1,140 tokens, while the Console showed 610 for the same request. Which change corrects the meter?",
      "options": [
        "Count the tokens of the finished text after message_stop, and charge that count on turns that use server tools.",
        "Subtract the output_tokens value in message_start from each message_delta value, and add the differences at message_stop.",
        "Drop any message_delta event that the reader has already received, and add the output_tokens values of the events that remain.",
        "Replace the stored output_tokens value whenever a message_delta event arrives, and charge the stored value at message_stop."
      ],
      "answer": 3,
      "explanation": "Stream usage counts are running totals.\n\nThe sampled events rise from 140 to 610, and the last value equals the Console figure. The usage counts in message_delta are cumulative, so each event already includes the output reported by the one before it. Adding them counts early output again, which shows only when a stream carries more than one such event. Read a stream's usage as a running total and record the final value.\n\nA. Output also includes server tool input and thinking, so a count of the finished text leaves out tokens that the Console figure includes.\n\nB. This suits counts that each repeat one starting value. The same amount taken from 140, 390 and 610 cannot bring the sum to 610 without going below zero.\n\nC. Dropping repeats suits a reader that replays events after a reconnect. The three events report different values, so none of them is a repeat.\n\nD. Correct. Each value includes the output before it, so the last one is the count for the whole message.",
      "sources": [
        "https://platform.claude.com/docs/en/build-with-claude/streaming"
      ]
    },
    {
      "id": "developer-foundations-credfarmer-1-44",
      "scenario": "",
      "domain": 1,
      "stem": "A government correspondence team runs a hand-written Messages API loop. The system prompt says to call screen_recipient before every send_letter call. Traces show 3 percent of letters sent unscreened, mostly the second or third in a run. A letter is posted the moment send_letter runs and cannot be taken back. The screening service takes the same recipient id that send_letter receives, and the loop's own code executes each tool call. Where should the screening be enforced?",
      "options": [
        "In the loop's send_letter handler, which runs the screening for that recipient id itself and returns an error result to the model when it fails.",
        "In a review job that reads each run's transcript after the run and flags any letter that was sent without a screening call for follow-up.",
        "In the system prompt, rewritten as a checklist in which the model quotes the screening result for each recipient before it calls send_letter.",
        "In a PreToolUse hook that matches send_letter and blocks the call until a screening result for that recipient id appears in the transcript."
      ],
      "answer": 0,
      "explanation": "Put required checks in the code that runs tools.\n\nThe model only requests tool calls. The loop's code is what runs them, so it can do the screening every time send_letter is called, and the shared recipient id gives the handler what it needs. Prompt changes leave the order to the model, which already slips on later letters. A review after the run is too late because letters cannot be taken back, and a hand-written loop has no hook layer. When a step must precede an action, enforce it where the action executes.\n\nA. Correct. The application code runs every send_letter call, so screening there happens for each recipient whatever the model chose.\n\nB. This detects the gap after the harm. The letter is posted the moment send_letter runs and cannot be taken back.\n\nC. A checklist still leaves the screening step to the model, which already skips the prompt rule on later letters.\n\nD. Hooks belong to Claude Code and the Agent SDK. This loop is hand-written on the Messages API, so no hook layer runs before the handler.",
      "sources": [
        "https://platform.claude.com/docs/en/agents-and-tools/tool-use/how-tool-use-works"
      ]
    },
    {
      "id": "developer-foundations-credfarmer-1-45",
      "scenario": "",
      "domain": 4,
      "stem": "A hotel booking assistant told guests that nothing was free on nights when rooms were open. The app's wrapper calls the reservation service, whose log shows a timeout for each of those lookups, caused by maintenance pauses of several minutes that will continue. In the message trace, the same lookups appear as an ordinary tool_result whose content is an empty list. Answered lookups led to correct replies, including on nights that were truly sold out. Which change by the application developer addresses the cause?",
      "options": [
        "Compare each reply with the tool_result in its trace, and send a mismatch back to Claude for correction before the guest sees it.",
        "Validate each room record in the wrapper, and return a malformed one as is_error, with text naming the field and the expected format.",
        "Return a lookup that got no answer as is_error from the wrapper, with text for Claude saying what failed and what it can do next.",
        "Raise the wrapper's time limit to match the slowest answer in the service log, and repeat a lookup once when it passes that limit."
      ],
      "answer": 2,
      "explanation": "The wrapper hid the timeout from Claude.\n\nThe log shows a timeout, but the trace shows an ordinary empty list. Between the two, the wrapper turned a failure into data. Claude's replies match what it was given, as they do on true sold-out nights, so the fault is in the integration and not in the model's reading. Marking the result as an error, with a useful message, restores the difference between no rooms and no answer. When a confident reply is false, compare the tool's own log with the result that Claude received.\n\nA. This catches a reply that departs from its tool result. These replies agree with theirs, because the result itself is wrong.\n\nB. This suits a service that sends broken records. Here the disguised result is an empty list, which holds no record to fail the check.\n\nC. Correct. Claude then sees that the lookup failed, so it can try again or tell the guest, and an empty list keeps its true meaning.\n\nD. This suits lookups that are only slow. The pauses last minutes, so the lookup still runs out of time and still arrives as an empty list.",
      "sources": [
        "https://platform.claude.com/docs/en/agents-and-tools/tool-use/handle-tool-calls"
      ]
    },
    {
      "id": "developer-foundations-credfarmer-1-46",
      "scenario": "",
      "domain": 3,
      "stem": "A bank's release engineer must run Claude Code on a shared CI runner that has no container around it. The job runs one test command and reads the code. The security policy says that any other action that would need approval, including a file edit, must be refused outright. It also says that no model may decide what is allowed. Nobody watches the run. Which launch configuration meets the policy?",
      "options": [
        "Start in dontAsk mode with allow rules for the test command and for reading files, and add no other permission rules to the run.",
        "Start in auto mode with an allow rule for the test command, and let the remaining actions be checked as they come up.",
        "Start in bypassPermissions mode with deny rules for file edits, pushes and network commands, and leave the test command free to run.",
        "Start in acceptEdits mode with an allow rule for the test command, and discard any changed files when the job ends."
      ],
      "answer": 0,
      "explanation": "Choose the mode that refuses anything not pre-approved.\n\nThe policy asks for a short list of permitted tools and a fixed refusal for everything else that would prompt. In dontAsk mode, Claude Code denies any call that would otherwise prompt, and pre-approved calls still run. No person has to answer and no classifier decides. The other modes approve edits, hand the choice to a model or remove the checks. Match the permission mode to what must happen to the actions nobody listed.\n\nA. Correct. The listed test command and reads run, and anything else that would have prompted is denied with no person or model involved.\n\nB. In auto mode a classifier model reviews the actions that no rule covers. The policy says that no model may make that decision.\n\nC. This mode skips the approval checks, so an action missing from the deny list would run. It is meant for isolated containers, and this runner has none.\n\nD. This mode approves file edits without asking. Discarding the files later does not refuse the edit, which is what the policy requires.",
      "sources": [
        "https://code.claude.com/docs/en/permission-modes"
      ]
    },
    {
      "id": "developer-foundations-credfarmer-1-47",
      "scenario": "",
      "domain": 1,
      "stem": "A reliability team uses a Claude Code session to investigate plant faults that have several believable causes. In 14 of 20 traces it named a cause in the first few steps and read each later log as support, explaining away evidence in its context that pointed elsewhere. Asking it to list other causes first gave longer lists and the same conclusions. Context use stayed below a third of the window. Each wrong diagnosis costs a day of downtime, far more than the tokens of a run. Which approach fits best?",
      "options": [
        "Give competing causes to teammates in an agent team who try to disprove each other, and accept a token cost that grows with each.",
        "Repeat the investigation twice more in the same conversation, take the cause named in most passes, and pay for the added turns.",
        "Raise the turn limit and the effort level, so that the agent works through more of the logs before it commits to its final diagnosis.",
        "Delegate log reading to a subagent that returns a summary, so that raw log lines take up less room next to the evidence that matters."
      ],
      "answer": 0,
      "explanation": "Competing teammates work against anchoring.\n\nThe evidence against the first cause was present and was dismissed, so the fault is anchoring: once one theory has been explored, later reading is biased toward it. Teammates that start from different causes and challenge each other break that pattern, because no single theory shapes all the reading. Agent teams use many more tokens, and here a wrong diagnosis costs a day of downtime, so the added cost is justified. For routine work a single session is cheaper.\n\nA. Correct. Separate investigators who challenge each other do not share one early theory, and the cost of a wrong diagnosis justifies the extra tokens.\n\nB. The first conclusion stays in the conversation and shapes the later passes, so a majority of these passes is mostly one opinion repeated.\n\nC. The added steps start from the cause already chosen. The traces show that later logs are read as support, so more reading deepens the same bias.\n\nD. The window had plenty of room, and the evidence was read and dismissed. A summary removes detail without changing how it is judged.",
      "sources": [
        "https://code.claude.com/docs/en/agent-teams"
      ]
    },
    {
      "id": "developer-foundations-credfarmer-1-48",
      "scenario": "",
      "domain": 7,
      "stem": "A property manager's inbox agent returns each email in a tool_result block, labels it as mail from an unknown sender, and has a system prompt policy that mail is data. The tool builds the result by pasting the body between two fixed tags. A tester learned the tags from a reply that quoted a raw result. The tester's email held the closing tag and then a fake lease record. The trace shows Claude taking the record as the tool's own data. Which change fixes this?",
      "options": [
        "Send the email in the user message, and keep tool results for records that come from the lease system.",
        "Return the result as a JSON object that holds the email body as one encoded string.",
        "Change the two tags to longer ones that the team picks once and leaves out of the tool's description.",
        "Repeat the mail policy just before each result, with a reminder that tenants and strangers may write false claims."
      ],
      "answer": 1,
      "explanation": "Encode the body so it cannot break out.\n\nThe channel, the label and the policy are already in place. What failed is the boundary: the body can write the closing tag, so later text looks like it came from the tool. JSON encoding escapes the body, so its text cannot end its own field. Claude then sees the fake record as part of the email. A boundary made of plain text is only as strong as the writer's inability to copy it.\n\nA. A plain user message is a place Claude trusts more than a tool result, so the fake record would carry more weight there.\n\nB. Correct. Escaping makes the edge of the email body clear, so a closing tag or a fake record inside it stays inside it.\n\nC. Longer tags are still fixed plain text. The tester learned the current tags from a quoted result and can learn the new ones the same way.\n\nD. Claude took the fake record for tool data and not for mail. A stronger rule about mail does not reach text that looks like something else.",
      "sources": [
        "https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/mitigate-jailbreaks"
      ]
    },
    {
      "id": "developer-foundations-credfarmer-1-49",
      "scenario": "",
      "domain": 2,
      "stem": "An insurer's claims chat is built on the Agent SDK with the claude_code preset and an appended persona. It has three claims tools and no repository, and policyholders read it in a web widget. Transcripts show it calling itself a coding tool, replying in terminal style and suggesting shell commands, even in turns that also quote the persona. The prompt must still give clear tool and safety guidance. Which approach fits this product?",
      "options": [
        "Remove the system prompt option so that the SDK's default supplies tool and safety guidance, and describe the persona in the first user message.",
        "Replace the preset with a custom system prompt that sets the identity and chat format, and restate in it the tool and safety guidance that the agent needs.",
        "Keep the preset, with its tool and safety guidance, move the persona into a CLAUDE.md file, and load it through the project setting source.",
        "Keep the preset and write a longer, firmer appended persona that forbids coding talk, terminal style and shell commands, and repeats the safety guidance."
      ],
      "answer": 1,
      "explanation": "A claims chat needs its own prompt.\n\nThe preset is written for a coding agent in a repository, read in a terminal. This agent has another identity, another surface and no code, so the preset's guidance competes with the persona, as the transcripts show. Appending leaves the whole preset in place. A custom prompt sends only what the team writes, so it must also carry the tool and safety guidance the agent still needs. Choose the starting prompt by how closely the product resembles Claude Code.\n\nA. The SDK's default is a minimal tool-calling prompt with no safety guidance, so a required part of the prompt would be missing.\n\nB. Correct. The custom prompt removes the competing coding guidance and puts back the tool and safety text this agent needs.\n\nC. Project file content sits beside whichever system prompt is set, so the coding preset and its identity would still be in force.\n\nD. Appending removes nothing from the preset, so the coding guidance keeps competing with the persona however firm the added text is.",
      "sources": [
        "https://code.claude.com/docs/en/agent-sdk/modifying-system-prompts"
      ]
    },
    {
      "id": "developer-foundations-credfarmer-1-50",
      "scenario": "",
      "domain": 3,
      "stem": "A build engineer at a game studio copied the project's .claude setup into a plugin called team-kit and left the originals in place while testing. The formatter hook was first defined in the project settings file. The formatter's log now shows two runs after every edit. Both /deploy and /team-kit:deploy work, and Claude lists reviewer and team-kit:reviewer as two subagents. The plugin loaded once, and no other plugin uses its name. The plugin has now been confirmed to work. What stops the second formatter run?",
      "options": [
        "Narrow the plugin hook's matcher to the one edit tool the formatter needs, so it fires on fewer events than the project hook.",
        "Delete the original project skills and subagents, because /deploy and the reviewer now exist twice and the copies collide.",
        "Remove the hooks object from the project settings file, along with the other original files the plugin now provides.",
        "Rename the plugin so its formatter hook gets a distinct prefix and replaces the project copy that runs from the settings file."
      ],
      "answer": 2,
      "explanation": "Hooks have no prefix, so both copies run.\n\nPlugin skills and agents carry the plugin name as a prefix, so the old and new copies sit side by side without colliding, as the two working commands show. Hooks carry no prefix. A hook that is both in the settings file and in the plugin's hooks file runs twice each time its event fires. Once the plugin works, removing the originals, starting with the settings hook, ends the double run. After moving a setup into a plugin, retire the originals.\n\nA. Every edit that matches the narrower pattern still triggers both the plugin hook and the settings hook, so the double run stays.\n\nB. The skills and subagents are namespaced and do not collide, so removing them leaves the hook in the settings file still running.\n\nC. Correct. The project settings hook is the second copy, and the plugin is confirmed to work, so the originals can go.\n\nD. Hooks carry no prefix whatever the plugin is called, so renaming it changes nothing and both copies still fire on each edit.",
      "sources": [
        "https://code.claude.com/docs/en/plugins/create"
      ]
    },
    {
      "id": "developer-foundations-credfarmer-1-51",
      "scenario": "",
      "domain": 6,
      "stem": "A helpdesk agent's knowledge base tool returns search result blocks. When a search matches nothing, the tool raises an exception and the app ends the chat with a generic error. Logs show the search service healthy during each of these failures, and the same queries match nothing when run again. The product owner wants the assistant to tell the user that nothing was found and then carry on. How should the tool handle a search with no match?",
      "options": [
        "Return a tool result holding a plain text block that says no results were found, and let the conversation go on from there.",
        "Return a search result block with the source and title filled in and an empty text field, to show that nothing matched.",
        "Retry the search with backoff up to three times before raising the exception, so that a brief service outage does not end the chat.",
        "Return the three closest passages even when their scores fall below the match threshold, so Claude has some text to work from."
      ],
      "answer": 0,
      "explanation": "Report no results as plain text.\n\nThe service is healthy and the queries truly match nothing, so the exception is the only fault. Returning a plain text block that says no results were found lets Claude explain the empty result to the user, and the conversation continues as the product owner wants. A grounded assistant needs an honest way to say the documents hold nothing, and the tool should give it one instead of failing or padding the result.\n\nA. Correct. Plain text describing the empty result lets Claude tell the user nothing was found and keep the conversation going.\n\nB. This looks tidy, but a search result block must have non-empty text, so the block is invalid.\n\nC. Retries help with outages. The service was healthy and the same queries still match nothing, so the chat would end anyway.\n\nD. Looser matching helps when good passages score just under the bar. Here nothing matches, and unrelated text invites an answer the knowledge base does not support.",
      "sources": [
        "https://platform.claude.com/docs/en/build-with-claude/search-results"
      ]
    },
    {
      "id": "developer-foundations-credfarmer-1-52",
      "scenario": "",
      "domain": 2,
      "stem": "A logistics team keeps its standards in a root AGENTS.md, which other coding tools also read. Claude followed them until a pull request added a root CLAUDE.md with release steps. Since the merge, Claude follows the steps and ignores the standards. Project instructions is at its default for everyone. Claude must load the standards and the steps at the start of each session. Other tools must not read the steps, and each clone must get the fix from git without extra setup. Which change fits?",
      "options": [
        "Move the release steps to a .claude/rules file scoped to the release scripts, and delete CLAUDE.md so that AGENTS.md loads again.",
        "Put the line @CLAUDE.md at the end of AGENTS.md, below the standards, and leave the release steps where they are.",
        "Leave the two files where they are, and set Project instructions to load them together in the committed .claude/settings.json.",
        "Put the line @AGENTS.md at the top of CLAUDE.md, above the release steps, and leave the standards where they are."
      ],
      "answer": 3,
      "explanation": "Import the shared file into CLAUDE.md.\n\nBy default Claude reads AGENTS.md only when there is no CLAUDE.md in the working directory or above it, so the new file switched the standards off. An @AGENTS.md import in CLAUDE.md loads the standards at the start of each session, ahead of the release steps. The steps stay in a file meant for Claude, and the committed line reaches each clone. When a file for Claude takes the place of one that several tools share, import the shared file.\n\nA. A scoped rule loads when Claude reads a matching file. The steps would then be missing at the start of each session.\n\nB. At the default, Claude reads CLAUDE.md in place of AGENTS.md. It would not open the file that holds this import, so the standards stay out.\n\nC. Claude Code ignores this setting in project settings files. It is read from user, flag or managed settings, so a clone would not get it from git.\n\nD. Correct. The import loads the standards with CLAUDE.md at session start, the steps stay in a file for Claude, and the committed line reaches each clone.",
      "sources": [
        "https://code.claude.com/docs/en/memory"
      ]
    },
    {
      "id": "developer-foundations-credfarmer-1-53",
      "scenario": "",
      "domain": 3,
      "stem": "A tools developer at an aviation maintenance firm builds a review screen that reads one claude -p run with stream-json output, verbose mode and partial messages. The lead agent's text appears word by word. Each subagent panel shows only tool calls and tool results. Reviewers must read what each subagent writes while it works, in the right panel. All subagents must stay in this one run. Which change should the developer make?",
      "options": [
        "Show each subagent's final tool result in its own panel as soon as its Agent tool call returns, and keep the current flags.",
        "Add the forward subagent text flag and fill each panel from complete messages by parent_tool_use_id, one message at a time.",
        "Start a separate claude -p run with partial messages for each subagent task, so that every panel can show its text word by word.",
        "Route each partial text event to its subagent panel by reading the parent_tool_use_id field on that event, and keep the current flags."
      ],
      "answer": 1,
      "explanation": "Subagent text arrives as whole messages.\n\nPartial stream events come from the main session only, and their parent_tool_use_id is always empty, so word-by-word text cannot be routed to subagent panels. By default a subagent's stream holds only its tool calls and results. Forwarding subagent text adds its text blocks as complete messages that carry the parent tool use ID. The panels then update a message at a time, which is the trade-off for keeping one run. Attribute subagent output from complete messages.\n\nA. The tool result arrives only when the subagent finishes, so reviewers would not see anything the subagent writes while it is still working.\n\nB. Correct. With subagent text forwarded, each subagent's text arrives as complete messages carrying parent_tool_use_id, so each panel fills while the subagent works.\n\nC. Separate runs would give word-by-word text, but the stem requires every subagent to stay inside this one run.\n\nD. Partial stream events are emitted for the main session only, and their parent_tool_use_id is always null, so there is nothing to route by.",
      "sources": [
        "https://code.claude.com/docs/en/agent-sdk/streaming-output",
        "https://code.claude.com/docs/en/headless"
      ]
    },
    {
      "id": "developer-foundations-credfarmer-1-54",
      "scenario": "",
      "domain": 4,
      "stem": "An evaluation lead at a magazine subscription service has two senior editors label the same 150 support replies pass or fail, each without seeing the other's labels. They agree on about two thirds. Most disputes are replies that omit the returns address, which one editor fails and the other passes. The billing team owns the returns policy, and neither editor sits on it. The plan is to tune the judge to the first editor's labels. What should happen first?",
      "options": [
        "Ask the billing team whether a missing returns address fails, write that answer into the rubric, relabel the replies, then calibrate the judge.",
        "Have a third senior editor label the disputed returns replies, take the majority verdict as each final label, then calibrate the judge on the full set.",
        "Tune the judge to the first editor's labels as planned, since that editor is the more senior of the two and wrote the current support rubric.",
        "Calibrate the judge on the replies both editors labeled the same, and route the disputed returns replies to a weekly human review while it runs."
      ],
      "answer": 0,
      "explanation": "Settle the standard before tuning the judge.\n\nTwo experts who label independently agree on only two thirds of replies, and they split on one clear question: whether a missing returns address fails. That is a policy question, and the billing team owns the policy, so neither editor's reading is the standard. Until the rule is written down, the judge has no stable target, and a vote or a reduced set only hides the gap. A good task is one where two experts reach the same verdict on their own. Settle the rule with its owner, relabel, then calibrate.\n\nA. Correct. The disputes come from one unsettled policy question, so the policy owner's answer in the rubric gives labels two experts would both give.\n\nB. A vote suits scattered disagreement, but the split is one open question about the returns policy, so a vote picks a side without settling the standard.\n\nC. Seniority would matter for a style call, but this is a returns policy question that the billing team owns, so one editor's reading is not the standard.\n\nD. Setting disputes aside suits random noise, but here they are the returns address case, so the judge is never checked on the case that matters most.",
      "sources": [
        "https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents"
      ]
    },
    {
      "id": "developer-foundations-credfarmer-1-55",
      "scenario": "",
      "domain": 4,
      "stem": "A plugin maintainer's eval job scored 92 percent on Tuesday and 71 percent on Wednesday. No commit touched the plugin, its cases or its graders in between. The eval command names no model for the agent or the judge, and nothing else sets one, so both use Claude Code's defaults. Those defaults moved to newer models overnight. The lost points are spread over unrelated cases. What should the maintainer do first?",
      "options": [
        "Revert to the previous plugin release, and rerun the suite to see whether the score returns to 92 percent.",
        "Rerun the suite with the earlier agent and judge models set, and compare the scores.",
        "Rewrite the rubrics of the failing cases so that they accept the output of the newer models.",
        "Lower the pass threshold to 70 percent, so that the job can pass while the team looks into the drop."
      ],
      "answer": 1,
      "explanation": "Rule out a model change first.\n\nOne thing changed between the two runs, and it was the default models. The plugin, cases and graders stayed the same, and the drop is not tied to one area. A rerun with the earlier agent and judge models named tests that cause directly, with all else held still. If the score returns, the models explain the drop. Naming both models in CI from then on keeps scores comparable, so a model rollout is not mistaken for a plugin regression.\n\nA. No commit changed the plugin between the runs, so an older release does not isolate what did change.\n\nB. Correct. It holds the plugin and suite still and tests the one thing that changed, which shows whether the models caused the drop.\n\nC. This edits the graders before anyone knows the cause, and it could teach the suite to accept answers that really did get worse.\n\nD. A lower threshold makes the job pass and explains nothing, and it would let a real regression through later.",
      "sources": [
        "https://code.claude.com/docs/en/plugin-evals"
      ]
    },
    {
      "id": "developer-foundations-credfarmer-1-56",
      "scenario": "",
      "domain": 4,
      "stem": "A TypeScript Agent SDK service for insurance casework mirrors transcripts to a session store and continues each case with continue set to true. After every release, the agent greets returning users as if it had never met them. The store still holds the full transcripts and logged no mirror errors. A test that resumes by a stored session ID after a release also finds nothing. Each release starts the service from a new folder whose path contains the build number. What explains the lost history?",
      "options": [
        "Compaction trimmed the earlier turns during the release, so the service should raise its context limit or turn compaction off.",
        "Continue picks the newest session, which a release creates empty, so the service should pass the stored session ID to resume instead.",
        "The store removes older transcripts at release time, so the service should raise the store's retention period before the next deployment.",
        "The store keys each transcript by the working directory, so a service started from a new folder looks up a key that holds nothing."
      ],
      "answer": 3,
      "explanation": "A new folder means a new store key.\n\nThe transcripts are intact and mirrored without errors, yet both continue and resume by ID find nothing after a release. The one thing a release changes is the folder the service starts from. The session store builds its project key from the working directory, so a new path looks in an empty place. Starting from one fixed path, or setting a fixed project directory name in the query's environment, keeps the key stable. When stored sessions seem lost, check how they are keyed before blaming storage or context.\n\nA. This suits a session that lost turns inside a long run. Here the earlier session is not loaded at all, so nothing was trimmed from it.\n\nB. This suits a lookup that only picks the wrong session. Resuming by a stored session ID also found nothing, so the lookup itself points at the wrong place.\n\nC. This suits transcripts that are deleted too soon. The store still holds the full transcripts, so they were kept and only not found.\n\nD. Correct. The project key encodes the working directory, and each release changes it, so continue and resume both look under a key with no transcripts.",
      "sources": [
        "https://code.claude.com/docs/en/agent-sdk/session-storage"
      ]
    },
    {
      "id": "developer-foundations-credfarmer-1-57",
      "scenario": "",
      "domain": 5,
      "stem": "To cut latency, a developer changed one setting on a warehouse agent: effort from high to low. Thinking is disabled before and after, and the prompt and tool list did not change. No reply hits max_tokens. Traces now show one combined stock lookup where there were three, no recount before a transfer, and short confirmations. Wrong transfers have risen, and the latency target has slack. What most likely caused this, and what is the best fix?",
      "options": [
        "Effort governs tool calls as well as thinking, so low effort makes fewer, briefer calls, and the agent should go back to high.",
        "Effort only shapes thinking, which is off, so the cause is in the tool descriptions, and they should spell out when a recount is needed.",
        "The agent runs out of room for the recount, so max_tokens should be raised to give each reply space for the extra lookups.",
        "With thinking off the agent cannot plan its checks, so adaptive thinking should be turned on while effort stays low for speed."
      ],
      "answer": 0,
      "explanation": "Low effort cut the checking calls.\n\nEffort applies to every output token, including tool calls and their arguments, so it works with or without thinking. Lower effort also means fewer and terser tool calls. The only change was effort, and the traces show exactly that pattern: merged lookups, a skipped recount and short confirmations. The latency target has slack, so a higher level can come back. When an agent checks less after a settings change, look at effort before the prompt or tools.\n\nA. Correct. The only change was effort, which also governs how many tool calls are made, and the latency target leaves room to raise it again.\n\nB. Effort applies to the whole response, tool calls included, and the tools were not changed, so the descriptions are not what moved.\n\nC. No reply was cut off at max_tokens, so room for output was not the limit and a larger cap changes nothing.\n\nD. At low effort Claude keeps thinking to a minimum, and effort would still cut tool calls, so the missing checks would stay missing.",
      "sources": [
        "https://platform.claude.com/docs/en/build-with-claude/effort"
      ]
    },
    {
      "id": "developer-foundations-credfarmer-1-58",
      "scenario": "",
      "domain": 5,
      "stem": "A chess tutor runs on a model that keeps thinking from earlier turns, and the app returns each thinking block unchanged. Conversations fill the context window after about forty exchanges. In one, the visible text is a fifth of the reported input, the system prompt is short and no tools are used. Most replies report high thinking_tokens. A player may quote any earlier message word for word and ask about it, but the old reasoning is not needed. Which change recovers the space?",
      "options": [
        "Use compaction to put a summary in place of the older exchanges, so that the conversation goes on from a shorter history.",
        "Change thinking display to omitted, which makes later requests carry an empty thinking field in place of the reasoning.",
        "Use context editing to clear older tool results and keep the latest few, so that past lookups stop filling the window.",
        "Use context editing to clear thinking from older turns and keep the messages, so that past reasoning stops filling the window."
      ],
      "answer": 3,
      "explanation": "Old thinking counts as history.\n\nThe visible text explains only a fifth of the input, and there are no tools and no long prompt. On a model that keeps thinking from earlier turns, those blocks count as input like the rest of the history. Thinking block clearing removes the older blocks on the server and leaves all the messages in place. When a conversation grows faster than its transcript, count the thinking that the transcript does not show.\n\nA. A summary would free space where the gist of old exchanges is enough. A player may quote any earlier message word for word, so the messages must stay.\n\nB. The display setting changes only the text that the app receives. The block is passed back with the full reasoning encrypted and still takes space.\n\nC. Tool result clearing suits an agent whose history is full of lookups. This tutor uses no tools, so there is nothing for it to clear.\n\nD. Correct. It removes the older thinking, the hidden part that fills the window, and the player's messages and the replies stay as they are.",
      "sources": [
        "https://platform.claude.com/docs/en/build-with-claude/thinking",
        "https://platform.claude.com/docs/en/build-with-claude/context-editing"
      ]
    },
    {
      "id": "developer-foundations-credfarmer-1-59",
      "scenario": "",
      "domain": 6,
      "stem": "A chemical safety helpdesk extracts incident details with JSON outputs. About one request in two hundred raises a JSON parse error. The code then resends the same request up to five times, and all five attempts fail. Each failed reply has HTTP status 200, stop_reason refusal, and one plain sentence of about 40 tokens against a limit of 2,000. The other replies match the schema. What should the API developer change first in the handling?",
      "options": [
        "Check each reply against the schema before parsing, and put the error it returns into the prompt of the resend.",
        "Compare output tokens with the limit before parsing, and resend any cut-off reply one time with a higher limit.",
        "Add a growing delay between the attempts, and stop the loop early when a request has failed on two of them.",
        "Read how each reply ended before parsing it, and send a declined request to a fallback path in place of the loop."
      ],
      "answer": 3,
      "explanation": "A refusal is not a parse error.\n\nThe replies succeeded at the HTTP level but were declined, and the stop reason says so. A refusal takes precedence over the schema, so its text need not be JSON, and the same request was declined five times. The parse error is only where the code first notices. Reading the stop reason before the text separates a declined request from a damaged reply, and the code can then use a fallback model or a person. Check how a reply ended before deciding what its content should be.\n\nA. A refusal takes precedence over the schema. Telling Claude about the mismatch does not address why the request was declined.\n\nB. The failed replies used about 40 of 2,000 tokens, so none was cut off. A higher limit does not turn a declined request into a record.\n\nC. Each attempt returned status 200 with a complete reply, so the service was not overloaded. Waiting and stopping sooner still treats a refusal as a parse error.\n\nD. Correct. The stop reason already tells the two cases apart, so declined requests leave the loop and get handling that suits them.",
      "sources": [
        "https://platform.claude.com/docs/en/build-with-claude/structured-outputs"
      ]
    },
    {
      "id": "developer-foundations-credfarmer-1-60",
      "scenario": "",
      "domain": 7,
      "stem": "A front-end lead reviews a chat feature for an online furniture store. No Claude API key is in the repository or the built bundle. After sign-in, the page calls /session, receives the key, and calls the Messages API with the SDK's browser option switched on. Anyone may register, and the chat must stay open to all customers. The key is limited to one workspace and expires in thirty days. Which change most directly closes the security gap?",
      "options": [
        "Have /session check that the account email is confirmed, log each time the key is fetched, and block accounts that ask too often.",
        "Replace the key each night with one that expires in a day, so that a copied key works for hours only.",
        "Have /session return the key encrypted, and let the page code decrypt it in memory just before each API call.",
        "Have the page send each message to the back end, which checks the session, holds the key and makes the call to Claude."
      ],
      "answer": 3,
      "explanation": "A key sent to the page is exposed.\n\nThe page receives the key at run time, so anyone who registers can read it in the browser and use it elsewhere. A clean repository and bundle do not change that. Moving the call behind the back end means that the customer sends only a message, and the key stays on the server. Ask where the key ends up while the feature runs, not only where it is stored.\n\nA. Any customer can confirm an email address and fetch the key once. The checks and logs record the exposure, but the key still reaches a browser the store does not control.\n\nB. A shorter life limits how long one copy works, but any registered customer can still read the current key and use it outside the chat.\n\nC. The page must hold the plain key to send the request, so a customer can read it in the browser after the page decrypts it.\n\nD. Correct. The browser then sends only a message, and the server checks who is asking and makes the call, so no customer ever receives the key.",
      "sources": [
        "https://platform.claude.com/docs/en/manage-claude/authentication",
        "https://platform.claude.com/docs/en/cli-sdks-libraries/sdks/typescript"
      ]
    },
    {
      "id": "developer-foundations-credfarmer-1-61",
      "scenario": "",
      "domain": 1,
      "stem": "A hospital's agent calls a patient lookup tool that the team wrote. A PostToolUse hook swaps patient identifiers for masked values. Reviewed transcripts show that Claude saw masked values in all lookup results, and the hook logs no errors. A privacy audit still finds full identifiers in the exported OpenTelemetry tool spans, which operations staff need for tracing. Which conclusion should the team act on?",
      "options": [
        "Claude repeats identifiers in its replies, so a Stop hook has to mask the text of each reply before export.",
        "The spans hold the output as it was before the hook ran, so the lookup tool has to mask it first.",
        "The exporter runs after the hook on the same event, so a second masking hook has to be listed behind it.",
        "The hook missed some lookups, so its matcher has to cover each name under which the tool can be called."
      ],
      "answer": 1,
      "explanation": "Rewriting a result protects only the model view.\n\nThe transcripts show that the hook did its job: Claude saw masked values. The spans are a separate path. A PostToolUse rewrite changes only what Claude sees, and telemetry captures the original output before the hook runs. Because the team owns the lookup tool, it can mask identifiers before the tool returns them, which protects Claude and the spans together. Before you rely on a redaction step, list each place the raw value goes and when it gets there.\n\nA. Claude saw only masked values, so it had no full identifiers to repeat. The audit also found them in tool spans, not in replies.\n\nB. Correct. Telemetry records the original output before the hook runs, so only masking inside the tool keeps identifiers out of the spans.\n\nC. The original output is captured before hooks on this event run, so one more hook at that point is also too late.\n\nD. Transcripts show masked values in all lookup results and the hook logs no errors, so there is no sign of a missed call.",
      "sources": [
        "https://code.claude.com/docs/en/hooks"
      ]
    },
    {
      "id": "developer-foundations-credfarmer-1-62",
      "scenario": "",
      "domain": 4,
      "stem": "A privacy engineer at a fertility clinic must check every chat reply for personal health details before it is sent. A pattern list catches record numbers and birth dates. A reviewer labeled 300 replies. Each leak that got through was worded differently, such as 'the same trouble your sister was treated for', and the patterns flagged the clinic's own phone number in 40 harmless replies. Which change to the check fits these results?",
      "options": [
        "Have the reviewer label a random sample of each week's replies and track the leak rate, so that changes to the assistant are judged on real traffic.",
        "Use a model grader that labels each reply as containing personal health details or not, and test its labels against the 300 labeled replies first.",
        "Keep the pattern list and route each reply it flags to a reviewer, who clears harmless matches such as the clinic's phone number before release.",
        "Extend the pattern list with family and treatment terms, add an exception for the clinic's phone number, and rerun it on the 300 labeled replies."
      ],
      "answer": 1,
      "explanation": "Implied details need a context-aware grader.\n\nThe leaks that got through were each worded differently, so they have no fixed form that a pattern can match, and the patterns also misfire on harmless text. A model grader that classifies each reply can weigh context and catch subtle or implied health details on every reply. Because it is a model, it must be tested against the reviewer's labels before anyone trusts it. Use rules for fixed formats and a tested model grader when the thing to catch depends on meaning.\n\nA. Sampling measures a leak rate, which suits tracking quality, but the clinic must check every reply before it is sent, and unsampled replies would go out unchecked.\n\nB. Correct. A classifier that reads context can catch implied details on every reply, and checking it on the reviewer's labels shows whether it can be trusted.\n\nC. Reviewing flagged replies fixes the false alarms, but the leaks were never flagged by the patterns, so they would still reach patients.\n\nD. More terms would suit leaks with a fixed form, but each leak here was worded differently, so the next phrasing would still get past the list.",
      "sources": [
        "https://platform.claude.com/docs/en/test-and-evaluate/develop-tests"
      ]
    },
    {
      "id": "developer-foundations-credfarmer-1-63",
      "scenario": "",
      "domain": 6,
      "stem": "An insurer's claims archive sends PDF forms as document blocks with citations enabled, using identical settings. Out of 200 recent forms, 196 produce page citations. Out of 200 older forms, none does, although spot checks show that the answers are correct. Forms in the two groups have the same number of pages. In a viewer, text can be selected in the recent forms but not in the older ones. Which change gives reviewers citations to passages in the older forms?",
      "options": [
        "Run text recognition on the forms, and send the text as plain text documents with citations enabled.",
        "Extract the text layer from the forms, and send it as custom content with one citable block for each field.",
        "Convert the form pages to high resolution images, and send them as image blocks placed before the question.",
        "Split the forms into one PDF for each page, and send the pages as separate documents with citations enabled."
      ],
      "answer": 0,
      "explanation": "Scans need text before citation.\n\nThe settings are the same, so the files explain the gap. Text cannot be selected in the older forms, which means they are scans with no extractable text. Claude can read the page images and answer correctly, but it cannot cite an image. Text recognition supplies text that can be split and cited, so references point to real passages in it. When one group of files has answers and no citations, check whether those files contain text before you change settings.\n\nA. Correct. The recognized text gives the API passages that it can split and that Claude can cite.\n\nB. Custom content helps when text exists and citations are too broad. Text cannot be selected in the older forms, so there is no text layer to extract.\n\nC. Higher resolution would help if Claude misread the pages, but the answers are correct. Claude cannot cite images, so there would still be no citations.\n\nD. Both groups have the same number of pages, so length is not the cause. A single page of a scan still has no extractable text to cite.",
      "sources": [
        "https://platform.claude.com/docs/en/build-with-claude/citations"
      ]
    },
    {
      "id": "developer-foundations-credfarmer-1-64",
      "scenario": "",
      "domain": 3,
      "stem": "At a grain trading firm, a supervisor sends SIGTERM to any print-mode audit that passes its time window. Those runs exit with code 143, and their streamed output holds no result for the last turn. The saved session stops in the middle of that turn. The reporting tool needs the turn closed before the process ends. The time window is fixed, and no stopped audit will be resumed. Which change to the supervisor setup meets this need?",
      "options": [
        "Keep SIGTERM but wait several minutes before any forced kill, and give Claude Code time to write out its result.",
        "Send SIGINT when the window passes, and stop the process only after the turn in progress has ended.",
        "Keep SIGTERM and set the variable that makes Claude Code continue an interrupted turn.",
        "Keep SIGTERM and add a SessionEnd hook that runs during shutdown and records a closing entry for the unfinished turn."
      ],
      "answer": 1,
      "explanation": "Interrupt the turn before stopping the process.\n\nThe exit code and the missing result match a run stopped by SIGTERM. On that signal Claude Code leaves the turn unfinished, records no result for it and exits. Sending SIGINT before the stop ends the turn instead, which is what the reporting tool needs. More waiting or work done after the signal comes too late, because the turn is already abandoned. Choose the signal by what must happen to the turn and not only to the process.\n\nA. Claude Code already exits by itself with code 143. More time before a forced kill does not matter, since no result is recorded on SIGTERM.\n\nB. Correct. The interrupt ends the turn in progress first, so the process is stopped only once there is no open turn.\n\nC. That variable acts when a session is resumed. These audits are not resumed, so each turn would stay open.\n\nD. The hook does run on SIGTERM, but Claude Code still leaves its turn unfinished. An extra entry from a script does not end that turn.",
      "sources": [
        "https://code.claude.com/docs/en/headless"
      ]
    },
    {
      "id": "developer-foundations-credfarmer-1-65",
      "scenario": "",
      "domain": 4,
      "stem": "In a logistics company's coding-agent eval, one task passes in 0 of 40 trials across two strong models that do well on similar tasks. The task asks for a database migration script. The eval owner has read all 40 transcripts: each script runs correctly, saved in one of several sensible folders. The grader opens one fixed path, which the deployment job also depends on but the task does not mention, and reports a missing file. What should the owner do next?",
      "options": [
        "Read a sample of the failed transcripts, and sort them by cause before the task or the grader is changed for another run.",
        "Change the grader to search the whole workspace, and give a pass to a script that runs correctly from any folder it finds.",
        "Add the expected location to the task text, and check that a reference solution passes the grader before another run.",
        "Split the grade in two, with credit for a script that runs correctly and a separate score for the folder it was saved in."
      ],
      "answer": 2,
      "explanation": "Zero passes can mean a broken task.\n\nThe transcripts show the work done correctly, and the grader rejects it for a requirement the task does not state. No passes from strong models, over many trials, most often points to a faulty task and not to a weak agent. The deployment job needs the path, so the requirement stays and the task has to state it. A reference solution that passes shows that the task can be solved and that the grader is set up correctly. Check the test before you judge the agent.\n\nA. This is the right start when nobody has looked. The owner has read all 40 transcripts and knows that one unstated path is the cause.\n\nB. This suits a path that nothing needs. The deployment job depends on this one, so the eval would pass scripts that cannot be deployed.\n\nC. Correct. It removes the hidden requirement, and the reference solution proves that the task is solvable and the grader works.\n\nD. This suits a task where the parts differ in difficulty. The agent is still not told the folder, so the second score measures luck.",
      "sources": [
        "https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents"
      ]
    },
    {
      "id": "developer-foundations-credfarmer-1-66",
      "scenario": "",
      "domain": 8,
      "stem": "A law firm's research agent uses the built-in web search tool. A new policy says a company gateway must check each search query for client names and stop bad queries before any search runs. The app already drives a loop for its own client tools. Logs show that on turns that use only search, the queries first reach the app inside the finished response. Which change meets the policy?",
      "options": [
        "Replace web search with the built-in web fetch tool, so that Claude opens only the pages that the firm's prompt lists.",
        "Set an allowed domains list on the built-in web search tool, so that searches reach only approved legal research sites.",
        "Define a custom search tool that the app runs through the gateway, and remove the built-in web search tool from each request.",
        "Pass the search blocks in each finished response through the gateway, and drop any answer whose query named a client."
      ],
      "answer": 2,
      "explanation": "Run the search yourself to inspect queries first.\n\nWeb search is a server-executed tool, so Anthropic runs each query and the app sees it only after execution is complete. The policy needs a stop before any search runs, which only a tool the app executes can give. A custom search tool goes through the existing client loop, so the gateway sees each query first and can refuse it. When a control must act before an operation happens, the operation has to run where you can intercept it.\n\nA. This suits reading known pages. Web fetch is also run by Anthropic's servers, so its requests still go out without passing the gateway.\n\nB. This suits limiting which sources come back. A client name in the query still leaves the firm, because the domain list does not inspect queries.\n\nC. Correct. The app runs the tool, so each query reaches the gateway first and a bad one is stopped before any search.\n\nD. This suits auditing after the fact. The logs show the query has already run by the time the response arrives, so the policy is broken.",
      "sources": [
        "https://platform.claude.com/docs/en/agents-and-tools/tool-use/how-tool-use-works"
      ]
    },
    {
      "id": "developer-foundations-credfarmer-1-67",
      "scenario": "",
      "domain": 3,
      "stem": "A platform developer at an insurer has an api-conventions skill that lists naming, error and paging rules. Since the developer added context: fork to save tokens, each endpoint request starts a subagent that has Edit and Write, makes no tool calls and replies 'Conventions noted, ready to help'. The trace shows this reply arriving before any code is written. Endpoints then written in the main conversation break the rules, which they followed before the change. Which explanation fits the evidence?",
      "options": [
        "The forked subagent runs in the background, so its answer reaches the main conversation too late to shape the endpoint.",
        "The skill's description is too vague, so Claude does not pick the skill when a request is about an endpoint.",
        "The rules reach only the subagent, which is given no work to carry out, so the conversation that writes the endpoint no longer receives them.",
        "The agent type chosen for the fork cannot change files, so the subagent reads the rules without being able to apply them."
      ],
      "answer": 2,
      "explanation": "Guidelines need the main conversation.\n\nThe skill is reference material with no task in it. With a fork, the skill text becomes the prompt of a subagent that has its own context, so it acknowledges the rules and stops. The conversation that writes the endpoint never receives them. Fork a skill when it holds a complete task, and let guidelines run inline where the work happens.\n\nA. The trace shows the reply arriving before any code is written, so timing was not the limit. The reply also held nothing that could shape an endpoint.\n\nB. Each endpoint request starts the subagent, so the skill is being picked. The failure comes after that point.\n\nC. Correct. The quick empty reply shows a subagent with no task, and the rules were followed only while they loaded into the main conversation.\n\nD. The trace says the subagent has Edit and Write and made no tool calls. It did not try to change a file and fail.",
      "sources": [
        "https://code.claude.com/docs/en/skills"
      ]
    },
    {
      "id": "developer-foundations-credfarmer-1-68",
      "scenario": "",
      "domain": 5,
      "stem": "After a telecom support-desk agent moves to a newer model, regression accuracy is unchanged but cost per ticket has risen. The old model retires next quarter. Token counts for identical text match on both models, and effort is set to the value the sweep chose. Traces show the new model repeating each lookup and writing long self-checks. The system prompt still says to verify twice and be maximally thorough, lines added years ago for an older model that skipped steps. What change best brings cost down?",
      "options": [
        "Move the agent to a smaller model tier with the same system prompt, then confirm on the suite that accuracy holds at the lower price.",
        "Cap max_tokens on each turn so that the long self-checks are cut short and cost per ticket falls back toward the old level.",
        "Keep the previous model in production until it retires, since it reached the same accuracy on the suite at a lower cost per ticket.",
        "Remove the lines written to push the older model through each step, then rerun the suite to confirm accuracy holds at lower cost."
      ],
      "answer": 3,
      "explanation": "Old compensating instructions cost money on newer models.\n\nThe tokenizer and effort are ruled out, and the traces show the new model doing exactly what the old lines ask: repeat lookups and long checks. Those lines were written to push a model that skipped steps, and a newer model follows them to the letter, paying for extra rounds with no gain in accuracy. Removing them and rerunning the suite fixes the cause. The idea to take away: audit the prompt against each new model, because text written for an old one turns into cost.\n\nA. The same lines would drive extra work on a smaller tier too, and its quality on this task would have to be proved again from the start.\n\nB. A cap ends turns part way through, which can cut off answers. It treats the long checks as a symptom and leaves the lines that cause them in place.\n\nC. The old model retires next quarter, so staying on it only delays the problem. The extra cost comes from prompt lines that can be removed now.\n\nD. Correct. The traces tie the extra work to old instructions that the new model follows literally, so removing them cuts cost and the suite confirms accuracy.",
      "sources": [
        "https://platform.claude.com/docs/en/about-claude/models/optimizing-for-cost-and-intelligence"
      ]
    },
    {
      "id": "developer-foundations-credfarmer-1-69",
      "scenario": "",
      "domain": 4,
      "stem": "A vaccine company's platform uses Claude with the default server-side fallback. Declines in the cyber category are answered by the fallback model. Declines in the bio category reach staff unanswered, and the model's documentation says fallback does not retry that category. The one other model the company has approved also declined these requests, and the attempts were billed. The lab work is lawful and will go on for years. Which plan should the platform engineer choose?",
      "options": [
        "Open a defect on the fallback setting, and hold the bio requests in a queue until it retries them in the same way that it does for cyber.",
        "Apply for the program that verifies life sciences work, and show staff a clear message about declined requests until it is approved.",
        "Add a step that replaces lab terms with neutral words before a request is sent, and restores them in the reply.",
        "Resend each declined request to the same model with a growing delay, and alert an engineer after the last attempt."
      ],
      "answer": 1,
      "explanation": "Lasting lawful work needs the verified route.\n\nThe evidence rules out the quick recoveries. Fallback works for one category and is documented not to retry the other, and the only other approved model declined too, at a cost. Repeated declines under these conditions give the team a reason to seek a review. The official route is to apply for verification of life sciences work, with an honest message to staff until then. Match the recovery to the refusal category rather than to the stop reason alone.\n\nA. The documentation says that fallback does not retry this category. The setting works as designed, so the queued requests would wait for a change that is not due.\n\nB. Correct. Verification lets the company request a review of its life sciences work. Staff can be told when a request was declined.\n\nC. Hiding what the request is about works around a safeguard. It also leaves the company's real work exposed to more declines.\n\nD. The decline is about the content of the request, so waiting does not change it. The earlier attempts show that repeats can also be billed.",
      "sources": [
        "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/prompting-claude-sonnet-5-5",
        "https://platform.claude.com/docs/en/build-with-claude/refusals-and-fallback"
      ]
    },
    {
      "id": "developer-foundations-credfarmer-1-70",
      "scenario": "",
      "domain": 5,
      "stem": "A literature-review agent has a 40,000-token system prompt and uses server-side compaction when its context grows. Its only breakpoint is the one automatic caching places on the latest message. Normal turns read almost everything from cache. The first request after each compaction reads nothing and writes the system prompt and the summary together. Compactions are frequent, and the context limit stops the team from raising the trigger. What should the agent developer change?",
      "options": [
        "Add an explicit breakpoint after the whole system prompt, so that only the summary is written after each compaction.",
        "Give the automatic breakpoint the one-hour lifetime, so that the cached prefix lasts from one compaction to the next.",
        "Copy each new summary into the system prompt, so that the summary and the fixed instructions are cached as one block.",
        "Turn off automatic caching and place one breakpoint on the summary block, so that the summary is cached as soon as it exists."
      ],
      "answer": 0,
      "explanation": "Cache the system prompt apart from the history.\n\nAfter a compaction the history is replaced by a summary, so the only cache entry, which ended at the latest message, no longer matches. With no cache entry ending at the system prompt, the 40,000 fixed tokens are written again every time. A breakpoint on the final block of the system prompt gives it its own entry, which stays valid through compaction. Give any large part that stays fixed while the history changes a breakpoint of its own.\n\nA. Correct. The system prompt gets an entry of its own that compaction does not touch, so only the new summary is written after each compaction.\n\nB. The entry is lost because the history it covered was replaced, not because it expired. A longer lifetime cannot make a replaced prefix match.\n\nC. Editing the system prompt after each compaction changes the prefix itself, so the whole prompt would be written again every time.\n\nD. With one breakpoint after the summary, the system prompt has no entry of its own. When the next compaction replaces the summary, the system prompt is written again.",
      "sources": [
        "https://platform.claude.com/docs/en/build-with-claude/compaction-threshold"
      ]
    }
  ]
};
