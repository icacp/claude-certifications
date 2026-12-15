// Claude Certified Associate – Foundations · Timo Labs mock · 70 questions
// Source: Timo Labs, https://www.timolabs.dev/mock-exams/ccao-f (unofficial practice material)
window.EXAM_DATA = {
  "id": "associate-foundations/timo",
  "name": "Timo Labs mock",
  "kind": "mock",
  "title": "Claude Certified Associate – Foundations",
  "subtitle": "Timo Labs mock · 70 questions",
  "timeLimitSec": 7200,
  "passScaled": 720,
  "note": "Unofficial CCAO-F practice by Timo Labs: 70 original questions written from the exam guide, with an explanation for every option. 14 are multiple response: the question says how many answers to select, and it scores only when every pick is right.",
  "domains": {
    "1": "Task Definition and Prompting",
    "2": "Output Evaluation and Quality Control",
    "3": "Capability, Model, and Context Selection",
    "4": "Workflow Design and Integration",
    "5": "Configuration and Knowledge Management",
    "6": "Responsible Use, Data Protection, and Governance"
  },
  "domainWeights": {
    "1": 15,
    "2": 20,
    "3": 15,
    "4": 18,
    "5": 15,
    "6": 17
  },
  "source": {
    "name": "Timo Labs",
    "url": "https://www.timolabs.dev/mock-exams/ccao-f"
  },
  "questions": [
    {
      "id": "timo-ccao-f-1",
      "scenario": "",
      "domain": 5,
      "stem": "A lettings negotiator at an estate agency answers applicant enquiries in a private Project whose knowledge holds one Google Drive document per property, added through the Drive connector. An applicant was told a flat was available, with the rent and viewing times taken from its document. The flat was withdrawn last month, but its document was never edited or removed and sits beside 40 current listings. The Project instructions already say to quote only properties that are currently available. Which change most directly prevents a repeat?",
      "options": [
        "Replace the synced Drive documents with PDF copies uploaded every Friday, so that Claude answers from a fixed weekly snapshot instead of files that keep changing.",
        "Take each withdrawn property's document out of the Project knowledge as part of the withdrawal process, so that only open listings remain for Claude to draw on.",
        "Ask Claude at the end of each reply to confirm that the quoted property is still on the market, and send the reply only when Claude says that it is.",
        "Add a Project instruction telling Claude to treat any listing document older than one month as withdrawn, since a document's age shows how current the listing is."
      ],
      "answer": 1,
      "explanation": "Reasoning. Claude answers from whatever the Project knowledge contains. The withdrawn flat's document was never changed or removed, so nothing in it marks the flat as withdrawn and Claude cannot tell it apart from the 40 live listings. Drive sync keeps a document's content up to date, but it does not take a document out of the knowledge when a property comes off the market. Removing withdrawn listings from the knowledge, and making that a fixed step when a property is withdrawn, corrects the source at the layer that supplies the facts.\n\nWhy A is incorrect. Weekly PDF uploads would still include the withdrawn listing unless someone removes it, and they give up the sync that keeps live listings current between uploads. It changes the delivery method, not what the knowledge contains.\n\nWhy B is correct. Curating the knowledge so that it holds only live listings removes the document Claude quoted from, and tying the removal to the withdrawal process keeps the knowledge current from then on.\n\nWhy C is incorrect. Claude would check availability against the same Project knowledge that still holds the unchanged document, so its confirmation adds no independent evidence and may repeat the error. This is the model checking itself, not independent confirmation.\n\nWhy D is incorrect. Document age does not show status: some listings stay open for months, and the withdrawn document carries nothing that marks it. The existing instruction to quote only available properties already failed for the same reason, so another prompt rule does not reach the cause.",
      "sources": [
        "https://support.claude.com/en/articles/9519177-how-can-i-create-and-manage-projects",
        "https://support.claude.com/en/articles/10166901-use-google-workspace-connectors"
      ]
    },
    {
      "id": "timo-ccao-f-2",
      "scenario": "",
      "domain": 5,
      "stem": "A public agency's procurement team works in a shared Claude Project with uploaded contracts and an approval calendar. The team requires that Claude state its assumptions and never supply an approval date missing from the documents. Last week, summaries in several members' chats included approval dates found nowhere in the files, while two members who had typed the rule at the start of their chats got correct summaries. Where should the rule go so it applies in every chat without members repeating it?",
      "options": [
        "Write the rule into the Project instructions, since Claude applies them in every chat in the Project.",
        "Ask each member to paste the rule as the first message of every new chat, so that Claude sees it before any request.",
        "Add the rule to the uploaded approval calendar beside the dates, so that Claude reads it whenever it uses them.",
        "Add the rule to the Project description, so that every member sees what the Project expects when opening it."
      ],
      "answer": 0,
      "explanation": "Reasoning. Project instructions are the persistent layer Claude applies to every chat in a Project, so a rule written there governs all members' chats without anyone retyping it. The two members who typed the rule show that the wording works when it is included; the failures happened because the rule was entered only chat by chat rather than stored in the Project.\n\nWhy A is correct. Project instructions apply to every chat in the Project, so the rule is included in every member's chats without anyone retyping it.\n\nWhy B is incorrect. Pasting the rule works chat by chat, as the two members showed, but the question requires it to apply without members repeating it.\n\nWhy C is incorrect. Text inside a knowledge file is treated as content to consult, so placing the rule there makes it something Claude may or may not retrieve, not a standing rule.\n\nWhy D is incorrect. The description tells members what the Project is for; it is not the place Claude takes standing behavioral rules from.",
      "sources": [
        "https://support.claude.com/en/articles/9519177-how-can-i-create-and-manage-projects",
        "https://support.claude.com/en/articles/10185728-understanding-claude-s-personalization-features"
      ]
    },
    {
      "id": "timo-ccao-f-3",
      "scenario": "",
      "domain": 4,
      "stem": "A freight forwarder's customs team classifies about 300 import lines a week. A proposal would have Claude read each commercial invoice, assign the tariff code and submit the declaration with no broker checking the code. In a two-week trial, Claude's codes matched a senior broker's on 94% of lines, and each mismatch carried a different duty rate. Claude described itself as highly confident on most mismatches. The forwarder is liable for any duty underpaid, and the team wants to cut broker time on routine lines. How should the classification step be assigned?",
      "options": [
        "Keep classification entirely with the brokers and limit Claude to copying the invoice fields into each declaration for the brokers to complete.",
        "Approve the proposal as written, since Claude's codes matched a senior broker's on 94% of lines across two weeks of routine imports.",
        "Have Claude propose a code with its reasoning for each line, and require a licensed broker to accept or correct each code before submission.",
        "Approve automatic submission for codes Claude marks as high confidence, so that a broker reviews only the lines where Claude reports doubt about the code."
      ],
      "answer": 2,
      "explanation": "Reasoning. Tariff classification sets the duty rate on each import line, and a declaration submitted with a wrong code can leave the forwarder liable for duty underpaid. The trial shows Claude's codes are usually right, but every mismatch changes the duty owed and most came with high stated confidence. Assigning the step as human-reviewed keeps Claude's drafting speed while a licensed broker stays accountable for every code before submission.\n\nWhy A is incorrect. This avoids the risk but throws away the time saving the team wants, even though the trial shows Claude's proposals are mostly right. It is an overcorrection when a review step manages the risk.\n\nWhy B is incorrect. A high match rate does not make the remaining errors acceptable when each mismatch changes the duty rate and can leave the forwarder liable for underpaid duty. Sending every code unchecked is over-delegation of a step that carries financial liability.\n\nWhy C is correct. Claude does the routine work of proposing codes with reasons, which saves broker time, and a broker approves each code before it is submitted, which keeps accountability with a qualified person.\n\nWhy D is incorrect. The trial shows Claude was highly confident on most of its mismatches, so its own confidence does not separate right codes from wrong ones. Routing on self-reported confidence is the model checking itself.",
      "sources": [
        "https://academy.claude.com/courses/ai-fluency-framework-foundations",
        "https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations"
      ]
    },
    {
      "id": "timo-ccao-f-4",
      "scenario": "",
      "domain": 3,
      "stem": "A property management firm's lease-administration team has Claude extract five fixed fields, such as unit number and new rent, from each day's batch of about 150 tenant renewal letters. On the most capable model tier at maximum effort, the batch finishes around 9:40 a.m.; staff start calling tenants at 9 a.m. In a timed test on two days of letters, the same tier at low effort and the faster, lower-cost tier each matched every field staff checked and finished before 8 a.m. Usage records show the faster tier cost less per batch. Which setup meets the 9 a.m. start at the lowest cost?",
      "options": [
        "Keep the most capable tier and lower its effort to low, then compare a sample of rows with the letters each week to confirm accuracy holds.",
        "Keep the most capable tier at maximum effort and start the batch three hours earlier, so that the table is ready before staff begin their calls.",
        "Move the daily batch to the faster, lower-cost tier, then compare a sample of rows with the letters each week to confirm accuracy holds.",
        "Split each day's letters across several chats on the most capable tier at maximum effort, so that the parts run side by side and finish sooner."
      ],
      "answer": 2,
      "explanation": "Reasoning. Both cheaper setups matched every field staff checked in the timed test and finished well before 9 a.m., and usage records show the faster tier cost less per batch, so it is the best-supported choice among the tested setups. Copying five fixed fields from renewal letters is extraction that needs little reasoning; when a faster, lower-cost tier meets the task's own quality check and deadline, a more capable tier or a higher effort level adds cost without a measured gain. A two-day test does not prove accuracy on every future letter, so the weekly sample helps detect any later change in quality.\n\nWhy A is incorrect. Low effort on the most capable tier met the deadline and the quality check, but usage records show it cost more per batch than the faster tier, so it is not the lowest-cost setup.\n\nWhy B is incorrect. An earlier start may meet the deadline, but it keeps the most expensive setup for work that a cheaper one handled equally well in the test.\n\nWhy C is correct. The faster tier met the test's accuracy check and the deadline at the lowest measured cost per batch, and the weekly sample helps detect later errors.\n\nWhy D is incorrect. Parallel chats may finish sooner, but they run the most expensive setup on every letter, so the cost stays the same or rises.",
      "sources": [
        "https://platform.claude.com/docs/en/about-claude/models/choosing-a-model",
        "https://platform.claude.com/docs/en/build-with-claude/effort"
      ]
    },
    {
      "id": "timo-ccao-f-5",
      "scenario": "",
      "domain": 5,
      "stem": "A structural engineering consultancy shares one Project for writing inspection reports; its instructions set the report sections, units and the firm's liability disclaimer. Last month one engineer appended three lines: answer in bullet points only, leave out standard boilerplate, and assume the reader knows the design codes. Since then, reports drafted by other engineers have reached clients as bullet lists without the disclaimer. The firm requires everyone to work from the same Project so that knowledge updates reach every engineer. Which change restores consistent reports?",
      "options": [
        "Keep the three lines and add a rule above them saying they apply only when that engineer is drafting, so that other engineers get the full report format.",
        "Copy the Project into a private version for that engineer with the three lines kept, so that the shared Project returns to the firm's rules for everyone else.",
        "Delete the three appended lines from the Project instructions, and have the engineer keep only report-compatible preferences in their own account instructions.",
        "Add a rule at the top of the Project instructions that the liability disclaimer is mandatory in every report and overrides any later line."
      ],
      "answer": 2,
      "explanation": "Reasoning. Project instructions apply to every chat in the Project, so the three lines one engineer appended now shape colleagues' reports as well: the bullet-only line changes the format, and the line about leaving out boilerplate can drop the disclaimer. Team rules belong in the shared instructions. A person's account-level instructions apply to all of that person's conversations, including chats in the Project, so only preferences that fit the required sections, units and disclaimer belong there. Removing the lines restores the shared standard for everyone, and the engineer keeps compatible preferences without affecting anyone else.\n\nWhy A is incorrect. The exception would still let that engineer's reports omit the firm's required disclaimer, so it would not restore consistent reports.\n\nWhy B is incorrect. The firm requires one shared Project so that knowledge updates reach everyone. A private copy would stop receiving those updates and drift from the firm's version.\n\nWhy C is correct. It removes the conflicting shared lines and keeps only personal preferences that preserve the firm's report requirements, so the disclaimer is no longer overridden.\n\nWhy D is incorrect. A mandatory-disclaimer rule may bring the disclaimer back, but the bullet-only line and the line assuming the reader knows the codes stay in force for every colleague, so reports remain inconsistent with the firm's format.",
      "sources": [
        "https://support.claude.com/en/articles/10185728-understanding-claude-s-personalization-features",
        "https://support.claude.com/en/articles/9519177-how-can-i-create-and-manage-projects"
      ]
    },
    {
      "id": "timo-ccao-f-6",
      "scenario": "",
      "domain": 4,
      "stem": "A secondary school's admissions office uses Claude to draft letters telling waitlisted families their child's new position after each round of offers. Claude takes the positions from a ranking sheet the admissions officer prepares. A proposal would send the letters automatically once Claude finishes. Last term, two letters quoted positions from the previous round's sheet, which had also been uploaded. Families use the position to decide whether to accept places at other schools. The office wants to keep Claude's drafting, which cut preparation from two days to an afternoon. How should the letter workflow be assigned?",
      "options": [
        "Keep Claude drafting the letters and have the admissions officer check each quoted position against the current sheet and approve it before release.",
        "Have the admissions officer write every letter by hand and use Claude only to proofread them, since waitlist positions matter so much to families.",
        "Send the letters automatically and have the officer review a random tenth of each round, correcting any family's position once an error is found.",
        "Send the letters automatically but have Claude compare each quoted position with the ranking sheet first, since the errors came from using the wrong sheet."
      ],
      "answer": 0,
      "explanation": "Reasoning. Each letter tells a family where their child stands, and families use it to decide whether to accept places at other schools, so a wrong position can cause harm that a later correction cannot undo. The errors came from an outdated sheet that was also available to Claude, and the school is accountable for every position it communicates. Keeping Claude's drafting and adding an approval step on each letter keeps the time saving while the officer checks each position against the current sheet before it is sent.\n\nWhy A is correct. Claude keeps the drafting, and an accountable person verifies each position against the current sheet before any family receives it.\n\nWhy B is incorrect. This removes the risk but also the time saving the office wants to keep. Drafting is not the risky part; releasing an unchecked position is.\n\nWhy C is incorrect. Sampling detects errors after letters are sent, when families may already have acted on them, and nine in ten letters go out unchecked.\n\nWhy D is incorrect. Claude would compare against whichever sheet it has, and last term it used the wrong one. A check run by the same model on the same inputs is not independent confirmation.",
      "sources": [
        "https://www.anthropic.com/legal/aup",
        "https://academy.claude.com/courses/ai-fluency-framework-foundations"
      ]
    },
    {
      "id": "timo-ccao-f-7",
      "scenario": "",
      "domain": 6,
      "stem": "A bank's regulator approved a secure environment where Claude analyzes customer transaction records, and the approval letter states the permitted purpose as detection and investigation of fraudulent transactions. The data-protection officer has confirmed the environment's security controls meet the bank's standard for all customer data. The marketing team now wants to use the same records, in the same environment, to build customer profiles for targeted offers. Which response should the bank's data team give the marketing request?",
      "options": [
        "Reuse the fraud approval once customer names and account numbers are removed from the records used for profiling.",
        "Allow the use if marketing staff review every generated profile before any offer is sent to a customer.",
        "Extend the fraud approval to marketing, since the records stay inside the same approved and secured environment.",
        "Refer the marketing use for its own approval, since the existing approval covers a stated purpose, not a place."
      ],
      "answer": 3,
      "explanation": "Reasoning. This approval was granted for a stated purpose and scope, not for a location. The approval letter names fraud detection, so building marketing profiles is a new purpose even though the records and the environment are unchanged. Strong security controls answer how the data is protected; they do not answer whether this use is permitted, which only a new authorization can settle.\n\nWhy A is incorrect. Removing names is the near miss, but profiles for targeted offers still use individual customers' transactions for a purpose the letter does not cover.\n\nWhy B is incorrect. Staff review checks the profiles' quality but does not make an unapproved purpose permitted.\n\nWhy C is incorrect. Same environment and controls address security, not purpose, and the approval letter limits the purpose to fraud.\n\nWhy D is correct. Seeking a separate approval matches how the existing one was granted: for a named purpose, which marketing is not.",
      "sources": [
        "https://www.anthropic.com/legal/aup"
      ]
    },
    {
      "id": "timo-ccao-f-8",
      "scenario": "",
      "domain": 4,
      "stem": "A wine distributor's trade-marketing coordinator updates the trade price list each quarter. They paste the supplier cost file into a chat with a long prompt they adjust from memory, check every margin by hand and export a branded PDF. Last quarter's draft had two margin errors, caught only on the manual check. A colleague new to the task will own it from next quarter, and the finance manager requires each quarter to start without anyone pasting in the prompt or reference files. Which two items should be packaged with the workflow for the handoff? Select two. The two work together.",
      "options": [
        "A switch to the most capable model tier at the highest effort level, so that margins come out right without the new owner needing any manual check.",
        "A code-executed step that calculates each price from the cost file and margin rules and lists every line below the minimum margin for the new owner to review.",
        "A note telling the new owner to ask Claude to double-check every margin before export, since Claude built the draft and can review its own figures.",
        "A written handoff guide holding the final prompt, the brand template and the margin rules, for the new owner to paste into each quarter's chat.",
        "A Project whose instructions and knowledge hold the final prompt, the brand template and the margin rules, set up once for every quarter's work."
      ],
      "answer": [
        1,
        4
      ],
      "explanation": "Reasoning. The workflow currently lives in the coordinator's head: a prompt rebuilt from memory, and a manual margin check that is the only thing catching calculation errors. A new owner needs the setup stored where Claude applies it in every chat, and the arithmetic done by code rather than worked out in prose. A Project holds the setup without any pasting, and a checked calculation step applies the margin rules the same way each quarter and lists the exceptions for a person to review. Together they make the task repeatable by someone without the coordinator's history.\n\nWhy A is incorrect. A stronger tier does not make arithmetic in prose exact, and removing the manual check takes away the only safeguard that caught last quarter's errors.\n\nWhy B is correct. Code applies the margin rules to every line the same way, and once the script is checked against known prices it can be reused each quarter. The exception list gives the new owner a focused review in place of the full manual check.\n\nWhy C is incorrect. Asking Claude to check its own margins is not independent confirmation, and last quarter's errors were caught only by a separate check.\n\nWhy D is incorrect. A guide records the setup, but the new owner would paste the prompt and files into every quarter's chat, which the finance manager's requirement rules out.\n\nWhy E is correct. A Project's instructions and knowledge apply in every chat in it, so the new owner starts each quarter from the same setup without pasting anything.",
      "sources": [
        "https://support.claude.com/en/articles/9517075-what-are-projects",
        "https://support.claude.com/en/articles/12111783-create-and-edit-files-with-claude"
      ]
    },
    {
      "id": "timo-ccao-f-9",
      "scenario": "",
      "domain": 4,
      "stem": "An operations lead at a family-owned furniture manufacturer is proposing Claude for the purchasing team. The owner, who has never used Claude, says AI 'only writes emails' and will approve it for supplier emails alone. In a trial, Claude compared 60 supplier quotes with the bill of materials in a spreadsheet and flagged nine price differences; the buyer confirmed eight of them and found that the ninth was not a real difference. The owner will decide at next week's meeting. How should the lead present the proposal?",
      "options": [
        "Present Claude as able to run purchasing end to end, from reading quotes to placing orders, so that the owner sees the full saving the trial points toward.",
        "Show the owner published benchmark scores for the latest model tier, since independent results carry more weight with a sceptical owner than one small trial.",
        "Accept the owner's limit and start with supplier emails only, so that the team builds trust before anyone raises what else Claude could do in purchasing.",
        "Walk the owner through the quote comparison, showing the eight confirmed flags and the one false flag, so that the owner sees why a buyer checks each flag."
      ],
      "answer": 3,
      "explanation": "Reasoning. A stakeholder with no first-hand experience needs a realistic picture tied to the proposed use: what Claude did on the team's own data, where it was wrong, and who still checks. The trial shows Claude doing analytical work well beyond emails, and its one false flag shows why a buyer stays in the loop. Presenting that evidence corrects the owner's understatement without overstating, and makes the retained oversight explicit.\n\nWhy A is incorrect. The trial covered comparing quotes, not placing orders, and it included a false flag. Claiming end-to-end capability overstates what the evidence supports and drops the oversight.\n\nWhy B is incorrect. General benchmark scores say nothing about this team's quotes or the checks the workflow needs, so they do not show the owner what to expect from the proposed use.\n\nWhy C is incorrect. Starting small is reasonable in general, but accepting a limit the trial already disproves leaves the owner with an understated view and withholds evidence relevant to the decision.\n\nWhy D is correct. It uses the team's own result, reports the error as well as the successes, and states the human check that remains, which gives an accurate picture in both directions.",
      "sources": [
        "https://academy.claude.com/courses/ai-fluency-framework-foundations",
        "https://support.claude.com/en/articles/12111783-create-and-edit-files-with-claude"
      ]
    },
    {
      "id": "timo-ccao-f-10",
      "scenario": "",
      "domain": 4,
      "stem": "A pharmaceutical company's sales-operations analyst builds a quarterly call plan for 25 territories from a CRM export of about 4,000 prescriber records. Each quarter they paste the export into a chat with the same written targeting rules and ask Claude to total calls per representative. Last quarter the representatives' totals did not add up to the territory totals, and two prescribers below the rules' threshold were included. The analyst needs the plan to come out the same way every quarter. Which change should the analyst make to the workflow?",
      "options": [
        "Save the targeting rules as Project instructions so that each quarter's request starts from the same written rules instead of rules pasted into a chat.",
        "Split the export into 25 separate pastes, one per territory, so that Claude handles fewer records in each request and makes fewer counting mistakes overall.",
        "Upload the export as a file and have Claude write and run code that applies the threshold rules, so that a checked script can be reused each quarter.",
        "Ask Claude to show its working for each total and recheck the arithmetic before giving the table, so that counting errors are caught within the same reply."
      ],
      "answer": 2,
      "explanation": "Reasoning. Filtering 4,000 records against a threshold and summing calls by representative is exact computation. Done in prose, Claude can miscount or let records slip through the filter, and the result can differ between runs. Code applies the rules to every record and sums them the same way each time; once the analyst checks the script's filter and totals against known cases, reusing it gives the same output for the same input each quarter.\n\nWhy A is incorrect. The rules are already written out the same way each quarter, so storing them in a Project does not change how the calculation is done, which is where the errors arose.\n\nWhy B is incorrect. Smaller pastes may make counting errors less frequent but do not remove them, and splitting adds 25 runs whose totals still have to be reconciled by hand.\n\nWhy C is correct. Code applies the threshold to every record and sums the totals, and a checked script reused each quarter makes the run repeatable.\n\nWhy D is incorrect. Rechecking in prose is still the model checking its own arithmetic. It may catch some errors but does not make the computation exact or repeatable.",
      "sources": [
        "https://support.claude.com/en/articles/12111783-create-and-edit-files-with-claude"
      ]
    },
    {
      "id": "timo-ccao-f-11",
      "scenario": "",
      "domain": 2,
      "stem": "A building contractor's site supervisor asks Claude to draft a one-page toolbox-talk sheet on scaffold inspections for a crew starting next week. The draft lists inspection intervals, a maximum platform load and tie spacing. The supervisor checked the intervals against the company safety manual and they match; the manual gives no load or tie figures, which for this site come from the scaffold design. The sheet must tell the crew the load limit. The company's scaffold competent person signs off scaffold arrangements. Which action should the supervisor take before the sheet is used?",
      "options": [
        "Remove the load and tie figures and tell the crew to get them from the competent person on site, so that the sheet holds only checked content.",
        "Ask Claude to cite the design standard behind each load and tie figure, and keep every figure it gives a source for while removing the rest.",
        "Use the sheet as drafted, since the inspection intervals matched the safety manual and the rest of the draft is likely to be just as reliable.",
        "Hold the sheet back until the load and tie figures are checked against this scaffold's drawings and approved by the person accountable for it."
      ],
      "answer": 3,
      "explanation": "Reasoning. An overloaded platform or wrong tie spacing can cause a collapse, so these figures carry a serious safety consequence. They are also figures the supervisor cannot verify from the safety manual: they depend on this scaffold's design, which the manual does not cover. That makes them a matter for the person accountable for scaffold arrangements, and the sheet should wait for that sign-off before the crew relies on it.\n\nWhy A is incorrect. The sheet must tell the crew the load limit. Removing the figures leaves out required safety information and pushes the check onto each crew member, when the competent person can confirm the figures once before the sheet is issued.\n\nWhy B is incorrect. A cited design standard is not this site's design. Claude can name a source for a generic figure that is still wrong for this scaffold.\n\nWhy C is incorrect. Agreement on the intervals says nothing about the load and tie figures, which came from somewhere other than the manual. Accuracy in one part of a draft does not carry over to the rest.\n\nWhy D is correct. The competent person can check the figures against this site's design and is accountable for scaffold arrangements, so holding the sheet for their approval is the right gate for safety-critical content.",
      "sources": [
        "https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations",
        "https://academy.claude.com/courses/ai-fluency-framework-foundations"
      ]
    },
    {
      "id": "timo-ccao-f-12",
      "scenario": "",
      "domain": 6,
      "stem": "A supermarket chain's AI policy lets Claude draft weekly staff rotas but requires a store manager to review each rota before it is published. A payroll audit found that 14 of 30 stores published rotas that broke the minimum rest period between shifts. Approval logs show those rotas were approved within a minute of the draft appearing. The managers involved completed rota-review training last quarter and, when asked, could describe what a review should check. Which corrective action closes the gap the audit found?",
      "options": [
        "Rewrite the AI policy to define exactly what a rota review must cover and which checks a manager must complete before approving a rota.",
        "Add the rest-period rule to the instructions Claude drafts from, so that rotas comply on arrival and managers can approve them with less checking.",
        "Run the rota-review training again for managers at the 14 stores, since the breaches show they do not yet know what a rota review needs to check.",
        "Require managers to confirm rest periods and hours on a short checklist before an approval is accepted, and audit a sample of approvals each month."
      ],
      "answer": 3,
      "explanation": "Reasoning. The policy is clear and the managers know what to check, yet the rotas broke the rest rule and were approved within a minute. That points to review that is not being carried out effectively, a lapse in diligence rather than a gap in the policy or the training. The corrective action has to make the review actually happen: a required confirmation of the specific checks before an approval counts, and sampling that makes superficial reviews visible.\n\nWhy A is incorrect. The policy already requires review and managers understand what review means, so the wording is not where the gap lies.\n\nWhy B is incorrect. Adding the rule to the drafting instructions is worth doing, but it does nothing about approvals given without real review, so other errors would still pass. It reduces checking rather than restoring it.\n\nWhy C is incorrect. The managers completed the training and can describe the checks, so a knowledge gap does not explain the breaches. Repeating the training leaves the superficial reviews in place.\n\nWhy D is correct. It turns the review into a step with specific confirmations before approval, and regular sampling holds managers accountable for doing it.",
      "sources": [
        "https://academy.claude.com/courses/ai-fluency-framework-foundations"
      ]
    },
    {
      "id": "timo-ccao-f-13",
      "scenario": "",
      "domain": 1,
      "stem": "An operations analyst at a container shipping line asks Claude: 'Write a briefing for the commercial team on this week's port delays.' The reply is a general piece on causes of congestion, with no vessel names or dates. Account managers use the briefing to tell customers when their cargo will arrive. The analyst holds this week's revised sailing schedule as a spreadsheet. Which revised request will produce a usable first draft?",
      "options": [
        "Turn on research and ask Claude to find this week's published port-delay news, so that the briefing reflects current conditions instead of general causes.",
        "Attach the spreadsheet and ask for a short bullet-point briefing under a clear headline, listing the ports with the longest delays first.",
        "Attach the spreadsheet, say the briefing feeds customer updates on cargo timing, and ask for a table of each delayed ship's old and new arrival.",
        "Ask Claude to act as a senior port-operations specialist and write a detailed briefing on this week's delays, so that the reply carries real industry depth."
      ],
      "answer": 2,
      "explanation": "Reasoning. Claude produced a generic piece because the request gave it nothing specific: no source, no purpose and no output shape. The revised arrival times are in the analyst's sailing-schedule spreadsheet, which Claude does not have by default. Supplying that source, the audience's use of the briefing and a table format gives Claude what it needs for a first draft account managers can quote from.\n\nWhy A is incorrect. Public news covers port conditions in general, not this line's revised schedule, so the briefing would still lack the arrival dates customers need.\n\nWhy B is incorrect. The spreadsheet supplies the data, but a short briefing ranked by port neither states the customer-update purpose nor asks for each delayed ship's revised arrival, so account managers may still lack the ship-by-ship dates they need to quote.\n\nWhy C is correct. It adds the missing source material, the purpose and the output format, which is everything the generic first reply lacked.\n\nWhy D is incorrect. A role shapes tone and depth, but Claude still has no schedule, so the briefing stays general however expert it sounds.",
      "sources": [
        "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices"
      ]
    },
    {
      "id": "timo-ccao-f-14",
      "scenario": "",
      "domain": 6,
      "stem": "A landlords' association wants members to use Claude to shortlist rental applicants. The proposed prompt gives Claude each applicant's surname, income, references and rental history, and asks it to rank applicants, 'giving preference to surnames common in this area'. Members would see only the top five applicants from each shortlist. Letting decisions would be made by members, not by Claude. How should the association classify this use case?",
      "options": [
        "Classify it as inappropriate, because the Usage Policy bars the use of Claude to compare or rank applications for rental housing.",
        "Classify it as inappropriate as proposed, because ranking by surname favours applicants by ethnicity or national origin, which the Usage Policy bars.",
        "Classify it as appropriate, since Claude ranks the applicants while the decision to let stays with members, so the decision is not delegated.",
        "Classify it as appropriate with safeguards, since members make each letting decision and can review the surname-based shortlist before contacting applicants."
      ],
      "answer": 1,
      "explanation": "Reasoning. The ranking rule itself is the problem. Surnames stand in for ethnicity and national origin, and the Usage Policy prohibits discriminatory practices based on protected attributes. Human review cannot cure a criterion that is discriminatory by design, especially when members see only the top five and never see who was ranked out. Ranking rental applications is a high-risk area where the policy permits use with a qualified reviewer and disclosure, so a version without the surname rule could be assessed again.\n\nWhy A is incorrect. The Usage Policy treats ranking rental applications as a high-risk use with required safeguards, not a banned one. The objection is to the surname criterion.\n\nWhy B is correct. It identifies the specific reason the proposal fails: the surname preference discriminates on protected attributes, which no safeguard can make acceptable.\n\nWhy C is incorrect. Ranking shapes who is considered at all, so it is a consequential step. Keeping the final decision with members does not change the discriminatory rule.\n\nWhy D is incorrect. Members see only the top five, so they cannot review who was excluded, and review does not make a discriminatory criterion acceptable.",
      "sources": [
        "https://www.anthropic.com/legal/aup"
      ]
    },
    {
      "id": "timo-ccao-f-15",
      "scenario": "",
      "domain": 2,
      "stem": "A credit union's member-services team uses Claude to draft replies to written complaints, and a team member reviews each draft for tone and accuracy before sending. This month 6 of 410 complaints described card payments the member did not recognise; Claude's drafts for those six promised a refund within ten days. When asked, Claude classed two of the six as routine billing queries. Procedure says suspected fraud must be assessed by the fraud team before any reply commits to an outcome. Which routing should the team apply before replies are sent?",
      "options": [
        "Route to the fraud team only the drafts that Claude labels as likely fraud, since Claude has read each complaint in full and can spot the pattern.",
        "Route none to the fraud team and send all six to the members after the usual review, since a team member already checks each draft's accuracy.",
        "Route every one of the month's 410 complaint replies to the fraud team before it is sent, so that no possible fraud case can be missed.",
        "Route each draft whose complaint describes an unrecognised payment to the fraud team before sending, so that no refund is promised unassessed."
      ],
      "answer": 3,
      "explanation": "Reasoning. The six replies promise refunds on payments that may be fraudulent, which commits the credit union to an outcome before the fraud team has assessed the case, as its procedure requires. The trigger is a fact stated in the complaint, an unrecognised payment, so routing on that fact catches all six without sending routine complaints to the fraud team. The usual review checks tone and accuracy, not fraud, so it does not replace the assessment.\n\nWhy A is incorrect. Claude classed two of the six as routine, so routing on its label would let those refund promises go out without assessment.\n\nWhy B is incorrect. The usual review checks tone and accuracy, not fraud, and sending the six drafts to members would commit to refunds before the fraud team has assessed them.\n\nWhy C is incorrect. Routing all 410 replies catches the six but buries the fraud team in routine complaints. The procedure targets suspected fraud, not every reply.\n\nWhy D is correct. Routing on the stated fact catches all six suspected-fraud replies before they commit to an outcome, while the routine replies keep the normal review.",
      "sources": [
        "https://academy.claude.com/courses/ai-fluency-framework-foundations",
        "https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations"
      ]
    },
    {
      "id": "timo-ccao-f-16",
      "scenario": "",
      "domain": 4,
      "stem": "A logistics company's HR director has set a target that new hires can start work within three working days, and wants a redesign proposal within a month that shows where today's delay comes from. New hires report waiting up to two weeks. IT's ticket data shows laptops are issued on day one, line managers say system-access requests sit unapproved for days, and the training team says courses are booked only after access is granted. Which step should the project team take first?",
      "options": [
        "Choose the department that will pilot the redesigned process, so that a prototype can be tested before the director's deadline.",
        "Ask Claude to research how other logistics firms run onboarding, so that the redesign starts from practice that has worked elsewhere.",
        "Have Claude map each onboarding step from the dated ticket and approval records, so that the point where new hires wait is located.",
        "Identify which onboarding steps Claude could automate with the least effort, so that the proposal shows quick wins in the month."
      ],
      "answer": 2,
      "explanation": "Reasoning. The target is agreed, so the open requirement is where the two weeks go. The three accounts describe linked stages, but only IT's is backed by data; the access and training delays are reports rather than measurements, and one may depend on the other. Giving Claude the dated records to map each step measures the wait at each stage, which tells the team which steps to change and what later research and automation should target.\n\nWhy A is incorrect. Choosing a pilot comes after the team knows what the redesigned process will change, which the evidence does not yet show.\n\nWhy B is incorrect. Outside practice may help later, but the director asked for a proposal that shows where this company's delay comes from, which external research cannot locate.\n\nWhy C is correct. Dated records turn the three accounts into measured waits, and Claude's map of them shows which stage holds up new hires.\n\nWhy D is incorrect. Automating the easiest steps may speed up parts that are not causing the wait, such as laptop issue, which already happens on day one.",
      "sources": [
        "https://academy.claude.com/courses/ai-fluency-framework-foundations",
        "https://support.claude.com/en/articles/12111783-create-and-edit-files-with-claude"
      ]
    },
    {
      "id": "timo-ccao-f-17",
      "scenario": "",
      "domain": 5,
      "stem": "A volunteer-run food charity's coordinators keep shift rotas in a shared Google Calendar. Each Monday a coordinator copies the week's events into a Claude chat on the web and asks who is covering each shift. Later in the week answers are often wrong: last Thursday Claude named the volunteer from Monday's paste for a Saturday shift that two volunteers had swapped in the calendar on Tuesday. The organisation's owner has enabled the Google Calendar connector for the account. Which change keeps Claude's scheduling answers current?",
      "options": [
        "Keep the Monday paste, and have coordinators ask Claude to check the shared calendar through the connector whenever they hear of a swap.",
        "Have each coordinator connect their Google account to the Calendar connector and ask Claude to read the shared calendar when a question comes up.",
        "Upload a weekly export of the calendar to a Project's knowledge, so that every coordinator's chat starts from the same copy of that week's shift rota.",
        "Paste the calendar on Mondays and Thursdays instead of once a week, so that the copy Claude reads is never more than a few days behind the real rota."
      ],
      "answer": 1,
      "explanation": "Reasoning. Each pasted copy is a snapshot taken on Monday, and the calendar keeps changing after it. Through the Calendar connector, Claude reads events, including shared calendars the user can access, at the time of the question, so answers reflect swaps made during the week. The owner's step makes the connector available to the organisation, but each coordinator still has to authenticate with their own Google account before using it.\n\nWhy A is incorrect. Reading the calendar only when someone hears of a swap still leaves Claude answering from Monday's copy for any swap no one reports.\n\nWhy B is correct. Connecting the calendar lets Claude read the live events when asked, and each coordinator's own authentication is required before the enabled connector works.\n\nWhy C is incorrect. A Project gives coordinators the same copy, but it is still a weekly snapshot that misses swaps made after the upload.\n\nWhy D is incorrect. Pasting more often shortens the gap but still leaves Claude answering from a copy that is out of date whenever a swap happens between pastes.",
      "sources": [
        "https://support.claude.com/en/articles/10166901-use-google-workspace-connectors",
        "https://support.claude.com/en/articles/11176164-use-connectors-to-extend-claude-s-capabilities"
      ]
    },
    {
      "id": "timo-ccao-f-18",
      "scenario": "",
      "domain": 2,
      "stem": "A regulatory-affairs analyst at an electricity retailer asks Claude to summarise a 90-page regulator consultation paper. The summary states that responses close on 14 March and lists four proposals. The analyst checked the four proposals against the paper and found them accurate, but searching the paper for 'close', 'deadline' and 'March' finds no closing date. An industry newsletter written before the paper was published expected responses to close 'in mid-March'. The regulator lists consultation dates on its website. The executives will plan their response around the date. How should the analyst treat the closing date?",
      "options": [
        "Remove every date and figure and send the executives the full paper, since one unsupported date means nothing in the summary can be relied on.",
        "Keep the date and cite the industry newsletter as its source, since an outside publication also expected the consultation to close in mid-March.",
        "Ask Claude to confirm the closing date and give its source, and keep the date if Claude repeats it with a page reference to the paper.",
        "Take the date out until it is confirmed on the regulator's consultation page, and record in the summary where the confirmed date came from."
      ],
      "answer": 3,
      "explanation": "Reasoning. A specific, confident detail that the source does not visibly support is the pattern in which invented content appears, and accuracy elsewhere in the summary says nothing about it. The analyst's searches did not locate the date in the paper, the newsletter was written before the paper was published and names no day, and the regulator publishes consultation dates on its website, so that page is the authoritative check available. The executives will plan around the date, so it stays out until confirmed, and its source is recorded for anyone who relies on it.\n\nWhy A is incorrect. The proposals were verified and remain useful. Discarding everything does not separate supported content from unsupported content.\n\nWhy B is incorrect. The newsletter predates the paper and gives no exact day, so it cannot confirm 14 March; agreement on 'mid-March' is not support for a specific date the executives will plan around.\n\nWhy C is incorrect. Claude repeating the date with a page reference is the model confirming its own claim, and the analyst's searches did not locate a closing date in the paper. The cited passage or the regulator's page must be checked directly.\n\nWhy D is correct. It checks the date against the authoritative source and keeps the unconfirmed detail out of the summary until it is confirmed.",
      "sources": [
        "https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations"
      ]
    },
    {
      "id": "timo-ccao-f-19",
      "scenario": "",
      "domain": 1,
      "stem": "A construction firm's project coordinator has notes from a 90-minute planning meeting and needs follow-up tasks to load into the firm's tracker. In the notes, 6 of 19 tasks have no named owner and 4 have no deadline. The coordinator's first prompt, \"List the action items\", returned every task with an owner; for each of the 6 unassigned tasks, the owner shown is the attendee who spoke most about it. Which prompt should the coordinator use instead?",
      "options": [
        "List every action item, and assign any item missing a person or date to the coordinator with a default one-week deadline.",
        "List every action item, and give each unowned task to the attendee who discussed it most so that every task has someone.",
        "List every action item with the person and date the notes record, and mark each gap as not stated rather than filling it.",
        "List every action item that has both a person and a date, and leave out the rest so the tracker holds only complete entries."
      ],
      "answer": 2,
      "explanation": "Reasoning. Claude has no way to know who owns a task the notes leave unassigned, so an unconstrained prompt invites it to fill the gap with a guess. A prompt fit for a tracker defines the output and states how to handle missing information: keep every task, record only what the notes say, and mark gaps so the coordinator can chase them.\n\nWhy A is incorrect. Defaulting missing details to the coordinator records owners and deadlines nobody agreed, which hides the gaps.\n\nWhy B is incorrect. Assigning tasks to the most active speaker is the guessing the first prompt already produced, now made deliberate.\n\nWhy C is correct. Recording what the notes say and marking gaps keeps every task and makes the missing details visible for follow-up.\n\nWhy D is incorrect. Dropping incomplete tasks loses 6 or more real follow-ups from the tracker.",
      "sources": [
        "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices",
        "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/overview"
      ]
    },
    {
      "id": "timo-ccao-f-20",
      "scenario": "",
      "domain": 1,
      "stem": "A dental practice group's reception lead uses a saved prompt to have Claude draft appointment-reminder texts. The prompt sets the tone, a 160-character limit and the opt-out wording, with the appointment list pasted below it. After three months of correct texts, the lead shortened the prompt's opt-out wording last week. This week's texts had the right tone, length and new opt-out line, but patients disputed the dates in 23 of 40. The pasted list's header reads 'Appointments: October'; the texts went out in November. Which diagnosis and next step fit the evidence?",
      "options": [
        "Treat it as an instruction error from last week's edit and restore the previous opt-out wording, since the date errors began after that change.",
        "Treat it as a missing constraint and add a rule that every date must fall within the next 14 days, so that Claude rejects any date that looks out of range.",
        "Treat it as a source-material error and rerun the current prompt on this month's appointment export, so that the dates come from current bookings.",
        "Treat it as the wrong strategy for the task and move the reminders to a more capable model tier, since matching dates across 40 patients is a reasoning task."
      ],
      "answer": 2,
      "explanation": "Reasoning. Tone, length and the new opt-out line are set by the prompt, and all came out as intended. The dates come from the pasted list, whose header shows last month's appointments. Last week's edit touched only the opt-out wording, which carries no dates, so its timing is a coincidence; the input, not the wording, explains the errors. The fix belongs in the context supplied: keep the prompt, give it the current export, and check a few texts against bookings before sending.\n\nWhy A is incorrect. The edit changed only the opt-out wording, which came out as intended and contains no dates. Restoring it leaves October's list in place.\n\nWhy B is incorrect. A range rule could flag some wrong dates but cannot produce the right ones, because the correct appointments are not in the prompt at all.\n\nWhy C is correct. It traces the wrong dates to the October list and corrects the input while keeping a prompt whose tone, length and opt-out output are working.\n\nWhy D is incorrect. A stronger tier given October's list has no source for November's dates, and the task strategy produced correct texts for three months.",
      "sources": [
        "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices"
      ]
    },
    {
      "id": "timo-ccao-f-21",
      "scenario": "",
      "domain": 5,
      "stem": "A bakery franchise's field manager, on a paid Claude plan, supports six franchisees and drafts each one's monthly performance letter in ordinary Claude chats with memory on. Two letters this month mentioned another franchisee's staffing problems and sales figures. Each letter was drafted in a new chat, with only that franchisee's files uploaded. The manager wants Claude to keep remembering each franchisee's preferences and history from month to month. Which setup should the manager use?",
      "options": [
        "Create a Project for each franchisee with that franchisee's files, and turn off 'Use account memory' in each so it draws only on its own memory.",
        "Draft each letter in an incognito chat, so that nothing from one franchisee's conversation is remembered when the next franchisee's letter is drafted.",
        "Move all six franchisees into one shared Project with every franchisee's files in its knowledge, so that Claude has the full picture for each letter.",
        "Start each chat with an instruction telling Claude to use only information about the franchisee named in the files uploaded to that chat."
      ],
      "answer": 0,
      "explanation": "Reasoning. In ordinary chats with memory on, one account-wide memory collects details from every franchisee's conversations and brings them into later chats. Each Project has its own memory and does not use memory from other Projects, and turning off account memory in a Project keeps it separate from the account-wide memory as well. A Project per franchisee keeps month-to-month continuity for each franchisee while isolating their details from the others.\n\nWhy A is correct. Separate Projects give each franchisee its own scoped memory and files, and turning off account memory stops the account-wide details leaking in.\n\nWhy B is incorrect. Incognito chats stop details carrying over, but they also stop Claude remembering each franchisee's preferences and history, which the manager wants to keep.\n\nWhy C is incorrect. One Project for all six puts every franchisee's details into the same knowledge and memory, which makes mixing more likely, not less.\n\nWhy D is incorrect. An instruction asks Claude to ignore what memory supplies but does not stop the account-wide memory from supplying it, so cross-franchisee details can still appear.",
      "sources": [
        "https://support.claude.com/en/articles/9519177-how-can-i-create-and-manage-projects",
        "https://support.claude.com/en/articles/11817273-use-claude-s-chat-search-and-memory-to-build-on-previous-context"
      ]
    },
    {
      "id": "timo-ccao-f-22",
      "scenario": "",
      "domain": 3,
      "stem": "A consumer-electronics retailer's market analyst needs a summary of the price changes five competitors announced this month, with a link to the source of each claim. The team's Project holds only last quarter's competitor notes, and no one has gathered this month's announcements. A summary Claude drafted from those notes last week quoted prices that two competitors have since changed. Which Claude capability should the analyst use for this summary?",
      "options": [
        "Build an artifact from the team's most recent market summary, so that the analyst can update the figures in one place.",
        "Add an account-wide instruction telling Claude to cite sources in every reply, so that each claim carries a reference.",
        "Ask Claude to redraft from the Project's competitor notes, quoting each price beside the note it came from.",
        "Have Claude search the web for the competitors' announcements, so that each claim links to the page it came from."
      ],
      "answer": 3,
      "explanation": "Reasoning. The Project holds only last quarter's notes, and this month's announcements have not been collected anywhere Claude can read. Searching the web lets Claude retrieve the competitors' own announcements and link each claim to its page, which supplies both the current facts and sources the analyst can check.\n\nWhy A is incorrect. An artifact from last week's summary carries forward the prices that are already out of date.\n\nWhy B is incorrect. A citation instruction asks Claude to reference its material but gives it no access to this month's announcements, so at best its references point to last quarter's notes or its training data, and some may not support the claim at all.\n\nWhy C is incorrect. Quoting the notes adds a reference for each price, but the notes predate this month's announcements, so the prices stay out of date.\n\nWhy D is correct. Web search reaches the announcements the team has not collected and links each claim to its source page.",
      "sources": [
        "https://support.claude.com/en/articles/10684626-enable-and-use-web-search",
        "https://support.claude.com/en/articles/9519177-how-can-i-create-and-manage-projects"
      ]
    },
    {
      "id": "timo-ccao-f-23",
      "scenario": "",
      "domain": 1,
      "stem": "A grants officer at a biotech start-up asks Claude to 'write a project abstract for our gene-therapy grant application' and uploads the 30-page research plan. The draft runs to 600 words, opens with the company's history and gives one sentence to patient benefit. The funder's call, which Claude was not given, caps abstracts at 250 words and awards 40% of marks for patient impact and 20% for a plain-language statement for non-specialist reviewers. The research plan is accurate and current. Which revised request will produce a fit-for-purpose first draft?",
      "options": [
        "Ask Claude to write as an experienced reviewer for gene-therapy funders, so that the abstract follows the standards such funders usually apply.",
        "Replace the 30-page research plan with a two-page summary, so that Claude concentrates on the essentials and leaves out the company background.",
        "Ask Claude to cut the existing draft to 250 words and move the patient benefit to the opening, keeping the rest of the text as it is.",
        "Paste the call's scoring section and length rule into the request, and ask Claude to structure the abstract around how reviewers will award marks."
      ],
      "answer": 3,
      "explanation": "Reasoning. Claude wrote a generic abstract because it had the research but not the rules the abstract will be judged by. The length cap and the marking weights, including the plain-language statement, are constraints Claude does not have by default. Given the call's text, Claude can size the abstract and weight each part the way reviewers will, which produces a first draft fit for this funder.\n\nWhy A is incorrect. A role guesses at what funders usually want, but this funder's actual criteria and limit are still missing from the request.\n\nWhy B is incorrect. The research plan is accurate and current; the problem is the missing criteria, not too much source material.\n\nWhy C is incorrect. Trimming and reordering fixes the two problems already visible, but Claude still has not seen the call, so nothing in the request asks for the plain-language statement worth a fifth of the marks.\n\nWhy D is correct. It gives Claude the missing constraints, the length limit and how marks are awarded, so the first draft is built to all of them.",
      "sources": [
        "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices"
      ]
    },
    {
      "id": "timo-ccao-f-24",
      "scenario": "",
      "domain": 1,
      "stem": "A wine importer's compliance coordinator must produce label-rule summaries for eight export countries, using each country's regulations uploaded to a Project. A first attempt asked for all eight in one request: the reply mixed up two countries' alcohol-statement rules and gave one country a rule that appears only in another country's regulation. The coordinator's manager will check every summary before it goes to the label designers. Which two practices should the coordinator adopt? Select two. The two work together.",
      "options": [
        "Keep the single request but switch to the most capable model tier at the highest effort level, so that all eight countries can be handled without mixing.",
        "Ask Claude at the end of the eight-country reply to review its own summary for mixed-up rules and correct any it finds before the manager sees it.",
        "Have the manager check each summary against that country's regulation before the next country starts, and carry corrections into the next request.",
        "Request the eight countries one at a time in one chat, and have the manager review all eight summaries together after the last reply.",
        "Request one country at a time, pointing Claude to that country's regulation and asking it to quote the clause behind each rule it includes."
      ],
      "answer": [
        2,
        4
      ],
      "explanation": "Reasoning. Asking for eight countries in one request gave Claude eight sets of similar rules to hold apart at once, and the reply mixed them. Splitting the work by country and pointing each request at that country's regulation reduces the material in play at each step, and quoting the clause makes every rule traceable to its source. A check after each stage catches errors before they carry forward and lets corrections improve the next request. Together they turn one overloaded request into a staged workflow with a validation point between steps.\n\nWhy A is incorrect. A stronger tier may mix rules less often, but the single request still sets eight similar regulations side by side and offers no check between countries.\n\nWhy B is incorrect. Claude reviewing its own reply is not independent confirmation, and it keeps the single overloaded request that caused the errors.\n\nWhy C is correct. Checking each summary against its country's regulation before moving on is the validation checkpoint between steps, and carrying corrections forward improves each later stage.\n\nWhy D is incorrect. Splitting the requests helps, but nothing ties each summary to its own regulation, and one review of all eight at the end is the check the manager already makes before release, so errors surface only after every country is drafted and corrections cannot improve later requests.\n\nWhy E is correct. One country per request, pointed at its own regulation, reduces the chance of mixing, and quoted clauses give the reviewer something concrete to check each rule against.",
      "sources": [
        "https://www.anthropic.com/research/building-effective-agents",
        "https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations"
      ]
    },
    {
      "id": "timo-ccao-f-25",
      "scenario": "",
      "domain": 6,
      "stem": "A logistics company's AI policy says staff 'must not enter sensitive data into Claude'. A usage review found that the finance team pastes customer invoice totals and account names into Claude, while the HR team removes all customer names before any upload. Both team leads cite the same policy line as their basis, and both teams completed the same policy training. The policy contains no definition or examples of sensitive data. Which corrective action closes the gap?",
      "options": [
        "Retrain the finance team on the existing policy, since their practice is the less cautious of the two and the training should already have prevented it.",
        "Ask Claude to warn staff whenever a message seems to contain sensitive data, so that both teams get the same prompt at the moment of use.",
        "Revise the policy to define sensitive data with categories and worked examples, then tell both teams what changed and how it affects their practice.",
        "Suspend Claude access for the finance team until the review ends and require written approval before any customer data is pasted again."
      ],
      "answer": 2,
      "explanation": "Reasoning. Both teams completed the same training and cite the same line, yet they act in opposite ways. The policy's key term is undefined, so each team's reading is defensible on the policy's own words. The gap is in the policy, not in what staff were taught. Defining the term with categories and examples, and then communicating the change, gives everyone the same standard to follow.\n\nWhy A is incorrect. The training was the same for both teams, and it can only teach the policy as written. Retraining on an undefined term reproduces the disagreement.\n\nWhy B is incorrect. Claude's judgment of what is sensitive is not the organisation's definition, and a warning at the moment of use does not settle what the policy means.\n\nWhy C is correct. It fixes the ambiguous definition at its source and makes sure both teams know how the clarified policy applies to what they currently do.\n\nWhy D is incorrect. Suspending access stops one practice for a while but leaves the policy as ambiguous as before, so the disagreement returns when access is restored.",
      "sources": [
        "https://academy.claude.com/courses/ai-fluency-framework-foundations"
      ]
    },
    {
      "id": "timo-ccao-f-26",
      "scenario": "",
      "domain": 6,
      "stem": "A logistics company's operations manager is choosing a first use of Claude from four proposals. Each output will get ordinary staff review: one team member reads it for clarity and tone, and the reviewer does not recompute figures, check translations or compare against source records. Last year, a spreadsheet error in a supplier payment went unnoticed for two months. Which proposal is appropriate for this level of review?",
      "options": [
        "Translate the warehouse safety notice into Polish and Romanian, so that agency staff receive it in their own languages.",
        "Summarize each month's supplier invoices into a table of amounts due, so that finance can schedule payments from one sheet.",
        "Group last quarter's training feedback into themes, so that the training lead can pick next year's course topics.",
        "Draft next month's shift rota from staff leave requests, so that supervisors start the month from a complete schedule."
      ],
      "answer": 2,
      "explanation": "Reasoning. Appropriateness depends on matching the consequence of an error to the review that will actually happen. A reader checking clarity and tone cannot catch a wrong amount, a mistranslated safety step or a missed leave request, and each of those errors reaches people directly. Feedback themes inform the training lead's choice of next year's course topics, where a misgrouped comment carries low consequence compared with a wrong payment, a mistranslated safety step or an uncovered shift.\n\nWhy A is incorrect. A mistranslated safety notice can cause harm, and the reviewer does not check translations.\n\nWhy B is incorrect. Invoice totals need recalculation against source invoices, and the payment error last year shows how long such mistakes go unnoticed.\n\nWhy C is correct. A theme summary for planning has low consequence of error, so a clarity-and-tone read is proportionate for it.\n\nWhy D is incorrect. A rota built on a missed leave request leaves shifts uncovered, and the reviewer does not compare against leave records.",
      "sources": [
        "https://www.anthropic.com/legal/aup",
        "https://academy.claude.com/courses/ai-fluency-framework-foundations"
      ]
    },
    {
      "id": "timo-ccao-f-27",
      "scenario": "",
      "domain": 4,
      "stem": "A corporate legal team is redesigning contract review after a pilot in which Claude drafted reviews and reviewers signed them off. Reviewers later corrected nine reviews already sent to the business, all supply agreements whose liability caps Claude had misread. Each logged contract is compared with the original when its review is drafted. The general counsel requires a named lawyer to answer for every review released to the business, and the team wants to keep the drafting time Claude saves. Which two assignments should the redesign make? Select two. Each assignment is judged on its own.",
      "options": [
        "Have Claude draft each review, with a lawyer checking every liability term against the contract text before signing the review off.",
        "Have Claude release reviews of standard NDAs on its own, since none of the nine reviews corrected after sending was an NDA review.",
        "Have a lawyer draft every supply-agreement review by hand, since all nine reviews corrected after sending were supply agreements.",
        "Have Claude score each review for liability risk, and send only the high-scoring reviews to a lawyer before release to the business.",
        "Have Claude log each incoming contract with no per-item check, since a log entry commits the company to nothing and is easy to correct."
      ],
      "answer": [
        0,
        4
      ],
      "explanation": "Reasoning. Delegation turns on stakes, reversibility and accountability. The pilot shows sign-off missed one error type, misread liability caps, so the review step needs a targeted check of those terms against the contract while drafting stays with Claude. The general counsel's requirement keeps release with a named lawyer. Logging contracts is routine, and each entry is compared with the original at drafting, so it can run without per-item review, while release of any review stays with a lawyer.\n\nWhy A is correct. Claude keeps the drafting, the check targets the terms the pilot showed it misreads, and a lawyer stays accountable for release.\n\nWhy B is incorrect. None of the nine corrected reviews was an NDA, but that does not show NDA reviews are error-free, and the general counsel requires a named lawyer to answer for every released review, so release cannot pass to Claude.\n\nWhy C is incorrect. Hand drafting gives up the time saving the team wants to keep, when a targeted check of the liability terms addresses the errors the pilot found.\n\nWhy D is incorrect. The general counsel requires a named lawyer to answer for every released review, and Claude's risk score comes from the same reading that misread the liability caps.\n\nWhy E is correct. Logging is low-stakes and reversible, and each entry is compared with the original contract at drafting, so it can be AI-executed without a per-item check.",
      "sources": [
        "https://academy.claude.com/courses/ai-fluency-framework-foundations/a-closer-look-at-delegation"
      ]
    },
    {
      "id": "timo-ccao-f-28",
      "scenario": "",
      "domain": 5,
      "stem": "A telecom company's customer-service team shares a Claude Project whose knowledge files and instructions carry policies that change every quarter. Last quarter, Claude kept quoting an old refund limit for six weeks after the policy changed. The Project's knowledge now holds both the old and the new refund policy files, and nobody is assigned to update the Project. Which two maintenance practices prevent stale guidance? Select two. The two practices work together.",
      "options": [
        "Remove each superseded file or rule when its replacement is added, then test that Claude quotes the current values.",
        "Ask team members to tell Claude in each chat which policy version applies to the question they are asking.",
        "Keep superseded policy files in the Project with a date in each file name, so that Claude has the full history.",
        "Assign one owner to review the Project at every policy change, so that its updates are not left to chance.",
        "Add a line to the instructions telling Claude to prefer the newest file whenever two policy files conflict."
      ],
      "answer": [
        0,
        3
      ],
      "explanation": "Reasoning. Stale answers come from two gaps: no one is responsible for updating the Project, and the old file remains in knowledge for Claude to retrieve. An owner tied to each policy change closes the first gap, and removing superseded material with a test of the quoted values closes the second, confirming Claude now answers from the current policy.\n\nWhy A is correct. Removing superseded files and rules takes the outdated policy out of the Project's knowledge and instructions, and testing checks that Claude now quotes the current values.\n\nWhy B is incorrect. Per-chat reminders depend on every member remembering and leave the outdated file in place.\n\nWhy C is incorrect. Keeping dated old files is the near miss: it preserves history, but the outdated limit stays available for Claude to quote, which is the failure seen.\n\nWhy D is correct. Assigning a named owner to review the Project at each policy change gives every update a clear owner, so updates are no longer left to chance.\n\nWhy E is incorrect. A prefer-newest instruction asks Claude to choose correctly between conflicting files instead of removing the conflict.",
      "sources": [
        "https://support.claude.com/en/articles/9519177-how-can-i-create-and-manage-projects",
        "https://support.claude.com/en/articles/12111783-create-and-edit-files-with-claude"
      ]
    },
    {
      "id": "timo-ccao-f-29",
      "scenario": "",
      "domain": 3,
      "stem": "A grants manager at a charitable foundation drafts award letters in ordinary Claude chats with memory on. Last quarter the foundation renamed its three funding programmes. The uploaded letter template uses the new names, yet about a third of drafts use the old ones, while drafts reliably follow the reviewer details and letter style built up over months of chats. Next month the manager will draft replies to three confidential grant appeals, whose details the foundation does not allow in memory. Which two actions should the manager take? Select two. The two work together.",
      "options": [
        "Review the saved memory in Settings and correct each entry that uses a former programme name, leaving the reviewer and style entries in place.",
        "Reset memory and turn it back on, so that Claude rebuilds what it knows about the foundation from new conversations under the current names.",
        "Draft the appeal replies in a separate Project, so that the appeal details are held in that Project's own memory and not the account's.",
        "Draft the appeal replies in incognito chats, so that those conversations are not saved to chat history or used to build Claude's memory.",
        "Turn memory off for the account before the appeals start, so that neither the appeal details nor the old programme names are used again."
      ],
      "answer": [
        0,
        3
      ],
      "explanation": "Reasoning. Two requirements point to two different controls. The template already carries the new names, so the old ones come from memory built in earlier chats, which also holds the reviewer and style details the manager relies on. The entries with the old names need correcting at their source while the accurate entries stay. The appeal details must not be kept in memory at all, so those replies belong in incognito chats, which leaves memory working as before for award letters.\n\nWhy A is correct. Correcting only the outdated entries removes the old names while keeping the reviewer and style entries the manager relies on.\n\nWhy B is incorrect. A reset also deletes the accurate entries the manager relies on, a larger loss than the problem requires, and does nothing to keep the appeals out of memory later.\n\nWhy C is incorrect. A Project has its own memory, so the appeal details would still be saved to memory, which the foundation does not allow, and by default Claude can also reference new Project memory in chats outside the Project.\n\nWhy D is correct. Incognito chats are not saved to chat history or used for memory, so the appeal details stay out while memory keeps working for other letters.\n\nWhy E is incorrect. Turning memory off keeps the appeals out, but it also stops Claude using the accurate entries on reviewers and style, which overcorrects.",
      "sources": [
        "https://support.claude.com/en/articles/11817273-use-claude-s-chat-search-and-memory-to-build-on-previous-context"
      ]
    },
    {
      "id": "timo-ccao-f-30",
      "scenario": "",
      "domain": 5,
      "stem": "A tour operator's product team sets up a Project for drafting itineraries. Two requirements apply to every itinerary: Claude must ask how many people are travelling before it drafts, and it may include only hotels and guides from the approved supplier list, a 40-page document revised each season. In a test chat, Claude started drafting at once and named a hotel that is not on the list. How should the two requirements be configured?",
      "options": [
        "Upload one document stating both requirements to the Project knowledge, so that Claude finds the traveller rule and the supplier names in one place.",
        "In the Project instructions, require the traveller count before drafting and only listed suppliers, and keep the list in knowledge, replacing it each season.",
        "Ask each team member to give the traveller count and paste the supplier list at the start of every request, so that each chat has both requirements.",
        "Paste the whole supplier list into the Project instructions, with a note at the top telling Claude to confirm traveller numbers before drafting."
      ],
      "answer": 1,
      "explanation": "Reasoning. Both requirements are standing behaviours that apply to every itinerary, which is what Project instructions are for: ask for the traveller count first, and use only approved suppliers. The supplier names themselves are a 40-page list that changes each season, which belongs in Project knowledge, where it can be replaced without touching the instructions.\n\nWhy A is incorrect. Rules placed only in knowledge are reference text Claude may or may not draw on; behaviour required in every chat belongs in the instructions.\n\nWhy B is correct. The instructions state both behaviours, and knowledge holds the seasonal list they refer to, which can be swapped each season.\n\nWhy C is incorrect. Per-request pasting depends on every team member remembering both steps every time, which is the inconsistency a Project configuration removes.\n\nWhy D is incorrect. Forty pages of seasonal reference material in the instructions makes them long and means editing the instructions every season.",
      "sources": [
        "https://support.claude.com/en/articles/9517075-what-are-projects",
        "https://support.claude.com/en/articles/9519177-how-can-i-create-and-manage-projects"
      ]
    },
    {
      "id": "timo-ccao-f-31",
      "scenario": "",
      "domain": 3,
      "stem": "A museum curator is writing a 12-chapter exhibition catalogue with Claude over several months, starting a new chat in one Project for each chapter. In the chapter 7 chat, Claude used a spelling of an artist's name and a dating convention that the curator had rejected while drafting chapter 2. Those decisions exist only inside the chats where they were made. Memory and Search and reference chats are both turned off for the museum's accounts. Which practice keeps later chapters consistent with decisions already made?",
      "options": [
        "Keep a decisions file in the Project knowledge summarising each agreed spelling and convention, so that every new chapter chat can draw on it.",
        "Restate the agreed spelling of the artist's name at the start of the chapter 8 chat, so that Claude uses that form for the rest of the catalogue.",
        "Upload the full transcripts of the earlier chapter chats to the Project knowledge, so that each new chat can see where decisions were made.",
        "Write the rest of the catalogue in one continuous chat from now on, so that every earlier decision stays in the conversation Claude can see."
      ],
      "answer": 0,
      "explanation": "Reasoning. Memory and past-chat search are off and each chapter has its own chat, so a decision made in the chapter 2 chat does not carry into later chats unless it is written down where every chat can read it. Project knowledge is available in every chat in the Project, so a decisions file there gives each new chapter the agreed spellings and conventions. Summarising each decision keeps the file short and current across the months of work.\n\nWhy A is correct. Project knowledge is shared by every chat in the Project, so recording each decision there makes it available to all later chapters.\n\nWhy B is incorrect. Restating one spelling in one chat fixes a single decision for a single chapter and leaves the dating convention and future decisions uncovered.\n\nWhy C is incorrect. The transcripts hold the rejected spellings and conventions alongside the agreed ones, so Claude can still draw on a rejected form, and they grow with every chapter.\n\nWhy D is incorrect. One chat running for months and many chapters grows very long, and it does nothing for decisions already locked in earlier chats.",
      "sources": [
        "https://support.claude.com/en/articles/9519177-how-can-i-create-and-manage-projects"
      ]
    },
    {
      "id": "timo-ccao-f-32",
      "scenario": "",
      "domain": 5,
      "stem": "A pharmaceutical distributor's warehouse team uses a Project to answer questions on product storage conditions. For the past month, the same question about one vaccine has been answered 'between 2 and 8 degrees Celsius' in some chats and 'below 25 degrees Celsius' in others. The Project instructions were last edited six months ago. The knowledge holds 85 product sheets uploaded by several team members. A colleague proposes rewriting the instructions to demand consistent answers. Which action should the team take first?",
      "options": [
        "Rewrite the instructions to require one storage range per product, stated the same way in every chat, as the colleague has proposed to the team.",
        "Search the Project knowledge for every sheet that covers the vaccine, and remove any superseded version so that only the current sheet remains.",
        "Ask Claude in every chat to double-check its storage answer before replying, so that inconsistent ranges are caught before warehouse staff act on them.",
        "Switch the Project to the most capable model tier at a higher effort level, so that Claude resolves conflicting information more reliably."
      ],
      "answer": 1,
      "explanation": "Reasoning. Two specific, different ranges for one product, starting a month ago while the instructions stayed unchanged for six months, point to the knowledge rather than the instructions. With 85 sheets uploaded by several people, more than one sheet may cover the vaccine, and Claude may draw on a different one in different chats. Finding every sheet for the vaccine and keeping only the current one checks the most likely source before any change to the instructions is considered.\n\nWhy A is incorrect. The instructions have not changed in six months while the problem began a month ago, which makes them an unlikely cause, and demanding consistency cannot choose between two ranges.\n\nWhy B is correct. It checks the layer the evidence points to and removes any superseded version, so every chat draws on one current sheet.\n\nWhy C is incorrect. Self-review does not establish which storage range is authoritative; the underlying sheets have to be inspected and their currency checked first.\n\nWhy D is incorrect. Changing the model does not establish which product sheet is current, so the knowledge sources need checking before any change to model or effort.",
      "sources": [
        "https://support.claude.com/en/articles/9517075-what-are-projects",
        "https://support.claude.com/en/articles/9519177-how-can-i-create-and-manage-projects"
      ]
    },
    {
      "id": "timo-ccao-f-33",
      "scenario": "",
      "domain": 6,
      "stem": "An investigative reporter wants Claude to summarise 40 pages of interview notes for an editor. The notes name three confidential sources and include job titles and meeting places that could identify them. The newsroom allows AI tools for drafting, but its policy says confidential source identities must never leave the newsroom's own systems. The reporter works on the newsroom's Enterprise plan, where chats follow the organisation's retention settings. Which approach is consistent with the policy?",
      "options": [
        "Replace each source's name and identifying details with a neutral label before uploading, keep the label key offline, then ask for the summary.",
        "Upload the notes to a private Project that only the reporter can open, so that no colleague ever sees the source names in the notes or the summary.",
        "Upload the notes in an incognito chat, since incognito conversations are not saved to chat history or memory and leave no record behind.",
        "Upload the notes and ask Claude to leave every source name and identifying detail out of the summary it writes for the editor."
      ],
      "answer": 0,
      "explanation": "Reasoning. The policy turns on what leaves the newsroom's systems, so protection has to happen before upload. Replacing names and identifying details with labels means the identities never reach Claude, while the reporter can still map labels back offline. The summary keeps its value because the substance of each interview survives the redaction.\n\nWhy A is correct. Redacting before upload keeps the identities inside the newsroom, which is what the policy requires, while Claude can still summarise the content.\n\nWhy B is incorrect. Restricting who can open the Project controls who sees the results, but the identities have still left the newsroom's systems.\n\nWhy C is incorrect. Incognito controls history and memory, not disclosure; the identities are still sent. On Enterprise plans incognito chats are also kept under the organisation's retention settings and appear in organisational data exports.\n\nWhy D is incorrect. The names have already been uploaded before Claude is asked to omit them, so the disclosure the policy forbids has already happened.",
      "sources": [
        "https://support.claude.com/en/articles/11817273-use-claude-s-chat-search-and-memory-to-build-on-previous-context",
        "https://www.anthropic.com/legal/aup"
      ]
    },
    {
      "id": "timo-ccao-f-34",
      "scenario": "",
      "domain": 3,
      "stem": "A trainer on an insurer's claims-training team described a real policyholder's disputed claim, including the family's circumstances, while building a course exercise with Claude. Team guidance requires real cases to be anonymized first. The trainer then deleted that chat and opened a new one, but Claude's draft for a different module still refers to the family's circumstances. Memory is on, and Claude has also saved the trainer's preferred course format and tone. Which action removes the case details while keeping the trainer's other saved preferences?",
      "options": [
        "Delete the other course chats that mentioned the case, so that no conversation in the chat history still contains the family's details.",
        "Continue the course work in incognito chats from now on, since incognito chats neither read from nor add to Claude's memory.",
        "Reset memory in Settings so that every saved entry, including the case details, is permanently deleted before the next module.",
        "Open the saved memory in Settings and delete or edit only the topics that hold the case, since deleting chats does not clear them."
      ],
      "answer": 3,
      "explanation": "Reasoning. Claude saves memory as separate topics while the trainer chats, and deleting a conversation does not remove the memory entries generated from it. That is why the new chat still carries the case. Saved memory can be reviewed in Settings, where each topic can be read, edited or deleted, and the change applies to every later conversation. Removing only the entries that hold the case takes it out of what Claude draws on and keeps the saved format and tone preferences.\n\nWhy A is incorrect. Deleting conversations does not remove the memory entries created from them, which the trainer's first deletion already showed.\n\nWhy B is incorrect. Incognito chats do not use existing memory, so the case would not appear in them, but the entries stay stored in saved memory and Claude can still draw on them in ordinary chats.\n\nWhy C is incorrect. Resetting memory does remove the case, but it also permanently deletes the format and tone preferences the trainer wants to keep.\n\nWhy D is correct. Editing or deleting the specific memory topics that hold the case removes those details from saved memory while keeping the other preferences, and the change applies to later chats.",
      "sources": [
        "https://support.claude.com/en/articles/11817273-use-claude-s-chat-search-and-memory-to-build-on-previous-context",
        "https://support.claude.com/en/articles/12260368-use-incognito-chats"
      ]
    },
    {
      "id": "timo-ccao-f-35",
      "scenario": "",
      "domain": 5,
      "stem": "A consulting firm's analyst wants to connect Claude to the team's Google Drive so Claude can search project files, and the firm's IT team has already approved the Google Drive connector. The drive holds general project folders and restricted HR folders. In a trial search, an HR salary spreadsheet appeared among the results. The firm's AI policy lists which data categories may be used with AI tools and for which purposes. Which two steps should the analyst take before relying on the connector? Select two. The two steps are needed together.",
      "options": [
        "Confirm again with IT that the Google Drive connector is approved and appears on the firm's list of permitted tools.",
        "Confirm that the policy permits using this project data with Claude for this purpose, since IT approved only the tool.",
        "Ask Claude after each search to list any HR files it opened, and report any such access to IT.",
        "Confirm which folders and files the connected account can actually reach, and remove its access to the HR folders.",
        "Instruct Claude in each prompt to skip any files stored in HR folders, so that restricted data stays out of its answers."
      ],
      "answer": [
        1,
        3
      ],
      "explanation": "Reasoning. A connector reaches whatever the connected account can reach, so the trial result shows HR files are in scope. Two separate questions must both be answered: what data the connector can technically access, which is controlled by permissions, and whether using that data with Claude for this purpose is allowed, which is controlled by policy. Fixing only one leaves the other risk open.\n\nWhy A is incorrect. IT has already approved the connector, and repeating that check says nothing about which folders it reaches or whether this use of the data is permitted.\n\nWhy B is correct. Checking the policy for this data and purpose confirms the intended use is approved before the analyst relies on the connector for project work.\n\nWhy C is incorrect. Asking Claude to list HR files after each search relies on Claude's own report, and even an accurate list records the exposure after it has happened rather than preventing it.\n\nWhy D is correct. Checking and narrowing what the connected account can reach removes HR files from the connector's scope.\n\nWhy E is incorrect. A prompt instruction does not change what the connector can access, so restricted files can still be retrieved.",
      "sources": [
        "https://support.claude.com/en/articles/11176164-use-connectors-to-extend-claude-s-capabilities",
        "https://www.anthropic.com/legal/aup"
      ]
    },
    {
      "id": "timo-ccao-f-36",
      "scenario": "",
      "domain": 6,
      "stem": "A city council's communications department wants Claude to take on more routine work. Its policy says Claude may produce outputs that a staff member reviews and can easily correct before release, while publication decisions and statements on legal matters stay with the communications director. Five proposals are under review. Which two tasks are appropriate under this policy? Select two. Each task is appropriate on its own.",
      "options": [
        "Suggest alternative headings for a brochure whose content the director has approved, for an officer to choose from.",
        "Group 900 public consultation comments into draft themes, for an analyst to check against the comments before reporting.",
        "Answer residents' complaints on social media directly, with an officer reviewing a weekly sample of the replies afterwards.",
        "Draft the council's monthly newsletter, for an officer to review and then decide whether it is ready to publish.",
        "Draft a statement on a pending legal case for the press officer to review in full and approve for release."
      ],
      "answer": [
        0,
        1
      ],
      "explanation": "Reasoning. The policy sets two conditions: a staff member reviews Claude's output and can correct it before release, and publication decisions and statements on legal matters stay with the communications director. Heading suggestions and draft themes are checked by a staff member before use, and neither takes a publication decision or a statement on legal matters away from the director. The other proposals either release content without review before it goes out or give a decision reserved for the director to someone else.\n\nWhy A is correct. An officer chooses among the headings before use, and the brochure content is already approved.\n\nWhy B is correct. An analyst checks the themes against the comments before reporting, which is the review the policy requires.\n\nWhy C is incorrect. Sampling replies after they are posted detects problems instead of preventing them: every reply goes out without review before release, and most are never reviewed at all.\n\nWhy D is incorrect. The officer's review before release meets the first condition, but the decision to publish is reserved for the communications director.\n\nWhy E is incorrect. Statements on legal matters stay with the communications director, so a full review and approval by the press officer does not meet the policy.",
      "sources": [
        "https://www.anthropic.com/legal/aup",
        "https://academy.claude.com/courses/ai-fluency-framework-foundations"
      ]
    },
    {
      "id": "timo-ccao-f-37",
      "scenario": "",
      "domain": 3,
      "stem": "A software company's customer-success lead uses Claude to find the root causes of churn, uploading twelve months of cancellation notes, usage summaries and support-ticket themes. The prompt asks Claude to link each driver to the usage and ticket data. The result lists familiar reasons such as price and missing features and does not connect them to the usage drops that preceded most cancellations. The chat runs on the team's mid-tier model at low effort, and finance has asked the team to keep spending on this work down. Which change should the lead try first?",
      "options": [
        "Add a line telling Claude to think carefully and go deeper, and leave the model and effort settings as they are to avoid extra cost.",
        "Keep the current model, raise the effort level to high and rerun the request, moving up a tier only if the analysis stays shallow.",
        "Split the upload into twelve monthly chats so that Claude examines a smaller set of records each time and reports the drivers per month.",
        "Switch to the most capable model tier at maximum effort, so that the analysis gets the strongest reasoning available on the first rerun."
      ],
      "answer": 1,
      "explanation": "Reasoning. The effort level sets how much thinking and thoroughness Claude applies to a response, and low effort suits routine work. Linking a year of usage drops to cancellation reasons is complex analysis, and the prompt already asks for that link, which makes the low effort setting a likely limit on depth. Raising effort on the same model is a sensible first test of whether more thorough reasoning resolves the shallow analysis; the lead can then measure quality, latency and usage before considering a stronger tier.\n\nWhy A is incorrect. The prompt already asks for the connections. Asking Claude to think harder leaves the low effort setting in place, which limits how much thinking it applies.\n\nWhy B is correct. Higher effort tests whether the current model can make the requested connections, and the result, latency and usage can be assessed before any tier change.\n\nWhy C is incorrect. Splitting by month removes the cross-month view needed to see usage falling before cancellations.\n\nWhy D is incorrect. A top tier at maximum effort changes both model and effort before testing whether adjusting the current model is enough for this cost-sensitive task.",
      "sources": [
        "https://support.claude.com/en/articles/8664678-change-the-model-effort-and-thinking-settings",
        "https://platform.claude.com/docs/en/build-with-claude/effort",
        "https://platform.claude.com/docs/en/about-claude/models/choosing-a-model"
      ]
    },
    {
      "id": "timo-ccao-f-38",
      "scenario": "",
      "domain": 1,
      "stem": "A retail company's operations manager asks Claude to help produce a board memo recommending whether to open a second warehouse. The work covers researching land and staffing costs, comparing three candidate sites, forming a recommendation and writing the memo. The board rejected last year's memo because two cost figures could not be traced to any source. The memo is due in three weeks. Which plan should the manager follow?",
      "options": [
        "Have Claude draft the full memo, then ask it to attach a source to each figure, so that every number carries a reference.",
        "Have Claude draft the full memo in one request, then review its recommendation closely before it goes to the board.",
        "Stage the work as research, site comparison and drafting, checking cost sources and the comparison before drafting.",
        "Start from the board's memo template and have Claude write the executive summary first, so that it frames the research."
      ],
      "answer": 2,
      "explanation": "Reasoning. Each stage of this deliverable depends on the one before: the recommendation rests on the comparison, and the comparison rests on the cost research. Staging the work with a checkpoint after research and comparison lets the manager confirm every figure against its source while errors are still cheap to fix, before a memo is written around them.\n\nWhy A is incorrect. Attaching sources after drafting is the near miss: it looks evidence-based, but the figures were produced first, so the sources may not support them, which is last year's failure.\n\nWhy B is incorrect. A single request mixes research, analysis and drafting, so an untraceable figure is only found after the memo depends on it.\n\nWhy C is correct. Staging the work with a check after research and comparison confirms the evidence before the recommendation and memo are built on it.\n\nWhy D is incorrect. Writing the summary first fixes the conclusion before the research exists, which reverses the order the evidence needs.",
      "sources": [
        "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices",
        "https://support.claude.com/en/articles/11088861-use-research-on-claude"
      ]
    },
    {
      "id": "timo-ccao-f-39",
      "scenario": "",
      "domain": 4,
      "stem": "A publishing house's rights team answers about 60 reprint requests a month from authors and schools. Each reply grants or refuses permission and sets a rate-card fee; once a requester prints under a grant, the house cannot easily withdraw the license. A rights editor writes every reply by hand, and the team wants to cut that drafting time. In a 40-request trial, Claude's drafts matched the rate card in all but one case but twice granted rights the house does not hold in the requester's territory. Which assignment of the reply step fits these results?",
      "options": [
        "Have Claude draft each reply, and have the rights editor check its territory rights and fee against the records before approving it.",
        "Keep the rights editor writing each reply by hand, since a wrong grant creates a license the house cannot easily take back.",
        "Have Claude send each reply with the rights editor copied, and have the editor review sent replies weekly for territory or fee errors.",
        "Let Claude send replies directly when the fee is below a set amount, since low-value permissions carry little financial risk for the house."
      ],
      "answer": 0,
      "explanation": "Reasoning. Delegation turns on reversibility, stakes and accountability. The team wants to cut drafting time, and Claude's drafts matched the rate card in all but one of 40 cases, so drafting can move to Claude. The trial also produced one wrong fee and two grants of rights the house does not hold, and a grant becomes a license the house cannot easily withdraw, so the editor checks the territory rights and the fee before each reply is sent. Claude drafts, and the accountable editor approves what goes out.\n\nWhy A is correct. Claude does the drafting, and the editor checks both error types the trial found before a grant that is hard to withdraw is sent.\n\nWhy B is incorrect. Writing every reply by hand keeps all the drafting time the team wants to cut, when a check before sending catches both error types the trial found.\n\nWhy C is incorrect. Reviewing replies after they are sent finds territory or fee errors once the license already exists, so it detects rather than prevents.\n\nWhy D is incorrect. The trial errors concerned territory and one fee, not fee size; a small-fee grant of rights the house does not hold can still create a license the house cannot easily withdraw.",
      "sources": [
        "https://www.anthropic.com/ai-fluency",
        "https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations"
      ]
    },
    {
      "id": "timo-ccao-f-40",
      "scenario": "",
      "domain": 1,
      "stem": "The membership officer of an amateur sports club wants fewer members to leave after their first season. In a single prompt the officer asked Claude for 'the best retention ideas with costs', and Claude returned five familiar suggestions, three of which the committee had already tried. A second prompt added the club's budget sheet and the list of tried ideas, and returned three cheaper versions of the same familiar ideas. The officer needs a costed shortlist of three new ideas for the next committee meeting. Which approach should the officer take?",
      "options": [
        "Ask first for a wide list of ideas with no budget limit, then give Claude the budget sheet and tried ideas to cost and rank three.",
        "Rerun the second prompt with an added instruction to be more creative, so that the ideas within the budget are less familiar.",
        "Ask Claude to rank the five ideas from its first reply by likely effect on renewals, then cost the top three against the budget.",
        "Repeat the second prompt several times and pool the answers, so that the shortlist is chosen from a larger set of costed ideas."
      ],
      "answer": 0,
      "explanation": "Reasoning. Both prompts asked Claude to come up with ideas and filter them in one step, and both returned familiar ideas, the second time trimmed to the budget. Generating options and judging them are different tasks that suit different prompts. Separating them lets the first step range widely and the second apply the budget and the tried list, and the officer can check the long list between the two.\n\nWhy A is correct. Separating open generation from costed evaluation lets each step use the approach it needs, with the budget and the tried ideas applied when ideas are judged.\n\nWhy B is incorrect. The second prompt already combined generation with the budget and the tried list and returned familiar ideas; asking for creativity keeps that combined approach.\n\nWhy C is incorrect. Ranking and costing the first reply's five ideas cannot produce a shortlist of three new ideas: three have already been tried, leaving at most two untried.\n\nWhy D is incorrect. Repeating the combined prompt may add a few ideas, but it keeps the approach that twice returned familiar suggestions.",
      "sources": [
        "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices",
        "https://www.anthropic.com/ai-fluency"
      ]
    },
    {
      "id": "timo-ccao-f-41",
      "scenario": "",
      "domain": 6,
      "stem": "A pharmacy chain's planning analyst wants Claude's code-executed analysis to count and compare prescription volumes for each medicine by region and month. The export has one row per prescription, with patient name, date of birth, home postcode, prescribing doctor, medicine, dispensing branch and dispensing date. Company policy classes patient data as confidential and allows AI analysis only on data reduced to what the task needs. Which two steps together reduce the export to what the analysis needs? Select two. The two steps work together.",
      "options": [
        "Upload the full export and ask Claude to drop the identifying columns in code before it runs any of the analysis steps.",
        "Upload the full export in an incognito chat, since that chat is not saved to history or used to build Claude's memory.",
        "Remove the patient name, date of birth, home postcode and prescriber columns before upload, since the comparison uses none of them.",
        "Upload the full export to a Project shared only with the planning team, so that access to the patient-level rows stays limited.",
        "Replace each dispensing branch with its region and each dispensing date with its month before the file is uploaded."
      ],
      "answer": [
        2,
        4
      ],
      "explanation": "Reasoning. Policy allows analysis only on data reduced to what the task needs, so the reduction has to happen before upload. Counting volumes for each medicine by region and month uses three things per row: the medicine, the region and the month. Removing the columns that identify the patient or prescriber, and generalizing branch and date to the level the comparison uses, leaves only those three, which reduces what could link a row back to a person.\n\nWhy A is incorrect. Removing columns after upload means the confidential data has already been shared before any protection applies.\n\nWhy B is incorrect. Incognito controls history and memory, not what is disclosed; the identifiable rows would still be uploaded.\n\nWhy C is correct. Name, date of birth, postcode and prescriber identify a person or link to one, and the counts use none of them.\n\nWhy D is incorrect. Limiting who sees the Project controls access to results but still uploads identifiable patient data.\n\nWhy E is correct. The comparison works at region and month level, so exact branches and dates add detail the analysis does not use and that could help single out a patient.",
      "sources": [
        "https://support.claude.com/en/articles/12111783-create-and-edit-files-with-claude",
        "https://support.claude.com/en/articles/8241126-upload-files-to-claude"
      ]
    },
    {
      "id": "timo-ccao-f-42",
      "scenario": "",
      "domain": 4,
      "stem": "A mobile banking app's product team asks Claude to analyze 400 exit-survey comments and support tickets to find why customers abandon the sign-up flow. The findings will decide which of seven sign-up steps get redesigned, and the design and engineering leads have said they will challenge any finding they cannot check. Claude's first draft lists five causes, each written as a confident statement with no reference to the comments behind it. Which two changes give the redesign decision a defensible evidence base? Select two. The two changes work together.",
      "options": [
        "Merge Claude's suggested causes and the customer complaints into one list ranked by frequency, so that the most common issues are redesigned first.",
        "Limit the analysis to comments about the three steps the team already plans to redesign, since those steps drew the most complaints last quarter.",
        "Separate what customers actually wrote from Claude's explanations of why they left, so that each cause is labelled as reported or inferred.",
        "Link each finding to the specific comment and ticket IDs it was drawn from, so that a lead can open the sources behind any cause.",
        "Ask Claude to rate its confidence in each cause from 1 to 5 and drop causes rated below 4, so that only well-supported findings reach the leads."
      ],
      "answer": [
        2,
        3
      ],
      "explanation": "Reasoning. A finding that will be challenged has to be checkable at two levels: which raw comments it rests on, and which parts are customer observation versus Claude's interpretation. Labelling reported against inferred causes shows the leads what still needs testing, and linking each finding to comment and ticket IDs lets them open the evidence themselves. Together the two turn confident statements into claims the leads can verify.\n\nWhy A is incorrect. Merging interpretation with complaints hides which items are evidence and which are inference, so ranking by frequency makes guesses look like data.\n\nWhy B is incorrect. Analyzing only the pre-chosen steps confirms an existing plan and can miss the real cause of abandonment, which defeats the purpose of the analysis.\n\nWhy C is correct. Separating what customers wrote from Claude's explanations shows which causes rest on evidence and which are hypotheses the team still has to test.\n\nWhy D is correct. Linking each finding to its source IDs gives the leads a direct way to check whether the comments really support the cause.\n\nWhy E is incorrect. Claude's own confidence rating is not independent confirmation, and dropping low-rated causes still leaves the remaining causes without any link to their evidence.",
      "sources": [
        "https://support.claude.com/en/articles/11088861-use-research-on-claude",
        "https://academy.claude.com/courses/ai-fluency-framework-foundations"
      ]
    },
    {
      "id": "timo-ccao-f-43",
      "scenario": "",
      "domain": 2,
      "stem": "An aerospace parts supplier's quality engineer asks Claude to draft an email to a sub-tier supplier about a nonconformance report, attaching the report. The draft is firm but courteous, as requested, and correctly states the defect, the inspection date and the 30-day corrective-action deadline. It gives the part number as 7741-220-B; the report lists 7741-202-B. The draft also quotes the report number and a purchase-order number, which the engineer has not yet compared with the report. The engineer is accountable for everything the supplier receives. How should the engineer handle the draft?",
      "options": [
        "Correct the part number and check the report and order numbers against the report, keeping the text already confirmed.",
        "Discard the draft and have Claude write the email again, since one wrong identifier means none of its content can be trusted.",
        "Correct the part number to match the report and send the email, since the defect, dates and deadline already match the source.",
        "Ask Claude to compare its draft with the attached report and fix any mismatch it finds, then send the corrected email."
      ],
      "answer": 0,
      "explanation": "Reasoning. A draft can fit its purpose in tone and structure and still fail on accuracy. One identifier, the part number, contradicts the source report, so an uncorrected part number could point the supplier to the wrong part. Once one copied identifier is wrong, the identifiers the engineer has not yet compared, the report and order numbers, are not known to be right either. The draft needs a targeted correction and a check of those identifiers against the report, while the content already confirmed can stay.\n\nWhy A is correct. It corrects the known error and checks the remaining identifiers against the source, while keeping the text already confirmed.\n\nWhy B is incorrect. Writing the email again discards content already confirmed against the report and can introduce new errors that would need checking again.\n\nWhy C is incorrect. Fixing only the part number sends the report and order numbers unchecked, although the draft has already copied one identifier wrongly.\n\nWhy D is incorrect. Claude comparing its own draft with the report is not an independent check, and the engineer remains accountable for every identifier the supplier receives.",
      "sources": [
        "https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations",
        "https://www.anthropic.com/ai-fluency"
      ]
    },
    {
      "id": "timo-ccao-f-44",
      "scenario": "",
      "domain": 3,
      "stem": "A management consultant is writing a 20-page onboarding playbook for a client with Claude's help. In each review round the client sends comments on specific sections, and the consultant must return the complete current version. After round one, the consultant spent an hour piecing the latest text together from six chat replies, and one corrected section was left out. The consultant wants to stop copying and reassembling text between rounds. Which way of working fits the next rounds?",
      "options": [
        "Create the playbook as an artifact and have Claude update that artifact with each round of the client's comments.",
        "Ask for each round's revised playbook as a normal chat reply, and copy the full text into a document after each round.",
        "Paste the client's comments into the chat and ask Claude for only the changed sections, so that replies stay short.",
        "Upload each round's draft to a Project's knowledge as a new file, so that Claude can refer back to every version."
      ],
      "answer": 0,
      "explanation": "Reasoning. An artifact holds a substantial piece of content as one standalone item that Claude updates, so each round's changes land in the same document and the consultant no longer pieces the text together from separate replies. That removes the reassembly step that dropped a corrected section; the consultant still checks each version before returning it, and the client's comments still drive each revision.\n\nWhy A is correct. An artifact keeps the whole playbook as one document that Claude revises in place each round.\n\nWhy B is incorrect. Full chat replies avoid piecing sections together, but the consultant still copies text out every round, which the requirement rules out.\n\nWhy C is incorrect. Asking for only the changed sections still leaves the consultant reassembling the playbook from separate replies, the step that lost a corrected section.\n\nWhy D is incorrect. Adding each draft as knowledge creates several competing versions for Claude to read and still leaves the consultant to assemble the current one.",
      "sources": [
        "https://support.claude.com/en/articles/17153992-what-are-artifacts-and-how-do-i-use-them",
        "https://support.claude.com/en/articles/9519177-how-can-i-create-and-manage-projects"
      ]
    },
    {
      "id": "timo-ccao-f-45",
      "scenario": "",
      "domain": 4,
      "stem": "A city council's communications team produces press releases through a Claude Project that a colleague built and then handed over on moving to another department. The new owner edited the Project instructions so that councillors' quotes appear before the background section. Two weeks later, other writers ask why releases look different, and nobody can say which instruction changed, when, or why. Which practice should the owner adopt for future edits to the instructions?",
      "options": [
        "Mention each edit at the team's weekly meeting, so that colleagues hear about a change soon after the owner makes it.",
        "Ask Claude at the start of each chat to list any recent changes to the instructions, so that writers can see what is different.",
        "Restore the colleague's original instructions and lock them against further edits, keeping the layout the team was already used to.",
        "Keep a change log alongside the Project, adding a dated entry with the requester and purpose for every instruction edit."
      ],
      "answer": 3,
      "explanation": "Reasoning. A workflow handed to a new owner keeps working for everyone only if users can see what changed and why. The instructions hold the current rule but not its history, so two weeks later the team could not trace the new layout to an edit. A dated note kept with the Project gives every user, and any later owner, a lasting record of each change, its reason and its effect.\n\nWhy A is incorrect. A spoken update reaches only those present and leaves no record for anyone who checks later.\n\nWhy B is incorrect. Claude sees the current instructions, not a history of edits, so it cannot report what changed or why.\n\nWhy C is incorrect. Freezing the instructions stops the owner from improving the workflow and does not explain the change already made.\n\nWhy D is correct. A dated record kept with the workflow answers what changed, when and why for anyone who uses or inherits it.",
      "sources": [
        "https://support.claude.com/en/articles/9519177-how-can-i-create-and-manage-projects",
        "https://www.anthropic.com/ai-fluency"
      ]
    },
    {
      "id": "timo-ccao-f-46",
      "scenario": "",
      "domain": 3,
      "stem": "An online fashion retailer's merchandiser is preparing a proposal for next season's denim range. It needs evidence of fit and size trends from public sources over the past two months, with citations the buying director can check. It also needs a working size-recommendation tool that store managers open from a link, type a customer's measurements into and get a suggested size, without downloading or installing anything. The retailer's Team plan, with web search enabled, includes every store manager. Which two capabilities together meet both needs? Select two. The two capabilities work together.",
      "options": [
        "Have Claude build a size chart as a document artifact and share its link with store managers in the organization.",
        "Upload last year's trend reports to Project knowledge, so that Claude bases the trend summary on documents the team approved.",
        "Have Claude build the size tool as an interactive artifact and share its link with store managers in the organization.",
        "Rely on Claude's own knowledge of fashion trends and ask it to list sources, so that the buying director can check each one.",
        "Use research so that Claude runs several linked web searches and returns a cited report on recent fit and sizing trends."
      ],
      "answer": [
        2,
        4
      ],
      "explanation": "Reasoning. The proposal has two separate needs. Recent public evidence with checkable citations calls for research, which runs multiple searches that build on each other and synthesizes the results with citations. A tool that people open from a link and use at once is an interactive artifact, which can be shared with colleagues inside a Team organization. Together they cover the evidence and the tool; neither covers both.\n\nWhy A is incorrect. A shared chart opens from a link with nothing to download, but managers would read a size off a table themselves; it does not take a customer's measurements and suggest a size.\n\nWhy B is incorrect. Last year's reports fall outside the two-month window the proposal requires.\n\nWhy C is correct. An interactive artifact runs from a shared link with nothing to download, which matches how managers will use the tool.\n\nWhy D is incorrect. Claude's trained knowledge may not cover the past two months, and sources listed without searching may not exist or may not say what is claimed, so the director could not rely on them.\n\nWhy E is correct. Research gathers current public sources over several searches and returns a cited report the director can check.",
      "sources": [
        "https://support.claude.com/en/articles/11088861-use-research-on-claude",
        "https://support.claude.com/en/articles/17153992-what-are-artifacts-and-how-do-i-use-them",
        "https://support.claude.com/en/articles/9547008-share-artifacts"
      ]
    },
    {
      "id": "timo-ccao-f-47",
      "scenario": "",
      "domain": 4,
      "stem": "An event venue drafts booking-confirmation emails with a Claude Skill that takes the original enquiry form and produces the email in the venue's standard layout. Over three months the coordinator found no layout or tone problems, but two emails gave the wrong room-hire total after a client changed guest numbers in the booking system, and one gave a date the client had moved. Contracts make the emailed total and date binding. The coordinator wants to stop reading every email in full. Which part of the workflow should keep a manual check?",
      "options": [
        "Keep reading every email in full, since an error anywhere in a binding confirmation justifies the same review for all of its content.",
        "Add a line to the Skill telling Claude to double-check totals and dates against the form, then drop the manual review entirely.",
        "Check the total and event date in a weekly sample of emails against the booking system, and stop reading the rest line by line.",
        "Check the total and event date in each email against the booking system before it goes out, and stop reading the rest line by line."
      ],
      "answer": 3,
      "explanation": "Reasoning. A repeatable workflow keeps human checks where errors occur and carry consequences. Three months of output show layout and tone are consistent, while the errors were in totals and dates after a client changed the booking, and those figures bind the venue. The Skill works from the enquiry form, which does not carry later changes. Checking only those fields against the booking system targets the known failure and lets the coordinator stop the full read.\n\nWhy A is incorrect. The record shows no layout or tone problems, so a full read spends review time where errors have not appeared.\n\nWhy B is incorrect. The form does not hold later booking changes, and Claude checking its own figures is not an independent check.\n\nWhy C is incorrect. A weekly sample checks the right fields, but contracts make the total and date in every email binding, so an error in an unsampled email still reaches a client.\n\nWhy D is correct. A field check against the booking system catches the errors seen so far and removes review effort where none has been needed.",
      "sources": [
        "https://support.claude.com/en/articles/12512176-what-are-skills",
        "https://www.anthropic.com/ai-fluency"
      ]
    },
    {
      "id": "timo-ccao-f-48",
      "scenario": "",
      "domain": 6,
      "stem": "An industrial manufacturer's compliance lead is assessing a proposal for Claude to translate chemical safety data sheets into four languages for overseas plants. Workers use the sheets for handling, first-aid and spill instructions. In a pilot of 20 sheets, a qualified translator found the translations fluent and accurate apart from two hazard statements whose warnings had been softened. Every proposal must be entered in the AI use-case register with a classification and its rationale. Which entry should the compliance lead record?",
      "options": [
        "Appropriate with safeguards: Claude translates each sheet, then reviews its own work against the source to flag softened hazard wording.",
        "Appropriate with safeguards: Claude drafts the translations, and a qualified translator checks every safety instruction against the source first.",
        "Appropriate with safeguards: Claude drafts the translations, and a qualified translator checks one sheet in five against the source before release.",
        "Appropriate: the pilot showed fluent, largely accurate output, so translated sheets can go to plants once a plant manager has read them."
      ],
      "answer": 1,
      "explanation": "Reasoning. Classification weighs the value of a use against the consequence of error and whether a safeguard can catch that error. The pilot shows Claude produces usable translations, and that its failures softened hazard warnings, the wording workers act on. Any safety instruction could carry the same kind of error, so a qualified translator comparing all safety text with the source before release targets that risk with a person able to detect it, which supports approval with that safeguard recorded as the condition.\n\nWhy A is incorrect. Claude reviewing its own translation is not independent and could miss the same softening it introduced.\n\nWhy B is correct. A qualified translator comparing every safety instruction with the source targets the softened warnings the pilot found, before the sheets reach workers.\n\nWhy C is incorrect. A one-in-five sample lets most sheets reach workers unchecked, when the pilot showed errors in the warnings workers act on.\n\nWhy D is incorrect. A plant manager reading the translation is not checking it against the source and may not notice softened meaning.",
      "sources": [
        "https://www.anthropic.com/legal/aup",
        "https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations"
      ]
    },
    {
      "id": "timo-ccao-f-49",
      "scenario": "",
      "domain": 6,
      "stem": "A motor insurer's claims team wants Claude to describe vehicle damage from the photos customers submit with claims, to speed up first assessments. In a sample of 50 photos, 9 show bystanders' faces and 31 show readable number plates. Company policy allows images to be shared with AI tools only after personal data the task does not need has been removed. The damage descriptions use neither faces nor plates. Which approach is consistent with policy?",
      "options": [
        "Upload the photos as they are, since Claude refuses to identify people in images and so the faces reveal nothing about anyone.",
        "Upload the photos in incognito chats, since those chats are not kept in history or memory once each assessment is done.",
        "Blur the faces and number plates in each photo before upload, and keep the unedited images in the claims system.",
        "Upload the photos as they are and instruct Claude to ignore any faces and number plates when it describes the vehicle damage."
      ],
      "answer": 2,
      "explanation": "Reasoning. Policy requires personal data the task does not need to be removed before images reach an AI tool. Faces and number plates identify people, and the damage description does not use them. Redacting them before upload means the shared images hold only what the task needs, while the originals stay in the claims system for any later investigation.\n\nWhy A is incorrect. Claude declining to name people does not remove faces or plates from the upload, and plates identify owners regardless.\n\nWhy B is incorrect. Incognito controls history and memory, not what is disclosed in the upload.\n\nWhy C is correct. Redaction before upload removes the unneeded personal data while keeping the damage visible for the description.\n\nWhy D is incorrect. An instruction changes what Claude writes, not what was shared; the personal data is still uploaded.",
      "sources": [
        "https://support.claude.com/en/articles/8241126-upload-files-to-claude",
        "https://platform.claude.com/docs/en/build-with-claude/vision"
      ]
    },
    {
      "id": "timo-ccao-f-50",
      "scenario": "",
      "domain": 4,
      "stem": "An airline's maintenance-planning lead has been asked for a hangar-capacity plan covering the next two years. The operations director's request is one line: 'Will we have enough hangar space?' The lead has fleet delivery schedules, current hangar bookings, and Claude with research and code-executed analysis. Fleet planning counts capacity in aircraft slots, while engineering counts it in maintenance hours. Which step should come first?",
      "options": [
        "Have Claude draft the full plan from the one-line request, then circulate it so that the teams can correct its assumptions.",
        "Agree with the director and both teams which capacity measure, aircraft types and decision dates the plan must answer.",
        "Upload the schedules and bookings and have Claude calculate capacity in aircraft slots, the measure fleet planning already uses.",
        "Run research on how other airlines plan hangar capacity, so that the plan starts from methods already tested in the industry."
      ],
      "answer": 1,
      "explanation": "Reasoning. A planning deliverable starts with requirements analysis. The request is one line, and the two teams measure capacity in different units, so research or calculation done now would rest on a guess about what 'enough' means. Confirming the measure, the scope and the decisions the plan supports gives later research and analysis a defined target. Research, code-executed analysis and synthesis then follow in order.\n\nWhy A is incorrect. Drafting first builds a full plan on guesses; correcting assumptions afterward costs more than agreeing them at the start.\n\nWhy B is correct. Agreeing the measure, scope and decisions first gives every later step a defined question to answer.\n\nWhy C is incorrect. Choosing one team's unit settles the disagreement by default and may answer a question the director did not ask.\n\nWhy D is incorrect. Research before the question is defined gathers methods that may not fit the measure the director needs.",
      "sources": [
        "https://support.claude.com/en/articles/11088861-use-research-on-claude",
        "https://support.claude.com/en/articles/12111783-create-and-edit-files-with-claude",
        "https://www.anthropic.com/ai-fluency"
      ]
    },
    {
      "id": "timo-ccao-f-51",
      "scenario": "",
      "domain": 2,
      "stem": "A food bank's volunteer coordinator asks Claude to turn six months of shift records into a summary for the board, attaching the spreadsheet and the board chair's email, which asks how volunteer coverage has changed and where it is getting thinner. Claude returns a shift-by-shift list of who covered each session, and every figure matches the spreadsheet. How should the coordinator classify the output?",
      "options": [
        "Treat it as needing revision, and ask Claude to total covered shifts per month and rank sessions by their fall in volunteers.",
        "Treat it as ready to use, since every figure matches the spreadsheet and board members can draw their own conclusions from the list.",
        "Treat it as needing human correction, and have the coordinator rebuild the trend analysis by hand from the spreadsheet.",
        "Treat it as ready once formatted, converting the list into a table with headings so that board members can scan it quickly."
      ],
      "answer": 0,
      "explanation": "Reasoning. An output can be accurate and still not fit its purpose. The chair asked how coverage has changed and where it is weakening, which calls for trends and comparison across the six months. A shift-by-shift list answers a different question, however correct its figures. The content is sound, so it needs revision toward the stated requirement rather than correction of errors.\n\nWhy A is correct. Revision redirects accurate content to the question the chair asked, which is the requirement the output missed.\n\nWhy B is incorrect. Accuracy is only one test; the board asked for trends and would have to do the analysis itself.\n\nWhy C is incorrect. Human correction is for content that is wrong; every figure here matches, and the missing trend view is something Claude can produce when the request is revised.\n\nWhy D is incorrect. A table changes the presentation but still lists shifts instead of showing change over time.",
      "sources": [
        "https://www.anthropic.com/ai-fluency",
        "https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations"
      ]
    },
    {
      "id": "timo-ccao-f-52",
      "scenario": "",
      "domain": 6,
      "stem": "A pharmaceutical company's AI policy states that customer information may be entered only into the company's Claude Enterprise organization, and every sales representative has a seat. An expense audit finds twelve representatives claiming personal Pro subscriptions, and their notes on doctor visits sit in those personal accounts. In interviews, all twelve say they believed any paid Claude account counted as company-approved. Which corrective action closes the gap?",
      "options": [
        "Rewrite the AI policy to name the approved organization more precisely, and have every employee sign the reissued version before using Claude.",
        "Have the twelve switch to incognito chats in their personal accounts, so that future visit notes are not kept in chat history.",
        "Train the sales team on which account is approved and why, and have the twelve move their notes into it and delete the personal copies.",
        "Suspend Claude for the whole sales team until a quarterly audit shows that no personal subscriptions are being claimed."
      ],
      "answer": 2,
      "explanation": "Reasoning. The policy already names the approved organization and every representative has a seat, so the rule and the tool both exist. The twelve misunderstood what approved meant, which is a training gap rather than a policy gap. Notes in personal accounts sit outside the agreement the company holds with Anthropic and outside its administrators' control. Closing the gap needs training on the rule and its reason, plus moving the existing notes and deleting the personal copies.\n\nWhy A is incorrect. Rewording a policy that is already clear treats a training gap as a policy gap and leaves the notes in personal accounts.\n\nWhy B is incorrect. Incognito still uses the personal account, which sits outside the company's agreement, and leaves the existing notes where they are.\n\nWhy C is correct. Training addresses the misunderstanding the interviews revealed, and moving the notes and deleting the personal copies brings the records under company control, though it cannot undo the earlier storage.\n\nWhy D is incorrect. Suspending the whole team penalizes those who complied and does not move the notes already in personal accounts.",
      "sources": [
        "https://support.claude.com/en/articles/9265372-who-owns-and-manages-the-data-of-my-team",
        "https://support.claude.com/en/articles/9267400-move-your-personal-claude-account-to-a-team-or-enterprise-organization"
      ]
    },
    {
      "id": "timo-ccao-f-53",
      "scenario": "",
      "domain": 1,
      "stem": "A mining company's safety officer has revised a site-induction brief with Claude fifteen times in one chat. Early on, the officer asked Claude to remove a section on visitor parking and to replace an outdated emergency assembly point; the last three versions bring back both. The latest versions also mix old and new wording for the hearing-protection rule. Memory and Search and reference chats are turned off for the company's accounts. The officer has the approved source documents and a written list of every decision made so far. Which next step should the officer take?",
      "options": [
        "Switch the chat to a more capable model and request the next revision, since a stronger model tracks long histories more reliably.",
        "Ask Claude in the same chat to list every change made since the first version, then correct the brief using that list.",
        "Continue in the same chat and restate the two removed items in capitals, so that Claude gives those decisions more weight next time.",
        "Start a new chat with one prompt that sets out the sources, agreed changes and structure, since the old versions stay in this chat."
      ],
      "answer": 3,
      "explanation": "Reasoning. After fifteen rounds the chat holds every superseded version beside the current one, and the replies show that history leaking back in: removed content returns and old wording blends with new. More instructions in the same chat add to that history. The officer already has the sources and the decision list, so one consolidated prompt in a new chat starts Claude from the agreed state without the superseded drafts, and the officer can check the result against the approved sources.\n\nWhy A is incorrect. A stronger model still reads the same conflicting history; the problem is the context, not capability.\n\nWhy B is incorrect. A list built by Claude from the same mixed history may repeat its confusion, and the officer already holds an accurate list.\n\nWhy C is incorrect. Emphasis adds another turn to a history that still contains the removed content.\n\nWhy D is correct. A new chat with one consolidated prompt leaves the superseded drafts behind and starts from the agreed state.",
      "sources": [
        "https://www.anthropic.com/research/effective-context-engineering-for-ai-agents",
        "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices"
      ]
    },
    {
      "id": "timo-ccao-f-54",
      "scenario": "",
      "domain": 5,
      "stem": "A media company's digital desk uses a Claude Project to draft article teasers in the house's neutral tone. Over six months editors added rules to the Project instructions, which now run to four pages. Since the social-media team's additions last month, which include guidance on 'high-energy openings that drive clicks', about a third of teasers read as promotional. Project knowledge, the attached Skill and the model are unchanged. Last week an editor added a line restating the neutral-tone rule, and the share of promotional teasers did not change. Which action restores the expected tone?",
      "options": [
        "Move the neutral-tone rule to the top of the instructions and put it in bold, so that Claude treats it as the highest priority.",
        "Review the instructions for rules that pull against the neutral tone, scope or remove them, and test on recent teasers.",
        "Replace the four pages with a new one-paragraph instruction set, discarding the rules editors have added over six months.",
        "Switch the Project to a more capable model at higher effort, since a stronger model follows long instruction sets more reliably."
      ],
      "answer": 1,
      "explanation": "Reasoning. The tone shifted after a specific set of additions while the knowledge, Skill and model stayed the same, which makes the instructions the strongest starting point. A rule asking for openings that drive clicks pulls against a neutral house tone, and Claude follows both in part. Restating the neutral rule did not help because the competing rule is still in force. Finding and resolving the conflict, for example by limiting that rule to social posts, targets the likely cause, and testing on recent teasers shows whether the tone is restored.\n\nWhy A is incorrect. Emphasis is another form of the restatement that already failed, and the conflicting rule stays in force.\n\nWhy B is correct. Resolving the conflicting rule targets the layer that changed, and testing on recent teasers shows whether the fix works.\n\nWhy C is incorrect. Discarding six months of rules removes the cause along with many rules that work, which editors would then have to rebuild.\n\nWhy D is incorrect. The model is unchanged and drafts were fine before the additions, so capability is not what changed.",
      "sources": [
        "https://support.claude.com/en/articles/9519177-how-can-i-create-and-manage-projects",
        "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices"
      ]
    },
    {
      "id": "timo-ccao-f-55",
      "scenario": "",
      "domain": 2,
      "stem": "A retailer's sales-operations analyst asks Claude to draft the quarterly sales report from three uploaded files: a sales export, regional notes and the company's six-section discount policy. The request told Claude to leave out two small product lines. Before the report goes to executives, a reviewer checks it against the three files and logs five findings. Which two findings show the report must be corrected before it is sent? Select two. Each finding is enough on its own.",
      "options": [
        "The report's revenue after returns is $0.3M below the export's gross total, and the export lists $0.3M of returns.",
        "The summary gives total revenue as $4.2M, while the revenue table later in the same report gives $4.6M.",
        "The report quotes one sentence from the regional notes, and the reviewer finds that sentence on page 2 of the notes.",
        "The report leaves out the two small product lines, so their revenue does not appear in any of its tables.",
        "A citation in the report points to section 7.3 of the discount policy as the basis for a regional promotion."
      ],
      "answer": [
        1,
        4
      ],
      "explanation": "Reasoning. A reference to a section that cannot exist in a six-section policy is a fabricated citation, and two different revenue totals in one report mean at least one figure is wrong. Either finding alone shows the draft contains unsupported or inconsistent content that would mislead executives, so each requires correction before the report is used.\n\nWhy A is incorrect. The gap equals the returns the export lists, so the report's figure after returns is consistent with the source.\n\nWhy B is correct. Two conflicting totals in one report mean at least one is wrong, and executives cannot tell which.\n\nWhy C is incorrect. The quoted sentence was found in the source, so this finding confirms the quotation rather than revealing a problem.\n\nWhy D is incorrect. Leaving out the two product lines follows the request, so it is correct behavior rather than an error.\n\nWhy E is correct. The policy has only six sections, so a citation to section 7.3 is invented and the claim it supports is unsupported.",
      "sources": [
        "https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations",
        "https://academy.claude.com/courses/ai-fluency-framework-foundations"
      ]
    },
    {
      "id": "timo-ccao-f-56",
      "scenario": "",
      "domain": 2,
      "stem": "A consumer lender uses Claude to draft a risk summary for each loan application, and some summaries recommend rejection. Lending policy says only a licensed lending officer may decide an application, and each decision must rest on the lender's approved credit criteria. In a two-week trial where officers signed off Claude's recommendations, officers changed 3 of 120 and the median review took 40 seconds. Which handoff design meets the policy?",
      "options": [
        "Have the officer work through each loan file against the credit criteria and record a reason, treating Claude's summary as one input.",
        "Send each summary to an officer as a proposed decision that takes effect unless the officer objects within one business day.",
        "Have an officer check the risks Claude flagged against the credit criteria and skip the rest of the file, since flagged risks drive most rejections.",
        "Have a second officer check each of Claude's summaries for errors before filing, so that two people review each recommendation."
      ],
      "answer": 0,
      "explanation": "Reasoning. Officers changed only 3 of 120 recommendations and took a median of 40 seconds, which suggests they were confirming Claude's recommendation rather than assessing each application. The policy places the decision and its basis with the officer, which requires the officer to judge the application against the credit criteria, using the summary as an aid rather than as the decision to be ratified.\n\nWhy A is correct. Working through the file against the criteria and recording a reason makes the decision the officer's, with Claude's summary as supporting material rather than the decision to be ratified.\n\nWhy B is incorrect. A decision that takes effect unless someone objects makes Claude's recommendation the default outcome and does not require the officer to assess the application against the credit criteria.\n\nWhy C is incorrect. Checking just the flagged risks lets Claude decide what the officer looks at, so any risk Claude missed never reaches the decision.\n\nWhy D is incorrect. A second reviewer checks the summary's accuracy, yet the outcome is still Claude's recommendation rather than an officer's judgment against the criteria.",
      "sources": [
        "https://academy.claude.com/courses/ai-fluency-framework-foundations",
        "https://www.anthropic.com/legal/aup"
      ]
    },
    {
      "id": "timo-ccao-f-57",
      "scenario": "",
      "domain": 6,
      "stem": "A government agency's public chatbot, built on Claude, answers citizens' questions about parking permits. Its welcome message reads 'Hi, I'm Sam from the Permits Team'. A review of 200 transcripts shows 23 citizens asking to be passed to 'the officer' or thanking 'Sam' as a colleague, and accurate answers in 196. The agency's AI policy adopts the Anthropic Usage Policy. Which corrective action closes the gap?",
      "options": [
        "Add a line to the agency's privacy notice explaining that some answers about permits are produced with the help of AI tools.",
        "Retrain the staff who maintain the chatbot on the AI policy, since a team member wrote the persona without checking it.",
        "Change the greeting and interface to state at the start of each session that an AI assistant is replying, with a route to staff.",
        "Have the chatbot confirm that it is an AI only when a citizen asks directly, so that conversations stay natural for everyone else."
      ],
      "answer": 2,
      "explanation": "Reasoning. The Usage Policy requires consumer-facing chatbots to tell users they are interacting with AI rather than a human, at least at the start of each session or in the product interface. A human name and team title in the greeting leads citizens to believe a person is answering, which the transcripts show. Accurate answers do not cure this. Stating it at the start of each session, in the chatbot itself, closes the gap where citizens meet it.\n\nWhy A is incorrect. A privacy notice is not where citizens meet the chatbot and does not meet the session-start or interface requirement.\n\nWhy B is incorrect. Training may prevent a future lapse, but the misleading persona stays live until the chatbot itself is changed.\n\nWhy C is correct. Disclosure at the start of each session in the interface meets the Usage Policy requirement and corrects the impression the transcripts show.\n\nWhy D is incorrect. The Usage Policy calls for disclosure at the start of each session or in the interface, so disclosing only on request misses that requirement and leaves citizens who do not ask whether it is an AI, including those treating 'Sam' as a staff member, without notice.",
      "sources": [
        "https://www.anthropic.com/legal/aup"
      ]
    },
    {
      "id": "timo-ccao-f-58",
      "scenario": "",
      "domain": 4,
      "stem": "The editor-in-chief of a regional newspaper asks the digital editor whether Claude can 'fact-check every story automatically' so that the paper can cut its two-person checking desk. In a one-month trial, Claude with web search flagged most unsupported claims in draft stories and linked sources for each, but it passed two misquoted figures taken from council minutes that are not published online. Which explanation should the digital editor give?",
      "options": [
        "Explain that Claude can check every story reliably if editors first have it confirm each of its own verdicts before publication.",
        "Explain that Claude can quickly flag doubtful claims and link public sources, while checkers verify what it cannot reach and decide.",
        "Explain that Claude can check stories drawn from public sources, while checkers inspect the claims Claude flags and treat the rest as cleared.",
        "Explain that Claude can check every story on its own once web search is turned on, since it flagged most unsupported claims in the trial."
      ],
      "answer": 1,
      "explanation": "Reasoning. Capability communication states what the tool does well, where it falls short and what people still own. The trial shows Claude with web search flagged most unsupported claims and linked sources for checkers to follow. It also shows the limits: web search cannot reach council minutes that are not published online, and Claude passed two errors. Describing both, with the desk keeping final verification, sets a realistic expectation.\n\nWhy A is incorrect. Claude confirming its own verdicts is not independent checking and still cannot reach offline sources.\n\nWhy B is correct. This states the help the trial showed, the limit it exposed and the oversight that stays with people.\n\nWhy C is incorrect. Treating unflagged claims as cleared assumes Claude catches every unsupported claim, but the trial showed it flagged most, not all. Stories can also rest partly on records that are not online, such as the council minutes, which web search cannot reach.\n\nWhy D is incorrect. This overstates capability; the trial showed misses on material that web search cannot reach.",
      "sources": [
        "https://support.claude.com/en/articles/10684626-enable-and-use-web-search",
        "https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations"
      ]
    },
    {
      "id": "timo-ccao-f-59",
      "scenario": "",
      "domain": 2,
      "stem": "A grocery chain's pricing team sends store managers a weekly markdown list of about 400 items, each reduced by a percentage that depends on days to expiry. Last week the team pasted the item list into a chat and asked Claude to calculate the discounted prices inline in its reply; spot checks of the listed prices found 11 items off by a few cents. Managers load the list into shelf-label printers from a spreadsheet. Which output should the team request instead?",
      "options": [
        "Upload the item list as a file and have Claude run a script that returns the new prices in a spreadsheet.",
        "Request the inline list again with every price shown to two decimal places, ready to paste into a spreadsheet.",
        "Ask Claude to recheck the inline list item by item and correct any wrong price before it goes to stores.",
        "Have Claude present the list as a formatted document artifact that managers can read clearly on screen."
      ],
      "answer": 0,
      "explanation": "Reasoning. Prices that must be exact are better computed than written out. A script applies the percentage to every row the same way, and Claude can return the result as a spreadsheet, the format the label printers load. Calculating the prices inline in a reply is what produced the cent-level errors, and a spot check of the script's output confirms the reduction was applied as intended.\n\nWhy A is correct. A script applies the reduction to every price the same way and returns a file in the format the printers load.\n\nWhy B is incorrect. Showing each price to two decimal places and pasting the list into a spreadsheet changes the layout, not the inline arithmetic that produced the wrong prices.\n\nWhy C is incorrect. Claude rechecking its own inline arithmetic repeats the method that made the errors.\n\nWhy D is incorrect. A document artifact is for reading on screen; the printers need a spreadsheet, and presentation does not make the prices exact.",
      "sources": [
        "https://support.claude.com/en/articles/12111783-create-and-edit-files-with-claude",
        "https://support.claude.com/en/articles/10366421-how-does-claude-handle-mathematical-equations-and-calculations"
      ]
    },
    {
      "id": "timo-ccao-f-60",
      "scenario": "",
      "domain": 5,
      "stem": "A management consultancy's team has a Claude Project for one client. Usage notes show staff paste the client's 300-term glossary and a page of formatting rules into nearly every new chat, and replies follow the rules only when they are pasted. The same staff also work for four other clients whose terminology conflicts with this client's, and memory is turned off for the consultancy's accounts. Which change removes the pasting without affecting the other clients' work?",
      "options": [
        "Set up the glossary and rules once in a single long chat, and continue all later work for this client in that one chat.",
        "Upload the glossary to the Project's knowledge and write the formatting rules into that Project's instructions.",
        "Save the glossary and rules in a shared template file that staff paste into each new chat, so that everyone uses one version.",
        "Put the glossary and formatting rules in each consultant's account-wide instructions, so that they apply in every chat."
      ],
      "answer": 1,
      "explanation": "Reasoning. A Project scopes reference material and standing rules to one work stream. The glossary is material Claude consults, so it belongs in Project knowledge; the formatting rules are behavior Claude should follow every time, so they belong in Project instructions. Both then apply in every chat in this client's Project and are not added to chats outside it.\n\nWhy A is incorrect. One chat avoids repeat setup for one person, but colleagues starting new chats do not get the glossary and rules.\n\nWhy B is correct. Project knowledge holds the glossary as reference and Project instructions hold the rules, both limited to this client's Project.\n\nWhy C is incorrect. A shared template keeps one version but leaves the manual pasting in place.\n\nWhy D is incorrect. Account-wide instructions apply in every chat, so this client's terminology would leak into work for the four other clients.",
      "sources": [
        "https://support.claude.com/en/articles/9519177-how-can-i-create-and-manage-projects",
        "https://support.claude.com/en/articles/10185728-understanding-claude-s-personalization-features"
      ]
    },
    {
      "id": "timo-ccao-f-61",
      "scenario": "",
      "domain": 3,
      "stem": "A restaurant group's kitchen managers produce a printed allergen poster each time a menu changes, about twice a month across eight sites. Each manager pastes the new menu into a chat and describes the layout from memory, and posters now differ between sites in column order, icon use and font size. The design lead has an approved layout and allergen-icon set. Last month a shared Project that described the layout in its instructions still produced posters with differing columns. Which capability should the group set up?",
      "options": [
        "Ask Claude for each poster as an artifact, and have managers adjust the layout by eye against a printed example before printing.",
        "Turn on memory for every manager, so that Claude learns the poster layout from earlier chats and reuses it for new menus.",
        "Upload the approved poster as a picture in each manager's chats, so that Claude can copy its look when building new posters.",
        "Build a Skill holding the approved layout, icon set and allergen rules, and make it available to every kitchen manager."
      ],
      "answer": 3,
      "explanation": "Reasoning. A Skill packages instructions, scripts and resources such as templates and icons that Claude loads when the task comes up, so every manager starts from the same materials and procedure. Producing a standard document from changing content is that pattern. A layout described in Project instructions left room for interpretation, as last month showed. A Skill holding the actual layout and icon files gives every site the same starting materials, and a test on a few menus checks the posters against the approved layout.\n\nWhy A is incorrect. Adjusting each poster by eye relies on each manager's judgment, which brings back the same kind of variation between sites instead of standardizing the layout.\n\nWhy B is incorrect. Memory is per user and built from each manager's own chats, so it would preserve the differences between sites.\n\nWhy C is incorrect. A picture of the poster is a reference to imitate, not a fixed template, so results would still vary between chats.\n\nWhy D is correct. A Skill carries the real template, icons and procedure, so every manager's poster starts from the same materials, and a test run confirms the layout.",
      "sources": [
        "https://support.claude.com/en/articles/12512176-what-are-skills",
        "https://support.claude.com/en/articles/9519177-how-can-i-create-and-manage-projects"
      ]
    },
    {
      "id": "timo-ccao-f-62",
      "scenario": "",
      "domain": 2,
      "stem": "A school district's special-education coordinator has Claude draft a summary of a student's education planning meeting from the coordinator's notes, the sign-in sheet and the calendar invitation. The summary will go to the parents and into the student's record. It lists attendees, agreed support services and weekly hours, the next review date, the coordinator's phone number and the family's appeal rights. The coordinator found that the attendees match the sign-in sheet and that every date and phone number appears in one of the files. Which two parts still need independent verification before sending? Select two. Each part is judged on its own.",
      "options": [
        "The agreed support services and weekly hours, since they set out what the district has committed to provide.",
        "The next review date, since parents will plan around it and a wrong date could lead to a missed meeting.",
        "The attendee list, since a missing name could suggest that a staff member did not take part in the planning meeting.",
        "The appeal-rights paragraph, since it states the family's legal entitlements to challenge the plan.",
        "The coordinator's phone number, since it is how the parents will raise any question about the plan."
      ],
      "answer": [
        0,
        3
      ],
      "explanation": "Reasoning. Verification depth follows the consequence of an error and whether a check has already covered the content. The summary goes to parents and enters the student's record. The coordinator's comparison covered the attendees, every date and the phone number, but not the services and hours. Those are the district's commitments, so they must be checked against the coordinator's notes or confirmed with the meeting participants. The appeal-rights paragraph states legal entitlements, and none of the supplied files is an authority on them, so it must be checked against the rules that apply locally.\n\nWhy A is correct. The services and hours are commitments that will enter the student's record, and the coordinator's comparison of attendees, dates and phone numbers did not cover them; only a check against the notes or with the meeting participants confirms what was agreed.\n\nWhy B is incorrect. The coordinator found every date in the summary in one of the files, so the review date needs no further verification.\n\nWhy C is incorrect. The coordinator found that the attendees match the sign-in sheet, so the list needs no further verification.\n\nWhy D is correct. It states the family's legal entitlements, which none of the supplied sources can confirm, so the paragraph must be checked against the rules that apply.\n\nWhy E is incorrect. A wrong number would matter, but the coordinator found every phone number in the summary in one of the files, so it is already confirmed.",
      "sources": [
        "https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations",
        "https://www.anthropic.com/ai-fluency"
      ]
    },
    {
      "id": "timo-ccao-f-63",
      "scenario": "",
      "domain": 1,
      "stem": "An HR team's Claude assistant answers staff questions from the company policy manual held in a Project. Its instructions say: \"Answer staff questions helpfully and cite the manual.\" A log review shows covered questions get answers citing the correct section, but questions on topics the manual omits, such as pet bereavement leave, get confident answers with no citation. Policy requires every answer to rest on the manual. Which change and which check should the team make? Select two. The two work together: one change and the check that confirms it.",
      "options": [
        "Ask the assistant to rate its confidence after each answer and hide answers rated below medium, so that weak answers are filtered.",
        "Enable web search for questions the manual does not cover, so that staff still receive an answer that comes with a source.",
        "Add an instruction that when the manual does not address a question, the assistant says so and refers the person to HR.",
        "Rerun the questions from the log review that the manual covers, and confirm that each answer still cites the correct section.",
        "Run a test set of questions the manual is known not to cover, and confirm each reply declines and refers the question onward."
      ],
      "answer": [
        2,
        4
      ],
      "explanation": "Reasoning. The instruction asks for a helpful answer every time and never says what to do when the manual is silent, so Claude fills the gap. The specification needs an explicit rule for the uncovered case, and the fix needs a test built from exactly those uncovered questions, because the covered questions already pass and cannot show whether the new rule works.\n\nWhy A is incorrect. Claude's own confidence rating is not independent checking and does not tell staff that the manual has no answer.\n\nWhy B is incorrect. Web search is the near miss: it supplies a source, but policy requires answers to rest on the manual, not on outside pages.\n\nWhy C is correct. An explicit rule for questions the manual does not cover closes the gap that let Claude invent answers.\n\nWhy D is incorrect. Covered questions already pass, so rerunning them guards against side effects but does not test the uncovered case the change targets.\n\nWhy E is correct. A test set of uncovered questions checks the exact failure the change targets, and confirms the assistant now declines and refers.",
      "sources": [
        "https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations",
        "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices"
      ]
    },
    {
      "id": "timo-ccao-f-64",
      "scenario": "",
      "domain": 3,
      "stem": "A law firm's legal-operations team used one Claude model tier for a complex contract review last quarter, and partners rated the output highly. The team must now choose a standard tier for this work. Since then, new models have been released, and this quarter's contracts include cross-border clauses the earlier sample did not contain. Finance has asked the team to justify the choice against cheaper options. Which approach should the team use to choose?",
      "options": [
        "Keep last quarter's tier as the standard, since partners rated its output highly on the same kind of contract review.",
        "Test the available tiers on a set of this quarter's agreements that includes cross-border ones, and compare quality, speed and cost.",
        "Choose the lowest-cost tier on the current price list and rely on partner review of every contract to catch any gaps.",
        "Adopt the tier the firm's largest practice group uses for its own cross-border work, keeping support, training and billing consistent."
      ],
      "answer": 1,
      "explanation": "Reasoning. Last quarter's result is evidence about an older set of models on different contracts. Both the options and the work have changed, so the only basis that answers Finance's question is a test of the currently available tiers on representative current contracts, comparing quality against speed and cost. That test can show whether a faster, lower-cost tier is good enough or whether the cross-border clauses need a more capable one.\n\nWhy A is incorrect. Last quarter's success is the near miss: it is real evidence, but it was gathered on older models and contracts without the cross-border clauses.\n\nWhy B is correct. Testing current tiers on current contracts measures quality, speed and cost on the work the standard must cover.\n\nWhy C is incorrect. Choosing on price alone skips the quality question and shifts the cost of errors onto partner review time.\n\nWhy D is incorrect. Another group's choice reflects its own tasks rather than this team's current contracts, and it gives Finance no comparison against cheaper options, so consistency is not evidence of fit.",
      "sources": [
        "https://platform.claude.com/docs/en/about-claude/models/choosing-a-model",
        "https://platform.claude.com/docs/en/build-with-claude/effort"
      ]
    },
    {
      "id": "timo-ccao-f-65",
      "scenario": "",
      "domain": 2,
      "stem": "A children's clothing retailer's e-commerce writer asks Claude to turn the brand's size table into size-guide copy for product pages. The table has seven age bands, each with height and chest measurements in centimeters. Claude's copy reads well. Checking it against the table, the writer has confirmed the inch conversions for the first three bands and found that the 9 to 10 years band is absent; the rest of the copy is unchecked. The copy will appear on every product page. How should the writer treat the copy?",
      "options": [
        "Add the 9 to 10 years band from the table to the copy, convert it to inches like the other bands, and then publish.",
        "Compare every band and measurement in the table with the copy, correct each gap or difference found, and then publish.",
        "Publish the copy as written, since the conversions checked so far are correct and shoppers between bands can size up.",
        "Discard the copy and write the guide by hand, since a missing band shows that none of the conversions can be relied on."
      ],
      "answer": 1,
      "explanation": "Reasoning. Completeness and accuracy are judged against the source. The table is the requirement; the copy already omits one of its seven bands, and only three bands have been checked, so the rest could hold further gaps or conversion errors. Comparing the whole table with the copy repairs the known gap, finds any others and keeps the correct work before copy that appears on every product page goes live.\n\nWhy A is incorrect. Adding the missing band repairs the gap already found, but the bands beyond the first three are unchecked and could hold further omissions or conversion errors.\n\nWhy B is correct. A full comparison with the table repairs the known gap and confirms that no other band is missing or wrong before publication.\n\nWhy C is incorrect. Only three bands have been checked and shoppers in the missing range get no guidance, so the copy is not fit for publication.\n\nWhy D is incorrect. The checked conversions are correct, so rewriting by hand discards sound work when a comparison against the table would find and fix the problems.",
      "sources": [
        "https://www.anthropic.com/ai-fluency",
        "https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations"
      ]
    },
    {
      "id": "timo-ccao-f-66",
      "scenario": "",
      "domain": 2,
      "stem": "A retail chain's finance analyst uploads a spreadsheet of daily sales and asks Claude to compare the March and April totals. Claude reports a 17.6% increase, and the executive summary it drafts in the same chat repeats 17.6%. The figure will go into a report for the leadership team. When the analyst asked Claude to double-check its work, it confirmed the same figure. Which check should the analyst rely on before using the figure?",
      "options": [
        "Recalculate the change from the March and April totals in the source spreadsheet with a formula.",
        "Confirm that the executive summary Claude drafted reports the same 17.6% figure as the comparison it produced.",
        "Check that a 17.6% rise is in line with the growth the chain saw in March and April of last year.",
        "Ask Claude in a new chat to calculate the increase again from the file, and compare the two results."
      ],
      "answer": 0,
      "explanation": "Reasoning. Every check so far reuses Claude's own output, so agreement between them shows consistency, not correctness. A figure going to leadership needs a check that exposes its basis: recomputing the change from the source totals with a visible spreadsheet formula either matches the reported figure or reveals the error.\n\nWhy A is correct. Recomputing from the source totals with a visible formula checks the exact figure that will be reported against the source data.\n\nWhy B is incorrect. The summary was written from the same answer in the same chat, so matching it confirms only that Claude repeated itself.\n\nWhy C is incorrect. Last year's growth tests whether the figure is plausible, not whether it is correct; a wrong figure can still look reasonable.\n\nWhy D is incorrect. Comparing two final answers can catch some slips, but it shows neither the source totals nor the formula, so it is weaker than inspecting the calculation directly.",
      "sources": [
        "https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations",
        "https://support.claude.com/en/articles/12111783-create-and-edit-files-with-claude"
      ]
    },
    {
      "id": "timo-ccao-f-67",
      "scenario": "",
      "domain": 2,
      "stem": "A regional tourism board's marketing manager has a long Claude analysis of last summer's campaign in a chat, covering spend, visits and bookings by channel and month. The board meets next week in a room without internet access, and members work through papers in their presentation software, reordering pages and adding notes during the discussion. The board's media agency wants the same figures in its planning model, which imports only comma-separated files with one record per line. Which two outputs should the manager request? Select two. The two outputs are used independently.",
      "options": [
        "An Excel workbook with a formatted summary table of the figures on each tab, prepared for the agency.",
        "A PDF report with a table and a chart for each finding, for the board to open on the meeting-room laptop.",
        "An interactive dashboard artifact shared with board members by link, so that they can explore the figures in the meeting.",
        "A slide deck file with one finding and its supporting chart on each slide, prepared for the board's meeting next week.",
        "A CSV file with one row per channel-month pair and one column for each measure, prepared for the agency."
      ],
      "answer": [
        3,
        4
      ],
      "explanation": "Reasoning. Each recipient's tools set the format. The board works offline in presentation software and reorders and annotates pages, which an editable slide file supports. The agency's model imports one record per line, which a CSV supplies without re-keying. The analysis is the same; the output form changes for each use.\n\nWhy A is incorrect. The agency's model imports only comma-separated files with one record per line, and a workbook of formatted summary tables is neither, so the figures would need rebuilding before import.\n\nWhy B is incorrect. A PDF does not give the board a native slide deck for its presentation-software workflow; a slide file avoids an extra import or conversion step.\n\nWhy C is incorrect. A shared artifact opens through a link to Claude, which a meeting room without internet access cannot reach.\n\nWhy D is correct. An editable slide file opens offline in presentation software, where members can reorder slides and add notes.\n\nWhy E is correct. A CSV is the structured format the agency's model imports, with no re-keying of figures.",
      "sources": [
        "https://support.claude.com/en/articles/12111783-create-and-edit-files-with-claude",
        "https://support.claude.com/en/articles/17153992-what-are-artifacts-and-how-do-i-use-them"
      ]
    },
    {
      "id": "timo-ccao-f-68",
      "scenario": "",
      "domain": 1,
      "stem": "A hospital IT team built a prototype Claude assistant that reads staff service requests and routes each one to a department. Its routing prompt says: \"Choose the department responsible for this request.\" In testing, 40 of 40 single-department requests were routed correctly, but 11 of 12 requests needing two departments, such as a new starter needing a laptop and building access, reached only one. Rerunning the failed requests on a more capable model gave the same result. Which change should the team make before launch?",
      "options": [
        "Extend the pilot to six more wards for another month, so that a larger sample shows which request types fail most often.",
        "Rewrite the prompt to return every department a request needs, then rerun the twelve combined cases and the single-team set.",
        "Show the chosen department in each status message, so that staff can reroute any request that reached the wrong team.",
        "Add examples of two-department requests to the prompt, keeping its instruction to choose the department responsible."
      ],
      "answer": 1,
      "explanation": "Reasoning. The prompt asks for one department, so Claude returned only one for 11 of the 12 test requests that needed two. The stronger model failed the same way, which points to the instruction rather than model capability as the gap to fix first. Rewriting the instruction to return every required department addresses that gap, and rerunning the failed cases together with the single-department set shows whether the fix works without breaking what already works.\n\nWhy A is incorrect. More pilot data repeats a failure the test already isolated; the likely cause is visible in the prompt.\n\nWhy B is correct. Allowing every required department removes the one-department constraint that produced the failures, and the rerun confirms both request types.\n\nWhy C is incorrect. Showing the chosen department makes staff catch the error after it happens rather than preventing it, and it adds manual rerouting for every misrouted combined request.\n\nWhy D is incorrect. Examples of combined requests conflict with an instruction that still asks for one department, so the prompt keeps pulling Claude toward a single answer.",
      "sources": [
        "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices",
        "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/overview"
      ]
    },
    {
      "id": "timo-ccao-f-69",
      "scenario": "",
      "domain": 2,
      "stem": "A university admissions office used Claude to explain the conditions attached to conditional offers. The draft is accurate and runs to four pages, covering every condition type, deadlines, appeals and worked examples. Offer updates reach applicants by text message and in the applicant app, and the office's analytics show that 85% are opened on phones. Each applicant has one or two conditions. Which output should the office send to each applicant?",
      "options": [
        "The four-page explanation as a PDF attachment, since it covers every case and applicants can zoom in on their phones.",
        "The explanation cut to two pages by Claude, so that it loads faster and applicants have less text to scroll through on a phone.",
        "A formatted document artifact shared by link, so that applicants can read the full explanation in a phone browser.",
        "A short message giving that applicant's conditions and deadline, since that is what each reader needs, linking to the full text."
      ],
      "answer": 3,
      "explanation": "Reasoning. The channel and the reader's need set the format. Applicants read on phones through text messages and an app, and each needs only one or two conditions. A short inline message with their own conditions and deadline fits that channel, and the link keeps the full explanation available for anyone who needs the detail.\n\nWhy A is incorrect. A four-page PDF on a phone buries one or two relevant conditions in material that does not apply.\n\nWhy B is incorrect. Two pages are still long for a phone and still general rather than specific to the applicant.\n\nWhy C is incorrect. An artifact changes where the document opens but not its length or its general content.\n\nWhy D is correct. A short message fits the phone channel and carries only what each applicant needs, with the full detail one tap away.",
      "sources": [
        "https://support.claude.com/en/articles/17153992-what-are-artifacts-and-how-do-i-use-them",
        "https://www.anthropic.com/ai-fluency"
      ]
    },
    {
      "id": "timo-ccao-f-70",
      "scenario": "",
      "domain": 2,
      "stem": "A travel agency's content team asks Claude to draft destination guides for three countries. Each guide states the entry-visa rules for UK passport holders, including whether a visa is needed and the maximum stay. Web search was off for the chat, and the guides list no sources. Last year a published guide repeated a rule that a country had changed four months earlier, and customers were refused boarding. Which check should happen before these guides are published?",
      "options": [
        "Confirm each rule on the destination government's official entry-requirements page and record the date it was checked.",
        "Compare the rules with the agency's earlier guides for the same countries, and update any rule that differs between them.",
        "Ask Claude to cite a source for each visa rule, and publish the rules that come back with a citation attached.",
        "Regenerate the guides with web search on, and publish the rules if the new answers match the first drafts."
      ],
      "answer": 0,
      "explanation": "Reasoning. Entry rules change, and Claude's training data has a cutoff, so a rule stated without search may be out of date. A citation, or agreement between two Claude answers, does not show that a rule is current. The authoritative source is the destination government's own page; checking each rule there and recording the date shows when it was last confirmed.\n\nWhy A is correct. The issuing government's page is the authoritative, current source, and the date records when the rule was confirmed.\n\nWhy B is incorrect. The agency's earlier guides are the kind of source that has already proved out of date.\n\nWhy C is incorrect. Citations produced without search may be invented or point to outdated pages, so a citation is not confirmation.\n\nWhy D is incorrect. Web search can surface current information, but agreement between two drafts is not independent confirmation.",
      "sources": [
        "https://support.claude.com/en/articles/8114494-how-up-to-date-is-claude-s-training-data",
        "https://support.claude.com/en/articles/10684626-enable-and-use-web-search",
        "https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations"
      ]
    }
  ]
};
