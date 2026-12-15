// Claude Certified Architect – Professional · Community practice set
// Source: AI Certificates, Anurag Sirish, CertSafari, Claude Mock Exams, Zero to Hero, Cred Farmer, CertifyDeck, Preporato, Your AI Department, https://aicertificates.study/ (unofficial practice material)
window.EXAM_DATA = {
  "id": "architect-professional/community-practice",
  "name": "Community practice set",
  "kind": "practice",
  "title": "Claude Certified Architect – Professional",
  "subtitle": "Community practice set · 62 questions",
  "timeLimitSec": 6360,
  "passScaled": 720,
  "note": "Unofficial CCAR-P practice set by AI Certificates, Anurag Sirish, CertSafari, Claude Mock Exams, Zero to Hero, Cred Farmer, CertifyDeck, Preporato, Your AI Department: 62 questions at the real exam's pace (106 minutes). 17 are multiple response.",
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
    "name": "AI Certificates, Anurag Sirish, CertSafari, Claude Mock Exams, Zero to Hero, Cred Farmer, CertifyDeck, Preporato, Your AI Department",
    "url": "https://aicertificates.study/"
  },
  "questions": [
    {
      "id": "architect-professional-community-practice-1",
      "scenario": "",
      "domain": 7,
      "stem": "Security sets three requirements for 600 engineers using Claude Code: nobody may run with permission checks bypassed, a secret-scanning hook must run before every file write, and plugins may come only from the company marketplace. Teams should still choose their own skills and project permission rules. Where should the three requirements be enforced?",
      "options": [
        "In the organization's CLAUDE.md, stated as mandatory rules that Claude is told to follow in every session",
        "In managed settings deployed by the organization, leaving project settings to teams for everything else",
        "In each repository's checked-in project settings, reviewed by the security team whenever those files change",
        "In onboarding training and a quarterly audit of a sample of engineers' local configuration files"
      ],
      "answer": 1,
      "explanation": "Controls that must hold for everyone belong in the one scope users and projects cannot override: managed settings can disable bypass mode, deploy the hook, and restrict marketplaces, while teams keep their own project configuration. Project settings are the strongest distractor, but they cover only repositories that carry the file and can be changed by whoever can edit it. CLAUDE.md is guidance, not enforcement.",
      "sources": []
    },
    {
      "id": "architect-professional-community-practice-2",
      "scenario": "",
      "domain": 5,
      "stem": "An agent reads inbound customer emails and can issue refunds. Which TWO controls are deterministic, as opposed to prompt-based? (Select TWO)",
      "options": [
        "An output filter that blocks any reply containing a full account number",
        "Few-shot examples of the agent declining suspicious requests",
        "A system-prompt rule, 'Never issue large refunds', placed at the top of the agent's instructions",
        "A persona instruction, 'You are a careful agent', repeated before each tool call",
        "Tool permissions that cap a refund at $100 per call and send larger amounts for human approval"
      ],
      "answer": [
        0,
        4
      ],
      "explanation": "Permission limits (E) and output filtering (A) are enforced in code, whatever the model decides. C, D and B shape behavior probabilistically, and a cleverly written email can talk the model past them.",
      "sources": []
    },
    {
      "id": "architect-professional-community-practice-3",
      "scenario": "",
      "domain": 7,
      "stem": "A team adopting Claude Code configured its repository so that pull requests written by Claude merge automatically once CI passes. A production incident traces back to one of those merges, and nobody on the team can explain the change. Which control restores human ownership of the code?",
      "options": [
        "Require a named human reviewer to approve every pull request, AI-written ones included",
        "Have a second Claude session review each pull request before it merges into the main branch",
        "Raise the test coverage threshold for AI-written pull requests before they can merge",
        "Label AI-written pull requests so that they are easy to find after any later incident"
      ],
      "answer": 0,
      "explanation": "Ownership means a person approves and answers for each change before it merges (A). An AI reviewer (B) adds a check without adding accountability. More coverage (C) catches more defects but still leaves nobody owning the change. A label (D) helps after an incident and does nothing before one.",
      "sources": []
    },
    {
      "id": "architect-professional-community-practice-4",
      "scenario": "",
      "domain": 6,
      "stem": "During discovery for an AI document-processing system, the operations director insists the system must run fully automated end to end, while the compliance officer states that every output touching customer accounts must be human-reviewed. Both were interviewed separately and each believes their requirement is settled. The project sponsor asks the architect to \"just write up the requirements.\" What should the architect do FIRST?",
      "options": [
        "Bring both stakeholders together over the conflict and facilitate agreement on risk tolerance and decision criteria before finalizing requirements",
        "Document both requirements exactly as stated and design a configurable architecture flexible enough to support either operating mode later",
        "Adopt the compliance officer's position as the binding requirement, since regulatory stakeholders take precedence over operational efficiency preferences",
        "Propose human review for a sampled percentage of account-touching outputs and full automation for the remainder as a balanced starting point"
      ],
      "answer": 0,
      "explanation": "Principle: Conflicting stakeholder requirements are not resolved by documentation tricks, unilateral rulings, or invented compromises — they are resolved by making the conflict visible and facilitating an explicit decision on risk tolerance and priorities. Requirement gathering includes reconciling stakeholders, not just recording them.\n\nA. Unresolved stakeholder conflict is a discovery finding; the architect brings the parties together and drives alignment on criteria rather than hiding the conflict in the document.\n\nB. Recording contradictory requirements defers the conflict to implementation, where it becomes far more expensive and political to resolve.\n\nC. Compliance input matters, but unilaterally overriding one stakeholder without a facilitated decision breeds resistance and may over-constrain the design unnecessarily.\n\nD. Proposing a compromise neither party agreed to substitutes the architect's judgment for a stakeholder decision that hasn't actually been made.",
      "sources": []
    },
    {
      "id": "architect-professional-community-practice-5",
      "scenario": "",
      "domain": 6,
      "stem": "A steering group will decide next week whether to fund an assistant for a legal team's contract review. The architect has one week of discovery. They want the two findings that would most change the decision, rather than the two that are easiest to produce. Select TWO.",
      "options": [
        "Whether examples of correctly reviewed contracts exist in enough volume and consistency to define the target and measure against it.",
        "What happens when a review is wrong — who is affected, how it is caught today, and how far the consequence can be reversed once it has happened.",
        "How long a lawyer currently spends on a contract review, so the saving per review can be estimated and multiplied across annual volume.",
        "Which contract management systems the team uses, and whether their interfaces would allow an assistant to read and write review records.",
        "How the legal team feels about the proposal, since adoption will depend on their willingness to use whatever the programme delivers."
      ],
      "answer": [
        0,
        1
      ],
      "explanation": "Both findings can stop the project. Without a body of consistent worked examples there is no way to define correct or to evaluate, which makes the build unmeasurable; without knowing what a wrong review costs and whether it can be undone, nobody can say what level of autonomy is acceptable or how much review is needed. Either answer can make the proposal unfundable, which is what a decision-changing finding means.",
      "sources": []
    },
    {
      "id": "architect-professional-community-practice-6",
      "scenario": "",
      "domain": 6,
      "stem": "Which event should trigger a lifecycle review of an agent system?",
      "options": [
        "A model upgrade, a change in tool capabilities, or a shift in the task's inputs",
        "A new release of the agent framework or SDK that the runtime uses, since dependencies change behavior",
        "A change in the on-call rotation or the team that owns the agent",
        "A quarter end, so that reviews line up with the budget cycle"
      ],
      "answer": 0,
      "explanation": "Change in model, tools, or inputs is what changes how the agent behaves, so that is what should trigger the review. Calendar reviews are fine as a floor, and an SDK release matters only if it changes one of those three.",
      "sources": []
    },
    {
      "id": "architect-professional-community-practice-7",
      "scenario": "",
      "domain": 6,
      "stem": "A client asks for a single number: 'how accurate is it?' What do you give them?",
      "options": [
        "A range spanning the best and worst eval runs from the past quarter",
        "Accuracy on a defined eval set with the date, the failure categories, and what happens on failure",
        "The eval pass rate as a single percentage, so the client has the number they asked for",
        "A comparison to human accuracy on the same task, drawn from the client's own quality assurance records for the past year"
      ],
      "answer": 1,
      "explanation": "Numbers with definitions and consequences. A bare percentage will be quoted without the eval set it came from, and a human comparison is useful context but does not tell the client what the failures look like or what happens when one occurs.",
      "sources": []
    },
    {
      "id": "architect-professional-community-practice-8",
      "scenario": "",
      "domain": 5,
      "stem": "A team is designing the review step for an assistant that drafts responses to regulatory correspondence. Two changes are proposed and both fit this quarter. The team wants the pair that makes a reviewer's disagreement with the draft likely to be expressed rather than absorbed. Select TWO.",
      "options": [
        "Make rejection as cheap as acceptance, so returning a draft does not require the reviewer to write the replacement themselves before they can move on.",
        "Record the reviewer's edits and rejections as structured signal feeding the next iteration, so disagreement changes the system rather than only the document.",
        "Show the reviewer the model's confidence in each section, so attention is drawn to the parts the assistant itself considers least certain before they read.",
        "Add a second reviewer for every draft, so a reviewer inclined to accept is paired with a colleague who may take a different view of the same wording.",
        "Set a minimum review time per draft, so a reviewer cannot clear an item faster than it takes to read the correspondence it responds to."
      ],
      "answer": [
        0,
        1
      ],
      "explanation": "Disagreement is absorbed when it is expensive to express and pointless to record. Making rejection cheap removes the incentive to accept a mediocre draft rather than take on the rewrite, and capturing edits as structured signal means an objection improves the system instead of dying in one document. Together they change both the cost and the consequence of dissent, which is what the team asked for.",
      "sources": []
    },
    {
      "id": "architect-professional-community-practice-9",
      "scenario": "",
      "domain": 5,
      "stem": "An operations agent can restart services, rotate credentials, and delete storage buckets through tools. Its system prompt says bucket deletion requires an operator to confirm in chat first. In a rehearsal, an operator typed a paragraph describing cleanup goals and the agent deleted a bucket without asking. Where should the requirement live?",
      "options": [
        "In a post-run reconciliation job that compares deletions against the approval log every hour and restores anything deleted without a matching operator confirmation recorded.",
        "In a stronger system prompt that restates the confirmation requirement immediately before the tool list and repeats it in the delete tool's own description field.",
        "In the tool layer, which refuses the delete call until it receives an approval token issued by a separate operator action rather than by anything the model produced.",
        "In a second model call that reviews the proposed delete against the transcript and decides whether the operator's message amounted to an explicit confirmation."
      ],
      "answer": 2,
      "explanation": "Anything the model can decide, the model can be talked out of — including whether a confirmation happened. Moving the requirement to the tool layer makes approval a fact the harness holds rather than a conclusion the model draws: the call cannot execute without a token minted by an operator action outside the conversation. That is the difference between steering and enforcement, and irreversible actions need enforcement.",
      "sources": []
    },
    {
      "id": "architect-professional-community-practice-10",
      "scenario": "",
      "domain": 6,
      "stem": "Three months after handing off a baggage-tracing assistant to an airline's operations team, the architect is still paged for the same recurring retrieval-staleness incident, which the architect resolves in about twenty minutes each time. Which response BEST reduces this dependency?",
      "options": [
        "Continue resolving it personally, since twenty minutes per occurrence is an acceptable ongoing cost.",
        "Write a script the architect can run remotely when paged, cutting each resolution to five minutes.",
        "Ask the operations manager to enroll the team in a general LLM-fundamentals training course.",
        "Add the symptom-to-cause-to-action path to the runbook and walk the operations team through resolving the next occurrence themselves."
      ],
      "answer": 3,
      "explanation": "Support that lasts means teaching the diagnostic path, not repeating the fix: documenting the symptom, its cause, and the resolution steps in the runbook and then coaching the team through the next occurrence transfers the capability, so the architect is needed only for genuinely new problems. Continuing to fix it personally keeps the dependency permanent and does not scale across incidents or projects. A faster remote script optimizes the firefighting but still routes every page to the architect. Generic training is too slow and too broad to transfer this specific, already-understood diagnostic path.",
      "sources": []
    },
    {
      "id": "architect-professional-community-practice-11",
      "scenario": "",
      "domain": 7,
      "stem": "Nine months into an organisation-wide rollout, you are asked which signals would tell you it is going wrong before the annual review does. Usage is high and rising, spend is within budget, and no team has asked to stop. You want the two signals that would surface a real problem while there is still time to act. Select TWO.",
      "options": [
        "A rising share of changes that are reverted or substantially amended shortly after merge, since that is quality being pushed past the review step rather than removed.",
        "A widening gap between the teams with the highest and lowest usage, since divergence indicates the enablement effort is reaching some teams and failing others.",
        "A falling number of questions in the support channel, since a quiet channel usually means engineers have stopped asking rather than stopped having problems.",
        "A rising average session length, since longer sessions indicate engineers are attempting larger pieces of work than the tool handles reliably in one pass.",
        "A falling proportion of suggested changes that engineers accept, since declining acceptance is the earliest indication that output quality has started to slip."
      ],
      "answer": [
        0,
        1
      ],
      "explanation": "Both signals move before the annual review notices anything and both point at something actionable. Post-merge rework says defects are getting past review, which is the failure that high usage figures actively conceal; a widening usage gap says enablement is failing specific teams while the aggregate looks healthy. The measures that look reassuring here — usage, spend, absence of complaints — are exactly the ones that cannot fall until it is too late.",
      "sources": []
    },
    {
      "id": "architect-professional-community-practice-12",
      "scenario": "",
      "domain": 7,
      "stem": "A healthtech team's policy requires that a PHI-scrubbing script runs before any commit Claude Code makes. The rule is written prominently in CLAUDE.md, yet audits keep finding occasional commits where the script never ran. What is the BEST fix?",
      "options": [
        "Enforce a protected, fail-closed pre-commit check covering every allowed commit path, using an appropriate hook where supported and preventing the agent from bypassing or changing the gate",
        "Move the instruction to the top of CLAUDE.md and rewrite it in stronger, unambiguous language",
        "Switch the team to a more capable model that follows standing instructions more reliably",
        "Ask developers to watch each commit and run the scrubber manually whenever Claude forgets"
      ],
      "answer": 0,
      "explanation": "A mandatory check belongs in an enforcing execution boundary before the commit, not only in standing instructions. A hook can run the check, but coverage, failure handling and protection from bypass or modification must be verified; the existence of a hook alone is not a guarantee. Stronger prose, a different model and manual vigilance do not make the check mandatory. Even a reliably executed scrubber still needs validation for the PHI patterns it is intended to detect.",
      "sources": []
    },
    {
      "id": "architect-professional-community-practice-13",
      "scenario": "",
      "domain": 7,
      "stem": "An energy utility's grid-software repositories enforce a GitHub rule that every commit on protected branches must be signed, so that each change can be traced to an accountable key holder. The team starts using the Claude Code GitHub Action, and the commits it pushes are rejected by the rule. One engineer proposes exempting the action from the signing requirement. Which approach keeps the traceability the rule exists for?",
      "options": [
        "Enable use_commit_signing or ssh_signing_key on the action, so its commits are signed and appear as verified.",
        "Exempt the Claude GitHub App from the signed-commit rule, since Claude's commits already pass through the action's checks.",
        "Rely on the Co-Authored-By trailer in each commit message, which already records that Claude helped write the change.",
        "Turn off the signed-commit rule for branches that the action creates, and keep it on only for the default branch."
      ],
      "answer": 0,
      "explanation": "Commits made by Claude through the action are unsigned by default, and the action offers two ways to sign them: GitHub API commit signing with use_commit_signing, or an SSH signing key with ssh_signing_key, whose commits show as verified and attributed to the account that owns the key. That satisfies the rule instead of weakening it. Exempting the app or the action's branches removes the traceability the rule was created for, and a co-author trailer is plain text in the message, not a signature.",
      "sources": [
        "https://github.com/anthropics/claude-code-action/blob/main/docs/security.md"
      ]
    },
    {
      "id": "architect-professional-community-practice-14",
      "scenario": "",
      "domain": 6,
      "stem": "A team is scoping an assistant that will summarise engineering incident reports for a monthly reliability review. The sponsor wants it to produce good summaries. Two engineers on the call describe good differently — one means comprehensive, the other means short enough that people read it.",
      "options": [
        "Have the sponsor arbitrate, since the disagreement is about what the review needs and the sponsor owns the review and its audience.",
        "Build both variants and let the review group choose after a month, so the decision is made on real summaries rather than in the abstract.",
        "Collect a set of past incidents with summaries the review group considers good, and use them to define the target concretely enough to evaluate against.",
        "Adopt the shorter definition, since a summary that is not read has no value regardless of how comprehensive it is or how accurate its content."
      ],
      "answer": 2,
      "explanation": "Quality words like good and comprehensive are placeholders for a judgement nobody has written down, and arguing about them in the abstract rarely converges. Worked examples the audience endorses turn the disagreement into something inspectable — you can see whether the two engineers actually differ or are describing the same output — and they double as the evaluation set the build will need.",
      "sources": []
    },
    {
      "id": "architect-professional-community-practice-15",
      "scenario": "",
      "domain": 7,
      "stem": "Claude Code runs in your CI pipeline, and the team agrees it must never run git push or curl anywhere the repository is used. Where should this restriction live?",
      "options": [
        "A wiki page listing the commands that Claude Code must never run in any pipeline",
        "Each developer's `~/.claude/settings.json`, set up during onboarding for the team",
        "Deny rules in the committed project settings, such as `Bash(git push *)` and `Bash(curl *)`",
        "A `CLAUDE.md` instruction at the top of the repository saying never to run git push or call curl"
      ],
      "answer": 2,
      "explanation": "Permission rules in version-controlled project settings apply everywhere the repository runs, CI included, and the client enforces them (C). User settings (B) don't reach CI or other developers. `CLAUDE.md` (D) is guidance the model weighs. A wiki (A) is invisible to the tooling.",
      "sources": []
    },
    {
      "id": "architect-professional-community-practice-16",
      "scenario": "",
      "domain": 2,
      "stem": "A retailer's order-support agent calls a get_customer_orders tool about four times per conversation. Each call returns the full JSON of every order the customer ever placed, about 6,000 tokens with warehouse metadata, line items and internal IDs, and each result is still in use when the next call is made. Traces show that in 90 % of conversations the agent uses only the status and date of the three most recent orders, and needs order IDs only when it then calls a return tool. Conversations hit the context budget within those four calls. Which change most directly reduces consumption without removing information the agent needs?",
      "options": [
        "Cut each tool result to its first 2,000 characters before returning it, without telling the agent the result was cut.",
        "Enable tool result clearing so older get_customer_orders results become placeholders once the context passes a threshold.",
        "Give the tool filtering and pagination parameters with small defaults and a concise or detailed response option.",
        "Add a cache breakpoint after each tool result so that the repeated order data is billed at the cache-read rate."
      ],
      "answer": 2,
      "explanation": "The tokens come from what the tool returns, so the fix belongs in the tool response: filtering, pagination and a concise versus detailed response format let the agent fetch three recent orders by default and request IDs only when it needs them for a return. Tool result clearing only removes results after they stop being needed, but here every result is still in use when the budget is hit. Silent truncation can drop orders the agent needs without steering it to a narrower query, and caching lowers price, not the context the results occupy.",
      "sources": [
        "https://www.anthropic.com/research/writing-tools-for-agents"
      ]
    },
    {
      "id": "architect-professional-community-practice-17",
      "scenario": "",
      "domain": 6,
      "stem": "Six weeks into building a contract-review assistant for Lucerne Publishing, the legal team says the output 'is not what we needed': they wanted risk scores per clause, not summaries. The original requirement said 'help lawyers review contracts faster'.\n\nWhich discovery practice would most likely have prevented this?",
      "options": [
        "Write a detailed requirements specification listing every feature the assistant should have, and have it signed off by the head of the legal team",
        "Benchmark several models on contract summarisation quality during discovery and pick the best performer before design starts",
        "Agree concrete success criteria with users, with worked examples of the desired output, and make them the first eval cases",
        "Hold weekly demos with the legal team from the first sprint so they can watch progress and redirect the work if it drifts"
      ],
      "answer": 2,
      "explanation": "Vague goals such as 'review faster' need to be turned into concrete, testable success criteria during discovery, ideally with examples of the desired output agreed by users (for example annotated sample contracts showing clause-level risk ratings). Those examples double as the first evaluation cases. Longer specifications, more demos or model benchmarks without agreed examples of the output do not resolve the ambiguity.\n\nA is incorrect: A longer feature list can still say 'faster review' without defining the output; worked examples expose the misunderstanding.\n\nB is incorrect: This optimises the assumed task; nobody had confirmed that summaries were what the lawyers needed.\n\nD is incorrect: Frequent demos would catch the drift sooner, but they correct it after work is built rather than defining success up front.",
      "sources": [
        "https://platform.claude.com/docs/en/test-and-evaluate/develop-tests"
      ]
    },
    {
      "id": "architect-professional-community-practice-18",
      "scenario": "",
      "domain": 2,
      "stem": "A research agent on the Messages API runs one long session of about 60 web-fetch and file-read tool calls. Automatic clearing of old tool results is already on. The oldest results are huge and rarely needed verbatim again, but their findings must remain available for an accuracy-critical final report, and a few small results from an authoritative reference lookup are cited throughout. Choose two additions.",
      "options": [
        "Also strip the input parameters of cleared calls too, so that the retained context stays compact as the whole session grows.",
        "Keep the complete history on the client and resend it unchanged each turn, so Claude can reread cleared results when drafting the report.",
        "Start clearing at a much smaller context size, so bulky fetch results are removed sooner and the window stays small all session long.",
        "Pair clearing with a persistent notes store that the agent writes key findings to as old results approach removal, then reads back.",
        "Exempt the small authoritative lookup tool from clearing, so its calls and results stay while bulky fetch results are still removed."
      ],
      "answer": [
        3,
        4
      ],
      "explanation": "A. Incorrect. Dropping the parameters of calls that are already cleared saves space but stores no findings, so the report would have less to draw on, not more.\n\nB. Incorrect. Clearing is applied to what Claude sees on each request, so a complete client-side history does not bring cleared results back into view. Claude can only recover them if they were saved elsewhere.\n\nC. Incorrect. An earlier start only makes clearing happen sooner. Findings from the oldest fetches would be discarded earlier with nothing preserving them, which undermines the accuracy-critical report.\n\nD. Correct. A memory store is designed to pair with context editing: Claude is warned as clearing approaches, can write important results to files and read them back later. That keeps findings available for the final report.\n\nE. Correct. Tools can be excluded from clearing, so their calls and results stay in context. The small authoritative data remains while the huge, rarely reread fetch results are still cleared to free space.",
      "sources": []
    },
    {
      "id": "architect-professional-community-practice-19",
      "scenario": "",
      "domain": 1,
      "stem": "A coordinator hands code-migration sub-tasks to worker agents that share its filesystem but not its conversation. Workers keep stopping to ask about decisions the coordinator settled an hour ago, and two workers produced changes in visibly different styles. Which TWO changes to the delegated task would address this? Select TWO.",
      "options": [
        "State in each task the exact files to change and the condition the finished work has to satisfy for the coordinator to accept it.",
        "Attach the coordinator's conversation so far to each task, so a worker starts with the whole background the coordinator has built up.",
        "Spell out the conventions the output must follow in the task itself, rather than relying on a worker to infer them from the code it opens.",
        "Have workers pause and put a question to the coordinator whenever something is unclear, with the coordinator answering while the run continues."
      ],
      "answer": [
        0,
        2
      ],
      "explanation": "A worker begins with the repository and the sentence it was sent, and nothing else — the coordinator's reasoning, its decisions and its sense of house style are all invisible. Anything the work depends on therefore has to travel in the brief: the scope, what finished means, and the conventions the result is judged by. That is what stops one worker asking and another guessing, and it is the discipline that makes delegation cheaper than doing the work inline.",
      "sources": []
    },
    {
      "id": "architect-professional-community-practice-20",
      "scenario": "",
      "domain": 6,
      "stem": "Stakeholders ask for a guarantee that the assistant 'never gives a wrong answer.' What is the appropriate response?",
      "options": [
        "Commit only to 99.9% uptime, which the platform can guarantee, and leave accuracy out of the SLA",
        "Promise 100% accuracy to secure approval, then work toward it during the first months in production",
        "Refuse to set any accuracy target, since no LLM system can promise a specific level of quality",
        "Commit to measured targets: accuracy per slice, an error budget, escalation paths, and a remediation plan"
      ],
      "answer": 3,
      "explanation": "Probabilistic systems get SLAs built on measured rates, such as at least 96% accuracy per slice on a held-out set, with error budgets, escalation paths and remediation, and stakeholders should hear that LLM outputs have a measurable error rate (D). B sets up a broken promise. C leaves stakeholders nothing to hold the system to. Uptime (A) says nothing about answer quality.",
      "sources": []
    },
    {
      "id": "architect-professional-community-practice-21",
      "scenario": "",
      "domain": 6,
      "stem": "A document-processing SLA draft commits to \"50,000 documents per hour at all times.\" Your Claude API organization is on a rate limit tier whose limits cannot sustain that volume at the measured tokens per document. Which two actions make the throughput commitment supportable? Choose two.",
      "options": [
        "Check the SLA figure against the organization's tier limits and measured token cost per document, then request higher limits or lower the promised volume.",
        "Route non-urgent documents through the Message Batches API and give that path its own turnaround target, apart from the real-time figure.",
        "Keep the 50,000 per hour figure and retry 429 responses with exponential backoff, so queued requests drain once each limit window resets.",
        "Issue separate API keys to each worker pool and spread traffic across them, so each pool draws on its own per-key rate limit allowance.",
        "Trim the system prompt and cap max_tokens on responses, so each request uses fewer tokens and the 50,000 per hour figure fits the limits."
      ],
      "answer": [
        0,
        1
      ],
      "explanation": "A. Correct: the draft needs to be checked against the real capacity, meaning the organization's tier limits and the measured token cost per document. Higher limits or a smaller promised volume then tie the SLA to throughput that actually exists.\n\nB. Correct: the Message Batches API suits work that is not time-sensitive, and a separate turnaround target for that path splits the promise into real-time and bulk parts. This takes bulk volume off the real-time rate limit path.\n\nC. Incorrect: exponential backoff absorbs short bursts of 429 responses but cannot lift sustained throughput above the limit. Because the limits cannot sustain the required volume, the backlog keeps growing and the hourly figure is missed.\n\nD. Incorrect: rate limits are enforced for the organization as a whole, not per key, so additional keys draw on the same allowance and add no capacity. The throughput gap remains and key management gets more complicated.\n\nE. Incorrect: a shorter prompt and capped output trim some tokens per request, but they do not close the structural gap between the volume promised and what the tier allows. It is a tuning step and does not make the SLA figure supportable.",
      "sources": []
    },
    {
      "id": "architect-professional-community-practice-22",
      "scenario": "",
      "domain": 5,
      "stem": "A government benefits agency is deploying an AI assistant that screens applications and recommends eligibility determinations for caseworker action. Oversight officials ask how the agency will remain accountable for the system's recommendations. Which TWO practices BEST establish accountability? (Select TWO.)",
      "options": [
        "Configure the assistant to express high confidence in its recommendations so caseworkers act on them consistently",
        "Maintain documentation recording the model version, prompt versions, intended use, known limitations, and the rationale for key design decisions",
        "Minimize logging of the assistant's recommendations to reduce the agency's exposure in public-records requests",
        "State in the system charter that the AI system itself bears responsibility for screening outcomes",
        "Assign a named business owner who is accountable for the assistant's recommendations and empowered to change or suspend the system"
      ],
      "answer": [
        1,
        4
      ],
      "explanation": "Accountability requires both a record and a responsible person: documentation of model and prompt versions, intended use, limitations, and decision rationale makes the system's behavior reviewable and its design defensible, while a named, empowered owner ensures a human answers for outcomes and can intervene. Tuning the assistant to sound more confident manufactures unwarranted trust and worsens accountability. Suppressing recommendation logs destroys the record oversight depends on, which is especially indefensible in a public agency. Declaring the AI itself responsible is an accountability vacuum — a software system cannot answer to officials, courts, or affected citizens.",
      "sources": []
    },
    {
      "id": "architect-professional-community-practice-23",
      "scenario": "",
      "domain": 5,
      "stem": "Which of these is the right place for a hard spending limit on an agent?",
      "options": [
        "The system prompt, as a stated token budget the model tracks and stops at on its own",
        "The runtime: a budget enforced by the loop or a hook that stops the run",
        "The tool descriptions, with a cost annotation so the model prefers cheaper calls",
        "The billing dashboard, with an alert to the on-call engineer at 80% of budget"
      ],
      "answer": 1,
      "explanation": "Enforce budgets in code, where they cannot be forgotten or reasoned around. A budget in the prompt is a request the model may not honor, and a dashboard alert arrives after the money is spent.",
      "sources": []
    },
    {
      "id": "architect-professional-community-practice-24",
      "scenario": "",
      "domain": 3,
      "stem": "A contract Q&A system answers in 4 seconds against a 20-second budget, but 18% of answers are wrong and accuracy is the constraint that matters. Trace review shows that in four of five wrong answers the needed clause was never among the top three retrieved chunks; when the clause was retrieved, the answer was right 97% of the time. Which change should come first?",
      "options": [
        "Add twenty worked examples of correct contract answers to the prompt, so the model learns the expected reasoning",
        "Cache the system prompt and tool definitions, so each call is cheaper and the saving can fund a second pass",
        "Retrieve more candidates and rerank them before generation, spending some of the unused latency budget",
        "Move generation to the largest model tier, since a more capable model makes fewer errors on dense legal language"
      ],
      "answer": 2,
      "explanation": "The traces put the errors in retrieval: the model is right when it sees the clause and wrong when it does not, so a stronger generator or more examples would still be answering without the clause. Deeper retrieval with reranking attacks the cause and costs latency the system has to spare. Caching reduces cost, which is not the constraint.",
      "sources": []
    },
    {
      "id": "architect-professional-community-practice-25",
      "scenario": "",
      "domain": 6,
      "stem": "Which artifact keeps a long-running agent engagement healthy across team changes?",
      "options": [
        "The chat history between the team and the client, archived and searchable",
        "The original proposal and statement of work, kept current through change orders",
        "A living runbook: architecture, gates, evals, known failure modes, and on-call procedures",
        "Recorded handover sessions from each departing engineer, stored with the project"
      ],
      "answer": 2,
      "explanation": "Written operational knowledge that is kept current is what survives turnover. Handover recordings capture one person's view at one moment and go stale, and the statement of work describes what was promised rather than how the system runs.",
      "sources": []
    },
    {
      "id": "architect-professional-community-practice-26",
      "scenario": "",
      "domain": 5,
      "stem": "A legal-tech company serves many law firms from one Claude-based research assistant that uses retrieval. Each firm's contract forbids any cross-client leakage. Which two controls most directly evidence tenant isolation? Choose two.",
      "options": [
        "Have the orchestrator attach a tenant filter and scoped data credentials to each retrieval call, with the tenant value outside the model's control.",
        "Tag each document with its firm in the index metadata, with a system prompt telling Claude to use only passages that match the current firm.",
        "Give each firm its own Claude workspace and API key, with retention settings, geo restrictions and spend configured and tracked per tenant.",
        "Expose a `tenant_id` parameter on the search tool, with Claude filling it in from the session context and each call logged for audit review.",
        "Keep one shared API key and put the firm name in each request's metadata, with usage and logs exported per firm for audit attribution."
      ],
      "answer": [
        0,
        2
      ],
      "explanation": "A. Correct. The orchestrator, not the model, supplies the tenant filter and the scoped credentials, so a read across tenants is refused at the data layer. This behaviour is deterministic and can be shown by testing and by access logs.\n\nB. Incorrect. Metadata tags and a prompt instruction only ask the model to ignore other firms' passages. Retrieval still pulls those passages into the context, so the separation depends on model compliance. That cannot be shown as an enforced control to a client whose contract forbids any leakage.\n\nC. Correct. Separate workspaces and keys give each firm its own configuration boundary for retention and geo restrictions, along with spend that can be attributed to that firm. This is platform-level evidence that tenants are kept apart.\n\nD. Incorrect. Because Claude chooses the `tenant_id`, a prompt injection or a plain mistake can select another firm's data. Audit logging records such a leak after it has happened, so it is detection rather than isolation.\n\nE. Incorrect. One shared key with metadata tags makes usage attributable per firm, but retention settings, limits and credentials stay common to all firms. Reporting by firm does not show that one firm's data is kept apart from another's.",
      "sources": []
    },
    {
      "id": "architect-professional-community-practice-27",
      "scenario": "",
      "domain": 6,
      "stem": "An ADR selects Claude Opus with extended thinking for a live-chat agent-assist feature. The support director's constraint is that suggested replies must appear within 3 seconds at p95 during peak hours. The draft says only: \"Opus meets the latency target.\" Which revision best addresses the constraint?",
      "options": [
        "Reword the constraint in the Context section as a 10-second p95 target, and cite the accuracy gain from extended thinking as the reason for loosening it.",
        "Add a p95 figure from a peak-concurrency load test, state whether it is under 3 seconds, and name a smaller-model fallback with its quality cost.",
        "Add the p95 latency from a single-user pilot run off-peak, state that it is under 3 seconds, and note that peak traffic should stay close to that figure.",
        "Enable response streaming and add that the first tokens of a suggestion reach the agent within 3 seconds, keeping Opus as the only choice for the feature."
      ],
      "answer": 1,
      "explanation": "A. The 3-second p95 limit was set by the support director, and an ADR author cannot loosen it to fit the chosen model. The accuracy benefit may be worth a trade-off, but that has to be proposed and agreed, not written in as a new requirement.\n\nB. Correct. The draft asserts a result without evidence. Measuring p95 under peak concurrency tests the exact percentile and load the director set, and it records an honest pass or fail. A named smaller-model fallback with its quality cost makes the trade-off explicit.\n\nC. A single-user run off-peak does not reflect contention at peak hours, so even its p95 says little about peak behavior. Expecting peak latency to stay near it is an assumption, and tail latency usually grows faster than typical latency under load.\n\nD. Streaming can improve perceived responsiveness, but this is still an assertion with no measurement at p95 under peak load. Extended thinking runs before the visible answer, so the first tokens may arrive later than claimed. Dropping any fallback leaves no plan if the limit is missed.",
      "sources": []
    },
    {
      "id": "architect-professional-community-practice-28",
      "scenario": "",
      "domain": 2,
      "stem": "You are the architect for a voice assistant on the Messages API. Binding constraints: first-token latency within the voice budget and at least 94% on the team's labeled intent-and-answer set. Measured results: Haiku 5.5 scores 81%, Sonnet 5.5 scores 91%, and Opus 5.5 scores 96% but exceeds the latency budget. Fable 5.2 has not been evaluated. No tier satisfies both constraints as tested. What should you do next?",
      "options": [
        "Revise the Sonnet 5.5 prompt using its failed cases, re-run the labeled set, and if the bar is still missed, escalate the latency-quality conflict to the product owner.",
        "Ship Opus 5.5 and raise the voice latency budget to its measured response time, since answer quality is the constraint that users notice most in a voice interaction.",
        "Ship Haiku 5.5 now and lower the quality threshold from 94% to its measured 81% score, since it is the only tier that comfortably fits the voice latency budget with margin.",
        "Ship Fable 5.2 with effort set low, since the strongest tier at reduced effort should respond inside the latency budget while still clearing the 94% bar."
      ],
      "answer": 0,
      "explanation": "A. Correct. Sonnet 5.5 is the nearest tier to meeting both constraints, so improving its prompt and re-measuring on the same set is the cheapest test of whether the gap closes. If it does not, the conflict between binding constraints is a decision for the owner, not for the architect to relax silently.\n\nB. Incorrect. Raising the latency budget to fit Opus 5.5 changes a binding constraint without the owner's agreement. Quality is not the only requirement here, and the voice budget exists for a reason.\n\nC. Incorrect. Lowering the quality threshold to match Haiku 5.5 would accept a result about 13 points under the stated bar. The architect cannot redefine a binding quality constraint to make a tier fit.\n\nD. Incorrect. Fable 5.2 has not been evaluated, so its latency and accuracy at low effort are assumptions. Selecting a tier on an expectation instead of a measurement on the labeled set repeats the mistake the eval is meant to prevent.",
      "sources": []
    },
    {
      "id": "architect-professional-community-practice-29",
      "scenario": "",
      "domain": 2,
      "stem": "An architect is deciding what belongs in a skill rather than in an agent's system prompt. The agent handles general engineering questions all day, and about twice a week it is asked to produce a formal architecture decision record, which has a strict template and a long house style guide. Which TWO belong in the skill? Select TWO.",
      "options": [
        "The decision-record template, with its required sections and the order they appear in.",
        "The house style guide covering how options and consequences should be written up.",
        "The instruction to answer in British English, which applies to everything the agent writes.",
        "The list of repositories the agent may read, which governs every task it is given.",
        "The rule that the agent asks before writing to any file, which applies on every turn."
      ],
      "answer": [
        0,
        1
      ],
      "explanation": "The test is how often the material is needed. A template and a style guide for a document produced twice a week are exactly what on-demand loading exists for: their descriptions sit in context so the agent knows they exist, and their bulk is read only on the days a record is written. Language, permitted repositories and a write-confirmation rule apply on every turn, so they belong where they are always in force.",
      "sources": []
    },
    {
      "id": "architect-professional-community-practice-30",
      "scenario": "",
      "domain": 1,
      "stem": "In a legal due-diligence project, attorneys must find change-of-control, exclusivity and indemnity provisions across 4,000 supplier contracts before a deal closes. The firm advises the client on risk allocation. Choose two assignments that fit the work.",
      "options": [
        "Claude only formats the final report, and attorneys read the 4,000 contracts end to end and mark the relevant clauses by hand before the deal closes.",
        "Claude extracts and classifies the clauses, and attorneys review the flagged contracts only; the unflagged ones are treated as clean and are not opened before closing.",
        "Claude builds clause tables with citations from the contracts, and attorneys judge how each clause shifts risk and decide what to advise the client.",
        "Claude extracts and classifies the clauses, and attorneys review the flagged contracts plus a random sample of unflagged ones to estimate what was missed.",
        "Claude assesses how each clause shifts risk and drafts the advice to the client, and attorneys check the citations and formatting before it is sent on."
      ],
      "answer": [
        2,
        3
      ],
      "explanation": "A. Incorrect: reading 4,000 contracts by hand and keeping Claude out of the extraction wastes the strength of a model at locating provisions across large volumes. Extraction accuracy can be checked by sampling against attorney review, so manual reading is not needed to trust it, and it is slow given the closing date.\n\nB. Incorrect: a contract with a missed clause looks the same as a clean one, so treating unflagged contracts as clean without attorney review leaves an unknown miss rate. Missed provisions cannot be corrected after signing, and a sample of the unflagged contracts is what would measure the misses.\n\nC. Correct: Claude produces the clause tables and citations at scale, while attorneys keep the judgment on how each provision allocates risk and what the client should be told. That is the split that matches who is accountable for the advice.\n\nD. Correct: extracting and classifying clauses across thousands of contracts is where a model adds the most value. Sampling the unflagged contracts gives a measured estimate of missed provisions, so the review rests on evidence rather than an assumption.\n\nE. Incorrect: the firm is accountable for advising the client on how risk is allocated, and that is professional judgment. Letting Claude draft the advice while attorneys check only citations and formatting removes the attorney's own assessment from the advice that reaches the client.",
      "sources": []
    },
    {
      "id": "architect-professional-community-practice-31",
      "scenario": "",
      "domain": 2,
      "stem": "A legal-tech team uses a system prompt for contract summaries that says: \"Never include opinions. Always include every clause. Keep summaries brief.\" Outputs are sometimes a single paragraph that omits termination terms and sometimes a very long clause list. Which two revisions fix the diagnosed problem? Choose two.",
      "options": [
        "Set a priority order, giving payment, termination and liability clauses full coverage and compressing the other clauses to one-line entries.",
        "Define an output template with labelled sections, giving the model a fixed line to write when a clause type does not appear in the contract.",
        "Delete the brevity and no-opinion rules, giving the model a free hand to pick summary length and style according to the contract's complexity.",
        "Increase `max_tokens` and leave the prompt wording as is, giving the model enough room to finish long summaries and reach the termination terms.",
        "Restate the three original rules in bold at the end of the prompt, giving the final copy more weight than the earlier wording."
      ],
      "answer": [
        0,
        1
      ],
      "explanation": "A. Correct: the demand for complete clause coverage and the demand for brevity pull against each other, so the output swings between a thin paragraph and a long list. Ranking the goals, with full treatment for the key clauses and compression for the rest, resolves the conflict and keeps both goals.\n\nB. Correct: a labelled template with a fixed line for absent clause types gives every summary the same shape, so termination terms cannot silently drop out and the output no longer flips between a paragraph and a list.\n\nC. Incorrect: the brevity and no-opinion rules are legitimate requirements for contract summaries. Deleting them discards needs the team has, and leaving length and style to the model makes output even less predictable instead of specifying what to cover.\n\nD. Incorrect: `max_tokens` only caps output length. The short paragraphs that skip termination terms are not truncated output; they come from conflicting instructions, which a larger budget does nothing to resolve.\n\nE. Incorrect: bold and repetition change emphasis, not content. The rules still demand both complete coverage and brevity, so the model has no basis for deciding which to favour and the inconsistent outputs continue.",
      "sources": []
    },
    {
      "id": "architect-professional-community-practice-32",
      "scenario": "",
      "domain": 5,
      "stem": "A water utility's hardship prompt holds six approved examples. The policy team rechecked them and each decision is right, but the two refusals are tenants of shared houses and the four grants are family homes. New applicants in shared houses are refused more often than family-home applicants with the same income and bills. Without the examples the gap closes, but letters miss legally required wording even when the instructions describe it. A trial line saying that housing has no bearing left most of the gap. Which revision should the prompt owner make?",
      "options": [
        "Replace the six with correctly decided cases in which each kind of housing appears with grants and refusals, and compare groups.",
        "Have the policy team decide the example cases again with the applicant's housing hidden, and update the prompt wherever a decision changes.",
        "Take out the six examples, keep the written description of the legal wording, and send a corrected letter wherever a later check finds a fault.",
        "Move the line on housing to the top of the prompt, mark it as mandatory, and state the reason why housing must have no weight."
      ],
      "answer": 0,
      "explanation": "Correct examples can still teach bias.\n\nEach example is right on its own, so the fault lies in the set. A trait that should not matter, the kind of housing, always goes with one outcome, and Claude picks up that pattern. The gap closes when the examples go, which confirms the source, but the letters need examples for their wording. A set that breaks the link between housing and outcome keeps the wording and removes the pattern. Check what a set of examples has in common, as well as whether each one is right.\n\nA. Correct. It keeps the examples that carry the wording, breaks the link between housing and outcome, and checks that the gap has closed.\n\nB. The decisions were already found to be right. The fault is which housing goes with which outcome, and another review of the same six cases leaves that link in place.\n\nC. The gap would close, but letters would go out without wording the law requires, and a later correction does not prevent that.\n\nD. The trial line left most of the gap while the six cases stayed in the prompt. A firmer version does more of the same against examples that still show the pattern.",
      "sources": [
        "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices"
      ]
    },
    {
      "id": "architect-professional-community-practice-33",
      "scenario": "",
      "domain": 6,
      "stem": "A draft architecture decision record reads: 'Decision: Claude through the cloud provider's surface with a self-hosted agent loop. Rationale: best option. Consequences: none; the model will never act outside policy because the system prompt forbids it.' The security lead needs to know the residual risk for actions on the payments system and what limits it. Which revision addresses that?",
      "options": [
        "Delete the consequences section, since consequences are speculative and do not belong in a decision record",
        "Add a sentence saying the model has been tested extensively and can be considered fully reliable in this use",
        "Name the alternatives and the trade-off, the controls enforced outside the model, and the residual risk as measured",
        "Attach the full system prompt as an appendix, so the security lead can verify the prohibition for themselves"
      ],
      "answer": 2,
      "explanation": "A decision record earns trust by being explicit: what was chosen over what, which controls hold regardless of model behavior, such as scoped credentials and an approval gate on payments, and what risk remains with the evidence for its size. Claiming the model will never act outside policy overstates certainty about model behavior, and the prompt as an appendix proves an instruction exists, not that it is always followed.",
      "sources": []
    },
    {
      "id": "architect-professional-community-practice-34",
      "scenario": "",
      "domain": 7,
      "stem": "A platform team rolls out Claude Code to 14 engineers and results diverge: some get output that follows the repo's conventions and test patterns, others get generic code that ignores the monorepo structure. Each engineer wrote their own personal notes file for the assistant, and several have none. The engineering manager proposes a mandatory two-hour prompt-writing training. What is the most effective way to make assistant output consistent across the team?",
      "options": [
        "Run the proposed two-hour training so each engineer learns to describe the repo's conventions and test patterns in their prompts",
        "Have the strongest prompter publish their personal notes file and settings in the team wiki with instructions for the other engineers to copy them locally",
        "Check a project-level memory file (e.g., CLAUDE.md) and shared tool settings into the repository so every session starts from the same context",
        "Standardize the whole team on a single pinned model version so engineers receive identical completions for identical prompts"
      ],
      "answer": 2,
      "explanation": "Principle: Team-level inconsistency in AI-assisted development is almost always a configuration problem, not a skill problem. Shared, version-controlled context files and tool settings make consistency a property of the repository rather than of individual habits, and keep that context evolving under code review like any other artifact.\n\nA. Training improves individual skill but leaves the underlying cause intact: each session still starts with different context, so divergence returns as people forget or interpret the training differently.\n\nB. A wiki page depends on every engineer manually copying and updating it; it drifts from the repo and is not versioned or reviewed alongside the code it describes.\n\nC. Committing project context and tool configuration to the repository gives every engineer's session the same conventions, structure, and commands automatically, and changes flow through normal code review.\n\nD. Model pinning removes one variable but does not address the real driver of divergence, which is that engineers are supplying different (or no) project context.",
      "sources": []
    },
    {
      "id": "architect-professional-community-practice-35",
      "scenario": "",
      "domain": 6,
      "stem": "An architect recommends a mid-tier model for a claims-triage workload after testing shows it meets quality targets. In the review meeting, the CTO pushes back: \"If we're doing this, I want the most capable model available — I don't want us looking cheap.\" Which response best communicates the recommendation?",
      "options": [
        "Explain that the mid-tier model's context window, token throughput, and rate limits are more than sufficient for the prompt sizes and request volumes involved in the claims-triage workload",
        "Show that both models meet the quality bar on the company's own test cases, that the choice saves projected monthly cost at lower latency, and name when it would be revisited",
        "Agree to launch on the most capable model to preserve the executive relationship, planning an internal downgrade to the mid-tier once usage data accumulates",
        "Defer the choice to the engineering team's technical judgment, since model selection is an implementation detail below the level of an executive review"
      ],
      "answer": 1,
      "explanation": "Principle: Trade-off communication with executives means translating technical choices into business outcomes — measured quality on their data, cost, and speed — and stating the conditions under which the decision would be revisited. Jargon, quiet concessions, and deflection all fail because they avoid the actual trade-off.\n\nA. This answers in technical vocabulary the CTO didn't ask about; it explains capacity, not why the choice serves the business.\n\nB. It translates the trade-off into measured quality, cost, and latency on the company's own data, and names the conditions under which the decision would change.\n\nC. Conceding a decision you believe is wrong, then reversing it without reopening the conversation, undermines trust in both directions and hides the trade-off instead of communicating it.\n\nD. Model selection drives cost, latency, and quality — exactly the outcomes executives own — so deflecting it as an implementation detail dodges the conversation.",
      "sources": []
    },
    {
      "id": "architect-professional-community-practice-36",
      "scenario": "",
      "domain": 7,
      "stem": "A platform team is packaging a shared code-review workflow as a Claude Code plugin for 40 product teams. In a pilot, coding conventions placed in a Markdown instruction file at the plugin's root had no visible effect on Claude's behavior. Two pilot plugins from different teams each define a skill called review, the plugin directory has no manifest file, and the plugin carries a hook that logs every tool call for audit. Which two decisions are sound? Choose two.",
      "options": [
        "Keep the conventions in the root instruction file and have teams restart sessions, since that file is read in once the plugin is enabled.",
        "Ship the conventions as a skill inside the plugin, since standing instructions reach Claude through skills, not a root instruction file.",
        "Add a manifest file to the plugin before the next pilot round, since components in a directory without one are skipped and never load.",
        "Leave both review skills named as they are, since each plugin's skills are invoked under that plugin's own name and cannot collide.",
        "Warn teams that the audit hook stays inactive until a plugin skill has been used, since hooks are only registered on a skill's first use."
      ],
      "answer": [
        1,
        3
      ],
      "explanation": "A. A CLAUDE.md at a plugin root is not read into context, so restarting sessions changes nothing. The conventions would keep having no effect.\n\nB. A CLAUDE.md at a plugin root is not read into context, so a plugin delivers standing instructions as a skill. A rule that must be enforced every time belongs in a hook instead.\n\nC. The manifest is optional, and Claude Code loads a plugin's components from a directory that has none. Adding one is not what is missing from the pilot.\n\nD. Plugin skills are namespaced as plugin name and skill directory, so a review skill in one plugin and a review skill in another are invoked under different names. This is what keeps same-named skills from different plugins apart.\n\nE. Plugin hooks are registered when a session loads the plugin and fire on their configured events from then on. Using a skill first is not a precondition, so the warning would describe a gap that does not exist.",
      "sources": []
    },
    {
      "id": "architect-professional-community-practice-37",
      "scenario": "",
      "domain": 6,
      "stem": "A VP of Customer Experience opens a kickoff call by saying, \"We've decided we need an AI chatbot on our support site — how fast can you build it?\" She has budget approved and a launch date already communicated internally. The architect has not yet seen any support metrics or spoken to the support team. What should the architect do FIRST?",
      "options": [
        "Accept the chatbot direction and begin scoping channels, languages, escalation paths, and integration points so delivery stays aligned with the approved timeline",
        "Sketch a candidate architecture and phased rollout plan for the chatbot so the VP has something concrete to react to in the next meeting",
        "Ask what business problem prompted the decision and what measurable outcome would define success before validating the chatbot as the solution",
        "Request that the announced launch date be revisited, since committing to a solution this early in discovery carries avoidable delivery risk"
      ],
      "answer": 2,
      "explanation": "Principle: When a stakeholder arrives with a solution instead of a problem, the architect's first move is to surface the underlying business problem and measurable success criteria. Validating or redirecting the solution comes after discovery, not before — otherwise you inherit someone else's untested assumption as your requirement.\n\nA. Scoping the stated solution locks in the VP's assumption before anyone has verified a chatbot actually addresses the underlying problem.\n\nB. A concrete architecture makes the unvalidated solution feel even more decided and skips the discovery the situation is missing.\n\nC. Structured discovery starts by probing the problem and success criteria, because a pre-decided solution may not fit the actual need.\n\nD. Reopening the timeline before understanding the problem creates conflict without adding information; the date may be fine once the real need is known.",
      "sources": []
    },
    {
      "id": "architect-professional-community-practice-38",
      "scenario": "",
      "domain": 7,
      "stem": "A 12-person mobile-app studio has adopted Claude Code, but each engineer maintains a personal setup: coding conventions differ from session to session, and the assistant's output follows different patterns depending on who runs it. The tech lead wants every session to start from the same project context. Which approach is BEST?",
      "options": [
        "Publish the team's conventions on the internal wiki and ask engineers to paste the relevant sections into each prompt",
        "Commit a project-level CLAUDE.md to the repository capturing conventions and standing instructions, so every session loads the same baseline",
        "Upgrade the whole team to the most capable model so output quality no longer depends on individual setup",
        "Have each engineer keep refining their personal global configuration until their outputs converge"
      ],
      "answer": 1,
      "explanation": "CLAUDE.md is a markdown file loaded at the start of every Claude Code session, so a project-level file checked into the repository gives every engineer the same standing instructions and conventions — a baseline the team can review, version, and improve once for everyone. A wiki page depends on each person remembering to paste it and drifts immediately. A more capable model cannot supply project conventions it was never given. Personal configurations are exactly the drifting individual setups causing the inconsistency in the first place.",
      "sources": []
    },
    {
      "id": "architect-professional-community-practice-39",
      "scenario": "",
      "domain": 5,
      "stem": "You are the architect reviewing a proposed Claude Agent SDK deployment for a finance team. The risk register has four open items with similar estimated likelihood. Which item should be ranked highest for exposure and be mitigated first?",
      "options": [
        "The agent posts draft journal entries to the ledger under the wrong cost centre, and a controller reclassifies them at month-end.",
        "The agent emails ledger summaries to department heads with a minor line item missing, and a corrected summary is sent the same day.",
        "The agent issues customer refunds through a payments tool without a sign-off step, and funds cannot be pulled back once a refund settles.",
        "The agent's scheduled dashboard refresh jobs slow down during month-end peaks, and the delayed jobs are re-run afterwards at no extra cost."
      ],
      "answer": 2,
      "explanation": "A. Incorrect. A miscoded cost centre is a bookkeeping error that a controller can reclassify at month-end, so the impact is limited and reversible. It ranks below an action that cannot be undone.\n\nB. Incorrect. An omitted minor line item sent to department heads is a quality problem, but a corrected summary can go out the same day. The effect is contained and recoverable, so it ranks below an unguarded irreversible action.\n\nC. Correct. With likelihood roughly equal, exposure is driven by impact. An external money movement with no approval step that cannot be recalled once settled has the highest impact, so it should be mitigated first, ideally with a deterministic control such as an approval gate.\n\nD. Incorrect. Slow scheduled jobs at peak times are an availability problem, and re-running them afterwards costs nothing. The consequence is delay rather than lasting harm, so it ranks lowest.",
      "sources": []
    },
    {
      "id": "architect-professional-community-practice-40",
      "scenario": "",
      "domain": 2,
      "stem": "A claims-triage service on the Messages API handles a high daily call volume. Each request carries 60 tool definitions although a given ticket category uses about six, plus the same compliance instructions pasted into the system prompt and again at the top of every user message. The team must cut input tokens without removing any information the model needs. Choose two.",
      "options": [
        "Lower `max_tokens` on the triage calls, which trims the input tokens billed for the prompt as well as the generated reply.",
        "Mark the rarely needed tools as deferred and add the tool search tool, which loads a definition only when a ticket needs it.",
        "Strip the repeated compliance block from the user messages, which leaves the system prompt as the one place it is stated.",
        "Replace both compliance blocks with a one-line pointer to standard claims policy, which the model already knows from training.",
        "Shorten each tool description to a one-line label, which leaves the parameter schemas to tell the model when to use a tool."
      ],
      "answer": [
        1,
        2
      ],
      "explanation": "A. Incorrect. `max_tokens` only caps how many tokens the model generates. The prompt still contains all 60 tool definitions and both copies of the compliance text, so input tokens are unchanged.\n\nB. Correct. Tool definitions count as input tokens on each call. Deferring the rarely needed ones and loading them through the tool search tool keeps the unused definitions out of context while the model can still reach any tool it needs.\n\nC. Correct. The compliance instructions already sit in the system prompt, so the copy in each user message adds tokens but no information. Removing it shortens every request and loses nothing the model needs.\n\nD. Incorrect. The compliance instructions are the team's own rules, and a generic pointer to standard claims policy cannot stand in for their specifics. The model cannot recover them from training, so this cuts tokens by discarding information it needs.\n\nE. Incorrect. The description is the main guidance the model has for deciding when and how to use a tool, and schemas alone do not carry that. One-line labels cut tokens by discarding information the model needs, which the team ruled out.",
      "sources": []
    },
    {
      "id": "architect-professional-community-practice-41",
      "scenario": "",
      "domain": 5,
      "stem": "An insurance company uses an LLM to draft claim-denial letters. To satisfy regulators, every letter is routed to a claims adjuster who must click 'Approve' before it is sent. Adjusters each receive roughly 400 letters per day, approve 99.7% of them, and average 11 seconds per review. A regulator's audit later finds several denials that misstated policy terms and were approved. What is the fundamental flaw in this human-in-the-loop design?",
      "options": [
        "The review step is placed after generation instead of before it, so adjusters cannot shape the drafts while policy terms are being applied",
        "The review volume and approval pattern indicate rubber-stamping — the checkpoint exists procedurally but provides no meaningful validation",
        "Adjusters lack the legal training to evaluate policy language and should be replaced with attorney reviewers qualified to parse contract terms",
        "The approval interface should require a short written justification for each approval so reviewers are forced to slow down and engage"
      ],
      "answer": 1,
      "explanation": "Principle: HITL is only a control when the human has the time, information, and incentive to genuinely evaluate each item. Effective designs triage by risk — sampling low-stakes outputs while concentrating full review capacity on high-consequence ones — rather than routing everything through a checkpoint that volume turns into a rubber stamp.\n\nA. Post-generation review is the normal and appropriate placement for output validation; the flaw is not the position of the checkpoint.\n\nB. 11-second reviews at 400 per day with near-total approval is automation bias in action — the human checkpoint exists on paper but is operationally incapable of catching errors.\n\nC. The adjusters are the right domain experts for claims; escalating credentials does not fix a workload that makes genuine review impossible.\n\nD. Mandatory justifications add friction and process without addressing volume; reviewers under the same load will produce boilerplate justifications.",
      "sources": []
    },
    {
      "id": "architect-professional-community-practice-42",
      "scenario": "",
      "domain": 7,
      "stem": "Adatum Software's platform team added a `PostToolUse` hook to the repository's `.claude/settings.json` to run the code formatter after Claude edits a file, using the matcher `edit|write`. Developers report that edited files are never formatted, and no hook error appears in the transcript.\n\nWhat is the most effective way to diagnose and fix the problem?",
      "options": [
        "Use `/hooks` to confirm the hook loaded under `PostToolUse`, then correct the case-sensitive matcher to `Edit|Write`",
        "Add a CLAUDE.md rule telling Claude to run the formatter itself after every edit, and remove the hook from settings entirely",
        "Move the hook from `PostToolUse` to `PreToolUse` so the formatter runs reliably on every file before Claude writes to it",
        "Make the formatter script exit with code 1 after it succeeds, so Claude Code prints its output in the transcript"
      ],
      "answer": 0,
      "explanation": "The `/hooks` menu shows which hooks are loaded, for which event and from which settings file, which confirms whether the configuration is being read. Hook matchers compare against tool names as written and are case-sensitive, so `edit|write` never matches the `Edit` and `Write` tools; correcting the matcher fixes the silent failure.\n\nB is incorrect: A CLAUDE.md rule is advisory rather than deterministic, and it abandons the hook without finding the root cause.\n\nC is incorrect: `PreToolUse` fires before the edit, so it would format the old file contents, and it leaves the matcher bug in place.\n\nD is incorrect: Exit code 1 signals a non-blocking error rather than success, and it does nothing to make the hook fire in the first place.",
      "sources": [
        "https://code.claude.com/docs/en/hooks-guide",
        "https://code.claude.com/docs/en/hooks"
      ]
    },
    {
      "id": "architect-professional-community-practice-43",
      "scenario": "",
      "domain": 2,
      "stem": "Downstream systems consume the assistant's JSON, and occasional schema violations cause failed transactions. Which change addresses this at the source, and what still needs checking?",
      "options": [
        "Structured outputs with the integration schema, plus semantic checks and handling of refusal and length stops",
        "A stronger instruction to follow the schema exactly, repeated at the end of the system prompt",
        "A retry loop that resends any request whose JSON fails validation, until a valid response arrives",
        "A regex step that repairs broken JSON before it is passed on to the downstream systems"
      ],
      "answer": 0,
      "explanation": "Constrained decoding removes schema violations at the source, and semantic checks plus stop-reason handling cover what it doesn't guarantee (A). Retries (C) and instructions (B) reduce failures without eliminating them. Regex repair (D) guesses at intent and can corrupt data quietly.",
      "sources": []
    },
    {
      "id": "architect-professional-community-practice-44",
      "scenario": "",
      "domain": 7,
      "stem": "Litware Labs' developers often ask Claude Code to fix an urgent bug while a long feature task is still running in another Claude Code session in the same checkout. The two sessions' edits collide, and developers keep stashing and restoring work to untangle them.\n\nWhich workflow change best addresses this?",
      "options": [
        "Pause the feature session, run `/clear`, fix the bug in that same session and checkout, then restart the feature",
        "Keep both sessions in one shared checkout, but tell each session in its prompt exactly which files it is allowed to modify",
        "Run each task in its own git worktree, for example with `claude --worktree `, so sessions edit separate checkouts",
        "Hand the bug fix to a subagent inside the feature session so that both tasks are coordinated by one main session"
      ],
      "answer": 2,
      "explanation": "A git worktree is a separate checkout on its own branch, so parallel Claude Code sessions in different worktrees cannot overwrite each other's edits. Claude Code supports this directly with `claude --worktree`, letting the bug fix and the feature proceed in parallel and merge through normal review.\n\nA is incorrect: Clearing context discards the feature session's progress and serialises work that could safely run in parallel.\n\nB is incorrect: Prompt-level file boundaries are not enforced, and both sessions still share one working tree and branch, so changes still mix.\n\nD is incorrect: A subagent works in the same working directory, so the bug fix still lands in the feature branch's uncommitted changes.",
      "sources": [
        "https://code.claude.com/docs/en/common-workflows",
        "https://code.claude.com/docs/en/worktrees"
      ]
    },
    {
      "id": "architect-professional-community-practice-45",
      "scenario": "",
      "domain": 2,
      "stem": "A travel-booking platform is adding two features: instant one-line trip-note suggestions that must render as the agent types, and an itinerary planner that reconciles flight, hotel, and visa constraints across multi-city trips. Which model assignment is MOST defensible?",
      "options": [
        "One capable model for both features, because operating a single model simplifies monitoring and prompt maintenance",
        "The smallest tier for both features, because user-facing products should always prioritize latency above all else",
        "The smallest, fastest tier for the inline suggestions and a mid-tier model for the itinerary planner, each validated with its own evaluation set",
        "The most capable tier with extended thinking for both features, because trip-planning errors damage customer trust"
      ],
      "answer": 2,
      "explanation": "Model choice should follow each workload's binding constraint: the near-instant suggestion feature is latency-bound and well suited to the fastest tier, while multi-constraint itinerary reasoning justifies a more capable mid-tier model, and separate evaluation sets make both assignments defensible. A single model for both sacrifices one workload's constraint to the other, whichever direction you pick. The smallest tier everywhere risks reasoning failures on complex itineraries, and running the most capable tier with extended thinking on a sub-second suggestion feature makes its latency target unreachable while multiplying cost.",
      "sources": []
    },
    {
      "id": "architect-professional-community-practice-46",
      "scenario": "",
      "domain": 7,
      "stem": "A telecom release-engineering team runs Claude Code headlessly in CI to draft release notes and write the result to one approved artifact path. Security requires no interactive approval and prohibits execution outside an explicitly approved tool/command set. Which permission-policy design BEST satisfies both requirements?",
      "options": [
        "Disable permission checks because the CI environment is trusted",
        "Use an interactive approval policy and have an operator answer prompts",
        "Use a read-only policy that cannot write the required artifact",
        "Enforce the explicit allowed tool/command set and output path, deny out-of-scope operations without prompting, and protect the policy from modification by the job"
      ],
      "answer": 3,
      "explanation": "CI needs both non-interactive handling and an enforced capability boundary. Explicit scoped permissions, denial of other operations and protected policy provide that design. Disabling checks removes the boundary; interactive approval violates the headless requirement; and read-only access cannot write the artifact explicitly required here. Merely denying actions that would prompt is not proof that every implicitly permitted action has also been excluded. Verify installed-client behavior rather than infer complete confinement from a mode name.",
      "sources": []
    },
    {
      "id": "architect-professional-community-practice-47",
      "scenario": "",
      "domain": 5,
      "stem": "Your observability stack stores full prompts and responses, including customer personal data, in a log platform that 300 engineers can read. What is the risk, and what is the fix?",
      "options": [
        "Data leakage through logs: redact personal data first, restrict access, and set a retention limit",
        "Ask the model in the system prompt to leave personal data out of every one of its responses",
        "Encrypt the stored logs at rest and leave the access as it is for the 300 engineers",
        "No real risk, because the logs are internal and every one of the 300 engineers works for the company"
      ],
      "answer": 0,
      "explanation": "Logs and traces are a leakage channel, so the fix minimizes what's stored and who can see it (A). Internal access (D) still exposes customer data to hundreds of people. Encryption with unchanged access (C) protects the storage while every reader still sees the data. B leaves the personal data in the prompts, and the model can't be relied on to keep it out of responses.",
      "sources": []
    },
    {
      "id": "architect-professional-community-practice-48",
      "scenario": "",
      "domain": 4,
      "stem": "A freight forwarder's extraction service must change models before a retirement date four months away. The candidate scores 79 percent against a gate of 93, and the current model scored 95 on a baseline taken a year ago. A reviewer read all 63 failed records: 58 hold the right value in another accepted form, such as 1,200.00 for 1200. The loader, the only consumer, accepts both forms. The grader compares exact strings copied from the current model's old answers, and the same suite will gate later model changes. What should the data platform architect do next?",
      "options": [
        "Add examples of the current model's answer format to the extraction prompt, so the candidate keeps the value forms existing records use, then score both models again.",
        "Have the reviewer check the 58 records against the loader's accepted forms and count them as passes, then compare the adjusted score with the 93 percent gate.",
        "Read the five records with wrong values, fix their cause with targeted prompt changes, then rerun the existing suite on the candidate against the 93 percent gate.",
        "Change the grader to accept every value form the loader accepts, then score the candidate and the current model again on the same records before choosing between them."
      ],
      "answer": 3,
      "explanation": "Fix the grader before judging the candidate.\n\nThe review shows that 58 of 63 failures are correct values in a form the only consumer accepts, so the grader, not the candidate, causes most of the drop. Its exact strings came from the old model's answers, so the old baseline was graded the same unfair way. The suite will gate later changes too, so a one-off count or a prompt fitted to the grader is not enough. Fixing the grader and scoring both models again gives comparable numbers. Read failed transcripts before trusting a regression score.\n\nA. The loader is the only consumer and accepts both forms, so matching the old format only fits the prompt to a faulty grader, and each later model change would need the same work.\n\nB. A one-off manual count leaves the grader broken for the later model changes it will gate, and the old baseline was scored the same unfair way.\n\nC. The grader still rejects the 58 valid answers, so the rerun score stays far below the gate even if every real error is fixed.\n\nD. Correct. A grader that accepts every valid form, run on both models with the same records, gives a fair comparison now and a sound gate for later changes.",
      "sources": [
        "https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents"
      ]
    },
    {
      "id": "architect-professional-community-practice-49",
      "scenario": "",
      "domain": 6,
      "stem": "An online learning company's decision record sends every tutoring message to the most capable model tier. The CFO's constraint, missing from the record, is a monthly inference ceiling of 60,000. Measured pilot traffic projects 95,000 per month on that tier. The pilot also found that 70 percent of messages are short definition or formatting questions, on which a smaller tier scored within one point on the team's rubric, while multi-step problem explanations dropped eight points. Which revision should the record adopt?",
      "options": [
        "Keep the decision and ask finance to raise the ceiling, recording that tutoring quality cannot be compromised on any message type at all.",
        "Record the ceiling and projection, route short questions to the smaller tier, and state the measured one-point loss and the remaining spend risk.",
        "Keep the decision and note that model prices tend to fall, so the projected spend will probably come within the ceiling before the next budget cycle.",
        "Move all traffic to the smaller tier to stay under the ceiling, and record that the quality difference is negligible across the tutoring product."
      ],
      "answer": 1,
      "explanation": "The record must state the stakeholder's ceiling, the measured projection that breaks it, and the trade-off taken: routing the easy majority to a smaller tier, as Anthropic's routing pattern describes, at a measured one-point cost, while multi-step explanations stay on the capable tier; any remaining spend risk is stated rather than hidden. Hoping for lower prices leaves the constraint unaddressed. Moving everything ignores the measured eight-point drop, and demanding a higher ceiling ignores the constraint instead of recording a trade-off.",
      "sources": [
        "https://www.anthropic.com/research/building-effective-agents"
      ]
    },
    {
      "id": "architect-professional-community-practice-50",
      "scenario": "",
      "domain": 6,
      "stem": "How should prompt changes be communicated to stakeholders of a production system?",
      "options": [
        "Only when the change alters user-visible behavior, via the release notes",
        "Through the change ticket that the engineer files when editing the prompt",
        "As versioned releases with eval results and a rollback plan",
        "In the monthly review, summarized as the number of prompt edits made"
      ],
      "answer": 2,
      "explanation": "Treat prompts as releases: version, evidence, rollback. Release notes only for visible changes miss the prompt edits that quietly shift quality, and an engineer's ticket is a record rather than a communication.",
      "sources": []
    },
    {
      "id": "architect-professional-community-practice-51",
      "scenario": "",
      "domain": 6,
      "stem": "An architect has 15 minutes to brief a retail bank's executive committee on a proposed AI assistant for branch staff. Which TWO elements are MOST appropriate for this briefing? (Select TWO.)",
      "options": [
        "A comparison of the chunking strategies and embedding models evaluated for the retrieval layer",
        "The expected business impact, expressed in metrics the committee already tracks, such as handling time and branch capacity",
        "The main risks, the mitigation planned for each, and the specific decision or investment being requested",
        "A live walkthrough of the prompt templates, including guardrail instructions and output formatting"
      ],
      "answer": [
        1,
        2
      ],
      "explanation": "An executive audience needs the business case expressed in metrics it already manages, plus a clear-eyed view of risks, mitigations, and the specific ask; together those enable a funding decision in 15 minutes. Chunking and embedding comparisons and prompt-template walkthroughs are engineering-level content that consumes scarce executive attention on details the committee is neither equipped nor required to judge.",
      "sources": []
    },
    {
      "id": "architect-professional-community-practice-52",
      "scenario": "",
      "domain": 7,
      "stem": "An on-call SRE is paged: p95 latency on a Claude-backed internal assistant has tripled since yesterday, with no deployment in that window. Which action should the SRE take FIRST?",
      "options": [
        "Fail over to a faster model tier to restore latency, then investigate the cause later",
        "Restart the assistant's services and wait to see whether latency recovers on its own",
        "Pull request traces and telemetry to find the slowest span — checking token counts per request, the slowest tool call, and cache hit behavior",
        "Add retries with exponential backoff so users are shielded from the slow requests"
      ],
      "answer": 2,
      "explanation": "A latency spike with no deployment typically traces to context size growth, a downstream tool that got slow, or a cache that stopped hitting, and request traces localize which span actually slowed before anything is changed. Swapping model tiers treats an unconfirmed cause and does nothing if the bottleneck is a slow tool call. Restarting is a guess that destroys the chance to observe the failing state. Retries address errors, not uniformly slow requests, and add load on top of the problem.",
      "sources": []
    },
    {
      "id": "architect-professional-community-practice-53",
      "scenario": "",
      "domain": 5,
      "stem": "A US telehealth company with patients in the US and Germany plans to use Claude to summarize clinical notes. Which TWO frameworks apply? (Select TWO)",
      "options": [
        "FedRAMP",
        "HIPAA, for US patients' health information",
        "GDPR, for the personal data of patients in the EU",
        "None, since Claude is a third-party service",
        "Only HIPAA, since the company is based in the US"
      ],
      "answer": [
        1,
        2
      ],
      "explanation": "The framework follows the data type and the jurisdiction: US health data brings HIPAA (B), and processing EU residents' personal data brings GDPR wherever the company is based (C). FedRAMP (A) covers cloud services for US federal agencies. E ignores the German patients, and D confuses using a vendor with being exempt.",
      "sources": []
    },
    {
      "id": "architect-professional-community-practice-54",
      "scenario": "",
      "domain": 4,
      "stem": "The model behind a claims-triage system retires in nine weeks. On the recommended successor, the regression suite's overall pass rate is 94% against a 95% baseline, within run-to-run noise. One slice drops from 97% to 84%: fraud-indicator escalations, where the successor follows a 'be concise' instruction more literally and leaves out the indicator list. Which response manages the migration?",
      "options": [
        "Stay on the current model until retirement day, then switch, so the team gets nine more weeks of known behavior",
        "Re-tune the prompt for the failing slice, re-run the full suite, re-baseline, then canary and cut over with margin",
        "Move to a platform where the current model retires later, and plan to revisit the successor at some point next year",
        "Cut over now, since the overall pass rate is within noise and one slice does not change the headline result"
      ],
      "answer": 1,
      "explanation": "The regression is specific and has a visible cause in how the successor reads the prompt, so the response is to re-tune, confirm on the full suite, and re-baseline while there are weeks to spare. Cutting over on the headline number ships a 13-point drop on the slice that matters most. Waiting for retirement day turns a planned migration into a forced one, and changing platform relocates the whole system to postpone a prompt fix.",
      "sources": []
    },
    {
      "id": "architect-professional-community-practice-55",
      "scenario": "",
      "domain": 6,
      "stem": "An airline is negotiating latency terms for a rebooking assistant used by airport agents during disruptions. The vendor proposes an SLA of 'average response time under 3 seconds.' During weather-driven surges, some responses have taken over 20 seconds. Which SLA formulation BEST protects the agent experience?",
      "options": [
        "Accept the average-latency target but require it to be recalculated monthly with surge days excluded as anomalies.",
        "Replace the latency target with an uptime commitment, since availability matters more than speed during disruptions.",
        "Require a hard maximum of 3 seconds for every individual response, with a contractual penalty per violation.",
        "Set a percentile-based target, such as p95 latency under an agreed threshold, measured during peak usage periods."
      ],
      "answer": 3,
      "explanation": "Averages hide tail latency: a system can meet a 3-second average while a meaningful share of surge-time responses are unusably slow, and surges are precisely when agents depend on the tool. A percentile target (such as p95) measured during peak periods captures the experience most users actually get at the worst time. Excluding surge days removes the very periods the SLA exists to protect. An uptime commitment says nothing about slow responses, and a hard per-request maximum is unrealistic for variable-length generative workloads, putting the vendor in permanent breach without improving the typical experience.",
      "sources": []
    },
    {
      "id": "architect-professional-community-practice-56",
      "scenario": "",
      "domain": 7,
      "stem": "A team embeds the Agent SDK in an internal service that triages incoming bug reports. The agent may read the repository and query the issue tracker through one MCP server; it must never write files or run shell commands, and it must behave the same on every host whatever settings files exist there. Which configuration meets these guardrails?",
      "options": [
        "An allowlist of read tools and the one MCP server, write and shell tools disallowed, and settings sources set explicitly",
        "acceptEdits, with a job after each run that inspects the working tree and discards any files the agent changed",
        "bypassPermissions, since the service has no terminal and so there is nobody available to answer a permission prompt",
        "Default options, with a system prompt stating that the agent is read-only and must not modify anything it finds"
      ],
      "answer": 0,
      "explanation": "State the guardrails in configuration: allow only the read tools and the one server, disallow the rest, and fix which settings sources load so a file on one host cannot change behavior. A system prompt asks for read-only without enforcing it. Bypassing permissions is the strongest distractor for a service with no terminal, but it removes the checks instead of deciding them in advance.",
      "sources": []
    },
    {
      "id": "architect-professional-community-practice-57",
      "scenario": "",
      "domain": 5,
      "stem": "An engineering platform team is about to let an agent apply infrastructure changes overnight without a human present. They have capacity for two changes before the first unattended shift and want the two that most reduce the consequence of a bad run rather than its likelihood. Select TWO.",
      "options": [
        "Scope the credentials the agent runs under to the specific resource types and environment the task needs, rather than the operator role it currently borrows.",
        "Raise the model's effort setting for this workload so the agent reasons more carefully about each change before it decides to apply anything at all.",
        "Require the agent to produce a written plan and post it to the team channel before applying, so the record exists for review the following morning.",
        "Put a hard ceiling on the run so it terminates rather than continuing to act once it passes an agreed number of applied changes or spend threshold.",
        "Add examples of previous safe changes to the system prompt so the agent has concrete precedent for the shape of change the team considers routine."
      ],
      "answer": [
        0,
        3
      ],
      "explanation": "Both chosen controls bound what a bad run can reach: narrow credentials limit which resources are touchable at all, and a hard run ceiling limits how much damage accumulates before something stops. Neither depends on the agent behaving well, which is the property you need when nobody is watching. The others make a good run more likely without changing what a bad one costs.",
      "sources": []
    },
    {
      "id": "architect-professional-community-practice-58",
      "scenario": "",
      "domain": 5,
      "stem": "A moderation pipeline handles 500,000 low-risk comments a day and occasionally receives legal threats. Which human-in-the-loop design fits?",
      "options": [
        "Have a human review every comment before it is published, so nothing slips through",
        "Automate routine decisions with sampled QA; send legal threats and low-score cases to reviewers",
        "Remove humans from the pipeline entirely, since the comments are low risk on the whole",
        "Let the model escalate to a human whenever its self-reported confidence is low"
      ],
      "answer": 1,
      "explanation": "Humans go where the risk is high, and sampling covers the routine volume (B). Reviewing everything (A) destroys the efficiency case. C leaves legal threats unhandled. Self-reported confidence (D) is poorly calibrated, so the thresholds that route cases to people have to be set by the system.",
      "sources": []
    },
    {
      "id": "architect-professional-community-practice-59",
      "scenario": "",
      "domain": 5,
      "stem": "You are designing an agent that can modify customer records. Where do approval gates and audit trails belong?",
      "options": [
        "In the observability stack, with traces sampled at 10% and reviewed in a weekly governance meeting",
        "In a post-launch hardening phase, once task completion is stable enough to show which code paths actually matter",
        "In the tool layer from the start, with a log per tool call and an approval gate on every irreversible write",
        "In the system prompt, with instructions to confirm before writing and to summarize every action at the end of each run"
      ],
      "answer": 2,
      "explanation": "Gates and logging enforced in the tool layer cover every path the model can take, and they are cheapest to design in at the start. Prompt instructions to confirm are advisory and can be skipped under pressure; sampled traces miss most actions; governance bolted on afterwards misses paths.",
      "sources": []
    },
    {
      "id": "architect-professional-community-practice-60",
      "scenario": "",
      "domain": 6,
      "stem": "Which metric set belongs on an agent's monthly review?",
      "options": [
        "Token volume, cache hit rate, and API error rate by endpoint",
        "User count, sessions per user, and feature requests logged",
        "Completion rate, quality score, cost per task, incidents, and time to recover",
        "Prompt versions shipped, eval pass rate, and model release notes reviewed"
      ],
      "answer": 2,
      "explanation": "Operational outcomes are what a monthly review should track. Token volume and cache hit rate are engineering diagnostics, useful for tuning but not for judging whether the agent is doing its job.",
      "sources": []
    },
    {
      "id": "architect-professional-community-practice-61",
      "scenario": "",
      "domain": 6,
      "stem": "An executive asks whether to fund the agent system. What framing lands?",
      "options": [
        "Cost per completed task, measured reliability, the known failure modes, how each is caught, and what fixing them takes",
        "The eval harness design, benchmark scores against the previous model, and the token budget per task",
        "A live demo of the happy path with a projection of headcount savings once the agent reaches full autonomy",
        "The architecture diagram, the tool inventory, and the prompt techniques that produced the accuracy gains"
      ],
      "answer": 0,
      "explanation": "Executives fund outcomes and risks they can reason about: cost, reliability, failure modes, and recovery. A happy-path demo with a savings projection hides exactly the failure and recovery information that decides whether the investment is sound.",
      "sources": []
    },
    {
      "id": "architect-professional-community-practice-62",
      "scenario": "",
      "domain": 6,
      "stem": "How do you set expectations for an agent's first month in production?",
      "options": [
        "A commitment to the eval accuracy figure as a production SLA from day one",
        "A soft launch to a friendly team with no metrics until usage has settled down",
        "Full autonomy on the low-risk tasks from day one and a promise to review the remaining tasks after 30 days",
        "A staged plan with metrics, human review levels, and the criteria for expanding autonomy"
      ],
      "answer": 3,
      "explanation": "Stages, metrics, criteria: expectations are set by saying what will be measured and what earns more autonomy. Promising the eval figure as an SLA ignores that production inputs differ from the eval set, and a soft launch with no metrics learns nothing.",
      "sources": []
    }
  ]
};
