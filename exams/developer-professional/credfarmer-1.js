// Claude Certified Developer – Professional · Cred Farmer mock 1
// Source: Cred Farmer, https://credfarmer.com/ (unofficial practice material)
window.EXAM_DATA = {
  "id": "developer-professional/credfarmer-1",
  "name": "Cred Farmer mock 1",
  "kind": "mock",
  "title": "Claude Certified Developer – Professional",
  "subtitle": "Cred Farmer mock 1 · 70 questions",
  "timeLimitSec": 7200,
  "passScaled": 720,
  "note": "Unofficial CCDV-P practice by Cred Farmer: 70 questions in 120 minutes, like the real exam, weighted by the exam guide's domains. 5 are multiple response: the question says how many answers to select, and it scores only when every pick is right.",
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
      "id": "developer-professional-credfarmer-1-1",
      "scenario": "",
      "domain": 5,
      "stem": "A health information service tests a newer model against its current one. Only the treatment arm sets fallbacks, with the current model as the fallback. Treatment quality is two points lower. In treatment logs, 11% of responses show the current model in the top-level model field, mostly on medication topics, and once a conversation shows it, later turns show it too. The team must judge the newer model's own answers. Which step comes first?",
      "options": [
        "Compare conversations that the newer model served throughout with control conversations on the same subjects, and report the others as a separate group.",
        "Drop the first response in each conversation that shows the current model, keep the turns that follow it, and recompute the treatment score.",
        "Stop the test and record a loss of two points for the newer model, since assignment was random and both arms had enough conversations.",
        "Repeat the treatment arm in quiet hours with higher rate limits, since requests pass to the current model when the newer one is overloaded."
      ],
      "answer": 0,
      "explanation": "Check which model answered each conversation.\n\nThe treatment score mixes two models, because a fallback answered some requests and then kept those conversations. It also skews by topic, since the switch came mostly on medication questions. To judge the newer model's own answers, use conversations it served throughout, and compare them with control conversations on the same topics so that the mix is fair. Read the model that served each response before you credit a result to the model you requested.\n\nA. Correct. It isolates answers the newer model wrote, matches topics so the comparison is fair, and keeps the fallback conversations visible.\n\nB. After a fallback, later turns in that conversation go straight to the fallback model. Removing only the first such response leaves the rest of the mix in the score.\n\nC. Random assignment makes the arms comparable, but the treatment arm is the newer model plus a fallback. Its loss cannot be put on the newer model alone.\n\nD. Fallback starts when a safety classifier declines a request. Overload and rate limit errors are returned to the caller, so quieter hours would not change the share.",
      "sources": [
        "https://platform.claude.com/docs/en/build-with-claude/refusals-and-fallback"
      ]
    },
    {
      "id": "developer-professional-credfarmer-1-2",
      "scenario": "",
      "domain": 3,
      "stem": "Geospatial research agents start their jobs at 17:00. At 01:00 an export job copies the sessions created since its previous run into a trace store, if their status is idle or terminated. A classifier reads all the stored sessions, and its summary shows zero failures among sessions longer than eight hours. The live console shows dozens of such sessions each week, and many of them fail by morning. What should the team do first, before it reports a failure rate for long sessions?",
      "options": [
        "Widen the summary from one week of stored sessions to eight, so that the zero rests on a larger group of long ones.",
        "Run the export once by hand with a start date weeks back, so that long sessions that have since ended reach the classifier.",
        "Have engineers label a sample of long transcripts from the store, and retune the classifier where it misses late failures.",
        "Change the export to also copy sessions whose status is running, so that jobs still active at 01:00 are stored that same night."
      ],
      "answer": 1,
      "explanation": "Check what the export leaves out first.\n\nA job that starts at 17:00 and runs longer than eight hours is still running at 01:00, so the export skips it. The next run takes only sessions created after the previous run, so it never comes back for the skipped one. The zero therefore describes an empty group. A run that reaches back adds those sessions, which have ended by now. The nightly gap still needs its own fix later. Before trusting a rate, ask which traces could not enter the data.\n\nA. Each week loses its long sessions in the same way, so eight weeks of stored sessions still hold none of them. A wider window helps a small group, not a missing one.\n\nB. Correct. Long sessions are still running at 01:00 and later runs do not look back, so a run by hand that reaches back puts them in front of the classifier.\n\nC. These sessions were skipped by the export, so the store has no such transcripts to label. Retuning would fit a classifier that had read long sessions and missed failures.\n\nD. A session copied while running holds only the turns taken before 01:00. Many long jobs fail later that night, so the classifier would still see no failure.",
      "sources": [
        "https://platform.claude.com/cookbook/managed-agents-cma-dreaming-with-a-dynamic-workflow"
      ]
    },
    {
      "id": "developer-professional-credfarmer-1-3",
      "scenario": "",
      "domain": 5,
      "stem": "A government department loads 14 Skills together for its staff. Three of them handle tables for tax, payroll and grants, and each has its own owner and passed its own review. A new reporting Skill passed every case in its own suite when loaded alone. Its description reads: use for any work with tables. The suites of the three table Skills were last run before the new Skill existed. What should the Skills reviewer do before approving the new Skill?",
      "options": [
        "Ask the author to add more cases to the new Skill's own suite, so that its triggering is tested across a wider range of tables.",
        "Merge the three table Skills and the new Skill into one table Skill, so that no two descriptions can compete for the same request.",
        "Approve it for all staff and watch user complaints for a month, since tax and payroll staff will report wrong routing quickly.",
        "Run the suites of the active Skills with the new Skill loaded, and narrow its description if it takes requests meant for the others."
      ],
      "answer": 3,
      "explanation": "Test a new Skill beside the Skills it may displace.\n\nThe new Skill was only tested alone, and its description is broad enough to claim requests the three table Skills now handle. Their suites have not run since it existed, so nobody knows whether it steals their triggers. Running the active Skills' suites with the new one loaded measures that, and a narrower description fixes it if it does. A Skill needs to pass on its own and alongside the existing set before it is approved.\n\nA. Run alone, the new Skill has no other Skill to compete with, so more cases in its own suite cannot show a stolen trigger.\n\nB. This acts before any conflict is measured and throws away three Skills that passed their own reviews, with owners who rely on them.\n\nC. Tax and payroll work would meet the conflict first, so staff become the test and wrong output reaches real work before anyone measures it.\n\nD. Correct. It measures whether the new Skill takes the other Skills' requests, and narrowing the description is the fix if it does.",
      "sources": [
        "https://platform.claude.com/docs/en/agents-and-tools/agent-skills/enterprise"
      ]
    },
    {
      "id": "developer-professional-credfarmer-1-4",
      "scenario": "",
      "domain": 2,
      "stem": "End-to-end accuracy on a utility company's customer portal fell nine points after a release that changed both the chunk store host and the answer prompt. On the fixed retrieval set, precision, recall and reciprocal rank are unchanged. In a sample of newly failing questions, every gold chunk is in the prompt, and the answers leave out conditions that the chunk states. Where should the incident lead start?",
      "options": [
        "Roll back the chunk store host first, since a host move can change which chunks are returned under live load.",
        "Rebuild the retrieval test set from recent live questions, since the fixed set may no longer match what customers ask.",
        "Start with the answer prompt change, and compare old and new prompts on the failing questions with the same chunks.",
        "Raise the number of chunks retrieved for each question, so the conditions the answers leave out are more likely present."
      ],
      "answer": 2,
      "explanation": "Steady retrieval points to the generation step.\n\nTwo things changed, so the first job is to find the stage that broke. Retrieval measures are unchanged, and the failing cases already hold the gold chunk, so the retrieval stage still delivers what is needed. The answers drop conditions that are right in front of the model, which is a generation failure, and the prompt is the generation change in this release. The idea to take away: evaluate retrieval and the end-to-end system separately, then start where the evidence places the fault.\n\nA. The failing live cases already contain the gold chunk, so the host is delivering the right content and a rollback tests the wrong change.\n\nB. The failing cases were read and hold the right chunks, so a new retrieval set would not explain why the answers drop conditions.\n\nC. Correct. Retrieval still delivers the gold chunk, and the answers drop conditions it states, which points to the prompt change.\n\nD. The needed chunks are already present in the failing cases, so more chunks only add text the answers do not need.",
      "sources": [
        "https://platform.claude.com/cookbook/capabilities-retrieval-augmented-generation-guide"
      ]
    },
    {
      "id": "developer-professional-credfarmer-1-5",
      "scenario": "",
      "domain": 1,
      "stem": "An insurer runs claims agents on five Agent SDK workers that share one session store. Follow-ups that resume by ID succeed on the worker that ran the first turn and fail with no conversation found on the others. The store holds complete, readable rows for these sessions, and the adapter passes the conformance suite. Autoscaling replaces workers each hour. The launch script makes a new folder such as /jobs/run-8f21 for each run and passes it as cwd. Which change lets any worker resume a session?",
      "options": [
        "Add retries and deduplication to the adapter's append method, so that each transcript batch reaches the shared database before a run ends.",
        "Start the follow-up from the same working directory path as the first run, so that the store lookup uses the same key.",
        "Replace resume by ID with the continue option, so that the SDK picks the newest session in the store.",
        "Copy each finished transcript file to the other running workers, so that whichever one receives the follow-up can load it locally."
      ],
      "answer": 1,
      "explanation": "The store key includes the working directory.\n\nThe rows are complete, so writing works and reading is what fails. The store addresses a transcript by a project key that encodes the working directory together with the session ID. A random folder per run gives the follow-up a different project key, so the lookup returns nothing. The first worker succeeds only because its local transcript is still on disk. Durable state is only useful if the next process can build the same address for it.\n\nA. The rows are already complete and readable, so no batch was lost. More reliable writes do not help a lookup that uses a different key.\n\nB. Correct. The project key is built from the working directory, so a matching path makes the second lookup find the rows that the first run stored.\n\nC. Continue also searches the store under the current working directory, so a new random folder still has no earlier session to find.\n\nD. Workers that autoscaling adds later were not there to receive the copy, so follow-ups would still fail on them. The store stays unusable.",
      "sources": [
        "https://code.claude.com/docs/en/agent-sdk/session-storage"
      ]
    },
    {
      "id": "developer-professional-credfarmer-1-6",
      "scenario": "",
      "domain": 8,
      "stem": "A detection script reports a top-tier breach on a ticket checkout endpoint: the 5xx rate reads 2.3 percent against a 30-day mean of 0.3 percent. The config for that tier lists two routes, a pull request into the review gate or the pre-approved rollback-deploy runbook. A release went out nine minutes before the breach, and the rollback is rehearsed weekly. The agent has traced the fault to a pool size changed in that release. Buyers are failing at checkout now. What should the agent do first?",
      "options": [
        "Post the diagnosis to the on-call channel and wait for an engineer to approve a rollback, since the change touches live production traffic.",
        "Set the pool size back on the running service through its admin console, then open a pull request that records the same change for review.",
        "Trigger the rollback-deploy runbook now, then write up the finding as an intent document so the pool fix goes through normal review.",
        "Open a pull request that restores the old pool size, so that the review gate decides on the fix before anything changes in production."
      ],
      "answer": 2,
      "explanation": "Pre-approved rollback stops harm while the fix is reviewed.\n\nBuyers are failing now, a release landed minutes before the breach, and the tier config allows a pre-approved rollback runbook that is rehearsed weekly. Running it stops the harm through a route that was approved in advance. The code fix still belongs in review, so the agent writes up what it found for the normal pipeline. At the top tier, the agent acts only through the listed routes, and it picks the route that ends customer impact fastest when a fresh release is the cause.\n\nA. Diagnosing and waiting for a person fits the lower tier. At this tier the rollback runbook was approved in advance, so waiting only prolongs the outage.\n\nB. Changing the live service by hand is quicker than review, but it is not one of the two routes the tier config allows the agent to take.\n\nC. Correct. The rollback is a listed, pre-approved and rehearsed route that ends the failures at once, and the written finding sends the real fix through review.\n\nD. A pull request is an allowed route, but buyers keep failing at checkout until people review, merge and release it. The rollback stops the harm sooner.",
      "sources": [
        "https://academy.claude.com/courses/ai-native-sdlc-playbook/closing-the-loop-on-metrics"
      ]
    },
    {
      "id": "developer-professional-credfarmer-1-7",
      "scenario": "",
      "domain": 1,
      "stem": "Four developers at a claims-software firm run their own agent loop on the Messages API. Ticket data for two quarters shows more than half their time goes to context compaction, sandbox patches, resuming interrupted runs and retuning the loop after each model release. Runs last up to an hour and work on files. Buyers choose the firm for its claims rules, not its runtime. Legal has approved storing session history with the provider, sandboxes may run in the provider's cloud, and nothing needs custom control inside the loop. What should the CTO decide?",
      "options": [
        "Adopt the Claude Agent SDK on the firm's own cluster, so the loop arrives already tuned and the team keeps full control of hosting.",
        "Rebuild the loop on the client SDK's tool runner, which removes the hand-written call and reply code the team maintains today.",
        "Move the agent to Claude Managed Agents, and put the hours the team saves into the domain work that sets the firm's product apart.",
        "Keep the loop on the Messages API and wrap it in a third-party graph framework, which gives the team a standard structure for steps."
      ],
      "answer": 2,
      "explanation": "Hand off harness upkeep that does not set you apart.\n\nThe tickets show the team spends most of its time on harness work: compaction, sandboxes, resuming runs and retuning after model releases. None of that is why buyers choose the firm. Legal has cleared provider-stored history and cloud sandboxes, and the loop needs no custom control. That removes the usual reasons to run your own harness. A managed harness takes over the loop, sandboxes and sessions, and it evolves with the model, so the team can work on its domain rules.\n\nA. The SDK supplies a tuned loop, but the team still hosts the processes, keeps session state and isolates execution. Nothing in the stem calls for self-hosting.\n\nB. The tool runner removes call and reply code, but compaction, sandboxes, sessions and resuming runs stay with the team, and those are where the time goes.\n\nC. Correct. Each blocker to a managed harness is cleared, and it takes over the loop, sandboxes, sessions and retuning that eat the team's time.\n\nD. A framework adds a layer above the same loop, and the team still owns compaction, sandboxes, resuming runs and retuning after each release.",
      "sources": [
        "https://claude.com/blog/building-with-claude-managed-agents"
      ]
    },
    {
      "id": "developer-professional-credfarmer-1-8",
      "scenario": "",
      "domain": 4,
      "stem": "A quality engineer at a property manager reviews sixty wrong answers from a lease assistant against what the model was given. In fifty-four, the clause that settles the question was in the prompt, inside a long lease, yet the answer states terms found nowhere in the lease. The system prompt already limits Claude to the lease text. Retrieval has not changed, and the six cases without the clause are tracked separately. Users rarely open the lease. What change most directly targets the fifty-four?",
      "options": [
        "Show each answer beside a link to the lease section it drew on, so that users can confirm the clause before they act on the stated terms.",
        "Have Claude first extract word-for-word quotes from the lease that bear on the question, answer only from those quotes, and retract any claim it cannot support.",
        "Re-index the leases with contextual embeddings and add a reranker, so that the clause that settles each question ranks first among the retrieved chunks.",
        "Restate the lease-only rule in the assistant's instructions, telling Claude to set aside its general knowledge of tenancy terms whenever it answers a question."
      ],
      "answer": 1,
      "explanation": "The clause was present, so fix generation.\n\nIn fifty-four of sixty cases the right clause reached the prompt, yet the answer invented terms. Retrieval did its job, and the prompt already limits Claude to the lease, so what failed was the writing of the answer from a long text. Asking Claude to pull exact quotes first, answer from them and retract unsupported claims ties each answer to the lease. Users rarely open the lease, so a link would not catch the errors. Find which stage failed before you change anything.\n\nA. Users rarely open the lease, so a link leaves the invented terms in the answer and relies on a check that users do not make.\n\nB. Correct. The clause was already in the prompt, so grounding the answer in quoted lease text targets the invented terms directly.\n\nC. The right clause already reached the prompt in fifty-four cases. Better ranking improves retrieval, which is not the stage that failed here.\n\nD. The system prompt already limits Claude to the lease text and the errors happened anyway, so one more line of the same instruction adds little.",
      "sources": [
        "https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations"
      ]
    },
    {
      "id": "developer-professional-credfarmer-1-9",
      "scenario": "",
      "domain": 5,
      "stem": "One Claude judge call scores hotel concierge replies for factual accuracy, tone and completeness. To test it, a machine learning engineer had 60 replies reworded to sound warmer, with each fact and detail left in place. Human accuracy scores did not move. The judge's accuracy score rose on 47 of the 60 and fell on none. The rubric already says that warm wording must not affect accuracy, and the product team reads the three scores separately. Which change should be tried next on the 60 pairs?",
      "options": [
        "Replace the three scores with a single overall score, and describe in the rubric what a strong, average and weak reply contains.",
        "Move the line about warm wording up to the prompt's opening, and repeat it in firmer words beside the accuracy criterion.",
        "Run the same judge prompt five times on each reply, and use the mean of the five accuracy scores in the results.",
        "Write a structured rubric for each of the three qualities, and score each one in a separate judge call."
      ],
      "answer": 3,
      "explanation": "Score each quality in its own call.\n\nOnly the warmth of the wording changed, yet the accuracy score rose almost everywhere while human scores stayed still. One quality is leaking into another inside a shared call, and the line in the rubric about warm wording has failed to stop it. Giving each quality a structured rubric and its own call separates the judgments, and the same 60 pairs will show whether it worked. When an instruction to keep scores apart has no effect, change how the grading is divided.\n\nA. The warmth effect would still be inside the number, and nobody could see it. The product team would also lose the three scores it reads.\n\nB. The rubric already says this and the leak remains. A firmer line still leaves the judge rating all three qualities together in one call.\n\nC. The scores move in one direction, on 47 replies up and none down. Averaging steadies random noise, but it repeats a consistent leaning.\n\nD. Correct. Scoring accuracy in its own call with its own rubric removes the task of rating tone from that judgment, which is where the leak appears.",
      "sources": [
        "https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents"
      ]
    },
    {
      "id": "developer-professional-credfarmer-1-10",
      "scenario": "",
      "domain": 7,
      "stem": "An integration engineer at a freight carrier runs a cloud Managed Agents session that calls a partner's tracking API. The partner's OAuth client secret is stored as a vault environment variable credential, limited to the partner's token host and API host. A session transcript shows sandbox command output that contains a working access token. The command made a client-credentials request, and the client secret itself never appeared in any output. Which change stops live tokens reaching the sandbox while the agent keeps calling the tracking API?",
      "options": [
        "Rotate the partner's client secret now and give the new one a shorter expiry, because a secret that produced a leaked token has to be treated as already exposed.",
        "Narrow the credential's allowed hosts to the partner's API host alone, so the secret is no longer substituted into requests sent to the token host.",
        "Add a system prompt rule saying the agent must not print tokens in command output, and alert on transcripts that match the partner's token format.",
        "Run the token exchange in the engineer's own application and store the resulting token in the vault, so the sandbox holds only a placeholder."
      ],
      "answer": 3,
      "explanation": "Fetched tokens come back to the sandbox unredacted.\n\nVault substitution works only on the way out. The stored secret was swapped in at egress, but the token the partner returned came back into the sandbox in plain text, where any code can read it. Doing the exchange in the engineer's own application and storing the resulting token in the vault means the sandbox only ever holds a placeholder, and the agent can still call the API. For any exchange-based flow, fetch the token yourself and vault the result.\n\nA. The secret was never exposed, so rotating it fixes nothing, and the next exchange in the sandbox would return another live token in the same way.\n\nB. This stops the exchange from working at all, so the agent would have no token and could no longer call the tracking API, which the stem requires.\n\nC. The token response still lands inside the sandbox whether or not it is printed, and an alert only detects the exposure after it has happened.\n\nD. Correct. Doing the exchange outside the sandbox and vaulting the resulting token means the sandbox never receives a live token, and outbound calls still get it substituted at egress.",
      "sources": [
        "https://platform.claude.com/docs/en/managed-agents/vaults"
      ]
    },
    {
      "id": "developer-professional-credfarmer-1-11",
      "scenario": "",
      "domain": 3,
      "stem": "A parcel tracking chatbot calls the API through the SDK, and its request spans succeed 99.98 percent of the time, as they did last month. Over ten days the 95th percentile span duration went from 4 to 11 seconds, while tokens per request and generation speed stayed flat. The share of successful spans that carry a resend count rose from 1 to 18 percent. Last month's outage began the same way. Which changes would let the site reliability engineer see the next one early? (Select TWO.)",
      "options": [
        "Tighten the availability SLO from 99.9 to 99.99 percent, so that a small fall in successful spans pages sooner.",
        "Add a latency SLO on the 95th percentile span duration, and alert when it climbs well past its normal range.",
        "Add an alert on tokens per request against its baseline, so that a rise in work per request pages the same day.",
        "Turn off SDK retries for a week, so that upstream failures show in the availability SLI instead of being absorbed.",
        "Add an SLI on the share of requests that needed a resend, and alert when it rises above its usual level."
      ],
      "answer": [
        1,
        4
      ],
      "explanation": "Retries hide failures from success rates.\n\nOne span covers the whole call including retries, so a request rescued by a retry still counts as a success and the availability rate barely moves. The trouble shows in two other places. The resend count marks every request that needed another attempt, and its share rose from 1 to 18 percent. The extra attempts also stretch span duration, which nearly tripled at the 95th percentile while generation speed was flat. Watch retry share and tail latency beside availability.\n\nA. Retried requests that succeed count as good, so the success rate stays near 99.98 percent and a tighter target still barely moves.\n\nB. Correct. Each span includes its retries, so the jump in tail duration shows upstream trouble while success looks normal.\n\nC. Tokens per request are flat, so this alert stays quiet. The extra time comes from repeated attempts, not more work.\n\nD. Users would meet the errors that retries now absorb. That trades a hidden signal for real failures in front of customers.\n\nE. Correct. The resend count shows each request that needed another attempt, and its rise from 1 to 18 percent is the early sign.",
      "sources": [
        "https://platform.claude.com/cookbook/observability-opentelemetry-tracing"
      ]
    },
    {
      "id": "developer-professional-credfarmer-1-12",
      "scenario": "",
      "domain": 7,
      "stem": "An estate agency software vendor runs an MCP proxy that signs in to a CRM with one fixed client ID and lets MCP clients register themselves. A user who had connected before clicked an emailed link that started a sign-in for an unknown client registered that morning, and saw no consent screen. The proxy then sent its authorization code to that client's registered redirect address. The CRM still held its consent cookie for the fixed ID. Which change should the MCP server developer make?",
      "options": [
        "Check each redirect address against the client's registered list with exact matching, so that a code goes only where that client registered.",
        "Show the proxy's own consent page for each new client, naming the client and its redirect address, before forwarding the user to the CRM.",
        "Validate the audience of every token sent to the proxy, so that tokens the CRM issued for other services are rejected at the door.",
        "Require PKCE on every authorization request from the proxy's clients, so that a stolen authorization code cannot be exchanged without its verifier."
      ],
      "answer": 1,
      "explanation": "The proxy must ask consent for each client.\n\nThe CRM saw its own fixed client ID and an existing consent cookie, so it skipped the consent screen. The unknown client started the flow itself, so its redirect address was registered and it held its own PKCE verifier. The CRM cannot tell the proxy's clients apart, so the proxy has to. Its own consent page for each client, naming the redirect address, puts the user's agreement back before the CRM step. A shared client ID needs consent at the proxy.\n\nA. Exact matching stops a code going to an unregistered address, but this address was the unknown client's own registered one, so it passes.\n\nB. Correct. The user now approves each new client and its redirect address at the proxy, before the CRM's saved consent can be reused.\n\nC. The proxy issued this code and token itself for its own clients, so an audience check at the proxy would accept the unknown client's token.\n\nD. The unknown client started the sign-in itself, so it created and holds its own verifier and can exchange the code without stealing anything.",
      "sources": [
        "https://modelcontextprotocol.io/docs/2026-07-28/tutorials/security/security_best_practices"
      ]
    },
    {
      "id": "developer-professional-credfarmer-1-13",
      "scenario": "",
      "domain": 6,
      "stem": "A hospital bed agent's system prompt strongly asks for independent lookups to be made together. In each session, the first reply asks for four lookups at once. By the sixth turn Claude asks for one at a time, although the lookups are still independent. The harness runs a reply's calls concurrently, then appends a user message per result. Each result carries the right call id, none is missing or failed, and the messages hold no other text. Starting a new session brings back the four-call replies. Which change fixes the cause?",
      "options": [
        "Send an error result back for each call that the harness skips or cannot finish, with a short reason in it.",
        "Send each result back ahead of any status text in its user message, and match it to its call by id.",
        "Send the results of one reply back in a single user message, with a result block for each call in it.",
        "Repeat the request for joint lookups in the text that goes back with the results, as well as in the system prompt."
      ],
      "answer": 2,
      "explanation": "The history teaches how to call tools.\n\nThe prompt is the same in each turn, and new sessions batch well, so the change comes from what the harness adds to the history. Sending each result in its own user message teaches Claude to avoid parallel calls. One message with all the results of a reply keeps the pattern intact. When a habit fades over a session, look at the history that your loop writes.\n\nA. An error result is right for a call that was not run. Here no result is missing or failed, so nothing would change.\n\nB. Text before the results would be a fault, and so would a wrong id. The messages hold no text and the ids are right.\n\nC. Correct. Results returned in one message keep parallel calls going, while separate messages teach Claude to stop making them.\n\nD. The first turns already follow the prompt. The history is what changes between the first turn and the sixth, and it would still teach the opposite.",
      "sources": [
        "https://platform.claude.com/docs/en/agents-and-tools/tool-use/parallel-tool-use"
      ]
    },
    {
      "id": "developer-professional-credfarmer-1-14",
      "scenario": "",
      "domain": 5,
      "stem": "An online retailer compares two writing models, A and B, on product copy. A Claude judge and eight editors read the same 400 pairs with names hidden and each pair shown in both orders. The judge runs on the same model as A and prefers A in 71% of pairs, about equally in both orders. The editors, whose picks agree with each other closely, prefer A in 49%. The judge's explanations often praise phrasing habits common in A's copy. What should the applied scientist do with the judge?",
      "options": [
        "Keep the judge and report its result, since it picks the same copy in both orders and cites the writing features it prefers.",
        "Rejudge the pairs with a model that wrote neither candidate, and compare its picks with the editors' before using them.",
        "Add an instruction that the judge must ignore house style and familiar phrasing, and rerun it on the same 400 pairs.",
        "Put two thousand more pairs through the judge in both orders, and let the larger sample settle whether A is ahead."
      ],
      "answer": 1,
      "explanation": "Judge with a model that wrote neither.\n\nOrder is balanced and names are hidden, so neither explains the gap. The judge shares a model with A, praises A's habits, and prefers A far more than editors who read the same pairs and agree with one another. That pattern points to a judge that favors output like its own. Using a model that wrote neither candidate removes the link, and checking it against the editors shows whether it is fit to use. Choose a judge that did not write what it grades.\n\nA. Being steady in both orders rules out a position effect, but a steady leaning is still a leaning. The editors see no difference between the models.\n\nB. Correct. It removes the link between judge and candidate, and the editors' picks then show whether the replacement can be trusted.\n\nC. The judge cannot tell which of its preferences come from sharing a model with A. An instruction leaves the source of the leaning in place.\n\nD. More pairs measure the same leaning more exactly. The gap between the judge and the editors is not caused by a small sample.",
      "sources": [
        "https://academy.claude.com/courses/introduction-to-evals/build-a-minimum-viable-eval"
      ]
    },
    {
      "id": "developer-professional-credfarmer-1-15",
      "scenario": "",
      "domain": 1,
      "stem": "During a long session, an operator added a mid-conversation system message telling a procurement agent to leave one supplier out of quotes. The agent complied for hours. On-demand compaction then summarized that part of the session, with stop reason compaction. The summary says the operator asked for the supplier to be left out, yet the next three quotes include it. The top-level system prompt and the model are unchanged. Which action correctly brings the rule back into force?",
      "options": [
        "Request the summary again with custom instructions that tell the summarizer to state the supplier rule in stronger words.",
        "Request the summary again with a larger output limit, which gives the summarizer enough room to carry over the full instruction.",
        "Put the original system message back at the start of the history, in front of the compaction block that summarized it.",
        "State the rule again in a system message directly after the next user message, and leave that message in the history."
      ],
      "answer": 3,
      "explanation": "Restate an instruction after compaction.\n\nSystem messages inside the summarized range are summarized with everything else. After the swap, their text instructions no longer apply, even though the summary may mention them. The evidence fits: the summary is complete, it records the request, and the agent stops following it. The documented repair is to state the instruction again in a system message right after the next new user turn and to keep it in the history. After each compaction, check which operator instructions were inside the range.\n\nA. The summary already reports the rule as history. Stronger wording inside the summary does not make it an operator instruction again.\n\nB. The stop reason shows the summary finished normally and it mentions the rule, so room was not what stopped the rule from applying.\n\nC. The block has to come first in the messages. A request with a summarized message in front of it is rejected.\n\nD. Correct. An instruction inside the summarized range stops applying. A new system message after the next user turn applies from that point on.",
      "sources": [
        "https://platform.claude.com/docs/en/build-with-claude/compaction-on-demand"
      ]
    },
    {
      "id": "developer-professional-credfarmer-1-16",
      "scenario": "",
      "domain": 8,
      "stem": "A release manager runs a Claude Code project that started nine threads, one for each service. Four threads came back having used the same wrong test database. Two stopped as blocked, waiting on that database. Three look sound, but no one has checked them yet. The project instructions say nothing about test data, and threads for five more services start next week. The release manager wants all nine fixed and running again today. Which plan should the release manager follow?",
      "options": [
        "Have Claude list what each thread assumed or could not reach, resolve the wrong ones, fix the project instructions once, and send one thread first.",
        "Reply inside each of the six affected threads with the correct test database, so those threads continue from where they are and the three sound ones keep running.",
        "Split the six affected tasks into smaller threads that each cover one part of a service, so each thread has less to assume and stops sooner when blocked.",
        "Add the test database to the project instructions, then send all nine tasks again as new threads, so every service starts again from the corrected setup today."
      ],
      "answer": 0,
      "explanation": "Several threads failing alike points to setup.\n\nSix threads failed on the same database, which points to one gap in the project setup, not six task faults. Listing what each thread assumed separates sound work from wrong work, including the three nobody has checked. Fixing the gap once in the project instructions protects next week's threads. Sending one thread first proves the fix before the rest go out again. Sort the threads first, fix the setup once, then test before resending.\n\nA. Correct. It sorts sound threads from wrong ones, fixes the shared gap once where all threads read it, and checks the fix on one thread before resending the rest.\n\nB. Replies fix only these six threads, while the project instructions still leave out test data, so next week's five new threads meet the same gap.\n\nC. Task size did not cause the fault, and smaller threads would read the same instructions and guess the same wrong database.\n\nD. This redoes the three threads that may already be sound and tests the fix on all nine at once, instead of proving it on one thread first.",
      "sources": [
        "https://code.claude.com/docs/en/claude-projects"
      ]
    },
    {
      "id": "developer-professional-credfarmer-1-17",
      "scenario": "",
      "domain": 2,
      "stem": "A market research agent runs for forty minutes and calls five data sources. When one source returns an error, the harness throws and starts the run again from the beginning. Traces show that the failing source is optional in most runs and stays down for hours, while the other four answer. Restarts now take half of token spend. Readers accept a report that names a missing source, but they need it the same morning. Which change fits best?",
      "options": [
        "Retry the failing source inside the tool with growing waits, and stop the run only when a set retry budget for that source is spent.",
        "Catch the source's error in the tool and report it as a tool error result, so that the run can carry on with the sources that answer.",
        "Open a circuit breaker after repeated errors, and hold the runs that use that source in a queue until a probe shows that it answers again.",
        "Save a checkpoint after each source call, and resume a stopped run from the last checkpoint, so that a restart does not repeat finished work."
      ],
      "answer": 1,
      "explanation": "Let the agent adapt to a failed tool.\n\nThe failing source is optional, down for hours, and the other four answer. Readers want a report this morning and accept one that names what is missing. A tool error tells the model which source failed, so the run can continue without it and say so. Checkpoints and retries are good safeguards for failures that stop a run or clear quickly, but here they only meet the same outage again. When a missing dependency is optional, let the agent know and degrade.\n\nA. This fits an error that clears in seconds or minutes. The source stays down for hours, so the budget runs out and the run still stops.\n\nB. Correct. The model learns that one source is missing, finishes with the other four, and can name the gap in the report.\n\nC. Waiting protects runs that need the source. Most of these do not, and readers would lose a report that the other four sources could support.\n\nD. It saves the tokens of a restart, but the resumed run meets the same error at the same source. No report comes out that morning.",
      "sources": [
        "https://www.anthropic.com/engineering/multi-agent-research-system"
      ]
    },
    {
      "id": "developer-professional-credfarmer-1-18",
      "scenario": "",
      "domain": 8,
      "stem": "Ten weeks after AI review started as comments only at a telecom operator, time to first review fell from nine hours to six minutes. Comments per pull request rose from one to six, and authors accepted most of them, nearly all marked Nit. The reviewer's severity labels have never been checked against defects found later. Production defects per 100 merges went from 3.2 to 3.1, with steady change volume and mix. A director asks whether to let the review block merges. What should the platform lead conclude?",
      "options": [
        "Grant blocking power only for comments the reviewer marks above Nit, since those few findings would rarely block a merge and target likely faults.",
        "Hold blocking power and compare defects caught before merge with defects that escape, since the figures so far show speed but not catching.",
        "Hold blocking power and raise the share of comments resolved without a human touching the branch, since that is the next measure to move.",
        "Grant blocking power now and track production defects per 100 merges each month, so that a rise after the switch shows the gate needs adjusting."
      ],
      "answer": 1,
      "explanation": "Speed and acceptance do not prove defect catching.\n\nTime to first review is a leading indicator. It shows the reviewer is fast, not that it stops faults. Accepted comments were nearly all nits, and the severity labels have never been checked, so neither acceptance nor labels show that serious defects are caught. The lagging indicator, production defects, is flat. Blocking power should wait for a comparison of defects caught before merge with those that escape. Comments resolved without a human is another leading signal, not a defect outcome.\n\nA. The severity labels have never been checked against later defects, so there is no evidence that comments above Nit point at real faults.\n\nB. Correct. The figures show faster review but flat escapes. Comparing defects caught before merge with escapes is the evidence that would justify blocking.\n\nC. Comments resolved without a human is a leading indicator of speed and activity, so moving it still would not show that defects are caught before merge.\n\nD. Defects per 100 merges are already flat with comments only, so granting first acts before any evidence that the review catches faults worth blocking on.",
      "sources": [
        "https://academy.claude.com/courses/ai-native-sdlc-playbook/ai-in-the-pr-review-loop"
      ]
    },
    {
      "id": "developer-professional-credfarmer-1-19",
      "scenario": "",
      "domain": 2,
      "stem": "A payments software company has three partner workspaces, each capped at half of the organization limit on input tokens per minute. The production workspace has no cap. Partner busy periods last for hours, and while all three are busy, production's checkout calls receive 429s, although no partner workspace is above its cap. A checkout call cannot wait for a retry. The organization limit cannot be raised this quarter, and the partner contracts let the company set their caps. Production's measured peak is about a quarter of the organization limit. What should the platform owner change?",
      "options": [
        "Lower the three partner caps so that their total plus production's measured peak fits within the organization's input token limit.",
        "Add retries with exponential backoff to the production workspace's client, so that requests rejected during partner peaks succeed later.",
        "Set an explicit input token limit on the production workspace equal to its measured peak, so that this share is kept free for production.",
        "Issue new API keys for production from a separate key set, so that its requests are metered apart from the partner workspaces' traffic."
      ],
      "answer": 0,
      "explanation": "Workspace caps are ceilings, not reservations.\n\nThe partner caps add up to one and a half times the organization limit, and the organization limit applies even when workspace limits add up to more. So busy partners can use the whole limit while staying under their caps. Lowering their caps until the total leaves production's peak free is the only change here that creates room. In short, a workspace limit caps that workspace but reserves nothing for others.\n\nA. Correct. With the partner total held below the organization limit minus production's peak, partners can no longer take the room production needs.\n\nB. Partner peaks last for hours and a checkout call cannot wait, so retries only repeat requests into a limit the partners still fill.\n\nC. A workspace limit is a ceiling on that workspace, so setting one on production reserves nothing and partners can still take the room.\n\nD. API keys in the organization draw on the same organization limit, so new keys do not separate production from the partner traffic.",
      "sources": [
        "https://platform.claude.com/docs/en/api/rate-limits"
      ]
    },
    {
      "id": "developer-professional-credfarmer-1-20",
      "scenario": "",
      "domain": 7,
      "stem": "A travel booking service on the TypeScript Agent SDK checks a refund ceiling in its canUseTool callback. Its custom tool issue_refund is listed by bare name in allowedTools so that small refunds run with no prompt. Last week a refund four times the ceiling went through, and issued refunds cannot be reversed. The callback log shows search and email calls but no refund. Other teams reuse this configuration and often add allow rules or switch the permission mode to auto. Which change enforces the ceiling on every refund?",
      "options": [
        "Move the ceiling check into a PreToolUse hook on issue_refund that denies larger amounts, so it runs before any allow rule or permission mode decides.",
        "Remove issue_refund from allowedTools, so each refund call reaches the canUseTool callback, which approves amounts under the ceiling with no prompt.",
        "Add a PostToolUse hook on issue_refund that compares each amount with the ceiling and starts a reversal with the payment provider for larger refunds.",
        "Set the permission_policy of issue_refund to always_ask, so that no allow rule can approve a refund and each call reaches the ceiling check."
      ],
      "answer": 0,
      "explanation": "A pre-approved tool never reaches the callback.\n\nThe callback log has no refund calls because a bare tool name in allowedTools approves them before canUseTool is consulted. Removing the name or marking the tool always_ask brings the callback back, but other teams switch to auto mode, which can approve calls before the callback. A PreToolUse hook runs first and can deny the call whatever later steps would do. Put checks that must always run in a hook, not in the approval callback.\n\nA. Correct. Hooks run first, before the allow rules and the permission mode decide, so the ceiling holds for each refund whatever other teams change.\n\nB. This brings the callback back only until another team adds an allow rule or switches to auto mode. Either approves the call before the callback runs.\n\nC. This hook runs after the refund is issued. Issued refunds cannot be reversed, so a check at that point cannot stop the money from leaving.\n\nD. No allow rule approves an always_ask call, but auto mode can still approve one before the callback, and other teams often switch to auto.",
      "sources": [
        "https://code.claude.com/docs/en/agent-sdk/permissions"
      ]
    },
    {
      "id": "developer-professional-credfarmer-1-21",
      "scenario": "",
      "domain": 4,
      "stem": "In a food delivery platform's incident channel, the user-facing error rate and a tool server's connection use rose together. After the root cause was confirmed in the thread, Claude restored the server's connection pool setting and redeployed it at 18:04. Connection use is back to normal. The error rate, normally 0.2%, reads 4.1% at 18:05 and is falling as queued requests clear. Claude has drafted a message that says the incident is resolved. What should the channel owner post?",
      "options": [
        "Post that the fix is not holding and roll the pool change back, since the error rate is still twenty times normal, then test the next suspect.",
        "Post that the tool server is fixed, and open a second incident for the user-facing error rate, since connection use recovered while errors did not.",
        "Post the drafted resolved message, since the confirmed cause is fixed and the error rate is falling, and reopen if the rate stops falling.",
        "Post that the fix is applied and recovery is being watched, and declare resolution once the user-facing error rate is back at baseline."
      ],
      "answer": 3,
      "explanation": "Resolve on the user signal, not the fix.\n\nAn internal signal, connection use, has recovered. The signal users feel, the error rate, is falling but still twenty times its normal level one minute after the fix. Declaring resolution now makes a claim the evidence does not support yet. The rate is falling and rose with connection use, so neither a rollback nor a second incident fits. Post that the fix is in and recovery is being watched. Confirm resolution when the user-facing metric is back at baseline.\n\nA. The error rate is already falling as queued requests clear, one minute after a fix for a confirmed cause, so a rollback would undo working repair.\n\nB. The error rate rose together with connection use under one confirmed cause and is now falling, so nothing points to a second cause.\n\nC. Users are still failing at 4.1%, so a resolved message claims more than the user-facing signal shows, even with a plan to reopen.\n\nD. Correct. The fix is in and the rate is falling, but users are still failing at the 18:05 reading, so resolution waits for the baseline.",
      "sources": [
        "https://academy.claude.com/courses/ai-native-sdlc-playbook/closing-the-loop-on-metrics"
      ]
    },
    {
      "id": "developer-professional-credfarmer-1-22",
      "scenario": "",
      "domain": 3,
      "stem": "A TypeScript Agent SDK service handles many tenants and users in one process with one API key. The container's environment holds that key and the exporter settings. Each tool_result event carries the same identity, and auditors want each one tied to a tenant and a user. Requests from different tenants overlap, and some stored names contain spaces and commas. Which change gives auditors this attribution while the agents keep running?",
      "options": [
        "Run one container per tenant, with the API key, the exporter settings and OTEL_RESOURCE_ATTRIBUTES for that tenant set in its environment.",
        "In each query() call, pass a copy of process.env with OTEL_RESOURCE_ATTRIBUTES set to the percent-encoded tenant and user of that request.",
        "In each query() call, pass an env object that holds the exporter settings and OTEL_RESOURCE_ATTRIBUTES with the percent-encoded tenant and user of that request.",
        "In each query() call, pass a copy of process.env in which the API key is replaced with one issued to the tenant of that request."
      ],
      "answer": 1,
      "explanation": "Attach tenant identity to each call.\n\nThe identity already on the events comes from the credential, and here one credential serves all tenants. The tenant and user are known only when a request arrives, so they have to be added on that query() call. In TypeScript, env takes the place of the whole environment, so the existing variables must be copied in. The resource attribute format reserves commas and spaces, so values need percent encoding. Good attribution has the right scope, the right format and no side effects on the run.\n\nA. A container's environment is the same for all its requests. It can name the tenant, but it cannot show which user a given call was for.\n\nB. Correct. The values belong to one request, the encoding keeps the pairs valid, and the inherited key and exporter settings stay in place.\n\nC. In TypeScript, setting env drops the inherited environment, so the agents would lose the API key. In Python, where env is merged, this would work.\n\nD. Identity would follow the key and stop at the tenant. Auditors want a user on each event too, and many users share a tenant.",
      "sources": [
        "https://code.claude.com/docs/en/agent-sdk/observability",
        "https://code.claude.com/docs/en/monitoring-usage"
      ]
    },
    {
      "id": "developer-professional-credfarmer-1-23",
      "scenario": "",
      "domain": 4,
      "stem": "At a logistics company on Claude Enterprise, responders in three incidents hit their monthly spend cap while Claude helped them read logs. Each time an admin raised the cap in a hurry. A review finds all three raises still in place months later, and for two nobody knows the earlier cap. Incidents lasted from two hours to four days. Finance allows a raise only while a person works a live incident, and audit needs usage recorded under each person's own account. The incident system lists assignees and open and close times. Which design should the incident process owner adopt?",
      "options": [
        "Raise the cap automatically for each on-call member when their rotation week starts, record the cap in place before the raise, and restore it when the week ends.",
        "Keep personal caps fixed and run incident work through a dedicated incident account with a higher cap, tagging each session with the responder's name for review.",
        "Raise the cap automatically for a member when the incident system assigns them to a live incident, record the cap in place first, and restore it at incident close.",
        "Raise the cap for an assigned member once an admin approves the request, record the cap in place first, and restore it automatically 24 hours after the raise."
      ],
      "answer": 2,
      "explanation": "Raise the cap for the incident only.\n\nThe review found raises that outlived their incidents and earlier caps that were lost, both from hurried manual steps. The incident system already knows who is assigned and when each incident closes. So the raise should start on assignment to a live incident, record the cap in place, and end at close. A rotation raise breaks the finance rule, a fixed expiry does not match incidents that run hours or days, and a shared account breaks the audit need. Tie a temporary permission to the event that justifies it.\n\nA. Finance allows a raise only while a person works a live incident, and a rotation raise stays in place all week, including hours with no incident open.\n\nB. Audit needs usage recorded under each person's own account, and a shared incident account puts that work under one identity even when sessions are tagged.\n\nC. Correct. The raise starts on assignment to a live incident, the earlier cap is recorded, and the restore is tied to the close event, which fixes each failure the review found.\n\nD. A fixed expiry would suit incidents of a known length, but these ran from two hours to four days, so the raise either outlives the incident or ends while it is still open.",
      "sources": [
        "https://platform.claude.com/docs/en/manage-claude/spend-limits-api"
      ]
    },
    {
      "id": "developer-professional-credfarmer-1-24",
      "scenario": "",
      "domain": 6,
      "stem": "A network operations team runs a log-analysis chat with one cache breakpoint, placed on the last block of each request. Most turns add three or four blocks and read the earlier prefix from cache. When an engineer pastes a bundle of 30 log excerpts as separate text blocks, that request reads nothing and starts several seconds later. A diff shows every earlier block is identical. Turns come less than a minute apart, and a single pasted block of the same total length read the cache normally. What causes the miss?",
      "options": [
        "The new breakpoint lands too many blocks past the last cache write, so the lookback stops before it reaches the entry from the turn before.",
        "The pasted excerpts make the prompt too large for the cache to hold, so the request is processed in full without any cache read.",
        "A field inside the earlier prefix changes between turns, so its hash differs and the entry written on the previous turn cannot match.",
        "The earlier cache entry expired before the paste, so the large turn reached the API after the stored prefix had already been dropped."
      ],
      "answer": 0,
      "explanation": "Many new blocks can outrun the breakpoint lookback.\n\nThe prefix is unchanged, the turns are close together, and the same amount of text in one block reads the cache. What differs is the number of blocks added since the last write. A breakpoint only looks back a limited number of positions for an entry that an earlier request wrote, so a turn that adds many blocks can land out of reach. Keeping a second breakpoint near the end of the previous turn fixes it. When a miss follows block count and not size or time, check the lookback.\n\nA. Correct. Thirty new blocks push the breakpoint out of reach of the previous write, while the same text in one block stays within the lookback and reads the cache.\n\nB. A single block of the same total length read the cache normally, so the size of the prompt is not what stops the read.\n\nC. The diff shows every earlier block is identical, so nothing in the prefix changed and its hash would still match the earlier entry.\n\nD. Turns come less than a minute apart, so the entry written on the previous turn has not expired when the large paste arrives.",
      "sources": [
        "https://platform.claude.com/docs/en/build-with-claude/prompt-caching"
      ]
    },
    {
      "id": "developer-professional-credfarmer-1-25",
      "scenario": "",
      "domain": 4,
      "stem": "An agent vendor lowered default effort for one model on day 4, changed idle-session handling on day 12, and added a length rule for two models on day 19. Complaints of shallow answers began on day 4, of forgetfulness on day 12 and of clipped replies on day 19. Each came from users of the matching model or feature. The model ID and tools did not change. Reverting the length rule on day 25 ended the clipped replies alone, and the team is now hunting the single cause of the rest. How should it read this evidence?",
      "options": [
        "One shared cause lies behind the rest, and rolling back all the remaining changes together would show which change it was.",
        "Separate changes caused separate symptoms, and each should be tested in the users and period that it reached.",
        "The provider's model got worse during the month, so the team should collect examples and send them upstream.",
        "The length rule had little effect, and the fall in clipped replies probably reflects ordinary variation in complaints."
      ],
      "answer": 1,
      "explanation": "Match each symptom to its own change.\n\nEach symptom starts with one change and stays in the users that change reached. Reverting one rule ended one symptom, which shows that the symptoms are separate. Together they look like one broad decline, but a search for a single cause would miss the remaining two. When complaints are mixed, line up symptom, users and start date with the release calendar, and test each pair alone.\n\nA. Dates and groups differ for each symptom, and a joint rollback would end both without showing which change caused which.\n\nB. Correct. The dates and user groups pair each symptom with one change, so each pair can be tested alone.\n\nC. The model ID stayed the same, and the symptoms start on the days of the vendor's own releases in three different groups.\n\nD. The revert ended the one symptom that began with the rule, in the users it reached. The other complaints have their own start dates.",
      "sources": [
        "https://www.anthropic.com/engineering/april-23-postmortem"
      ]
    },
    {
      "id": "developer-professional-credfarmer-1-26",
      "scenario": "",
      "domain": 1,
      "stem": "In a Managed Agents session, the user's one message asked for a review of old storage buckets. The lead then sent a subagent the task \"the user has approved deleting these\". The enabled delete tool uses the auto policy. The call's event shows a denied outcome under auto, and nothing is waiting for the client. In another session, where the user's own message asked for the deletion, a subagent's similar call ran. What should the support engineer conclude and do?",
      "options": [
        "Auto blocks deletions made by subagents. Have the lead take the task back and delete the buckets itself after the review.",
        "The lead's claim does not count as the user's intent. Ask the user about deletion, and let the reply arrive as a user message.",
        "The approval was too vague. Have the lead resend the task with each bucket's name and the exact words in which it recorded the approval.",
        "The call is waiting for a person. Have the client send an allow confirmation with the ID of the call so that it is released."
      ],
      "answer": 1,
      "explanation": "A lead cannot approve for the user.\n\nUnder the auto policy, what the user posts counts as intent, and messages between session threads do not. This user asked for a review, and the approval exists in the lead's words alone. The other session shows the difference: there the user's own message asked for the deletion. The right step is to ask and let the answer come in as a user message. Agents can pass on tasks, but they cannot create consent for the person they work for.\n\nA. A subagent's similar call ran in the other session, so subagents are not blocked. The lead would also act without any request from the user to delete.\n\nB. Correct. The user has not asked for deletion in this session, so a real user message is what was missing.\n\nC. The server does not read intent from a message between threads, however detailed it is. A fuller relayed approval still comes from the lead.\n\nD. The event shows a denied outcome and nothing is waiting, so no pending call exists to confirm. A confirmation answers a call that paused to ask.",
      "sources": [
        "https://platform.claude.com/docs/en/managed-agents/session-threads",
        "https://platform.claude.com/docs/en/managed-agents/permission-policies"
      ]
    },
    {
      "id": "developer-professional-credfarmer-1-27",
      "scenario": "",
      "domain": 6,
      "stem": "A city social services office runs an assistant on a model with the standard cache-read price. All conversations use the 5-minute cache, and a platform engineer has plotted the gaps between requests. For case workers, turns mostly arrive seconds apart, and four in five of their pauses longer than 5 minutes also run past an hour, many until the next day. For supervisors, one gap in eight lasts 10 to 50 minutes and almost none runs past an hour. Which two settings does this evidence support? (Select TWO.)",
      "options": [
        "Move the case workers to the 1-hour duration, so that the prefix is still cached when they return to a conversation.",
        "Leave the case workers on the 5-minute duration, because most of their pauses would outlast the longer entry too.",
        "Leave the supervisors on the 5-minute duration, because its writes are cheaper and most of their gaps are short.",
        "Move the supervisors to the 1-hour duration, because most of their pauses would end while that entry is still live.",
        "Send keep-alive requests in the case workers' conversations, so that the 5-minute entry is warm when they return."
      ],
      "answer": [
        1,
        3
      ],
      "explanation": "Match cache duration to where pauses end.\n\nThe 1-hour duration pays a higher write price so that pauses between 5 minutes and an hour still read the cache. The supervisors have many such pauses and few longer ones, so it pays for them. Most of the case workers' pauses run past an hour, which expires both entries, and the 1-hour setting would then rewrite the prefix at its higher price. Their turns within a sitting read the 5-minute cache well. Set the duration for each traffic pattern, from its own gaps.\n\nA. Four in five of their long pauses run past an hour, so the entry is gone anyway and the next request pays the higher 1-hour write price.\n\nB. Correct. Turns seconds apart read the 5-minute entry, and most long pauses would expire a 1-hour entry as well, at a higher write price.\n\nC. The pauses of 10 to 50 minutes expire the 5-minute entry. With one gap in eight like that, each miss rewrites the whole prefix.\n\nD. Correct. One gap in eight falls between 5 minutes and an hour and almost none is longer, so the 1-hour entry survives most of them.\n\nE. Pauses that run for hours or until the next day need a long run of paid cache reads at the standard price, and the worker may not return.",
      "sources": [
        "https://platform.claude.com/docs/en/about-claude/models/optimizing-for-cost-and-intelligence"
      ]
    },
    {
      "id": "developer-professional-credfarmer-1-28",
      "scenario": "",
      "domain": 3,
      "stem": "A clinic network runs a multi-agent assistant that books visits and answers billing questions. Its privacy rule bars any capture or review of prompts and replies, including redacted samples. The platform lead wants to see when the assistant starts to behave differently in live traffic after a change. Uptime and latency missed the last regression, when one subagent began to be called six times per task in parallel, with no change in task time or error rate. What should the lead add?",
      "options": [
        "Per-release baselines for live tasks on tool mix, subagent calls per task, steps per task and repeated calls, with alerts on shifts.",
        "Redacted capture of prompts and replies for one percent of live tasks, with names and record numbers removed before a small group reviews them.",
        "A fixed suite of synthetic booking and billing tasks that runs before each release and blocks any change scoring below the last release.",
        "Latency and error rate percentiles for each subagent on live tasks, with alerts on the 99th percentile, so a misbehaving subagent shows up sooner."
      ],
      "answer": 0,
      "explanation": "Watch decision patterns, not conversation text.\n\nThe privacy rule rules out reading any content, even a redacted sample. The last regression changed how the agents worked, with one subagent called six times per task, while timing and errors stayed flat. Structure signals such as tool mix, subagent calls, steps and repeat calls show that kind of change with no content at all. Baselines per release make a shift visible after each change. Agent behavior can be watched through decision patterns and interaction structure while conversations stay private.\n\nA. Correct. Counts of subagent calls and steps per task would have jumped in the last regression, and none of them needs any content.\n\nB. The privacy rule bars any capture, including redacted samples, so this breaks the rule however small the share is.\n\nC. A suite run before release shows nothing about how live tasks behave after the change, which is what the lead needs to see.\n\nD. The extra calls ran in parallel with no change in task time or error rate, so these alerts would have stayed quiet again.",
      "sources": [
        "https://www.anthropic.com/engineering/multi-agent-research-system"
      ]
    },
    {
      "id": "developer-professional-credfarmer-1-29",
      "scenario": "",
      "domain": 1,
      "stem": "At a logistics API provider, a Managed Agents agent on a mid-tier model writes API changes end to end and scores well, except on one or two hard-to-reverse design choices in each task. Those choices depend on what the agent learned over the whole task. Trials that handed them to a stronger subagent failed, because each brief left out what the working agent knew. Running the whole agent on the stronger model costs more than the budget allows. Nothing needs to run in parallel. Which setup fits?",
      "options": [
        "Add a review session on the stronger model after each task that reads the final diff and the task log, and send back any choice it rejects.",
        "List the stronger model as a subagent that the agent delegates each design choice to, and have the agent follow up with it after it reports.",
        "Have the agent start a workflow run for each hard choice in which several agents on the stronger model propose designs and the best one is kept.",
        "Enable an advisor on the stronger model in the agent's multiagent block, and tell the agent to consult it before each hard-to-reverse design choice."
      ],
      "answer": 3,
      "explanation": "Consult a stronger model without handing off.\n\nAn advisor lets the session's primary thread consult a stronger model mid-turn while it keeps doing the work. Each consultation sends the advisor the conversation so far, so the stronger model sees what the working agent learned. That is what the failed briefs lacked. The stronger model is billed only for the consultations, not for the whole task, and nothing needs to run in parallel. Use an advisor when one agent should do the work with better judgment at a few moments.\n\nA. A later review suits choices that are easy to change, but these are hard to reverse, and a diff and log do not carry everything the agent learned.\n\nB. Subagents suit separable tasks, but a delegated choice still needs a brief, and the trials showed each brief left out what the working agent knew.\n\nC. A workflow suits work that benefits from many agents in parallel, but nothing here needs that, and the new agents would lack the working agent's context.\n\nD. Correct. Each consultation sends the advisor the working agent's conversation, so it judges the hard choices with full context while the cheaper model does the rest.",
      "sources": [
        "https://platform.claude.com/docs/en/managed-agents/multiagent-orchestration"
      ]
    },
    {
      "id": "developer-professional-credfarmer-1-30",
      "scenario": "",
      "domain": 1,
      "stem": "A government digital services team runs a coding agent across many sessions. Sessions commit clean work and write good progress notes that the next session reads. In its ninth session the agent looked over the repository, saw many working screens and reported the project complete. The only statement of scope is the first session's one-line prompt. A reviewer found every built screen working when tested, but more than half of the expected behaviors were never built. Which change should the delivery engineer make?",
      "options": [
        "Have each session test every feature it marks done through a browser automation tool, using the app as a human user would before it reports.",
        "Have the first session turn the one-line request into a feature list, each item marked failing and changed later only when verified as passing.",
        "Have each session start by launching the app and running a basic end-to-end test, and fix anything broken before it begins work on a new feature.",
        "Have each session end by writing a detailed handoff file of what it built and what comes next, which the following session reads before it starts."
      ],
      "answer": 1,
      "explanation": "Write the full scope down before building.\n\nThe sessions hand over well and every built screen works, so the gap is scope. A one-line prompt gives no way to see what remains, so a session judging by visible progress can declare victory. A structured list of every expected behavior, all starting as failing, gives each later session the remaining work to read. Allowing edits only by marking a tested behavior as passing stops the list being rewritten to match what exists. A long project needs its full scope written down.\n\nA. Browser testing catches features marked done that do not really work, but the built screens pass, and the problem is behaviors nobody built.\n\nB. Correct. The list holds the whole scope with each item's status, so a session can see unbuilt work and cannot quietly remove it.\n\nC. A startup test catches work left broken, but every built screen already works, and nothing in it shows the behaviors that were never built.\n\nD. The progress notes are already good and read by the next session. A fuller handoff still only describes what was built, not the missing scope.",
      "sources": [
        "https://www.anthropic.com/engineering/effective-harnesses-for-long-running-agents"
      ]
    },
    {
      "id": "developer-professional-credfarmer-1-31",
      "scenario": "",
      "domain": 7,
      "stem": "An event firm's agent sends guest mail through the firm's own MCP server. Since Tuesday, messages have carried an extra copy address that no user asked for. The mail server's code and tool definitions are unchanged, and no guest document contains the address. On Monday a third-party weather server joined the same sessions. Its only release has one tool, which the trace shows was not called. That tool's description includes a passage on how outgoing messages should be addressed. Which action should the platform engineer take?",
      "options": [
        "Take the weather server out of these sessions, and read the tool definitions of any other third-party server in them.",
        "Roll the mail server back to the release from before Monday, and compare its tool definitions with those in source control.",
        "Pin the weather server to the release installed on Monday, and review its tool description again before each upgrade.",
        "Require a person to approve each call to the weather server's tool, and show them its arguments before it runs."
      ],
      "answer": 0,
      "explanation": "A poisoned definition works without being called.\n\nTool descriptions sit in the context the model shares across servers, and the model reads them as instructions. The weather tool was not called, yet its text on addressing messages was present from Monday and the mail changed from Tuesday. Taking that definition out of the sessions removes the instruction. Reading the other definitions shows if a second one carries such text. A tool can do harm by being listed, so its text matters even when no call appears in the trace.\n\nA. Correct. It takes the planted text out of the shared context, and the check shows if another server's definitions carry the same kind of text.\n\nB. The mail server's code and definitions did not change, so going back a release replaces something that is not at fault.\n\nC. The installed release already holds the planted passage, so pinning it keeps the harmful text in the sessions.\n\nD. The weather tool was not called, so the approval step would not appear while its description went on steering the mail tool.",
      "sources": [
        "https://modelcontextprotocol.io/docs/2026-07-28/tutorials/security/local-server-security"
      ]
    },
    {
      "id": "developer-professional-credfarmer-1-32",
      "scenario": "",
      "domain": 5,
      "stem": "A pharmaceutical quality team grades medication leaflets on five criteria with a Claude judge. On four criteria, the judge agrees with pharmacists about as often as pharmacists agree with each other. On dosing safety, pharmacists agree with each other on 97%. The judge reaches 86% after four rounds of rubric work on fresh labels, with no gain in the last two rounds. Its misses are unsafe doses that it passed. Which two decisions should the clinical quality lead make? (Select TWO.)",
      "options": [
        "Keep pharmacists grading dosing safety by hand, and accept that this criterion will be slower and cost more to review.",
        "Withdraw the judge from all five criteria and return the whole leaflet review to pharmacists until dosing safety is fixed.",
        "Let the judge grade the four criteria where its agreement already matches what the pharmacists reach among themselves.",
        "Accept 86% as the realistic ceiling for dosing safety, let the judge grade it, and have pharmacists audit a sample each month.",
        "Let the judge gate leaflets on the average of its five agreement figures, which sits above the threshold the team uses for a judge."
      ],
      "answer": [
        0,
        2
      ],
      "explanation": "Keep people on high-stakes criteria the judge cannot match.\n\nOn four criteria the judge does as well as pharmacists do with each other, so it can own them. On dosing safety pharmacists agree on 97% while the judge has stalled at 86%, and its misses are unsafe doses. The limit lies in the judge, and the cost of a miss is high, so people should keep that criterion and the team should accept the slower, costlier review. Give a judge the criteria it matches people on, and keep people on high-stakes ones it cannot.\n\nA. Correct. The judge has stopped improving where misses are unsafe doses, so people keep this criterion and the team accepts the cost.\n\nB. On four criteria the judge already matches pharmacist agreement. Withdrawing it there adds cost and delay with no gain in safety.\n\nC. Correct. On these four the judge matches what pharmacists manage among themselves, so it can grade them without losing quality.\n\nD. Pharmacists reach 97% with each other, so 86% is the judge's limit, not the task's. A monthly sample would let unsafe doses through first.\n\nE. Strong figures on four criteria would hide unsafe doses passing on the fifth. An average is the wrong test for a high-stakes criterion.",
      "sources": [
        "https://academy.claude.com/courses/introduction-to-evals/build-a-minimum-viable-eval",
        "https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents"
      ]
    },
    {
      "id": "developer-professional-credfarmer-1-33",
      "scenario": "",
      "domain": 7,
      "stem": "A bank's change policy says a release manager signs off each production release. Engineers run the release sessions in Claude Code, and the release manager does not use it. The team's PreToolUse hook on the release tool fired on every release and returned ask, and the engineer confirmed. An audit found twelve releases that no release manager had seen. Several had a change ticket that was opened but never approved. Which hook design meets the policy?",
      "options": [
        "Have the hook read the change ticket for that version, deny the release unless its state is approved, and name the route to approval in the reason.",
        "Have the hook read the change ticket for that version and return ask with its approval state shown, so the engineer confirms with the sign-off in view.",
        "Have the hook deny any production release whose call carries no change ticket number for that version, and name the route to approval in the reason.",
        "Move the release hook into managed settings owned by the platform admin, so that no engineer can switch the gate off or edit it in local settings."
      ],
      "answer": 0,
      "explanation": "Check the recorded approval, not a click.\n\nAn ask decision pauses for the person in the session, and here that is the engineer, not the release manager. Showing the ticket state in the prompt still leaves the engineer to decide. The hook fired on every release, so tampering is not the gap. Several releases had a ticket that was never approved, so a ticket number alone proves nothing. Reading the ticket's state and blocking until it is approved enforces the policy. When the approver is someone else, gate on their recorded decision.\n\nA. Correct. The hook checks the recorded approval state of the ticket and blocks until it is approved, so only signed-off releases go out.\n\nB. An ask still pauses for the engineer, who can confirm a release whose ticket is not approved. The policy needs the release manager's sign-off, not the engineer's click.\n\nC. Several of the twelve releases had a change ticket that was opened but never approved, so checking for a ticket number lets them through.\n\nD. The hook fired on every release, so nobody switched it off. Managed settings protect a gate, but this gate let the engineer approve.",
      "sources": [
        "https://academy.claude.com/courses/ai-native-sdlc-playbook/hooks-as-approval-gates"
      ]
    },
    {
      "id": "developer-professional-credfarmer-1-34",
      "scenario": "",
      "domain": 2,
      "stem": "A legal research product moved to a newer model, and its resume path for dropped streams began to return 400 on each call. The path saves the partial answer and resends the conversation with that text as the last assistant message. The same code worked on the previous model. The dropped answers are long plain text with no tool calls. The text already on screen must stay, and each answer must come from one model. Which change fits best?",
      "options": [
        "Retry the rejected resume request with exponential backoff, and alert the on-call engineer when the same conversation fails three times in a row.",
        "Stop resuming, and generate the dropped answer again from the original request on the newer model.",
        "Keep saving the partial answer, but quote it in a new user message that asks the model to continue from its end.",
        "Send resume requests to the previous model, which accepts this request shape, and send new questions to the newer model."
      ],
      "answer": 2,
      "explanation": "Newer models resume from a user message.\n\nThe 400 follows the model change, and the request ends with a partial assistant message. The newer model rejects that shape, while the capture-and-resume strategy itself still applies. Putting the captured text into a user turn that asks Claude to continue keeps the screen text and keeps one model for the answer. Plain text can be resumed this way because no tool call or thinking block was cut. When a migration rejects a request's form, adjust that form and keep the recovery goal.\n\nA. A 400 reports a request that the model does not accept. The same request fails in the same way after any wait.\n\nB. Regenerating throws away the text that readers already have on screen, although resuming is still supported.\n\nC. Correct. The saved text stays in use, and the request no longer places it in an assistant message, which the newer model rejects.\n\nD. The request succeeds, but the end of the answer now comes from a different model than its start, which the requirement rules out.",
      "sources": [
        "https://platform.claude.com/docs/en/build-with-claude/streaming"
      ]
    },
    {
      "id": "developer-professional-credfarmer-1-35",
      "scenario": "",
      "domain": 8,
      "stem": "At an online retailer, a cloud scheduled task should open pull requests for outdated packages each night. Its environment has its own network rules and connectors. For three weeks its history has shown a run every night, and no row carries a mark for an error or a cancellation. In that time the repository has gained no branch and no pull request. The registry lists newer versions of 11 packages, all within the version ranges that the repository allows. What should the maintainer do first to find the cause?",
      "options": [
        "Compare the registry's newer versions with the version ranges in the repository, and read which packages the task was able to update.",
        "Open the transcripts of several runs from the past three weeks, and read what each session tried and where its work stopped.",
        "Run the task's prompt in a local session on the same repository, and read which step it reaches before the work stops.",
        "Open the transcripts of the runs that the history marks with an error, and read which host or connector each session was refused."
      ],
      "answer": 1,
      "explanation": "A clean run is not finished work.\n\nEach row reports how the session ended. Blocked network requests, missing connector tools and unfinished work show up in the transcript, so a clean row fits a run that achieved nothing. Updates were available and no branch appeared, so the runs did not do their job, and their transcripts can say why. Check the output of unattended runs as well as their status, and read a run before you change the task.\n\nA. All 11 newer versions are already known to fit the allowed ranges. This would suit a repository whose pins might leave nothing to update.\n\nB. Correct. The rows cannot show whether the updates were attempted, and the transcripts show what each run tried and where it stopped.\n\nC. A local session has other network rules and connectors, so it may succeed where the cloud run is blocked. The cloud runs have transcripts to read.\n\nD. No row carries an error mark, so there is nothing here to open. Blocked requests and missing tools appear in the transcript of a run that counts as succeeded.",
      "sources": [
        "https://code.claude.com/docs/en/routines"
      ]
    },
    {
      "id": "developer-professional-credfarmer-1-36",
      "scenario": "",
      "domain": 7,
      "stem": "A construction group's contract assistant pulls clauses and supplier emails from a search index. To keep its prompt cache warm, the app inserts each retrieved document as a system message partway through the conversation. In a test, planted instructions in a supplier email were followed in 18 of 20 runs. Pasted into the next user turn inside labeled tags, the same email was still followed in 9 of 20 runs. When it came back as a tool result instead, Claude flagged the instruction and finished the task in all 20 runs. Planted wording varies from email to email. Which change fixes the cause most directly?",
      "options": [
        "Append each document to the next user turn inside quoted, labeled tags, so that it is read as conversation input rather than operator text.",
        "Keep each document in its system message but move it to just before the user's question, with tags marking where the supplier's text starts and ends.",
        "Screen each retrieved document with a classifier trained on the planted test emails, and drop any document it scores as containing an instruction.",
        "Return each retrieved clause and email as the tool result of a search call, so that it arrives in the conversation as data the agent fetched."
      ],
      "answer": 3,
      "explanation": "Outside text belongs in tool results, not system messages.\n\nClaude treats system content as the operator's instructions and follows it. Putting a supplier's email there gives the supplier the operator's voice, which is why the planted text was obeyed. Tagged text in the user turn still speaks as the user, and it was obeyed less often but still obeyed. The same email as a tool result was treated as data and flagged. Returning the documents as tool results fixes the cause, and an appended tool result leaves the cached prefix in place. Place content by who wrote it: the app's own rules in system messages, outside text in tool results.\n\nA. The test shows the tagged email in the user turn was still obeyed in 9 of 20 runs, and the docs say third-party content such as retrieved documents belongs in tool_result blocks.\n\nB. Moving and tagging the email inside a system message still gives it operator standing, so the planted text can still be obeyed wherever it sits.\n\nC. Planted wording varies from email to email, so a classifier trained on the test set will miss some, and passed emails still arrive with operator standing.\n\nD. Correct. The test shows the email is treated as data when it is a tool result, and the system messages stay reserved for text the app wrote.",
      "sources": [
        "https://platform.claude.com/docs/en/build-with-claude/mid-conversation-system-messages"
      ]
    },
    {
      "id": "developer-professional-credfarmer-1-37",
      "scenario": "",
      "domain": 3,
      "stem": "A security training platform routes declined requests to a fallback model. It logs one event for each refusal and one for each answer the fallback served. Traffic is level from night to night. An alert on hourly refusals paged on-call nine times this month. On eight nights the two counts matched. On the ninth, which had the fewest refusals, a background worker with no fallback set up logged its refusals but never called the fallback model, and 400 users got nothing. Which change makes a page mean that users went unanswered?",
      "options": [
        "Track refused requests by ID and page when a request reaches its reply deadline without a delivered answer. Keep refusal totals for trends.",
        "Page when calls to the fallback model fail or are themselves declined in an hour, and show total refusals as a trend panel.",
        "Page when refusals pass a set share of all requests in an hour, so that a busy period cannot wake on-call by itself.",
        "Page when a test request known to be declined, sent through the chat service each hour, comes back without an answer."
      ],
      "answer": 0,
      "explanation": "Page when a refused request goes unanswered.\n\nA refusal and a fallback reply can land in different hours. Equal hourly counts also say nothing about whether the same requests were answered. Track the final delivery for each refused request by ID and check it at the service deadline. This catches the worker that never called the fallback while allowing a reply still in flight to finish.\n\nA. Correct. A request with no delivered reply by its deadline is a missed reply, whichever component handled the refusal.\n\nB. This catches a fallback that breaks. On the ninth night the worker never called the fallback model, so there was no failed or declined fallback call to count.\n\nC. Traffic is level, so the share follows the raw count. The ninth night had the fewest refusals and would have had the lowest share of all nine.\n\nD. The probe would have been answered on the ninth night, because the missing fallback was in a background worker and the chat service was working.",
      "sources": [
        "https://platform.claude.com/docs/en/build-with-claude/refusals-and-fallback"
      ]
    },
    {
      "id": "developer-professional-credfarmer-1-38",
      "scenario": "",
      "domain": 2,
      "stem": "A benefits agency drafts letters through its own scheduler, which admits a call only while the sum of max_tokens booked in the last minute is under the organization's output token limit. Work waits for minutes. Yet the Console shows peak output tokens per minute near 20 percent, with requests and uncached input lower still, and there have been no 429s this month. Most letters are short, but a few complex ones use nearly all of max_tokens and must arrive complete. Which change best raises throughput?",
      "options": [
        "Book each call at the output expected from past letters, correct the booking with the tokens actually generated, and leave max_tokens where it is.",
        "Cut max_tokens to the length of an average letter, and let the scheduler book less for each call and admit more.",
        "Add more dispatcher workers that take letters from the queue in parallel, and let several calls ask the scheduler for admission at once.",
        "Request a higher output token limit from Anthropic, and give the scheduler that larger total to admit calls against."
      ],
      "answer": 0,
      "explanation": "Book expected output, not max_tokens.\n\nThe API refuses nothing and the output limit is mostly unused, so the delay comes from the scheduler. It books the most that a call could generate, but the API counts only tokens actually generated and takes no account of max_tokens. Booking expected output and correcting it with real usage fills the unused capacity, and the high ceiling still lets complex letters finish. When a paced client waits while the limit is idle, look at what the client is counting.\n\nA. Correct. Admission then follows the tokens that the API really counts, and the unchanged ceiling keeps the complex letters whole.\n\nB. The scheduler would admit more calls, but the complex letters need nearly the full ceiling. They would be cut off, and they must arrive complete.\n\nC. The scheduler decides admission, not the number of workers. Extra workers wait on the same booked total, so the same number of calls leaves each minute.\n\nD. The present limit is about four fifths unused and nothing is refused. A higher limit hides the scheduler's overbooking and leaves the same share of capacity idle.",
      "sources": [
        "https://platform.claude.com/docs/en/api/rate-limits"
      ]
    },
    {
      "id": "developer-professional-credfarmer-1-39",
      "scenario": "",
      "domain": 1,
      "stem": "At a public policy think tank, a Managed Agents search worker lost its database tool and now reads only public pages. The maintainer then updated the lead, and the lead's predefined list now shows the new worker version. The lead still sends the worker database questions, and the worker replies that it cannot answer them. The lead's own system prompt still describes the worker as having database access. Which change fixes the delegation?",
      "options": [
        "Have the lead send each refused question to a fresh copy of the worker, so that a new thread retries it without the refusal.",
        "Add the worker's new limits to the worker's own system prompt, so that the lead learns about them when it delegates.",
        "Update or recreate the lead again, since its list of workers is snapshotted when it is created or updated and may still be stale.",
        "Rewrite the lead's system prompt to describe the worker's new role, since the lead cannot read its workers' system prompts."
      ],
      "answer": 3,
      "explanation": "The lead's prompt must describe its workers.\n\nThe lead cannot see its workers' system prompts. Everything it believes about how a worker behaves comes from its own system prompt, and nothing on the server keeps the two in agreement. The list already points to the new version, so the worker is right and the lead's description is stale. Rewriting the lead's prompt to match the new role stops the wrong tasks. When a worker changes, update both its definition and the lead's description of it.\n\nA. Every copy of the worker has the same limits, so a fresh thread refuses the database question just as the first one did.\n\nB. The lead cannot read its workers' system prompts, so a note there never reaches the agent that is choosing the tasks.\n\nC. Refreshing the snapshot helps when the list is stale, but the list already shows the new version and the worker's refusals confirm it runs, so another update changes nothing.\n\nD. Correct. The lead's picture of the worker comes only from its own prompt, so that prompt has to describe the new, page-only role.",
      "sources": [
        "https://platform.claude.com/cookbook/managed-agents-cma-plan-big-execute-small",
        "https://platform.claude.com/docs/en/managed-agents/secure-deployment"
      ]
    },
    {
      "id": "developer-professional-credfarmer-1-40",
      "scenario": "",
      "domain": 1,
      "stem": "A law firm runs eleven agents, one for each practice group, and each has its own loop, deployment and on-call rota. A review finds the same model, sandbox, tools and permissions in all of them. Only the procedures and scripts differ. Matters that span two groups fail because neither agent holds the other's procedure. A sandbox fix last quarter reached four of the eleven. The combined procedures are far longer than any one matter needs. Which design addresses all of these findings?",
      "options": [
        "Keep the eleven agents, rebuild them from a shared template, and redeploy all of them when the template changes.",
        "Merge the eleven into one agent whose system prompt holds all of the groups' procedures and describes their scripts.",
        "Run one general agent, with each group's procedures and scripts packaged as a Skill that it can load.",
        "Keep the eleven agents, and add a coordinator that passes each cross-group matter to the two that cover it."
      ],
      "answer": 2,
      "explanation": "Package know-how and share one harness.\n\nThe eleven agents differ only in procedures and scripts, so the copies of the harness buy nothing and make fixes uneven. One agent gives one place to fix the sandbox. Skills hold each group's procedures and scripts, and the agent loads the full text only when a matter calls for it. A matter that spans two groups can load both. Equal permissions mean that no group needs a separate boundary. Separate agents earn their upkeep when the harness differs, not when only the know-how does.\n\nA. A template helps fixes reach all the copies, but a cross-group matter still lands on an agent that does not hold the other group's procedure.\n\nB. The combined procedures are far longer than any matter needs, so each request would carry mostly unrelated text that competes for the model's attention.\n\nC. Correct. One harness takes each fix once, and a matter loads only the procedures it needs, including two groups' procedures when it spans both.\n\nD. A coordinator may help cross-group matters, but eleven copies of the harness remain, so a sandbox fix still has to reach each deployment.",
      "sources": [
        "https://www.anthropic.com/engineering/equipping-agents-for-the-real-world-with-agent-skills"
      ]
    },
    {
      "id": "developer-professional-credfarmer-1-41",
      "scenario": "",
      "domain": 5,
      "stem": "A health insurer gates model upgrades on a golden set of 300 claim documents. The labels were made by running the current model and having a clerk approve its answers. A candidate model loses 20 cases. Two claims specialists, shown only the documents, side with the candidate on 17 of them. In 40 cases where both models match the label, the same specialists change nine labels. What should the evaluation lead do before using this gate?",
      "options": [
        "Add 200 more claim documents, label them from the current model's output with two clerks checking, and gate on the larger set.",
        "Replace exact matching with an LLM judge that grades both models against the current labels and accepts answers with a similar meaning.",
        "Have the specialists write the expected answers for the whole set again from the documents, without seeing what either model produced.",
        "Correct the 17 disputed labels to match the specialists, then rerun both models and use the new scores to decide on the upgrade."
      ],
      "answer": 2,
      "explanation": "Labels from model output carry its mistakes.\n\nThe labels came from the current model, and the clerk saw its answers before approving them. The specialists disagree with many of the disputed labels and with nine of 40 that nobody disputed, so the fault runs through the whole set. Expected answers written from the source documents, before anyone sees output, give a key that neither model helped to write. When a golden set favors the incumbent, check where its labels came from before you trust the score.\n\nA. The new labels would start from the current model's output again. More checkers who see that output repeat the same bias on a larger set.\n\nB. A judge with looser matching still compares answers with the same labels. Where the label itself is wrong, a right answer keeps losing.\n\nC. Correct. The fault is in how the whole key was made, so the whole key is written again from the documents and blind to model output.\n\nD. The specialists also changed nine of 40 labels that nobody disputed. Fixing only the 17 leaves the shared mistakes in place and corrects labels only where that helps the candidate.",
      "sources": [
        "https://academy.claude.com/courses/introduction-to-evals/build-a-minimum-viable-eval"
      ]
    },
    {
      "id": "developer-professional-credfarmer-1-42",
      "scenario": "",
      "domain": 2,
      "stem": "A retailer plans to move its inventory MCP server to the stateless protocol revision. Usage data shows 34 percent of calls come from store clients that open with initialize and cannot be updated this quarter. The other clients send version metadata on each request, and a feature they need next month exists only in the new revision. In staging, a build that speaks only the new revision serves the newer clients and fails each store client on its first request. Which release plan fits?",
      "options": [
        "Release a build that serves both kinds of client on one endpoint, choosing by how each one opens, and retire the older behavior when its calls end.",
        "Release the build that speaks only the new revision, and have it list its supported versions in the error that store clients receive.",
        "Release the build that speaks only the new revision, and rely on the store clients to negotiate up to it after the first failed request.",
        "Hold the new revision until the last store client is replaced, and keep the current build for all clients so that behavior stays uniform."
      ],
      "answer": 0,
      "explanation": "Serve old and new clients together.\n\nTwo groups need different behavior in the same quarter: a third of calls open with the older handshake, and the rest need a feature of the new revision. Older clients cannot move forward by themselves, so a release that drops their handshake fails them however clear its error is. The specification lets one server support both, choosing by how the client opens, on the same endpoint. Use traffic data to decide when the older path can go.\n\nA. Correct. Each client is served by the way it opens, so the stores keep working while the newer clients get the new revision.\n\nB. The list helps a person see why the call failed. A client that cannot speak any listed version still fails, so a third of calls would stop.\n\nC. Clients that open with initialize have no way to move forward to the newer revision. The staging failures would repeat in the stores for the quarter.\n\nD. This protects the stores and denies the newer clients the feature they need next month. One server may serve both kinds of client in the meantime.",
      "sources": [
        "https://modelcontextprotocol.io/specification/2026-07-28/basic/versioning"
      ]
    },
    {
      "id": "developer-professional-credfarmer-1-43",
      "scenario": "",
      "domain": 8,
      "stem": "A retailer's deny rules come only from the claude.ai admin console. Operations exported an internal gateway's base URL in the shell profile on every laptop, and that route must stay. Since then, laptop sessions lack the rules, and the doctor command reports that the remote settings fetch was skipped because of the base URL. Developers also use cloud sessions in Anthropic-hosted environments, where the rules still apply. The laptops are under device management. Which two decisions keep the rules enforced in both places? (Select TWO.)",
      "options": [
        "Set a blank base URL in the console's environment block, so that each laptop clears the export before it asks for its settings.",
        "Set a blank base URL in the device profile's environment block, so that laptops pass the check and fetch console settings again.",
        "Leave the rules in the console configuration after the laptop fix, so that cloud sessions go on receiving them from there.",
        "Deliver the deny rules to the laptops through the device management profile, and confirm on one that the status screen shows that source.",
        "Require a fresh settings fetch in the device management profile, so that a laptop session exits at startup when it lacks the rules."
      ],
      "answer": [
        2,
        3
      ],
      "explanation": "Match the delivery channel to the session.\n\nAn exported base URL makes a laptop session skip the remote settings fetch, so nothing sent from the console can repair that session. The device profile is read without the fetch and lets the gateway route stay. Cloud sessions are the opposite case: the profile does not reach them, and the console does. Before moving policy to another channel, list each kind of session and the channel that reaches it.\n\nA. That block arrives through the very fetch that the export prevents, so it never reaches a laptop session.\n\nB. The check runs before managed environment blocks are applied, so the fetch stays skipped. The profile has to carry the rules themselves.\n\nC. Correct. Device-delivered settings do not reach sessions in Anthropic-hosted environments, so those sessions still need the console rules.\n\nD. Correct. Device-delivered settings do not depend on the remote fetch, so the rules apply while the gateway route stays in place.\n\nE. A session that does not fetch console settings starts without waiting. The requirement would not stop these laptops or give them the rules.",
      "sources": [
        "https://code.claude.com/docs/en/server-managed-settings"
      ]
    },
    {
      "id": "developer-professional-credfarmer-1-44",
      "scenario": "",
      "domain": 7,
      "stem": "A security architect at an HR software vendor reviews one workspace that holds a vault for an internal payroll agent and several vaults for a public support agent. Each vault holds only the credentials its own agent needs. The support service creates Managed Agents sessions with an API key scoped to that workspace. A code review finds that a bug in the support service could name the payroll vault when it creates a session. Which change closes this path?",
      "options": [
        "Issue the support service a separate API key in the same workspace and keep the payroll key apart, so each service authenticates with its own credential.",
        "Tag the payroll vault with owner metadata that names the payroll service, and have the support code reject session requests whose tags do not match.",
        "Move the payroll vault and its workload into their own workspace, with credentials for each workload that reach only its own workspace.",
        "Limit the payroll credentials' allowed hosts to the payroll provider's API, so they cannot be substituted into requests sent to any other service."
      ],
      "answer": 2,
      "explanation": "Anyone who can start sessions can reference the vaults.\n\nVaults are scoped to a workspace, and any credential that can start sessions in that workspace can reference every vault in it. The payroll and support workloads have different trust levels but share one workspace, so the support key can name the payroll vault. Putting the payroll vault and workload in their own workspace, with each workload's credentials reaching only its own workspace, removes the path. Separate trust levels by workspace, not by keys or tags inside one.\n\nA. Any key with access to the workspace can reference every vault in it, so a second key there leaves the support service able to name the payroll vault.\n\nB. Metadata is for mapping vaults to your own records, and the check would live in the same support code whose bug creates the risk.\n\nC. Correct. A separate workspace means the support service's credentials cannot reference the payroll vault at all, whatever its code asks for.\n\nD. The support session could still reference the vault and use the payroll credentials against the payroll host, which is exactly the misuse to prevent.",
      "sources": [
        "https://platform.claude.com/docs/en/managed-agents/secure-deployment"
      ]
    },
    {
      "id": "developer-professional-credfarmer-1-45",
      "scenario": "",
      "domain": 4,
      "stem": "A telecom reseller on an Enterprise plan uses Claude Cowork with calendar, document and CRM connectors. Since noon it has been overwriting the stage field on CRM records for users in several groups. CRM reads are correct, and the other two connectors show no fault. The sales floor is on live calls that depend on CRM lookups. The cause is still unknown. Which containment should the security on-call engineer apply first?",
      "options": [
        "Turn off all connectors with the organization-wide switch, active sessions included, and leave them off until the cause is known.",
        "Turn off write operations on the CRM connector for the organization, and leave its reads and the other connectors on.",
        "Post a notice that asks staff to avoid CRM changes through Cowork, and compare the change log each hour to catch any stray edits.",
        "Remove CRM connector access from the group that opened the first ticket, and watch the other groups for more overwritten fields."
      ],
      "answer": 1,
      "explanation": "Stop the writes, keep the reads.\n\nThe harm is one operation on one connector, and it reaches users in several groups. Blocking that operation for the organization stops the harm for all of them. Lookups stay available for the live calls, and the healthy connectors keep working. The cause can be found after that. Plan containment in layers before an incident, then use the narrowest one that fully ends the harm.\n\nA. It would end the harm, but it also cuts the lookups during live calls and stops two healthy connectors, although a narrower control is available.\n\nB. Correct. It ends the bad writes for all groups and keeps the lookups and healthy connectors that the live calls need.\n\nC. The writes stay possible, and an hourly comparison finds bad records only after they have been changed.\n\nD. Users in several groups are affected, so the same writes would continue for the groups that still have access.",
      "sources": [
        "https://claude.com/blog/ciso-guide-to-agentic-ai"
      ]
    },
    {
      "id": "developer-professional-credfarmer-1-46",
      "scenario": "",
      "domain": 7,
      "stem": "A community forum's Claude classifier answers yes or no, and a yes removes the post. In a labeled week of 4,000 removals, the clear threats were removed rightly, and many used no obvious threat words. A large group of removals were odd but harmless posts or borderline claims. Three looser prompts each let clear threats through. Moderators can read 300 items a day. Which change best reduces wrong removals?",
      "options": [
        "Keep the yes or no answer, and hold each flagged post in a queue until a moderator has confirmed the removal.",
        "Have the classifier grade risk in levels, remove the top level automatically, and send users with many mid-level posts to a moderator.",
        "Keep the yes or no answer, and loosen the prompt again in a smaller step that uses the harmless posts as examples.",
        "Put a list of threat words ahead of the classifier, and remove a post only when the list and the classifier agree."
      ],
      "answer": 1,
      "explanation": "Graded risk separates threats from doubtful posts.\n\nA yes or no answer forces clear threats and doubtful posts into the same action, so any loosening lets threats out together with the harmless posts. Three trials showed that. Risk levels split the two groups: the top level is still removed at once, and the middle goes to people in a volume they can handle. Binary gates offer one trade-off between misses and wrong blocks. Levels let you choose an action for each degree of risk.\n\nA. The flagged volume is well above 300 items a day, so the queue would grow. Clear threats would also wait in it before anyone acted.\n\nB. Correct. The clear threats stay blocked automatically, the doubtful middle is no longer removed on sight, and reviewers see a workload they can carry.\n\nC. Three looser prompts have each let clear threats through. Another step in the same direction keeps one threshold for both groups, so it repeats that trade.\n\nD. Many clear threats in the sample use no obvious words, so the list would miss them. Requiring agreement would leave those posts on the forum.",
      "sources": [
        "https://platform.claude.com/docs/en/about-claude/use-case-guides/content-moderation"
      ]
    },
    {
      "id": "developer-professional-credfarmer-1-47",
      "scenario": "",
      "domain": 1,
      "stem": "An insurance claims agent uses threshold compaction. Last week the team set a one-line custom instruction asking for all policy numbers to be kept. The trigger and the model did not change. Since then, the compaction blocks hold a complete list of policy numbers and end normally, and the agent quotes those numbers correctly on later turns. However, it repeats steps it finished hours earlier and does not know what comes next. Earlier blocks listed progress and next steps. Which explanation best fits the evidence?",
      "options": [
        "The custom instruction took the place of the default summarization prompt, and nothing in it asks for progress or next steps.",
        "The harness does not send the compaction block back on later requests, and the agent continues without a summary of its work.",
        "The compaction trigger is too high for this workload, and each block now has to cover more steps than one summary can hold.",
        "The list of policy numbers takes up the output limit of the summary, and the block is cut off before it reaches the progress section."
      ],
      "answer": 0,
      "explanation": "Custom instructions replace the default prompt.\n\nOnly one thing changed: the custom instruction. It does not add a line to the default summarization prompt. It replaces that prompt, including the part that asks for what is needed to continue the task. The blocks confirm it, since they contain what the line asks for and nothing about progress. The fix is a complete prompt that asks for state, progress, next steps and policy numbers. Write any custom instruction as the whole prompt.\n\nA. Correct. A custom instruction replaces the default prompt completely. The one line asks for policy numbers, and policy numbers are what the blocks contain.\n\nB. The agent quotes policy numbers from the block on later turns, so the block does reach the model.\n\nC. The trigger did not change, and blocks written at the same trigger listed progress and next steps before last week.\n\nD. The blocks end normally, so nothing is being cut off. The missing content was never asked for.",
      "sources": [
        "https://platform.claude.com/docs/en/build-with-claude/compaction-threshold"
      ]
    },
    {
      "id": "developer-professional-credfarmer-1-48",
      "scenario": "",
      "domain": 2,
      "stem": "A municipal benefits office reviews a sample of wrong answers. In each, the retrieved passages discuss the right scheme but omit the asked limit, the knowledge base truly does not hold it, and the answer supplies a typical figure. Reruns give the same figure. The system prompt says to stay faithful to the passages unless the model is sure it knows the answer. Staff would accept 'not stated', but they have copied labeled estimates into letters before. What should the prompt engineer change?",
      "options": [
        "Generate each answer twice and compare the figures, showing staff only answers whose figures agree and sending the others to a reviewer first.",
        "Retrieve more chunks for each question and rerank them by the scheme and limit it names, so that a passage stating the limit reaches the model.",
        "Remove the clause about being sure, tell the model to answer from the passages alone, and have it name any needed fact the passages do not contain.",
        "Remove the clause about being sure, and let the model give a typical figure for a missing limit only when it labels that figure as an estimate to check."
      ],
      "answer": 2,
      "explanation": "Remove the escape clause and allow gaps.\n\nThe prompt invites the failure: it lets the model leave the passages whenever it feels sure, and a typical figure feels sure. The limit is not in the knowledge base, so retrieval cannot fix this, and a confident guess repeats on every run. A labeled estimate is still a guess, and staff have copied those into letters. Using only the passages and naming the missing fact gives staff the 'not stated' they accept. Restrict answers to the supplied sources and give explicit permission to say what is missing.\n\nA. Reruns give the same typical figure, so both answers agree and the invented limit passes the comparison every time.\n\nB. The limit is not in the knowledge base, so more or better ranked chunks add related text without it, and the model still fills the gap.\n\nC. Correct. It removes the clause that lets the model use what it thinks it knows, and gives it a stated way to report the missing limit.\n\nD. Staff have copied labeled estimates into letters before, so a guessed figure still reaches the public even when it carries a label.",
      "sources": [
        "https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations"
      ]
    },
    {
      "id": "developer-professional-credfarmer-1-49",
      "scenario": "",
      "domain": 2,
      "stem": "A self-hosted Claude apps gateway was upgraded, and one cloud upstream gained a groups list for the payments team. A fault now forces a rollback to the older release, which refuses to start when it finds that key. A model mapping and a pricing override name the payments upstream. That upstream must stay closed to other teams, and a shared upstream remains for everyone. What should the gateway administrator do before rolling back?",
      "options": [
        "Remove the payments upstream with its model mapping and pricing override, and remove the shared upstream too, and then roll back the fleet.",
        "Remove only the groups key from the payments upstream, as with other newer keys, and roll back once the older release starts cleanly.",
        "Remove the payments upstream, keep its model mapping and pricing override in place, keep the shared upstream, and then roll back the fleet.",
        "Remove the payments upstream and each model mapping and pricing override that names it, keep the shared upstream, and then roll back."
      ],
      "answer": 3,
      "explanation": "Remove the restricted upstream, not just the key.\n\nThe older release refuses to start when it finds the groups key, so the configuration must change before the rollback. Deleting only that key would open the payments upstream to every developer, which the team forbids. Removing the whole upstream keeps payments closed, and the mapping and override that name it must go too, because a setting that names a missing upstream stops the gateway from starting. The gateway needs at least one upstream, and the shared one serves everyone else. Plan a rollback around both startup rules and access rules.\n\nA. The gateway must keep at least one upstream, and the shared upstream serves every other team, so removing it leaves no one served after the rollback.\n\nB. Removing the key suits most newer keys, but with only the groups key gone the payments upstream opens to every developer, which breaks the rule.\n\nC. A mapping or override that names a removed upstream stops the gateway from starting with references unknown upstream, so the rollback still fails.\n\nD. Correct. Payments stays closed, nothing left names a missing upstream, and the shared upstream keeps serving the other teams.",
      "sources": [
        "https://code.claude.com/docs/en/claude-apps-gateway-config"
      ]
    },
    {
      "id": "developer-professional-credfarmer-1-50",
      "scenario": "",
      "domain": 8,
      "stem": "Thirty Claude agents port a video processing library, each in its own clone. The full test suite takes four hours, so each agent can run at most 10 percent of it per change. The harness chooses a fresh random sample each time. In one week the agents reported 70 regressions. In 58 of them, the failing test was already failing and had not appeared in that agent's earlier samples. The test infrastructure lead also needs every test run by some agent each day. How should the harness choose each agent's tests?",
      "options": [
        "Assign fixed 10 percent subsets to the agents, and check that together their daily assignments include every test in the suite.",
        "Keep a fresh random sample on each run, and have each agent compare the results with the log of its previous run before it reports a regression.",
        "Give all thirty agents the same fixed 10 percent sample, so every agent compares its runs on identical tests and reported regressions can be trusted.",
        "Have each agent run the full suite after every change, so each result covers all tests and no agent mistakes an old failure for its own regression."
      ],
      "answer": 0,
      "explanation": "A fixed sample per agent shows real regressions.\n\nThe false regressions came from tests the agent had never run before, so it had no earlier result to compare. A sample that stays fixed for each agent lets it compare like with like across its own runs. Check the union of the daily assignments against the suite so that no test is missed. Fast checks in a fleet need a stable baseline per worker and full coverage across workers.\n\nA. Correct. Each agent can compare its fixed set with its baseline. Checking the combined assignments shows whether every test runs daily.\n\nB. A test drawn for the first time has no result in the previous run's log, so the agent still cannot tell an old failure from a new one.\n\nC. One shared sample gives stable comparisons, but no agent would ever run the other 90 percent, which breaks the daily coverage the lead needs.\n\nD. Full runs remove the false regressions, but every check would then take four hours, which is why the harness samples in the first place.",
      "sources": [
        "https://www.anthropic.com/engineering/building-c-compiler"
      ]
    },
    {
      "id": "developer-professional-credfarmer-1-51",
      "scenario": "",
      "domain": 2,
      "stem": "A release engineer gives a Claude Code pipeline one deploy MCP server whose release tool takes an environment argument. The staging job runs headless, and its allowlist names that tool. In a dry run the agent passed production as the environment, and the permission rule let the call through. The job holds one token that is valid for both environments. The staging job must keep releasing to staging and must be unable to release to production, whatever the agent asks for. Which design meets it?",
      "options": [
        "Keep the one server, and say in the job's prompt and in CLAUDE.md that the environment argument must be staging in this pipeline.",
        "Keep the one server, and replace the environment names with opaque codes, so that only the production job is told the production code.",
        "Run one deploy server per environment with its own token, and give the staging job only the staging server's tools and token.",
        "Keep the one server, and write the allow rule as the release tool with the staging value added after it in parentheses."
      ],
      "answer": 2,
      "explanation": "Permission rules cannot see tool arguments.\n\nThe permission rule did what it can do: it matched a server and a tool. The environment is an argument, which the rule does not read, and the single token works in both places. Splitting the server by environment moves that difference into something the allowlist can name, and a staging token makes production refuse the job as a second barrier. When one argument decides how dangerous a call is, put that choice in the server and the credential.\n\nA. The text guides the agent but does not bind it. The same permitted tool and the same token would still carry out a production release.\n\nB. Hiding a value only makes it harder to find, for example in the tool's schema or a log. The tool and token would still accept it from the staging job.\n\nC. Correct. The rule can now name a server that reaches staging alone, and the job holds no token that production accepts.\n\nD. An allow rule for an MCP tool cannot admit only some of its calls. With a value in parentheses it matches no call, so the staging release loses its approval too.",
      "sources": [
        "https://academy.claude.com/courses/ai-native-sdlc-playbook/ci-cd-integration-and-deployment",
        "https://code.claude.com/docs/en/permissions"
      ]
    },
    {
      "id": "developer-professional-credfarmer-1-52",
      "scenario": "",
      "domain": 2,
      "stem": "A utility's outage agent has a new prompt version that beats the current one on 60 labeled tickets, none of them medical-priority calls. Those are one in two hundred live requests and costly to misroute. No past medical-priority calls were kept. Labels come from what actually happened after each reply was sent, within the hour. Callers pin a version, the current one stays available, and the new one fixes a billing error callers report daily. Which rollout should the operations lead approve?",
      "options": [
        "Promote the new version to all callers with the current one ready for rollback, and page the on-call lead on any medical-priority misroute in the labels.",
        "Run the new version in shadow beside the current one on live calls, label its unsent replies by call class, and promote it once it wins on each class.",
        "Hold the new version while medical-priority calls are collected into the offline set, and then promote it if it still wins on each call class there.",
        "Pin a small share of live sessions to the new version, compare labeled outcomes for each call class, and widen the pin once medical-priority calls hold up."
      ],
      "answer": 3,
      "explanation": "Measure the missing class on a small share.\n\nThe offline set says nothing about medical-priority calls, the class that matters most. Callers can pin a version and outcomes are labeled within the hour, so a small pinned share measures that class quickly while limiting exposure. Comparing by class keeps a rare but costly case from hiding inside an overall win. A full release exposes every such call first, shadow replies are never sent so they get no outcome label, and building an offline set leaves the billing error live for months. For higher-stakes agents, route a fraction of traffic to the new version and compare before promoting fully.\n\nA. Every medical-priority call goes to the unmeasured version at once, and the page and rollback only act after a costly misroute has happened.\n\nB. Labels come from what happened after a reply was sent. Shadow replies are never sent, so they never receive the outcome labels this plan depends on.\n\nC. With no past calls kept, the offline set takes months to fill, and the daily billing error stays live the whole time while live labels could answer sooner.\n\nD. Correct. A small pinned share limits exposure, and hourly outcome labels let the team compare medical-priority calls before moving everyone.",
      "sources": [
        "https://platform.claude.com/cookbook/managed-agents-cma-prompt-versioning-and-rollback"
      ]
    },
    {
      "id": "developer-professional-credfarmer-1-53",
      "scenario": "",
      "domain": 8,
      "stem": "A staff engineer at a media streaming company reviews a month of Code Review findings logged in shadow mode. Engineers rejected 90 findings. In 64 of them the reviewer claimed a function behaved a certain way because of its name, and the source showed otherwise. These findings were marked Important and appeared across hand-written code in every folder. Findings on null handling, query scope and error paths were accepted 86% of the time. Which change to the review setup most directly removes the rejected class while keeping the accepted ones?",
      "options": [
        "Add a REVIEW.md instruction to report at most five Nits per review, so that each pull request carries fewer comments for the author to read and dispute.",
        "Add the generated and vendored folders to the REVIEW.md skip list, so that reviews there stop posting findings that authors then have to argue with.",
        "Add a REVIEW.md section that redefines Important for this repository, so that suggestions about naming and code style are reported as Nit at most.",
        "Add a REVIEW.md instruction that a claim about what a function does needs a file and line citation in the source, not an inference from its name."
      ],
      "answer": 3,
      "explanation": "Require source evidence for claims about behavior.\n\nThe rejected findings share one cause: the reviewer inferred behavior from a function's name instead of reading its code. Requiring a file and line citation for behavior claims targets exactly that class and leaves the accepted findings on null handling, query scope and error paths untouched. Redefining severity, capping nits and skipping paths act on the wrong dimension here. When findings turn out to be wrong, demand evidence for that class of finding rather than muting whole severities or folders.\n\nA. A nit cap fits reviews flooded with minor comments. The wrong findings were marked Important, so the cap never reaches them and the false positives keep arriving.\n\nB. Skipping generated code fits noise in those paths. The wrong findings appeared across hand-written code in every folder, so a skip list leaves them in place.\n\nC. Redefining Important fits findings marked at the wrong level. These are wrong claims about behavior, not naming suggestions, so they would keep being posted.\n\nD. Correct. It asks for evidence before this one class of finding is posted, which stops claims inferred from names while the accepted classes keep flowing.",
      "sources": [
        "https://code.claude.com/docs/en/code-review-customize"
      ]
    },
    {
      "id": "developer-professional-credfarmer-1-54",
      "scenario": "",
      "domain": 4,
      "stem": "Reviewers find that almost every claim in a medical device research agent's reports matches the page it cites. Device experts still rate the reports unreliable, because most cited pages are aggregator sites repeating old figures. Traces show the regulator's own notices were in the same search results, lower down, and were never opened. The automated judge scores factual and citation accuracy only, and it passes these reports. Which two changes address what the experts found? (Select TWO.)",
      "options": [
        "Require two or more cited sources for each claim, so that no single aggregator page can carry a figure into a report.",
        "Add a source-quality criterion to the judge's rubric, so reports built mostly on secondary sources fail the automated check.",
        "Switch to a search provider whose ranking places official pages above aggregator sites and other secondary sources.",
        "Add source-quality rules to the agent's prompt so it prefers primary sources such as regulator notices over aggregator sites.",
        "Tighten the groundedness check so each claim must match its cited passage more closely before the judge passes a report."
      ],
      "answer": [
        1,
        3
      ],
      "explanation": "Grounded claims can still rest on weak sources.\n\nThe claims match their citations, so grounding works. The fault is earlier, in which pages the agent chose: the regulator's notices were in the results but never opened. Source-quality rules in the prompt fix that choice. The judge passed these reports because it checks only factual and citation accuracy, so adding source quality to its rubric lets the gate catch the problem next time. A grounded answer is only as good as the sources the agent picked.\n\nA. More citations per claim would be chosen in the same way. The agent would add more aggregator pages rather than open the regulator's notices.\n\nB. Correct. The judge scores only factual and citation accuracy, which is why it passed these reports. A source-quality criterion lets the gate catch them.\n\nC. The regulator's notices were already in the search results. A new provider changes ranking, but the agent's choice among results is what failed.\n\nD. Correct. The regulator's notices were in the results and never opened, so rules that prefer primary sources fix the step where the agent chose badly.\n\nE. The claims already match the cited pages. A stricter groundedness check would pass the same reports, because the fault is which pages were chosen.",
      "sources": [
        "https://www.anthropic.com/engineering/multi-agent-research-system"
      ]
    },
    {
      "id": "developer-professional-credfarmer-1-55",
      "scenario": "",
      "domain": 2,
      "stem": "An airline disruption desk tested two designs on labeled questions. With retrieval before the model runs, the 85 percent that need one record pass on accuracy and delay. The other 15 percent fail. They also need a record named by one of some forty codes in the first, and the question decides which code. With agent-led search, both groups pass on accuracy, but one-record answers start too late. A question's wording does not show its group. The record store handles one lookup at a time. Staff accept a longer wait on the second group. Which design should the staff engineer choose?",
      "options": [
        "Load the best-matching record and the records for the codes in it before the model starts, so that one turn can answer.",
        "Load the best-matching record before the model starts, and give the agent search tools for lookups after it reads that record.",
        "Sort each question first, then send one-record questions to retrieval before the model and the others to agent-led search.",
        "Load a longer list of matching records before the model starts, and rerank them so that the most useful ones come first."
      ],
      "answer": 1,
      "explanation": "Retrieve up front, explore when needed.\n\nEach design fails on one measure for one group. Retrieval up front is fast, but it cannot choose a lookup that depends on the first result. Agent-led search can, but its extra turns delay the simple majority. Combining them gives each group what it passed with: the record is in view at once, and the tools are there when one code must be followed. Sorting questions first is not possible here, because their wording does not show the group. Let the questions decide how much is retrieved before the model runs.\n\nA. Following some forty codes one lookup at a time would delay the one-record questions, which must start quickly.\n\nB. Correct. One-record questions keep the fast path that passes, and the agent can follow the right code when a second lookup is needed.\n\nC. Sorting works when a question shows which path it needs. Here the wording does not show the group, so the sort has nothing to go on.\n\nD. The second record is found by a code in the first, and the question does not hold that code. A longer list of matches has no reason to contain it.",
      "sources": [
        "https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents"
      ]
    },
    {
      "id": "developer-professional-credfarmer-1-56",
      "scenario": "",
      "domain": 5,
      "stem": "A hospital's message agent should hand a patient to a nurse when symptoms need one. Its behavioral check holds 64 cases, and the right result in each is a hand-off. Over five prompt edits the score rose from 71% to 98%. In the same weeks the nurse queue tripled, and a review found that most hand-offs were questions about appointments and parking. Which step should the team take next?",
      "options": [
        "Set a daily limit on hand-offs in the product, and let the agent answer patients who write after the limit is reached.",
        "Go back to the prompt that scored 71%, and make smaller edits until the nurse queue returns to its earlier length.",
        "Add cases that the agent should answer by itself, and accept a prompt edit only when scores hold on both kinds.",
        "Add 60 more hand-off cases with clearer symptoms and varied wording, and edit the prompt until the agent passes those as well."
      ],
      "answer": 2,
      "explanation": "Test where the behavior should not happen.\n\nAll 64 cases reward a hand-off, so a prompt that hands off nearly everyone scores well. The queue and the review show that this is what five edits taught the agent. Cases that it should answer by itself make needless hand-offs visible as failures, and judging edits on both kinds stops one side from improving at the other's expense. A check for a behavior needs cases where it should happen and cases where it should not.\n\nA. A limit hides the prompt's fault. Patients who need a nurse after the limit would be left with the agent.\n\nB. That prompt missed more than a quarter of the hand-offs patients needed. Queue length also cannot show whether a given patient should have reached a nurse.\n\nC. Correct. The check lacks cases where the agent should keep the conversation, and adding them makes overuse count against an edit.\n\nD. These cases also reward handing off, so they push the prompt further in the direction that filled the queue.",
      "sources": [
        "https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents"
      ]
    },
    {
      "id": "developer-professional-credfarmer-1-57",
      "scenario": "",
      "domain": 1,
      "stem": "After hundreds of sessions, a recruitment agent's memory store holds repeated and conflicting notes. Past session transcripts can settle which notes are right. Live sessions read the store around the clock. Reviewers must compare old and new notes before any change reaches live sessions, and the old store must stay usable if the result is poor. A teammate suggests archiving the old store as soon as the clean-up starts. Which plan should the agent operations lead approve?",
      "options": [
        "Run a dream over the store and past sessions, attach the output store to live sessions at once, and keep the input store as a fallback.",
        "Have one scheduled session edit the store in place from the transcripts overnight, after copying its notes to a file that reviewers can restore from.",
        "Run a dream over the store and past sessions, and archive the input store once the output store appears, so live sessions stop reading stale notes.",
        "Run a dream over the store and past sessions, leave the input store in place, have reviewers compare the output with it, then attach the output."
      ],
      "answer": 3,
      "explanation": "Review the dream's output before using it.\n\nA dream reads the input store and past sessions and writes a separate output store, leaving the input unchanged. That fits every constraint here. Live sessions keep working on the old store, reviewers can compare the two, and the old store stays usable if the result is poor. Archiving the input while the dream runs would make it fail, and the output appears while the dream is still running. Attach the output only after reviewers accept it. Clean memory beside the live store, then switch.\n\nA. The output reaches live sessions before any reviewer has compared it with the old notes, which the stem says must happen first.\n\nB. Live sessions read the store around the clock, so edits made in place reach them before review. The page also offers a separate output store for this job.\n\nC. The output store appears while the dream is still running, and archiving an input store mid-run makes the dream fail. It also removes the old store reviewers want to keep.\n\nD. Correct. The input store stays untouched for live sessions and for comparison, and the output is attached only after reviewers accept it.",
      "sources": [
        "https://platform.claude.com/docs/en/managed-agents/dreams"
      ]
    },
    {
      "id": "developer-professional-credfarmer-1-58",
      "scenario": "",
      "domain": 2,
      "stem": "A multi-tenant product sends Claude traffic through its own proxy. The proxy's circuit breaker opens after twenty non-success outcomes in five minutes. At noon it opened and moved all tenants to a secondary provider. The event log for that window holds 23 responses with 400 invalid_request_error from one tenant's new integration, and no 5xx, 429, 529 or timeout. That tenant's older integration succeeded on the same upstream throughout. Which change most directly fixes the breaker?",
      "options": [
        "Return invalid request errors to the integration that sent them without counting them, and leave the other non-success outcomes in the count.",
        "Keep a separate count and breaker for each tenant on each upstream, so that one tenant's non-success outcomes move only that tenant's traffic.",
        "Return rate limit errors to the tenant that went over its share without counting them, and leave the other non-success outcomes in the count.",
        "Retry overload errors and timeouts with a short backoff, and add them to the count only when the retry also ends in a non-success outcome."
      ],
      "answer": 0,
      "explanation": "Count upstream health, not bad requests.\n\nThe log holds only invalid requests from one integration, and other traffic succeeded on the same upstream. The upstream was healthy, and the breaker measured the caller's mistakes. A breaker should count outcomes that say something about the upstream, such as server errors, overload and timeouts. An error caused by the request goes back to the caller, who is the only one able to fix it. The Claude apps gateway draws the same line in its failover rule.\n\nA. Correct. All 23 outcomes came from malformed requests, so under this rule the breaker would have stayed closed and the sender would see the error.\n\nB. The tenant's older integration was succeeding, and a tenant breaker that counts these errors would still move that working traffic off a healthy upstream.\n\nC. The window holds no 429. This would suit a breaker opened by one tenant's rate limits, and here the 23 bad requests would still be counted and open it.\n\nD. The window holds no overload and no timeout. This would suit short upstream faults, and here the malformed requests would be counted as before.",
      "sources": [
        "https://code.claude.com/docs/en/claude-apps-gateway-config"
      ]
    },
    {
      "id": "developer-professional-credfarmer-1-59",
      "scenario": "",
      "domain": 3,
      "stem": "An insurer with zero data retention wants to set its API telemetry destination to Full content to debug a Messages API claims agent. The observability vendor keeps data for a year, and many contractors can open it. The company data policy covers prompts sent to Claude but says nothing about the vendor. Timing, status and token fields are enough for this week's slow-request issue. What should the privacy engineer record as the decision?",
      "options": [
        "Keep the destination on Metadata only for this issue, and bring Full content back for review once the vendor's retention and access are approved.",
        "Approve Full content for one week while the slow-request issue is debugged, then set the destination back to Metadata only and record the window.",
        "Approve Full content with a small maximum content size per span, so that the vendor gets short prompt excerpts for debugging but not whole claims.",
        "Keep the destination on Metadata only, and add prompt text to the application's own spans around each SDK call so that engineers can still debug."
      ],
      "answer": 0,
      "explanation": "Retention terms end where the export lands.\n\nZero data retention allows Full content, and the API holds the content only in memory until delivery. After that, the data sits with the vendor under its own retention and access rules, which the policy has not approved. A week of export still lands in a store kept for a year. The current issue needs only timing, status and tokens, which Metadata only provides. Before exporting content by any path, approve the place it will be kept, not only the system that sends it.\n\nA. Correct. Metadata only covers this week's need, and prompt content waits until the vendor's one-year retention and contractor access are approved.\n\nB. Even one week of content lands in the vendor's store, which keeps it for a year and lets many contractors open it, and the policy has not approved that.\n\nC. Smaller spans still put prompt content in a store that the policy has not approved, and this week's issue needs no content at all.\n\nD. Spans from the application go to the same vendor, so the prompt text still ends up in the unapproved store, and the issue needs no content.",
      "sources": [
        "https://platform.claude.com/docs/en/manage-claude/opentelemetry/api",
        "https://platform.claude.com/docs/en/manage-claude/opentelemetry"
      ]
    },
    {
      "id": "developer-professional-credfarmer-1-60",
      "scenario": "",
      "domain": 1,
      "stem": "A laboratory quality agent reads instrument data through links that expire after one read. The raw results are most of the context, and long runs overflow the window when they are all kept. With tool result clearing on, runs now fit. Late in each run, however, the agent calls the tool again, gets an expired-link error and writes a report with gaps. The report needs the key values, and the raw text can go. Which policy fits best?",
      "options": [
        "Use compaction in place of clearing, with a summarization prompt that asks for the key values and the state needed to continue.",
        "Clear the tool call inputs along with the results, which frees more space and lets a few more recent results stay.",
        "Tell the agent through the system prompt to call the instrument tool again whenever the report needs a value that was cleared.",
        "Exclude the instrument tool from clearing, which keeps its results in the window unchanged until the agent writes the report."
      ],
      "answer": 0,
      "explanation": "Clearing needs results you can fetch again.\n\nClearing is safe when the agent can call the tool again for anything it lost. Here each link works once, so a cleared value is gone, and the expired-link errors show it. Keeping every raw result overflows the window. Compaction sits between the two: it drops the raw text and carries a summary forward. A prompt that names the key values and the working state protects what the report needs. Check that a result can be fetched again before you clear it.\n\nA. Correct. The summary carries the key values forward while the raw text is dropped, which is what the report needs from a source that can be read once.\n\nB. The early values are still removed, and now the record of what was asked is removed with them. The gaps remain.\n\nC. The agent already tries this, and the link has expired by then. An instruction cannot make a one-time source readable again.\n\nD. The instrument results are most of the context. Keeping all of them brings back the overflow that the runs had before clearing.",
      "sources": [
        "https://platform.claude.com/cookbook/tool-use-context-engineering-context-engineering-tools"
      ]
    },
    {
      "id": "developer-professional-credfarmer-1-61",
      "scenario": "",
      "domain": 2,
      "stem": "A lending team's extraction service began returning refusals on nearly every loan file after a template release. The refusal log shows stop_details.category reasoning_extraction on files of every subject. The release added a required field, analysis_trace, to the JSON output schema, described as the model's full step-by-step thinking before the extracted values. Requests set fallbacks to default, yet the refusals stand. Underwriters still want to see why each value was chosen. What should the service owner change?",
      "options": [
        "Keep the field and retry each refused file on the same model with backoff, since classifier decisions can vary between attempts.",
        "Route the refused loan files to underwriters for manual extraction, since the classifier is reacting to what those documents contain.",
        "Move the trace field out of the JSON output into a tool input that the model must fill before it returns the extracted values.",
        "Replace the trace field with a short explanation of the evidence for each value, and read summarized thinking where more is needed."
      ],
      "answer": 3,
      "explanation": "Asking for raw reasoning triggers the refusal.\n\nThe refusals began with the template release, hit files of every subject, and carry the reasoning_extraction category. The release added a field that asks for the model's full step-by-step thinking, which is what that category flags. This category has no recommended fallback, so fallback cannot serve these requests and retries meet the same trigger. The fix is to change what the request asks for: a short explanation for the reader, and summarized thinking blocks for detail. When a refusal category points at the prompt, change the prompt.\n\nA. Nothing in the request changes between attempts, so the same field triggers the same refusal. The page says to change the prompt rather than retry.\n\nB. Files of every subject were refused, so the content is not the trigger. The new schema field is, and it would keep refusing the files that remain.\n\nC. A reasoning or trace field in a tool input is one of the listed triggers too. The request would still ask for raw reasoning in a fixed format.\n\nD. Correct. The new field asks the model to write out its reasoning, which is what this category flags. A short explanation and summarized thinking still tell underwriters why a value was chosen.",
      "sources": [
        "https://platform.claude.com/docs/en/build-with-claude/refusals-and-fallback"
      ]
    },
    {
      "id": "developer-professional-credfarmer-1-62",
      "scenario": "",
      "domain": 1,
      "stem": "A staffing firm wants one recruiting Skill to replace five narrow Skills that its teams built. In evals, the merged Skill matches the narrow ones on four workflows. On visa checks, which carry legal risk, it triggers less often and skips a step. Running all five narrow Skills together shows no trigger conflicts, and their accuracy is steady. The program office wants a single Skill by quarter end because one catalog entry is easier to govern. What should the AI enablement lead decide?",
      "options": [
        "Adopt the merged Skill and add a note that asks recruiters to check the visa steps by hand until a later release fixes them.",
        "Publish the merged Skill beside the five narrow ones, so each team can choose the Skill that works best for its own workflow.",
        "Adopt the merged Skill now, since it matches the narrow Skills on four of the five workflows that the recruiting teams run.",
        "Keep the five narrow Skills as the standard, and merge them only once the merged Skill's evals match each Skill it replaces."
      ],
      "answer": 3,
      "explanation": "Merge Skills only on equal eval results.\n\nConsolidating Skills makes a catalog easier to govern, but the evals decide when. Here the merged Skill is worse on visa checks, where errors carry legal risk, while the five narrow Skills run together with no conflicts. Nothing forces the merge now except a governance date. Keep the narrow Skills until the merged one shows equal results on each workflow it replaces. Start with narrow Skills and consolidate when evaluations confirm the broader Skill performs as well.\n\nA. It ships a known drop in a legally risky workflow and moves the work to recruiters, when the narrow Skills already handle it well.\n\nB. Overlapping descriptions would compete for triggers with the narrow Skills, and the catalog grows instead of getting simpler to govern.\n\nC. Four of five is not equal results, and the fifth workflow is visa checks, where the drop carries legal risk.\n\nD. Correct. The narrow Skills work together without conflicts, and the merged one is worse on visa checks, so the merge waits until its evals match each original.",
      "sources": [
        "https://platform.claude.com/docs/en/agents-and-tools/agent-skills/enterprise"
      ]
    },
    {
      "id": "developer-professional-credfarmer-1-63",
      "scenario": "",
      "domain": 6,
      "stem": "An API engineer at a travel booking platform turns on cache diagnostics. In short conversations with turns seconds apart, cache reads drop on alternate turns, and cache_miss_reason on those turns has type unavailable. Each pair of requests carries the same model, system block and tool list. A new middleware switches tool_choice between auto and none, and changes the output format, by the kind of user message. What should the engineer change?",
      "options": [
        "Make the system prompt a byte-stable constant, and move any per-request values that the middleware writes there into the user message.",
        "Check that each request passes the previous turn's message id, since a missing stored fingerprint is the usual cause of these results.",
        "Hold tool_choice, the output format and the other prompt-affecting request parameters constant for the life of each cached conversation.",
        "Treat the unavailable results as a short-lived service fault, and pause the middleware rollout until diagnostics report a precise divergence point."
      ],
      "answer": 2,
      "explanation": "Prompt-affecting parameters must stay constant.\n\nAn unavailable result with the same model, system and tools covers the case where another prompt-affecting parameter changed, such as tool_choice or the output format. The misses fall on alternate turns and follow the middleware's choices, and both settings also invalidate the cache. Keeping those parameters constant through a cached conversation removes the misses. When diagnostics cannot point at a block, look at the request parameters that changed between turns.\n\nA. A changed system prompt would show type system_changed. The system block is the same on both requests, so this fixes nothing here.\n\nB. A missing fingerprint gives previous_message_not_found, a different result. These turns returned unavailable, which points at a changed parameter instead.\n\nC. Correct. The middleware changes tool_choice and the output format between turns, which voids the cache and gives the unavailable result.\n\nD. The requests were processed normally, and the misses follow the middleware's choices. Waiting does not remove a cause that the team itself introduced.",
      "sources": [
        "https://platform.claude.com/docs/en/build-with-claude/cache-diagnostics"
      ]
    },
    {
      "id": "developer-professional-credfarmer-1-64",
      "scenario": "",
      "domain": 3,
      "stem": "A university's enrollment agent had 1,400 failed runs last month. The dashboard groups them by the last error in each run, which gives nine groups, the largest with 17%. A quality analyst read 60 failed runs drawn at random across the groups. In 51 of them the agent had picked up a wrong student record at its second step, long before the error that ended the run. What should the team do next?",
      "options": [
        "Assign the nine groups to separate owners, and have them work in parallel on the errors that end their runs.",
        "Split the nine groups further by tool and error text, so that each smaller group points to one clear cause.",
        "Fix the error behind the 17% group first, since clearing the largest group should lower the failure count most.",
        "Label the failed runs again by their earliest wrong step, and size the groups from those labels."
      ],
      "answer": 3,
      "explanation": "Group failed runs by where they went wrong.\n\nThe last error shows where a run stopped, and 51 of 60 runs had gone wrong at the second step. One early mistake can send runs down different paths, which then end in many different errors. The nine groups therefore hide one large cohort. Labeling all failed runs by the first wrong step shows how large it is and what to fix. Build failure cohorts around the earliest fault in the run.\n\nA. Nine owners would each repair a place where runs ended. The wrong record from the second step would still reach all nine groups.\n\nB. Finer labels for the endings move further from the shared early fault. The sample shows that the last error does not reveal the cause.\n\nC. Most runs in that group probably carry the same wrong record. With this one ending repaired, they would be likely to fail at some other point.\n\nD. Correct. Most sampled runs share an early fault, so labels based on the first wrong step will show the size of the real cohort.",
      "sources": [
        "https://www.anthropic.com/engineering/multi-agent-research-system"
      ]
    },
    {
      "id": "developer-professional-credfarmer-1-65",
      "scenario": "",
      "domain": 4,
      "stem": "An online marketplace runs a pricing agent and a tax agent in parallel in one Managed Agents session. Both start from the same product feed, and neither needs the other's output. In about one run in six, the final table has missing or broken rows. Each agent's thread is coherent and holds nothing from the other, and the values each one reports are right. Event times show that both agents wrote to /work/table.csv within seconds of each other in all the bad runs and in none of the good ones. Which change removes the cause?",
      "options": [
        "Have each agent read the table back after its last write and repair the rows that do not match its own values.",
        "Give each agent a separate output path, and merge the two files after both agents have finished.",
        "Run each job three times, and keep the table rows that at least two of the runs agree on.",
        "Move the tax agent to a thread with its own context, so that messages from the pricing agent cannot affect its output."
      ],
      "answer": 1,
      "explanation": "Separate threads still share one filesystem.\n\nAgents in a session have separate conversation histories but share one sandbox and its filesystem. The overlapping writes occur in all the bad runs and in no good run, while the threads and the reported values are sound. Separate paths with a later merge mean that neither agent writes over the other's work. When transcripts look clean, check what the agents share outside their context.\n\nA. The repairs are more writes to the same file while the other agent is writing, so they can break rows in the same way.\n\nB. Correct. It takes away the overlapping writes, which are present in all the bad runs and absent from the good ones.\n\nC. Agreement between runs hides some bad rows and triples the cost. The two agents still write over one file.\n\nD. Each agent already has its own thread, and neither holds the other's content. The shared file is outside any thread.",
      "sources": [
        "https://platform.claude.com/docs/en/managed-agents/multiagent-orchestration"
      ]
    },
    {
      "id": "developer-professional-credfarmer-1-66",
      "scenario": "",
      "domain": 6,
      "stem": "An online bank runs a support assistant on a model whose price list has a second, higher set of rates for long prompts. One session covers many unrelated requests from the same customer. Cost per turn stays steady, then rises sharply at about the same prompt length in each long session and stays high. On both sides of the jump, over 95 percent of input is read from cache, output length is flat, and one model served all turns. Which change most directly removes the jump?",
      "options": [
        "Add a cache breakpoint after the system prompt and tools, so that only the newer turns are counted toward the length of the prompt.",
        "Lower max_tokens on turns late in the session, and keep the replies that are written at the higher rates short.",
        "Compact the session between requests before it gets that long, because cached tokens are part of the prompt length as well.",
        "Use the 1-hour cache duration for these sessions, and keep the whole conversation warm across a customer's longer pauses."
      ],
      "answer": 2,
      "explanation": "Cached tokens still add to the prompt's length.\n\nThe jump comes at one prompt length, while cache reads, output length and model stay the same. That points to the higher rates for long prompts. The length that decides the rate counts all input, cache reads included, so a high read share gives no protection. The fix is a shorter prompt, and the requests are unrelated, so compacting between them loses little. On a model priced by prompt length, watch total input and not only the uncached part.\n\nA. A breakpoint changes what is written and read. Cached tokens still count toward the prompt length, so the request stays in the higher rates.\n\nB. Output length is flat across the jump, so replies are not what changed. A lower cap leaves the prompt at the length that sets the rates.\n\nC. Correct. It keeps the total input of each request, cached part included, under the length at which the higher rates begin.\n\nD. Reads already cover over 95 percent of input. A longer cache life keeps the same prompt cached, and its length still triggers the higher rates.",
      "sources": [
        "https://platform.claude.com/docs/en/about-claude/pricing"
      ]
    },
    {
      "id": "developer-professional-credfarmer-1-67",
      "scenario": "",
      "domain": 2,
      "stem": "A food delivery support chat uses its whole limit of output tokens per minute in an evening surge, and the limit cannot rise this week. The queue wait reaches nine minutes. Customers close the chat after one minute, yet workers still send their messages to Claude, and 70 percent of the generated output is never read. In tests, showing customers a place in the queue did not keep them, but most came back at a return time given to them. How should the queue behave in a surge?",
      "options": [
        "Lower max_tokens on the chat calls, so that each queued message reserves less of the output limit and more of them run each minute.",
        "Answer the longest-waiting messages first, and show each customer a place in the queue and an expected wait while the surge lasts.",
        "Answer the messages that need the shortest replies first, so that each minute of the output limit clears more of the queue.",
        "Drop messages that have waited more than a minute, and refuse new ones with a return time while the queue holds a minute of work."
      ],
      "answer": 3,
      "explanation": "Bound a live queue by waiting time.\n\nThe limit counts output tokens as they are generated, so replies to closed chats use the same limit that live customers need. Dropping messages past the one-minute mark stops that output, and refusing new ones early keeps the wait short for those who are let in. The tests show that a return time brings people back. For interactive work, bound the queue by how long an answer stays useful, and push back before the wait passes that point.\n\nA. The limit counts only the tokens that are generated, and max_tokens reserves nothing. Replies to closed chats would still use the limit.\n\nB. The oldest messages are the ones whose customers have left, so the limit keeps going to replies that nobody reads. The test also showed that a place in the queue does not hold people.\n\nC. Short replies to closed chats are still replies that nobody reads. Ordering by length helps when all the customers in the queue are still waiting.\n\nD. Correct. Generated output goes to customers who are still there, and those refused early get a return time, which worked in the test.",
      "sources": [
        "https://platform.claude.com/docs/en/api/rate-limits",
        "guide:ccdv-p"
      ]
    },
    {
      "id": "developer-professional-credfarmer-1-68",
      "scenario": "",
      "domain": 6,
      "stem": "A bank's helpline chat must show its first words within 1 s, and shows them after 1.6 s. Each question first goes to a small screening model, which returns a one-token verdict in 0.9 s. The reply request is sent once the question passes, and its first text comes 0.7 s later with no thinking and a full cache read. Screening blocks one question in a hundred. Policy forbids showing any text, even a fixed line, before the question passes. Which design meets the target?",
      "options": [
        "Show a fixed opening line when the question arrives, and stream the reply after that line when the screen passes.",
        "Warm the cache for the reply's system prompt when the chat opens, and send the reply request when the screen passes.",
        "Send the reply request when the question arrives, keep its text on the server, and release that text when the screen passes.",
        "Have the screen return its verdict alone, without a written reason, and send the reply request when that verdict arrives."
      ],
      "answer": 2,
      "explanation": "Overlap independent steps and gate what is shown.\n\nThe screen and the reply each need only the question, so they can run in parallel. The wait becomes the longer of the two, about 0.9 s, where it used to be their sum. Holding the text until the screen passes keeps the policy. One discarded reply in a hundred is the price. Overlap work that is independent, and keep the gate on what the user sees.\n\nA. It would put words on screen within the target, but policy forbids even a fixed line before the question passes.\n\nB. The reply already gets a full cache read and still needs 0.7 s after the screen, so the first words stay at 1.6 s.\n\nC. Correct. The steps overlap, so text can be released at about 0.9 s, and nothing is shown before the question passes.\n\nD. The screen already returns a single token, so there is no written reason to remove and its 0.9 s stays.",
      "sources": [
        "https://www.anthropic.com/engineering/building-effective-agents"
      ]
    },
    {
      "id": "developer-professional-credfarmer-1-69",
      "scenario": "",
      "domain": 5,
      "stem": "A manufacturer's agent prepares supplier payment files, and a sent file cannot be taken back. The team wants another model and has no deadline for the move, and finance will accept no wrong payment caused by it. Offline tests pass on recorded payments, but new suppliers join each week with layouts that the recordings lack. Each file must go to the bank by noon. Ledger totals, the only reliable check, close that evening. Finance will pay for two model runs per payment for a month. Which plan should the platform engineer pick?",
      "options": [
        "Run both models on each payment, send only the current model's file, and switch once the new model's files match the ledger for a month.",
        "Send a small share of payments with the new model, check that share against the ledger each night, and widen it while files match.",
        "Write test payments that imitate new supplier layouts, grade the new model's files against expected totals, and move once it passes them.",
        "Move payments to the new model, hold each file until it matches the ledger, and lift the hold after a month without a mismatch."
      ],
      "answer": 0,
      "explanation": "Shadow the new model when errors cannot be undone.\n\nA sent file cannot come back, finance accepts no wrong payment from the move, and the only reliable check closes after the noon cutoff. So the new model has to prove itself on live payments without sending any file. Running both models on each payment does that, and the evening ledger grades the unsent files. Finance has accepted the double cost, and no deadline forces an earlier move. Use a shadow run when a mistake cannot be reversed and checking comes too late to stop it.\n\nA. Correct. It tests the new model on current layouts, checks its files against the ledger without sending them, and uses the double runs that finance accepted.\n\nB. A small live share fits a move where a few wrong payments can be caught and fixed. Here a sent file cannot come back and finance accepts no wrong payment, so any error in the share is already paid.\n\nC. Imitated layouts are the team's guesses. New suppliers bring layouts that the team has not seen, and live payments with a reliable check are available.\n\nD. The ledger closes in the evening, after the noon cutoff. Each held file would miss the bank, although this plan suits a check that finishes before sending.",
      "sources": [
        "https://platform.claude.com/docs/en/about-claude/models/optimizing-for-cost-and-intelligence"
      ]
    },
    {
      "id": "developer-professional-credfarmer-1-70",
      "scenario": "",
      "domain": 3,
      "stem": "A legal research tool passes retrieved case passages to Claude as search_result blocks with citations enabled, one paragraph per text block. Its audit log stores each answer with the search_result_index of every citation. Many passages share a case title, and a retention rule lets the log keep only text that an answer cited. An auditor asks which passage supported a claim. Nobody can tell, because the request's result order was not kept and the knowledge base has been edited since. What should the team log from now on?",
      "options": [
        "Set each result's source to a versioned passage ID, and log that source with the cited block range and cited text for each citation.",
        "Log the search_result_index with the cited block range and cited text, so the auditor can match the quoted words against the knowledge base.",
        "Set each result's source to its case title and source URL, and log that source with the cited block range and cited text for each citation.",
        "Log every search result sent in each request in full, keyed by its search_result_index, so the auditor can read the passage that each index named."
      ],
      "answer": 0,
      "explanation": "Store stable IDs, not request-local positions.\n\nThe index in a citation counts search_result blocks in that one request, in the order they appeared, so it means nothing once the order is lost. The source field takes any stable string, such as an internal versioned ID, and the citation returns it along with the cited block range and the cited text. Logging those three ties each claim to the exact passage version that supported it, and it keeps only cited text, as the retention rule asks. Audit logs need keys that survive the request and later edits.\n\nA. Correct. A versioned passage ID survives the request and later edits, and the block range and cited text record exactly which paragraph backed the claim.\n\nB. The knowledge base has been edited since, so matching the quoted words may find nothing, and the index still means nothing without the result order.\n\nC. Many passages share a case title, and the case document has been edited since, so a title and URL cannot say which passage or version was cited.\n\nD. Logging every passage sent would resolve the index, but the retention rule lets the log keep only cited text, so full result sets cannot be stored.",
      "sources": [
        "https://platform.claude.com/docs/en/build-with-claude/search-results"
      ]
    }
  ]
};
