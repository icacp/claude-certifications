// Claude Certified Associate – Foundations · Community mix 2
// Source: Zero to Hero, AI Certificates, Practica, CertSafari, Claude Mock Exams, Cred Farmer, Preporato, Your AI Department, https://github.com/codedevloper/claude-certification-zero-to-hero (unofficial practice material)
window.EXAM_DATA = {
  "id": "associate-foundations/community-mix-2",
  "name": "Community mix 2",
  "kind": "mock",
  "title": "Claude Certified Associate – Foundations",
  "subtitle": "Community mix 2 · 70 questions",
  "timeLimitSec": 7200,
  "passScaled": 720,
  "note": "Unofficial CCAO-F practice by Zero to Hero, AI Certificates, Practica, CertSafari, Claude Mock Exams, Cred Farmer, Preporato, Your AI Department: 70 questions in 120 minutes, like the real exam, weighted by the exam guide's domains. 13 are multiple response: the question says how many answers to select, and it scores only when every pick is right.",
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
    "name": "Zero to Hero, AI Certificates, Practica, CertSafari, Claude Mock Exams, Cred Farmer, Preporato, Your AI Department",
    "url": "https://github.com/codedevloper/claude-certification-zero-to-hero"
  },
  "questions": [
    {
      "id": "associate-foundations-community-mix-2-1",
      "scenario": "",
      "domain": 6,
      "stem": "A procurement compliance officer at a food manufacturer is filing the classification 'appropriate with safeguards' for Claude drafting supplier scorecards from delivery and quality data. Buyers edit and send each scorecard. There are four drafts of the written rationale. Next year an auditor must be able to see why the use got this classification and whether it still holds after any change. Which draft should the officer file?",
      "options": [
        "The draft that states the task, the data used, what Claude may not do, who approves the scorecards, and what reopens review.",
        "The draft that names the task, the data used and the approving buyer, and attaches the pilot results and the buyers' vote.",
        "The draft that reports the pilot: forty scorecards drafted, the share that buyers sent with few edits, and the hours saved each month.",
        "The draft that quotes Anthropic's published safety commitments and the plan's data protections, with a link to each source page."
      ],
      "answer": 0,
      "explanation": "A rationale ties the class to limits and triggers.\n\nThe auditor needs two things: why the use was classed appropriate with safeguards, and whether that still holds. Only a record of the task, the data, the limits on Claude, the person who approves and the change that reopens the review answers both. Pilot results, vendor commitments and votes show benefit or general safety, not the conditions the approval depends on. In short, a documented rationale names the safeguards and what would undo the classification.\n\nA. Correct. It ties the classification to the task, data, limits and approver, and says what would reopen it, so a later reader can test it.\n\nB. It names the task and approver but leaves out what Claude may not do and what would reopen the review, so the auditor cannot tell if it still holds.\n\nC. Pilot numbers show the drafts are useful. They do not say what limits the approval depends on or what change would call for a new review.\n\nD. General safety commitments apply to every customer. They do not assess this use or record the safeguards this classification relies on.",
      "sources": [
        "guide:ccao-f"
      ]
    },
    {
      "id": "associate-foundations-community-mix-2-2",
      "scenario": "",
      "domain": 3,
      "stem": "Which task calls for code-executed analysis of an uploaded file rather than a plain chat answer?",
      "options": [
        "Working out exact totals and averages from a spreadsheet export with thousands of rows",
        "Drafting a newsletter that goes out to the engineering team each month",
        "Summarizing a recorded architecture review call for the people who missed it",
        "Writing a job post for a senior developer role from the hiring manager's notes"
      ],
      "answer": 0,
      "explanation": "Exact computation over a large file is where code-executed analysis earns its place: Claude runs the calculation on the data instead of estimating in its reply. The other three are drafting and summarizing tasks, which a plain chat handles well; what matters is whether the answer has to be computed from data.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-2-3",
      "scenario": "",
      "domain": 5,
      "stem": "An HR shared-services Project answers leave questions for offices in four countries. Its instructions were written by the Dutch office and say 'apply Dutch leave rules'. Leave rules for all four countries are in the Project files. Staff sometimes say which country or office they work in and sometimes do not, and those who do not get confident Dutch answers. Most staff read the answers on their phones between shifts. What should the Project owner do?",
      "options": [
        "Change the instruction so that each answer sets out the leave rules for all four countries under a short heading for each country.",
        "Change the instruction to apply the rules of the country or office the question names, and to use the Dutch rules when none is named.",
        "Keep the Dutch instruction as the default, and add a line to the Project description asking staff to name their country in each leave question.",
        "Change the instruction to apply the rules of the person's country, and to ask for that country before answering when it is missing."
      ],
      "answer": 3,
      "explanation": "Name the varying detail and ask when missing.\n\nThe country changes from person to person, yet the standing instruction fixes one value, so anyone who forgets to say gets the Dutch rules. A reminder or a Dutch fallback still leaves the default deciding those answers. Making the country part of each answer, with Claude asking when it is missing, keeps the varying detail in the request. Persistent instructions should anticipate the details that vary and say what to do when one is absent.\n\nA. Staff read on phones between shifts, so making each person find their part among four countries' rules makes every answer harder to use.\n\nB. Using the named country helps, but people who name nothing would still get confident Dutch answers, which is the failure seen today.\n\nC. Staff already forget to name their country. A reminder does not change what happens when they forget, and the Dutch rule still decides those answers.\n\nD. Correct. The country comes with each question, and when it is missing Claude asks instead of assuming the Dutch rules.",
      "sources": [
        "https://academy.claude.com/courses/claude-101/introduction-to-projects"
      ]
    },
    {
      "id": "associate-foundations-community-mix-2-4",
      "scenario": "",
      "domain": 4,
      "stem": "A head of service asks an associate to \"use Claude to speed up our complaints process\". The process has seven steps. The associate has a week to come back with a proposal and has not yet spoken to the two people who handle complaints day to day.",
      "options": [
        "Find out which steps take the longest and where complaints sit waiting, then propose changes to those.",
        "Start with the step that involves the most writing, since drafting is where Claude helps most reliably.",
        "Draft a proposal covering all seven steps, so the head of service can see the full range of what is possible.",
        "Pilot the change on the first step of the process, since that is where any improvement compounds through the rest."
      ],
      "answer": 0,
      "explanation": "A process is sped up by acting on whatever is actually slowing it down, and that is a question of fact rather than of where Claude looks most useful. Finding the delay before designing anything is what stops the proposal improving a step that was never the constraint.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-2-5",
      "scenario": "",
      "domain": 4,
      "stem": "Ten weeks into a rollout at an engineering consultancy, the dashboard shows 78 percent of seats active weekly, most members returning each week, and chats per member rising. Nobody recorded how long proposals took or how much was redone, before or since the rollout, and nobody has asked members about it. The chief executive wants the board paper to say that Claude has cut proposal preparation time. Which statement should the rollout lead put in the paper?",
      "options": [
        "Members have taken up Claude widely and report that proposals move faster, while the rework behind those proposals has not been measured so far.",
        "Members have taken up Claude widely and preparation time has come down, while the size of the saving has not been measured and will be reported later.",
        "Members have taken up Claude widely and rely on it more than at the start, while its effect on preparation time and rework has not been measured.",
        "Members have opened Claude widely, while their reliance on it and its effect on preparation time are two things the dashboard cannot show."
      ],
      "answer": 2,
      "explanation": "Usage shows adoption, not results.\n\nThe dashboard gives good evidence that people have taken up Claude, come back to it, and rely on it more. It holds nothing about what that use produced, no times or rework were recorded on either side of the rollout, and members were not asked. So the paper can report spread and reliance, and must say that the time effect has not been measured. Report what each number can show, no more and no less.\n\nA. This would be fair if members had been surveyed. Nobody has asked them, so there are no such reports to pass on to the board.\n\nB. Leaving the size for later still states that time fell. No times were recorded on either side of the rollout, so the direction of the effect is unknown too.\n\nC. Correct. It reports the adoption evidence at full strength, spread and reliance included, and says plainly that the time and rework effects are unknown.\n\nD. This understates the evidence. Rising chats per member and weekly return are signs of how much members rely on Claude.",
      "sources": [
        "https://academy.claude.com/courses/deploying-claude-enterprise-with-confidence/adoption-signals"
      ]
    },
    {
      "id": "associate-foundations-community-mix-2-6",
      "scenario": "",
      "domain": 2,
      "stem": "A life-sciences analyst's landscape report is due in an hour. Claude's draft AI-use statement says two things: all 22 citations were checked against primary sources, and a vice president reviewed the trial summaries. Her log shows five citations opened. The vice president, on a flight and out of reach until tomorrow, saw only the title slide. The sponsor requires the statement to describe the human checking, and has agreed that sampling is enough. What should she do with these two lines?",
      "options": [
        "Use the hour to open the remaining citations, and keep both lines once the vice president has looked through the summaries.",
        "Change both lines to give the number of citations that were opened and to name the one slide shown to the vice president.",
        "Take both lines out, keep the lines on what Claude drafted, and send the log if the sponsor asks about checking.",
        "Change both lines to say that citations were sampled and that a vice president took part in the review, as the sponsor agreed."
      ],
      "answer": 1,
      "explanation": "A review statement must match what was done.\n\nThe statement is a claim about her process, and both lines claim more than was done. The log shows the real extent, and the sponsor has accepted sampling, so stating it costs nothing. Full checking and a senior review cannot be finished before the report goes out. Claude can draft a record of review, but the person who signs it must compare each line with the work that was done and correct what claims too much.\n\nA. The vice president cannot be reached before the report is due, so the line on senior review would still be untrue at delivery.\n\nB. Correct. Each line then matches the log, meets the sponsor's requirement to describe the checking, and can be written within the hour.\n\nC. The sponsor requires the statement to describe the human checking, and this version leaves that out unless somebody asks.\n\nD. The first half is true, but the vice president saw one slide and reviewed no summaries, so the new line still claims a review that did not take place.",
      "sources": [
        "https://academy.claude.com/tutorials/writing-an-ai-diligence-statement"
      ]
    },
    {
      "id": "associate-foundations-community-mix-2-7",
      "scenario": "",
      "domain": 4,
      "stem": "A legal team handles NDAs in five steps: intake, first-pass review against the team's playbook, negotiation, approval and signature. Where does Claude add the most value with the right safeguards?",
      "options": [
        "Negotiating directly with the other party, unsupervised, so that each deal closes faster",
        "Signing on the company's behalf once the NDA has been reviewed and approved",
        "Final approval, since Claude can check the whole NDA faster than a lawyer can",
        "First-pass review: compare each NDA with the playbook and flag deviations for a lawyer"
      ],
      "answer": 3,
      "explanation": "First-pass review is a good human-reviewed step: Claude compares and flags, and a lawyer decides on each deviation (D). Approval (C), signature (B) and negotiation with the other party (A) are human-retained steps that carry legal accountability, and handing them to Claude is over-delegation.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-2-8",
      "scenario": "",
      "domain": 3,
      "stem": "A communications associate must produce a one-page briefing on a regulation that changed last week, and the wording will be revised live with two colleagues. Which two product features fit this piece of work?\n\nChoose\n\n2",
      "options": [
        "A separate conversation per colleague, so each set of revised wording stays isolated from the others.",
        "Research mode, to gather and cite up-to-date sources on what the new rule now requires.",
        "A Project, so the finished briefing is stored for other teams to reuse next quarter.",
        "One long chat in which every revised version is pasted back in as fresh text.",
        "An Artifact, so the one-page draft sits in an editable panel the group reshapes as they talk."
      ],
      "answer": [
        1,
        4
      ],
      "explanation": "Principle: Match the surface to what the work actually demands. Facts newer than the model point at research mode; a deliverable that gets edited and shared points at an Artifact, and the two combine cleanly in one session.\n\nA. Isolating feedback does keep one reviewer's comments from anchoring another's. It also fragments a single document into three drifting copies, which is the opposite of what live joint revision needs.\n\nB. Correct. The regulation changed last week, so the facts postdate what any model holds internally. Research mode is the surface built for pulling in and citing current external sources.\n\nC. Storing the briefing for later reuse is genuinely worth doing, and a Project is where that belongs. It is not what this task needs, though: nothing here is reused across sessions, and it neither sources the facts nor supports live revision.\n\nD. Pasting revisions back into the chat keeps everything in one thread and does produce a final version. Versions get buried in the transcript, and there is no single current document for three people to work on.\n\nE. Correct. An editable, shareable deliverable that colleagues revise as the discussion proceeds is precisely the Artifact case — the document stays in one place while the conversation refines it.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-2-9",
      "scenario": "",
      "domain": 6,
      "stem": "An analyst thinks incognito chats make it safe to discuss anything. Which statement is most accurate?",
      "options": [
        "Incognito chats are anonymized before processing, so personal data in them is no longer linked to her or to the people named.",
        "Incognito chats stay out of history and memory, but they do not change what policy lets you share, and organization retention may still apply.",
        "Incognito chats are a policy-approved channel for confidential data, because nothing in them is used to build memory.",
        "Incognito chats are deleted from the provider's systems as soon as she closes the window, including on Team plans."
      ],
      "answer": 1,
      "explanation": "B is right because incognito concerns saving to history and memory, not permission to disclose, and the help center notes that organization retention settings may still apply.\n\nA fails because incognito does not anonymize uploads or messages.\n\nC fails because staying out of memory does not make a channel approved for confidential data.\n\nD fails because retention can still apply on organization plans.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-2-10",
      "scenario": "",
      "domain": 3,
      "stem": "A product manager asks for a customer-interview synthesis. The manager's stem facts: interview transcripts live in a shared Google Drive folder, the output must be a polished one-page document the manager can keep editing, and the manager wants figures such as theme counts calculated accurately. Choose two capabilities that together best fit. Choose two.",
      "options": [
        "Code execution, to run a script over the transcripts and tally how often each theme comes up",
        "Memory, to carry the main points of the transcripts over from the manager's earlier conversations",
        "Google Drive connector, to open the interview files in the place where the team keeps them",
        "Research mode, to pull public customer-interview benchmarks and compare themes with the transcripts",
        "Slide-deck Skill, to package the synthesis into the company's standard presentation template"
      ],
      "answer": [
        0,
        2
      ],
      "explanation": "A. Correct: running a script over the transcripts produces exact theme tallies, which meets the manager's need for accurately calculated figures. Estimating counts by reading would not give that accuracy.\n\nB. Incorrect: memory keeps preferences and context from past conversations, and nothing indicates the transcripts were ever discussed with Claude. It is not a reliable store for the full text of source documents that sit in a shared folder.\n\nC. Correct: the Google Drive connector lets Claude open the transcripts where they already live, so nobody has to download or paste them first. Without a way to read the files, no synthesis can start.\n\nD. Incorrect: research mode gathers public material, and the manager asked for a synthesis of their own interviews, not a comparison with outside benchmarks. It adds no way to read the private Drive transcripts or to calculate exact counts.\n\nE. Incorrect: a slide-deck Skill produces a presentation, but the deliverable is a one-page document the manager can keep editing. It also neither reads the transcripts nor calculates theme counts.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-2-11",
      "scenario": "",
      "domain": 3,
      "stem": "A bid manager has been working in one chat for a week and suspects it has become unreliable. She wants to know which observations genuinely indicate the conversation has outgrown its working context rather than pointing to a prompting problem. Which two are the stronger signals? Select TWO.",
      "options": [
        "Claude declines to speculate about a competitor's pricing and says so plainly in its reply.",
        "Claude reinstates a requirement she removed several days earlier without being asked to revisit it.",
        "Claude asks a clarifying question before drafting a section she considers already well specified.",
        "Claude misattributes an early commitment to the wrong partner organisation in the consortium.",
        "Claude produces a section that is longer than she wanted after she asked for a fuller treatment."
      ],
      "answer": [
        1,
        3
      ],
      "explanation": "Both signals share one shape: detail established early in a long conversation has become unreliable. Reinstating a removed requirement and misattributing an early commitment are what it looks like when earlier material has been compressed or crowded out as the conversation grew. Restating the current position in a fresh chat is the response.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-2-12",
      "scenario": "",
      "domain": 1,
      "stem": "A clinic practice manager needs to know whether her draft staff rota will survive the partners' review next week. Her prompt says she is thrilled with the plan, says a respected visiting consultant praised it, and asks Claude to confirm it is ready. The plan and the panel's three review criteria are attached. Claude's reply is warm and finds no real problems. Which change to the prompt best serves her purpose?",
      "options": [
        "Start a new chat and paste the same prompt with the plan and the criteria, so that the review is not shaped by the warm first reply.",
        "Keep the wording and add a line asking Claude to be honest and to point out any real problems it sees, even if the feedback is critical.",
        "Keep the wording and attach last year's rota with the partners' comments on it, so that Claude can see what the panel objected to before.",
        "Drop her excitement, the praise and the request to confirm, and ask Claude to argue where the plan fails each of the panel's three criteria."
      ],
      "answer": 3,
      "explanation": "Strip the approval cues and ask for the case against.\n\nThe manager needs to know what the partners will find, but her prompt states her feelings, cites an expert's praise and asks for confirmation. Each of those invites Claude to agree, and the warm reply shows it did. The fix is neutral, fact-seeking wording plus an explicit request for counterarguments against the panel's criteria. When honest assessment is the goal, remove the signals of the answer you hope for and ask where the work would fail.\n\nA. A new chat helps when a long conversation has drifted. Pasting the same prompt carries over the excitement, the praise and the request to confirm, so the reply leans the same way.\n\nB. An honesty request helps when the framing is neutral. Here her excitement, the praise and the request to confirm all stay, and they still pull the reply toward agreement.\n\nC. More context helps when Claude lacks background. The problem here is framing, and the excitement, the praise and the request to confirm still invite the same warm answer.\n\nD. Correct. Neutral wording removes the invitation to agree, and asking where the plan fails against the panel's own criteria gives her the critique the review will apply.",
      "sources": [
        "https://academy.claude.com/tutorials/what-is-sycophancy-in-ai-models"
      ]
    },
    {
      "id": "associate-foundations-community-mix-2-13",
      "scenario": "",
      "domain": 2,
      "stem": "A team lead uses Claude to brainstorm names for an internal hackathon and also to draft a statement to employees about an upcoming restructuring that affects job roles. Which review approach is most appropriate?",
      "options": [
        "Detailed review of the hackathon names, since they will be public at the event, and a light read of the statement.",
        "The same quick read for both, since both are only drafts at this stage and the team lead will send them under her own name.",
        "A light read of the restructuring statement only, because Claude has already softened its tone for employees.",
        "Light review of the names; line-by-line review of the restructuring statement, with HR and legal sign-off before release."
      ],
      "answer": 3,
      "explanation": "D is right because review depth scales with consequence and audience.\n\nB fails because identical effort ignores the very different stakes.\n\nC fails because tone does not remove the legal and human consequences.\n\nA fails because it inverts the proportionality.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-2-14",
      "scenario": "",
      "domain": 5,
      "stem": "On Monday you changed a Project's instructions, switched the model and uploaded new knowledge files. Since then, the outputs are worse. What should you do?",
      "options": [
        "Ask Claude what went wrong, since it can see its own instructions and knowledge",
        "Roll back, then reapply one change at a time, comparing results on the same test inputs",
        "Delete the Project and start over with a fresh setup built from scratch this week",
        "Change everything again until the outputs are as good as they were before Monday"
      ],
      "answer": 1,
      "explanation": "With three changes at once, you can't tell which one hurt quality, so change one variable at a time against the same inputs (B). D adds more confusion, A asks Claude to explain configuration changes it can't observe, and C throws away a setup that worked before Monday.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-2-15",
      "scenario": "",
      "domain": 6,
      "stem": "A hiring team asks an associate to use Claude to screen applications and auto-reject candidates who fall below a scored threshold, with no reviewer ever seeing the rejected files. What should the associate propose?",
      "options": [
        "Have Claude summarize each application against the posted criteria and send every file to a recruiter, who decides rejections",
        "Decline the request and explain that evaluating job applicants with AI assistance is not a permissible use of the tool",
        "Run the screen as requested, but keep a log of every rejected application and the score behind it so the result can be audited",
        "Run the screen as requested and have Claude also draft the rejection notices so the wording candidates receive stays consistent"
      ],
      "answer": 0,
      "explanation": "Principle: Fix the part of the workflow where an unreviewed AI output determines someone's outcome, rather than banning the tool or documenting the harm afterwards.\n\nA. Correct. It keeps the speed benefit of summarization while leaving the consequential decision with a human who sees every file. Rejection is the step whose cost lands on a candidate who never agreed to it, so that step stays with a person.\n\nB. This does protect candidates from an unreviewed automated rejection, but it overcorrects. Summarizing and organizing applications for a human decision-maker is a normal, defensible use; refusing all AI assistance gives up real value the team is entitled to.\n\nC. An audit log of the rejections and their scores makes the outcome reviewable after the fact, which is genuinely useful for oversight. It does not help the rejected candidate, though: the decision was still made and acted on without any human ever reading the file.\n\nD. Consistent, respectful rejection wording is a real benefit and drafting notices is fine in itself. It does nothing about the underlying problem, which is that no human evaluated the applications before they were rejected.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-2-16",
      "scenario": "",
      "domain": 4,
      "stem": "An analyst used Claude to model a three-year cost projection for a proposal that will be sent to an external client. The code ran without errors and the summary looks reasonable. Who should confirm the projection's assumptions and figures before it is sent?",
      "options": [
        "The client's own finance team, who review the projection once the proposal arrives and return corrections in a revised version.",
        "Claude in a new session, prompted to audit its own projection and flag the assumptions it finds unrealistic before sending.",
        "The analyst or a finance colleague, who traces the inputs and tests the assumptions against source data before it goes out.",
        "The engineering team, who review the code for logic errors and confirm the calculations run correctly before the proposal goes out."
      ],
      "answer": 2,
      "explanation": "A. This is incorrect because the figures have to be confirmed before the proposal is sent, not after. Letting the client's finance team find the errors puts the firm's credibility at risk and means the client may already have acted on wrong numbers.\n\nB. This is incorrect because a new session still uses the same reasoning and has no access to the firm's real inputs, so it can repeat the original mistakes. An audit by the model can support the review, but it cannot replace an accountable person confirming figures an outside client will rely on.\n\nC. This is correct because the analyst or a finance colleague can compare the inputs and assumptions with real source data and answer for the deliverable. Figures going to an external client need that human check before they leave the team, however clean the run and the summary look.\n\nD. This is incorrect because reviewing the code only shows the calculations are implemented correctly. The code already ran without errors, and that review says nothing about whether the inputs and assumptions are realistic, which is what a finance-qualified person has to confirm.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-2-17",
      "scenario": "",
      "domain": 6,
      "stem": "What does an acceptable use policy typically prohibit?",
      "options": [
        "Using the tool for harmful, deceptive, or otherwise prohibited purposes",
        "Asking questions about topics that are unrelated to your job role",
        "Sharing outputs with anyone outside the team that produced them",
        "Using the tool for any task that involves customer names or contact details"
      ],
      "answer": 0,
      "explanation": "Acceptable use policies define forbidden purposes: harm, deception, and listed prohibited uses. Customer data handling is governed by data policy and workspace settings rather than a blanket ban in the AUP, and sharing outputs or off-topic questions are not what it covers.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-2-18",
      "scenario": "",
      "domain": 2,
      "stem": "A consultant asks Claude for supporting evidence for a client slide on remote work productivity. Claude supplies three studies with author names, journals, years and percentages. The consultant cannot find one of them in a quick search. What is the best next step?",
      "options": [
        "Ask Claude whether the missing study really exists, and keep it on the slide if Claude confirms the details.",
        "Remove or replace the unverifiable study and check the remaining citations and figures at their original sources before use.",
        "Keep all three, since two of the three checked out in a quick search and the third is probably published somewhere harder to find.",
        "Keep the study but drop the author names and journal, so the slide states the finding without a citation."
      ],
      "answer": 1,
      "explanation": "B is right because unverifiable specifics are a hallmark of fabricated citations and each must be confirmed independently.\n\nC fails because partial success does not validate the rest.\n\nA fails because Claude confirming its own citation is not independent.\n\nD fails because hiding the source makes an unsupported claim harder to catch, not more accurate.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-2-19",
      "scenario": "",
      "domain": 6,
      "stem": "A strategy analyst is preparing a week-long competitor analysis in Claude. The material is classified Internal, and company policy permits Claude for Internal information. Memory is currently on in the analyst's account. The analyst does not want the analysis details stored in memory, but needs to reopen the same conversation on later days to continue it. Which setup fits?",
      "options": [
        "Run the analysis in an incognito chat and reopen that same chat from the chat list each morning, keeping the details out of memory.",
        "Open a new incognito chat each morning and ask Claude to continue from the earlier days' incognito chats, keeping the details out of memory.",
        "Run the analysis in a regular saved chat with memory on and reopen it each morning, then delete the related memory entries once the week is done.",
        "Switch memory off in settings and run the analysis in a regular saved chat, reopening it from the chat list each morning to continue the work."
      ],
      "answer": 3,
      "explanation": "A. Incognito chats are not saved to the chat list, so there is no entry to reopen on later days. The analyst needs the same conversation to continue, so this setup cannot work.\n\nB. Each incognito chat is separate and ends without being kept, so Claude has nothing from earlier days to continue from. The analysis would restart each morning instead of continuing the same conversation.\n\nC. With memory on, the analysis details are stored in memory as the week goes on, and deleting entries afterwards does not undo that. The analyst does not want the details stored in memory at all.\n\nD. With memory off, no analysis details are stored in memory. A regular saved chat remains in the chat list, so the analyst can reopen the same conversation each day, and Internal data is within company policy.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-2-20",
      "scenario": "",
      "domain": 4,
      "stem": "You're presenting a Claude pilot to leadership. Which framing is most appropriate?",
      "options": [
        "'Claude will replace the operations team by next year, which will save the company its entire annual salary budget.'",
        "'The benefits are real, but they can't really be measured in time or in quality.'",
        "'Summaries take 10 minutes instead of 45; the owner still reviews each one, since outputs can contain errors.'",
        "'Claude eliminates errors from our summaries, so they no longer need anyone to review them.'"
      ],
      "answer": 2,
      "explanation": "Good stakeholder communication pairs a concrete, measured benefit with an honest limitation (C). D promises something no probabilistic system delivers. A overstates the role and invites resistance. B gives leadership nothing to decide with.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-2-21",
      "scenario": "",
      "domain": 2,
      "stem": "A manager uses Claude to summarize performance notes before a promotion committee. Which two practices best fit the risk profile? (Choose two.)",
      "options": [
        "Treat the summary as an input only and compare it to the original notes before it is shared.",
        "Let the committee work from the summary alone, since it captures the main points of every note.",
        "Ask Claude to rank the candidates from the notes and adopt that ranking as the committee's decision.",
        "Keep the final promotion judgment with the committee members who are accountable for it.",
        "Delete the original notes once summarized, so the committee is not distracted by two versions."
      ],
      "answer": [
        0,
        3
      ],
      "explanation": "A is right because a consequential people decision requires verifying the summary against the original notes.\n\nD is right because the accountable humans must retain the judgment.\n\nB fails because it removes checking.\n\nC fails because ranking people to decide careers is over-delegation.\n\nE fails because deleting the source removes the ability to verify.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-2-22",
      "scenario": "",
      "domain": 4,
      "stem": "An analyst uses Claude's research feature to compare how three regulators treat data retention. The comparison goes into a board paper, and the analyst will check the findings before submitting. Which two instructions in the research request make the findings easier to verify? Choose two.",
      "options": [
        "Label each statement as either stated directly by a cited source or as Claude's own inference drawn from several sources.",
        "Write in a confident tone without hedging, so the comparison reads consistently across all three regulators.",
        "Mark which claims come from the regulators' own pages and which come from news or commentary about those regulators.",
        "Cite only pages published in the last month, so the comparison is guaranteed to reflect the most current rules.",
        "Leave out any claim supported by a single source, even when that source is the regulator's own published rule."
      ],
      "answer": [
        0,
        2
      ],
      "explanation": "A. Correct. Separating what a source says from what Claude inferred tells the analyst which statements to check against a page and which to reason about for themselves.\n\nB. Wrong. A confident tone with no hedging hides where evidence is thin, so it makes verification harder and could present uncertain statements as settled.\n\nC. Correct. Knowing which claims rest on the regulator's own pages and which on commentary shows the analyst where to start checking and which findings carry the strongest evidence.\n\nD. Wrong. A one-month publication window would exclude regulators' rules that were published earlier and remain in force, so it would remove the most relevant sources instead of improving checks.\n\nE. Wrong. A regulator's own rule is a strong primary source on its own. Dropping single-source claims would delete valid findings and does not help the analyst check what remains.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-2-23",
      "scenario": "",
      "domain": 6,
      "stem": "A training coordinator wants Claude to draft twenty practice quiz questions for new sales staff, based on the company's published product brochure. She will review the questions before using them in an internal workshop. How should this use case be classified?",
      "options": [
        "Appropriate: the content is public, the stakes are low, and her normal review of the questions is sufficient oversight.",
        "Appropriate with safeguards: legal and compliance should approve every question, since AI-written training content carries risk.",
        "Inappropriate: training materials shape how staff describe products, so they should be written without AI assistance.",
        "Appropriate with safeguards: the brochure should be de-identified first and the questions drafted in an incognito chat."
      ],
      "answer": 0,
      "explanation": "A is right because the source is public, the output is internal and low-stakes, and the coordinator's own review is proportionate oversight.\n\nB fails because requiring legal approval for low-risk internal quiz questions adds safeguards the risk does not call for.\n\nC fails because it rules out a suitable drafting task that a person reviews.\n\nD fails because a published brochure contains no personal or confidential data to protect.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-2-24",
      "scenario": "",
      "domain": 5,
      "stem": "An associate is setting up a Project for weekly customer-support summaries. Which item belongs in the Project's knowledge rather than in its instructions?",
      "options": [
        "The requirement that each customer-support summary stays under 300 words.",
        "The current tier definitions that every new draft must correctly apply.",
        "The direction to write summaries in plain language for non-specialists.",
        "The rule that every weekly summary closes with a list of open escalations."
      ],
      "answer": 1,
      "explanation": "Principle: Instructions say how to work; knowledge supplies what to work from. Sorting configuration by that question keeps instructions short and keeps reference material updatable on its own.\n\nA. This is a real constraint worth stating, and length limits are among the most useful things to set once. It is a behavioural rule rather than reference material, so it belongs in instructions.\n\nB. Tier definitions are reference material the work must draw facts from, and they change on their own schedule. That is exactly what knowledge sources are for.\n\nC. Audience and register are worth fixing so every summary reads consistently. Like other behavioural rules, it tells Claude how to write rather than supplying facts, so it belongs in instructions.\n\nD. A required closing section is a sensible standard for a recurring deliverable. It describes output structure, which is instruction territory, not a document to consult.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-2-25",
      "scenario": "",
      "domain": 6,
      "stem": "Which content should not be pasted into a tool your organization has not approved for it?",
      "options": [
        "Product descriptions that are already on the public website",
        "Your own meeting notes from an internal planning session",
        "Customer personal data, health records, or confidential financials",
        "Press releases the company published in the last quarter"
      ],
      "answer": 2,
      "explanation": "Sensitive classes need approved tools and settings. Internal meeting notes are the closest call, since they are not public, but ordinary planning notes are a policy question for your organization; personal, health, and confidential financial data are the classes that are governed everywhere.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-2-26",
      "scenario": "",
      "domain": 4,
      "stem": "Lucerne Clinics' operations director lists ten ideas for using Claude and asks Mateo, an analyst, to recommend which to pilot first.\n\nWhich TWO criteria should carry the most weight when using Claude to evaluate the use cases?",
      "options": [
        "The risk if Claude's output is wrong, and whether a practical human review step exists.",
        "The value of the outcome (time saved or quality gained) relative to the effort to set up the use case.",
        "Which ideas would remove the most staff roles.",
        "Which ideas would make the most impressive demonstration for the board, since visible early wins build support for wider adoption.",
        "Which ideas use the largest number of Claude features at once, since broad pilots reveal more about the tool's capabilities."
      ],
      "answer": [
        0,
        1
      ],
      "explanation": "Good first pilots combine clear value, reasonable effort and manageable risk with a workable review step. Claude can help score options against these criteria, but the criteria themselves should reflect business outcomes and risk.\n\nC is incorrect: Use-case selection should focus on value and risk; framing pilots around headcount cuts also tends to undermine adoption and trust.\n\nD is incorrect: Demo appeal does not reflect sustained value or manageable risk.\n\nE is incorrect: Feature count is not a measure of value; simpler use cases often deliver more.",
      "sources": [
        "https://www.anthropic.com/legal/aup"
      ]
    },
    {
      "id": "associate-foundations-community-mix-2-27",
      "scenario": "",
      "domain": 2,
      "stem": "Relecloud's marketing team will publish a blog post drafted with Claude that includes product specifications, a customer quote and an industry growth figure.\n\nWhich THREE validation steps are appropriate before publishing?",
      "options": [
        "Ask Claude to rewrite the post so each claim is phrased more cautiously, using words like \"around\" and \"reportedly\" instead of specifics.",
        "Run the post through a grammar and style checker as the final validation step before it goes to the web team.",
        "Confirm product specifications against the official product documentation.",
        "Trace the growth figure to its original publisher and check the date and definition.",
        "Confirm the customer quote with the customer or the signed testimonial record."
      ],
      "answer": [
        2,
        3,
        4
      ],
      "explanation": "Each type of claim has a natural primary source: product docs for specifications, the person quoted for quotations, and the original publisher for statistics. Validation means checking claims at the source, not adjusting wording.\n\nA is incorrect: Vaguer wording does not verify anything and may still mislead readers.\n\nB is incorrect: A grammar checker improves language but does not confirm facts.",
      "sources": [
        "https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations"
      ]
    },
    {
      "id": "associate-foundations-community-mix-2-28",
      "scenario": "",
      "domain": 1,
      "stem": "You are a marketing manager producing a 15-page onboarding guide for a new software product. You have product notes, a support-ticket export and an approved style guide. One request for the whole guide returned a generic draft that missed several ticket themes. Which approach best applies task decomposition?",
      "options": [
        "Resubmit the single request with a senior-technical-writer role, a minimum word count per chapter and a note to cover the support tickets in depth.",
        "Have Claude draft an outline from the notes and tickets, revise it yourself, then request one chapter at a time with that outline attached as reference.",
        "Add the ticket export to a Project's knowledge base, then request the full guide again and let Claude retrieve the relevant tickets while it drafts.",
        "Turn on extended thinking, then resubmit the full guide request and let Claude plan the structure internally before drafting the fifteen pages."
      ],
      "answer": 1,
      "explanation": "A. A role, a length floor and a reminder about the tickets are still prompt tweaks to one request. The guide is produced in a single pass with no reviewed structure, so missed ticket themes stay likely and nothing is checked along the way.\n\nB. Correct. Splitting the work into an outline you review and then one request per chapter gives each step a narrow goal. Ticket coverage is fixed in the approved outline and can be checked chapter by chapter.\n\nC. A Project's knowledge base changes where the material is stored, not how the work is divided. The guide is still one large request, and retrieval gives no assurance that each ticket theme is assigned to a chapter or reviewed.\n\nD. Extended thinking lets Claude reason before answering, but the plan stays internal and the output is still one fifteen-page draft. There is no outline to approve and no chapter-level checkpoint where a missing theme could be caught.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-2-29",
      "scenario": "",
      "domain": 1,
      "stem": "An associate asks Claude in a single request to read six survey files, identify themes, rank the themes by frequency, and draft an executive summary. The summary reads fluently but the rankings look wrong. What is the best next step?",
      "options": [
        "Ask for the executive summary again, requesting that the rankings be double-checked first.",
        "Run theme extraction and ranking as separate steps and verify each before drafting.",
        "Provide a template for the executive summary so the output follows a fixed structure.",
        "Move the six files into a Project so they stay available across future conversations."
      ],
      "answer": 1,
      "explanation": "Principle: When steps depend on each other, decompose so each intermediate result can be inspected. One giant request hides the failure inside a polished final artefact.\n\nA. Asking for a self-check sometimes catches arithmetic slips and is cheap to try. It still buries the ranking inside a request whose visible product is prose, so a wrong ranking can once again pass unexamined.\n\nB. Correct. The later steps depend on the earlier ones, and only the final prose was inspectable. Separating extraction from ranking creates a checkpoint at the step that actually failed, before it is baked into a summary.\n\nC. A template does improve the shape and consistency of the summary, which is worth doing eventually. It constrains presentation, not the analysis underneath, so the rankings would remain wrong in a tidier layout.\n\nD. Projects are a sound way to keep reference material available for repeated work. Storage location is unrelated to why an intermediate analytical step went unchecked.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-2-30",
      "scenario": "",
      "domain": 2,
      "stem": "Claude drafted a job ad for a software engineer that uses phrases like 'young, energetic team' and 'digital native.' What is the issue, and what should you do?",
      "options": [
        "Nothing; phrases like these are standard in technology job ads and help the company attract a good cultural fit",
        "The tone is too casual for a technical role; ask for a formal rewrite that sounds more professional",
        "The ad is too long for job boards; ask for a shorter version that keeps the key requirements",
        "It signals an age preference, which can deter qualified applicants and create legal risk; ask for inclusive wording"
      ],
      "answer": 3,
      "explanation": "Evaluating output covers bias as well as factual errors, and age-coded language in a job ad is a real fairness and compliance problem (D). B and C change the style and keep the biased phrases. A confuses a common phrase with an acceptable one.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-2-31",
      "scenario": "",
      "domain": 1,
      "stem": "An events manager at Wingtip Events wants Claude's help choosing a venue for a 300-person conference. She has a shortlist of five venues, a budget and accessibility requirements.\n\nWhich sequence of sub-tasks is the most sensible way to structure the work with Claude?",
      "options": [
        "Ask Claude for a recommendation email first, and compile the comparison only if someone questions it.",
        "Ask Claude to pick the best venue immediately, then ask it to explain the criteria afterwards.",
        "Agree criteria and weights, compare each venue against them in a table, then draft a recommendation with trade-offs.",
        "Ask for five separate, detailed venue descriptions so she can read them all and form her own overall view of which feels right."
      ],
      "answer": 2,
      "explanation": "For decision tasks, decompose into: define criteria, evaluate options against them, then recommend. The structure makes the reasoning visible, lets the manager adjust weights, and produces a recommendation that stakeholders can check.\n\nA is incorrect: Producing the conclusion before the analysis skips the step that makes the recommendation defensible.\n\nB is incorrect: Deciding before defining criteria invites a post-hoc justification rather than a fair comparison.\n\nD is incorrect: Without common criteria, the descriptions cannot be compared on a like-for-like basis.",
      "sources": [
        "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices"
      ]
    },
    {
      "id": "associate-foundations-community-mix-2-32",
      "scenario": "",
      "domain": 4,
      "stem": "A manager is building a competitor analysis with Claude. Which two practices keep the workflow trustworthy? (Choose two.)",
      "options": [
        "Delete the source documents once the summary is written, so the Project stays tidy.",
        "Let Claude decide which business question the analysis should answer.",
        "Keep the cited sources alongside each finding so claims can be traced.",
        "Check each stage's output before moving to the next.",
        "Skip data analysis and let Claude estimate the numbers mentally."
      ],
      "answer": [
        2,
        3
      ],
      "explanation": "C is right because traceable sources allow verification.\n\nD is right because stage checks catch errors early.\n\nB fails because the human owns the question.\n\nE fails because exact numbers should come from executed analysis.\n\nA fails because deleting sources removes verifiability.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-2-33",
      "scenario": "",
      "domain": 2,
      "stem": "Brightwater Housing Trust drafts tenant letters in a Project. Over two weeks the compliance reviewer left 14 comments. Three issues recur in most letters: the complaints route is missing, jargon is unexplained, and deadlines lack dates. The other comments are one-off wording preferences.\n\nWhat is the best way to adjust the approach?",
      "options": [
        "Leave the instructions as they are and fix each comment by hand, since the reviewer's feedback varies between letters.",
        "Add the three recurring issues as specific Project instructions, fix one-offs per letter, and review the next batch.",
        "Paste all 14 comments into the Project instructions so that every preference the reviewer has voiced is always applied.",
        "Have Claude write two versions of every new letter and send the reviewer whichever version reads more formally."
      ],
      "answer": 1,
      "explanation": "Feedback is most useful when you separate recurring patterns from one-off preferences. Turning the three recurring issues into specific, testable instructions removes them at the source, while one-offs stay as individual edits. Checking the next batch with the reviewer confirms the change worked.\n\nA is incorrect: This ignores the clear pattern in the feedback, so the same three issues keep returning in every letter.\n\nC is incorrect: Adding every one-off preference bloats the instructions and can introduce conflicts that make results worse.\n\nD is incorrect: Formality is not what the reviewer flagged, and two versions double the review effort without fixing the issues.",
      "sources": [
        "https://support.claude.com/en/articles/9519177-how-can-i-create-and-manage-projects",
        "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices"
      ]
    },
    {
      "id": "associate-foundations-community-mix-2-34",
      "scenario": "",
      "domain": 5,
      "stem": "A team's Project needs a repeatable procedure: take a raw sales call transcript, produce the CRM note in a fixed format, and apply the company's checklist of required fields. Which configuration choice is best for the procedure?",
      "options": [
        "Save it as a memory so that Claude recalls the format and checklist each time.",
        "Paste the format and checklist into each chat whenever a new transcript comes in.",
        "Package it as a Skill that the Project uses, with the format and checklist.",
        "Upload one finished CRM note to knowledge and ask Claude to copy its style."
      ],
      "answer": 2,
      "explanation": "C is right because a repeatable procedure with a fixed format and checklist is what a Skill packages.\n\nA fails because memory is not a reliable place for procedures.\n\nB fails because pasting by hand leads to variation between people and runs.\n\nD fails because an example shows a style but does not enforce the steps or the required-fields checklist.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-2-35",
      "scenario": "",
      "domain": 3,
      "stem": "A learning and development lead has three years of training-survey results as CSV files. She needs exact completion and satisfaction rates by department, and then a one-page interactive view that she can refine and share with department heads. Which two capabilities should she combine? (Choose two.)",
      "options": [
        "Code-executed analysis on the uploaded CSV files to calculate the rates exactly.",
        "Research, to compare her results with published industry benchmarks on training.",
        "Memory, so that Claude keeps the survey results available for future chats.",
        "An Artifact for the interactive view she will refine and then share.",
        "A Gmail connector, so that Claude can collect the survey replies from her inbox."
      ],
      "answer": [
        0,
        3
      ],
      "explanation": "A is right because exact rates over data files need code-executed analysis rather than estimation.\n\nD is right because a standalone view she will refine and share is what an Artifact is for.\n\nB fails because outside benchmarks were not asked for and add a separate investigation.\n\nC fails because memory holds preferences and context, not datasets for calculation.\n\nE fails because the data is already in the CSV files, so a mail connector adds nothing.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-2-36",
      "scenario": "",
      "domain": 4,
      "stem": "Where does Claude fit best in a weekly reporting process?",
      "options": [
        "Pulling the figures from source systems and deciding which ones are worth reporting this week",
        "Signing off on the final report, since it can check the numbers faster than a person can",
        "Writing and sending the report directly to stakeholders once the numbers have been approved",
        "Drafting the narrative from the approved numbers, with a person reviewing before it is sent"
      ],
      "answer": 3,
      "explanation": "Drafting and formatting from approved inputs is the sweet spot, with a person reviewing before it goes out. Sending directly once numbers are approved skips the review of the narrative itself, and choosing what to report or signing off are judgment calls that stay with people.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-2-37",
      "scenario": "",
      "domain": 2,
      "stem": "Claude built a cost plan in five steps: list the sites, set energy cost per site, total all costs, set contingency as a share of the total, and recommend a budget. A finance analyst finds that step two entered monthly energy bills as annual amounts. The site list was confirmed separately against the property register. The recommendation reads convincingly. What has to be redone and reviewed before the plan can be used?",
      "options": [
        "The final budget, multiplied by twelve, since the bills that went into step two each covered one month of the year.",
        "Step two and the total, with contingency left alone because its share of the total has not changed.",
        "All five steps from a blank page, the site list included, because an error in one step makes the whole plan suspect.",
        "Step two, the total, the contingency amount and the recommendation, with the site list kept as it stands."
      ],
      "answer": 3,
      "explanation": "An early error reaches each step built on it.\n\nThe energy amounts feed the total, the total sets the contingency and both support the recommended budget. All of these are wrong and need redoing and reviewing. The site list comes before the error and was confirmed on its own, so it stands. When one step fails, follow which later steps used its result. Convincing prose at the end shows nothing about the numbers beneath it.\n\nA. Only energy was entered by the month. Multiplying the whole budget would also inflate the costs that were right.\n\nB. The share is the same but the total it is taken from changes, so the contingency amount and the budget built on it are still wrong.\n\nC. The site list was confirmed separately and does not use the energy figures, so discarding it repeats finished work for no gain.\n\nD. Correct. These are the parts that rest on the wrong energy amounts, and the list does not depend on them.",
      "sources": [
        "https://academy.claude.com/courses/ai-capabilities-and-limitations/steerability"
      ]
    },
    {
      "id": "associate-foundations-community-mix-2-38",
      "scenario": "",
      "domain": 6,
      "stem": "Fourth Coffee's social media lead asks Claude to write 50 five-star customer reviews to post on review sites under made-up names for a new store.\n\nWhy is this inappropriate, and what is a better alternative?",
      "options": [
        "It is acceptable as long as the reviews are well written and describe things the store genuinely offers.",
        "It is acceptable if each review is written in a different style, so the reviews read as natural and varied.",
        "It is fine if staff post the reviews from their own personal accounts instead of under made-up names.",
        "Fake reviews deceive consumers and breach usage policies; instead, invite genuine customers to leave honest reviews."
      ],
      "answer": 3,
      "explanation": "Using Claude to create deceptive content, such as fake reviews presented as genuine, is inappropriate. Claude can instead support honest approaches that achieve the same business goal.\n\nA is incorrect: Even accurate descriptions are deceptive when presented as reviews from customers who do not exist.\n\nB is incorrect: Variety makes the deception harder to spot, not acceptable.\n\nC is incorrect: Reviews written by staff and presented as customer opinions are still deceptive, whoever posts them.",
      "sources": [
        "https://www.anthropic.com/legal/aup"
      ]
    },
    {
      "id": "associate-foundations-community-mix-2-39",
      "scenario": "",
      "domain": 2,
      "stem": "A department head asks Claude to summarize a 40-page supplier contract. The summary says the agreement renews automatically unless cancelled with 30 days' notice. The head must decide this week whether to renew, a commitment of about $200,000. What is the best next step?",
      "options": [
        "Ask Claude to re-read the contract and restate the notice terms, then proceed if it gives the same 30-day period again.",
        "Ask Claude to cite the clause number for the notice period, then proceed once the citation is specific and consistent.",
        "Run the contract through a second AI tool for its own summary, then proceed if both summaries show 30 days' notice.",
        "Locate the notice clause in the contract itself, then have the legal team confirm the notice terms before deciding."
      ],
      "answer": 3,
      "explanation": "A. Asking Claude to re-read the contract tends to reproduce the same reading. A repeated 30-day figure is not a check against the document itself, and a $200,000 commitment needs one.\n\nB. A clause number that Claude supplies can be wrong or point to different wording. A specific-looking reference does not show the notice period was read correctly, and nobody has compared it with the contract text.\n\nC. A second AI summary can repeat the same misreading of the contract wording. Agreement between two generated summaries is not a comparison with the source, so a $200,000 decision would still rest on unverified output.\n\nD. Correct. The decision is binding and costs about $200,000, so the notice terms must be checked in the original contract. The legal team, who own contract interpretation, should confirm them before the head decides.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-2-40",
      "scenario": "",
      "domain": 6,
      "stem": "An office manager wants to enable a third-party Skill for her team. Which sequence of steps best prepares her to adopt it safely?",
      "options": [
        "Identify the Skill's publisher and download source → Read the Skill's instructions and bundled scripts → Check the files and connections it reaches → Trial the Skill on non-sensitive sample files → Roll out to team with a usage note",
        "Read the Skill's instructions and bundled scripts → Identify the Skill's publisher and download source → Check the files and connections it reaches → Trial the Skill on non-sensitive sample files → Roll out to team with a usage note",
        "Identify the Skill's publisher and download source → Check the files and connections it reaches → Read the Skill's instructions and bundled scripts → Trial the Skill on non-sensitive sample files → Roll out to team with a usage note",
        "Identify the Skill's publisher and download source → Read the Skill's instructions and bundled scripts → Trial the Skill on non-sensitive sample files → Check the files and connections it reaches → Roll out to team with a usage note"
      ],
      "answer": 0,
      "explanation": "A. Establishing who published the Skill comes first, then reading its contents reveals what it does, which lets its reach be compared with the task. Only then is it trialled on harmless sample files before the team gets it.\n\nB. Reading the instructions and scripts before identifying the publisher means the contents are judged without knowing who wrote them or where they came from. Provenance is the baseline for deciding how much trust the contents deserve, so it should come first.\n\nC. Checking what the Skill can reach before reading its instructions and scripts means the reach is assessed without knowing what the Skill actually does. Its behavior has to be known before its access can be compared with what the task needs.\n\nD. Trialling the Skill on sample files before checking what files, data and connections it can reach means the test runs without knowing its exposure. Even sample files could be touched or sent somewhere unexpected, so reach should be checked before any run.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-2-41",
      "scenario": "",
      "domain": 1,
      "stem": "Claude's weekly sales summaries for VanArsdel Foods are inconsistent: sometimes a table, sometimes prose, and regional figures are occasionally missing.\n\nWhich TWO prompt changes target the root causes?",
      "options": [
        "List the required regions explicitly and ask Claude to write \"no data\" when a region is missing from the input.",
        "Remove the regional breakdown from the input, so Claude has less data to handle and the summary is simpler and more uniform.",
        "Use a fresh chat each day, so that earlier summaries in the conversation do not influence the structure of the new one.",
        "Add a line asking Claude to be more consistent this week and to keep the same style as the previous summaries.",
        "Specify an exact output structure, for example a table with fixed columns and a three-bullet commentary."
      ],
      "answer": [
        0,
        4
      ],
      "explanation": "Inconsistent format comes from an unspecified structure; missing items come from unstated completeness requirements. Specify both explicitly, including how to handle gaps.\n\nB is incorrect: Removing data makes the summary less complete, not more.\n\nC is incorrect: Changing chats does not define format or completeness.\n\nD is incorrect: A general request does not define what consistency means.",
      "sources": [
        "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices"
      ]
    },
    {
      "id": "associate-foundations-community-mix-2-42",
      "scenario": "",
      "domain": 1,
      "stem": "Claude keeps writing 800-word answers for Joel at Relecloud when he wants a few sentences. His prompt says, \"Don't be too wordy.\"\n\nWhat is the most effective fix?",
      "options": [
        "Repeat \"don't be wordy\" several times in the prompt so that the instruction carries more weight.",
        "Say concretely what you want: \"Answer in three sentences or fewer.\"",
        "Ask Claude to explain why its answers are so long, so it becomes aware of the problem and adjusts.",
        "Switch to the most capable model, which is better at judging the right length for each question."
      ],
      "answer": 1,
      "explanation": "Vague or negative instructions leave room for interpretation. Saying what you want, with a concrete measure, is more reliable than saying what to avoid.\n\nA is incorrect: Repetition does not define what length is acceptable.\n\nC is incorrect: An explanation does not change the next output; a clear instruction does.\n\nD is incorrect: Model choice does not fix an unclear length requirement.",
      "sources": [
        "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices"
      ]
    },
    {
      "id": "associate-foundations-community-mix-2-43",
      "scenario": "",
      "domain": 3,
      "stem": "Every week, Oliver at Acme Logistics asks Claude questions about the same carrier contracts, rate cards and escalation procedures. He re-uploads the same five files and re-explains his role each time.\n\nWhich Claude feature best fits this recurring work?",
      "options": [
        "A Project with the five files in its knowledge and instructions describing his role and preferred style.",
        "A new standalone chat each week with the files re-attached.",
        "The research feature, so Claude can search for and gather the latest versions of his contracts each time he asks a question.",
        "A shared artifact that combines the five files into one reference document."
      ],
      "answer": 0,
      "explanation": "Projects are self-contained workspaces with their own knowledge base and instructions that apply to every chat in the project. They suit recurring work on the same materials.\n\nB is incorrect: This is exactly the repetitive set-up he wants to avoid; nothing persists between standalone chats by design.\n\nC is incorrect: His contracts are internal documents, not web content; research is for multi-source investigation, often on the web.\n\nD is incorrect: Artifacts are outputs Claude creates, not a store of reference documents and instructions for future chats.",
      "sources": [
        "https://support.claude.com/en/articles/9517075-what-are-projects"
      ]
    },
    {
      "id": "associate-foundations-community-mix-2-44",
      "scenario": "",
      "domain": 1,
      "stem": "A procurement officer pastes three documents into one message: last year's supplier code of conduct, this year's revised version and a supplier's email asking about the rules. She asks Claude to draft a reply. The draft quotes a payment term that was removed in the revision. What change to her prompt would most likely have prevented this?",
      "options": [
        "Ask Claude to read all three documents more carefully before replying and to double-check the payment terms.",
        "Remove the supplier's email so that Claude can focus only on the two versions of the code of conduct.",
        "Label each document, state that the revised code is the only authority for the reply, and say the old one is for comparison.",
        "Ask Claude to take the role of a senior procurement lawyer, so that it knows to apply the correct and current version of the supplier rules."
      ],
      "answer": 2,
      "explanation": "C is right because unlabeled source material leaves Claude to guess which version governs; naming each document and saying which one is authoritative is context Claude cannot have by default.\n\nA fails because a request for care does not tell Claude which version wins.\n\nB fails because the email is the request being answered, and removing it does not resolve the conflict between the two versions.\n\nD fails because a role does not tell Claude which of two conflicting documents is current.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-2-45",
      "scenario": "",
      "domain": 3,
      "stem": "You need to sort 400 short customer comments into five well-defined themes today. Speed matters more than nuance. Which approach fits?",
      "options": [
        "Haiku with the five themes clearly defined, then a spot-check of a sample",
        "Opus at the highest effort, for maximum quality on every one of the comments",
        "Research mode, so each theme is backed by sources from outside the company",
        "One comment per chat, so each of the 400 comments gets Claude's full attention"
      ],
      "answer": 0,
      "explanation": "Quick, well-defined tasks at volume are Haiku's case, and a sample check keeps the quality honest (A). Opus (B) spends time and cost on a task that doesn't need deep reasoning. Research mode (C) searches for current sources, which this task doesn't need. D wastes hours.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-2-46",
      "scenario": "",
      "domain": 3,
      "stem": "An operations lead wants to turn raw meeting notes into a polished one-page layout that colleagues can view and tweak, and she wants to iterate on it visually. Which capability is most suitable?",
      "options": [
        "Memory, so Claude keeps the notes for later.",
        "An Artifact for the document or page.",
        "A connector to the team's shared calendar.",
        "Research across her meeting notes."
      ],
      "answer": 1,
      "explanation": "B is right because Artifacts present standalone content that she can refine.\n\nA fails because memory does not produce documents.\n\nD fails because the content comes from her notes, not external sources.\n\nC fails because a calendar connector does not format a document.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-2-47",
      "scenario": "",
      "domain": 2,
      "stem": "A project lead has a Claude draft of a status update for the executive team. It is accurate but written like a long essay. Executives read on their phones between meetings. Which two edits best adapt it? (Choose two.)",
      "options": [
        "Keep all details because executives like to see everything.",
        "Add more technical terms so the update shows the team's depth of expertise.",
        "Lead with the decision needed and the three headline points.",
        "Cut to a short, scannable format with the key dates and risks stated plainly.",
        "Add a full appendix with every supporting figure so nothing is lost."
      ],
      "answer": [
        2,
        3
      ],
      "explanation": "C is right because leading with the decision serves the executive reader.\n\nD is right because brevity and scannable structure fit a phone-reading channel.\n\nA fails because detail overload loses the reader.\n\nB fails because technical terms reduce clarity for executives.\n\nE fails because a full appendix adds length for readers who need the essentials on a small screen.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-2-48",
      "scenario": "",
      "domain": 4,
      "stem": "A regional director new to AI asks her assistant what Claude will be able to do once her Gmail and Google Calendar connectors are set up. Which two statements describe the capability accurately, without overstating or understating it? (Choose two.)",
      "options": [
        "It can search and summarize her mail and calendar, within the account she connects and what that account can see.",
        "It will watch her inbox in the background and alert her to urgent messages on its own, without being asked.",
        "It can misread or miss messages, so commitments it pulls out should be checked before she acts on them.",
        "It can read her whole team's mailboxes, so its weekly summaries will cover everything the team discussed.",
        "Email is too unstructured for it to handle, so the connector is useful only for checking meeting times."
      ],
      "answer": [
        0,
        2
      ],
      "explanation": "A is right because the Google Workspace connectors mirror the permissions of the connected account.\n\nC is right because summaries of real mail can still contain errors or omissions, so the person stays responsible for acting on them.\n\nB fails because Claude reaches connected data when she asks a question or requests an action, not by monitoring in the background.\n\nD fails because access is limited to her own account and what it can already see.\n\nE fails because it understates a real capability.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-2-49",
      "scenario": "",
      "domain": 2,
      "stem": "Claude drafts a competitor comparison and states three market-share figures in a confident tone. The associate already has the vendor's published annual report open on screen. What should the associate do before circulating the draft?",
      "options": [
        "Check the three figures against the annual report and correct any that differ.",
        "Ask Claude to rate how confident it is in each figure and flag the weak ones.",
        "Re-run the same prompt twice and keep the version whose figures agree across runs.",
        "Add a note to the draft saying figures are AI-generated and may need confirmation."
      ],
      "answer": 0,
      "explanation": "Principle: Fluency and confidence are properties of the writing, not of the facts. When an authoritative source is available, checking the specific claim against it is the only step that establishes accuracy.\n\nA. Correct. An authoritative source is already at hand, so each claim can be settled directly. Confidence in the wording carries no evidence; the report does.\n\nB. This surfaces the model's own uncertainty signal, which can occasionally hint at weak spots, but a self-rating is not evidence. A stated figure can be wrong while the model reports high confidence.\n\nC. Repeating the prompt tests only whether the output is stable, not whether it is true. A consistently repeated wrong number looks reassuring and remains wrong.\n\nD. A disclosure label manages expectations and is sometimes appropriate, but here it hands the verification burden to readers when the source needed to resolve it is already open.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-2-50",
      "scenario": "",
      "domain": 3,
      "stem": "A team lead wants to explore a one-off side project with Claude. She does not want anything from it to shape Claude's memory of her usual work, but she wants the chat to stay in her history so that she can search for it later. What should she do?",
      "options": [
        "Start an incognito chat, since it keeps the conversation out of memory while keeping it in her chat history.",
        "Turn memory off for that one chat from the chat's options before she sends her first message.",
        "Have the chat as normal and delete it afterward, since deleting a chat also removes its memories.",
        "Turn memory off across her whole account until the side project ends, then switch it back on."
      ],
      "answer": 1,
      "explanation": "B is right because turning memory off for a single chat, before the first message, means Claude neither uses nor saves memory in that chat, while the chat stays in her history and remains searchable.\n\nA fails because incognito chats are not saved to chat history, so she could not find it later.\n\nC fails because deleting a conversation does not remove the memory entries generated from it.\n\nD fails because switching memory off for the whole account also stops Claude using memory in her usual work, when a single-chat control does the job.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-2-51",
      "scenario": "",
      "domain": 2,
      "stem": "Tom, a new team lead at Blue Yonder Airlines, says: \"Claude's answers sound so confident that I assume they are correct.\"\n\nWhat is the most accurate response?",
      "options": [
        "Accuracy problems mainly affected older models, so with a current model confident answers can usually be used as they are.",
        "Claude sounds confident mainly when its answer comes from sources it has checked, so tone is a reasonable guide.",
        "Confident wording is not evidence of accuracy; important claims still need checking.",
        "If Claude were unsure about an answer, it would normally say so or decline, so a confident answer can generally be trusted."
      ],
      "answer": 2,
      "explanation": "Language models produce fluent text whether or not the content is correct. Evaluate claims on their evidence, not on how assured they sound, and scale the checking to how much the output matters.\n\nA is incorrect: All language models can make mistakes; newer models reduce but do not eliminate them.\n\nB is incorrect: Confidence of tone is a writing style, not a signal that verification has happened.\n\nD is incorrect: Claude can express uncertainty, but it does not reliably flag every answer that might be wrong.",
      "sources": [
        "https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations"
      ]
    },
    {
      "id": "associate-foundations-community-mix-2-52",
      "scenario": "",
      "domain": 5,
      "stem": "Acme Logistics' shared customs-guidance Project has grown over a year. Several team members have uploaded slightly different versions of the same export checklist, and answers sometimes quote different requirements.\n\nWhat should the Project owner do?",
      "options": [
        "Add an instruction telling Claude to combine the requirements from every version, so no requirement is missed.",
        "Leave the versions in the knowledge, so Claude can compare them and choose the most complete one for each answer.",
        "Keep one approved, dated version of the checklist, remove the duplicates, and agree who may update it.",
        "Delete the Project and start a new one each quarter."
      ],
      "answer": 2,
      "explanation": "Knowledge needs curation. One approved, dated version per document, plus clear ownership of changes, keeps answers consistent.\n\nA is incorrect: Combining conflicting versions can produce requirements the approved checklist does not contain; the fix is one approved version.\n\nB is incorrect: Conflicting versions in knowledge cause conflicting answers; Claude cannot know which is approved.\n\nD is incorrect: Rebuilding regularly loses useful configuration and does not fix the version-control problem.",
      "sources": [
        "https://support.claude.com/en/articles/9519177-how-can-i-create-and-manage-projects"
      ]
    },
    {
      "id": "associate-foundations-community-mix-2-53",
      "scenario": "",
      "domain": 5,
      "stem": "A team is deciding which two changes will most improve a shared Project whose answers have become unreliable. The Project holds ninety documents spanning four years, its instructions are two years old, and the team's process changed substantially in the spring. Which two changes? Select TWO.",
      "options": [
        "Rename the Project so its title reflects the current programme rather than the previous one.",
        "Ask every member to start their questions with a summary of what they already know.",
        "Give every member edit access so anyone can correct a problem the moment they notice it.",
        "Retire the documents that describe the process as it stood before the spring change.",
        "Rewrite the instructions so they describe how the team works now rather than two years ago."
      ],
      "answer": [
        3,
        4
      ],
      "explanation": "Both halves of a Project have gone stale: the knowledge still describes a superseded process, and the instructions still describe how the team worked two years ago. Bringing each into line with current practice addresses the two things answers are actually built from.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-2-54",
      "scenario": "",
      "domain": 5,
      "stem": "A consultant runs all client work in one Project with memory on. This week, a draft for Client A mentioned the internal codename of Client B's project. The instructions and knowledge files haven't changed. What is the right fix?",
      "options": [
        "Remove Client B's files from Project knowledge, so that Claude can no longer read them",
        "Switch to a more capable model that keeps different clients' details apart more reliably",
        "Delete the memories about Client B, and give each client its own Project so memory stays scoped to one client",
        "Add an instruction telling Claude never to mention other clients' names, codenames, or projects in any of its drafts"
      ],
      "answer": 2,
      "explanation": "Details from another work stream are the signature of memory accumulated across clients, so the fix is to clean that memory and separate the work streams (C). An instruction (D) papers over context that shouldn't be shared at all. A stronger model (B) doesn't change what Claude remembers. The knowledge files (A) haven't changed, so they can't explain the new behavior.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-2-55",
      "scenario": "",
      "domain": 2,
      "stem": "A team lead asks Claude to adapt a project update for a Slack channel. Colleagues read it on phones between meetings and want the status and the one action needed at a single glance, in the style of a normal chat message rather than a document. Claude's first draft was a formal, multi-section report with headings. Which revision best meets those needs?",
      "options": [
        "Keep the report as is but add a bolded summary line and a linked contents list at the top, for jumping to a specific section.",
        "Save the report as a PDF and post it in the channel with a one-line teaser, leaving the full detail in the attached file.",
        "Rewrite it as a brief post with no headings, opening with the status and the one action needed, then three short bullets.",
        "Keep the report's sections but cut each to one short sentence and bold the key figure in each, leaving the structure intact."
      ],
      "answer": 2,
      "explanation": "A. Incorrect. A summary line and contents list leave the formal multi-section report in place and add navigation on top of it. The readers wanted a chat-style message they can take in at a glance, not a document they must scroll and jump through.\n\nB. Incorrect. The update itself is not rewritten for the channel. Readers on phones must open an attachment to learn anything beyond the teaser, which costs more effort than a message they can read in the feed.\n\nC. Correct. A brief post that opens with the status and the one required action, followed by three short bullets and no headings, fits the stated audience and channel: a chat-style message that can be read at a glance on a phone. Naming the audience and where the output will be used is what lets Claude adapt its format.\n\nD. Incorrect. Trimming every section to one sentence shortens the text but keeps the report structure the readers did not want. The required action stays spread across several labelled parts instead of leading the message.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-2-56",
      "scenario": "",
      "domain": 5,
      "stem": "An operations manager has a Project for monthly vendor reviews with instructions and a standing scorecard. This week only, she must review one unusual supplier contract that will not be needed again. Where should the contract go?",
      "options": [
        "Package the contract's terms as a Skill, so Claude can load them when a review starts in the Project",
        "Attach the contract to the chat where the review happens, so Claude can read it while answering there",
        "Add the contract's key clauses to the Project instructions, so Claude applies them in its Project replies",
        "Upload the contract to the Project knowledge, so Claude can search it when answering in the Project"
      ],
      "answer": 1,
      "explanation": "A. Incorrect. A Skill packages a reusable procedure that Claude loads when a matching task comes up. One supplier's contract is a single document, not a repeatable procedure, and it will not be needed after this review.\n\nB. Correct. Attaching the file to the chat where the review happens gives Claude the contract for that conversation only. The Project's instructions and knowledge stay limited to the material the monthly reviews reuse.\n\nC. Incorrect. Project instructions set standing behavior for the Project's replies. Clauses from one supplier's contract are reference material, and placing them there would shape later monthly reviews that have nothing to do with that supplier.\n\nD. Incorrect. Project knowledge persists and can be searched in later chats of the Project. Storing a contract that will not be needed again leaves it there for future reviews, where it adds clutter and can be pulled into unrelated answers.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-2-57",
      "scenario": "",
      "domain": 1,
      "stem": "An operations lead uploads a 40-page supplier policy and asks Claude to summarise it. The summary is accurate and evenly weighted across all sections, but the lead actually needs to know what changed for the warehouse team. They are about to try again.",
      "options": [
        "Ask for a summary in half the length, so only the most important points survive the cut.",
        "Upload the previous version of the policy alongside it and ask for a summary of both documents together.",
        "Ask for the summary in bullet points rather than prose, which makes the relevant items easier to spot.",
        "Say the summary is for warehouse supervisors and should cover what they must now do differently."
      ],
      "answer": 3,
      "explanation": "A summary with no stated purpose defaults to even coverage, because Claude has no basis for deciding what matters. Naming the reader and the decision the summary serves converts it from a recap into a filter.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-2-58",
      "scenario": "",
      "domain": 4,
      "stem": "A colleague opens Claude and types 'help me with the Q3 board deck.' The results are unfocused. What should be defined before prompting?",
      "options": [
        "The deliverable, its audience, the source material, and what a good result looks like",
        "The slide color scheme, the fonts, the template, and how many slides the deck should have",
        "Nothing; Claude should infer it from the name of the deck and the quarter",
        "Which model to use, and whether to turn on extended thinking for it"
      ],
      "answer": 0,
      "explanation": "Solution design starts from the task: what you need, for whom, from which sources, and how you'll judge it (A). Model choice (D) comes later and won't rescue an undefined task. Claude can't infer goals nobody has stated (C). Colors (B) are a detail of the deliverable.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-2-59",
      "scenario": "",
      "domain": 6,
      "stem": "A support associate at a health insurer receives a member asking whether one specific medication is covered under their plan. Which use of Claude is appropriate here?",
      "options": [
        "Ask Claude to state whether the medication is covered under this member's plan so the answer goes out immediately",
        "Ask Claude to draft a plain-language explanation of how coverage works, then verify this member's status in the plan system",
        "Ask Claude to estimate how likely coverage is from how similar medications are usually treated, and send that to the member",
        "Avoid using Claude for any member-facing question and answer this one by hand from the plan's own policy manual"
      ],
      "answer": 1,
      "explanation": "Principle: Split the task: use AI for the general, checkable part and pull person-specific facts from the system that actually holds them.\n\nA. This is fast and directly answers what was asked. The model has no access to this member's actual plan record, so a confident coverage statement could be wrong in a way the member will act on financially.\n\nB. Correct. It uses Claude for what it is reliable at, clear explanation of a general process, and takes the member-specific fact from the authoritative system of record before the reply goes out.\n\nC. A likelihood estimate feels more careful than a flat yes, and it is useful framing internally. Sent to a member it still reads as guidance about their own coverage, and it is still not grounded in their record.\n\nD. Working only from the manual guarantees accuracy of the source, but it discards drafting help that carries no risk at all. Explaining a general process with AI assistance is squarely within appropriate use.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-2-60",
      "scenario": "",
      "domain": 5,
      "stem": "Isabel at Fabrikam Retail uses the Gmail connector and asks Claude to summarise the PDF invoices attached to supplier emails from last week. Claude lists the emails and attachment names but cannot summarise the invoice contents.\n\nWhat is the most likely reason?",
      "options": [
        "Claude cannot read any PDF in any context.",
        "Gmail exposes message content and attachment metadata, not attachment contents; she should add the PDFs to the chat directly.",
        "The Gmail connector has lost its authorisation, so it can see email headers but not files; she should disconnect and reconnect it.",
        "Invoice PDFs need a more capable model to interpret tables, so she should switch models and ask again."
      ],
      "answer": 1,
      "explanation": "As of 2026-10-24, the Gmail connector exposes message content and attachment metadata, not attachment contents. Knowing each connector's scope helps users pick the right route for the data they need.\n\nA is incorrect: Claude can read PDFs uploaded directly or retrieved from supported sources such as Drive.\n\nC is incorrect: Listing emails and attachment names shows it is working within its normal scope.\n\nD is incorrect: Model choice does not change what data the connector makes available.",
      "sources": [
        "https://support.claude.com/en/articles/10166901-use-google-workspace-connectors"
      ]
    },
    {
      "id": "associate-foundations-community-mix-2-61",
      "scenario": "",
      "domain": 4,
      "stem": "An HR team's leave workflow has Claude approving or denying each request and emailing the employee at once. Decisions depend on team coverage that only the manager knows, and a denial can make an employee miss a booked event, which an appeal cannot undo. Which redesign best reduces over-delegation while keeping Claude's time savings?",
      "options": [
        "Claude decides each request using the leave policy and a shared team calendar, and managers get a weekly summary of the decisions sent.",
        "Claude decides each request using the leave policy, and a second Claude session rechecks the denials against the policy before emails go out.",
        "Claude decides each request using the leave policy, and the email says a denial can be appealed to the manager within seven days.",
        "Claude checks each request against the leave policy and recommends a decision with reasons, and the manager decides and sends the email."
      ],
      "answer": 3,
      "explanation": "A. A calendar shows who is booked off, but the coverage judgment rests with the manager, and Claude would still send decisions on its own. A weekly summary reaches managers after the emails are out, so a wrong denial that costs someone a booked event has already happened.\n\nB. A second Claude session only repeats a policy check. It has no access to the coverage knowledge that only the manager holds, and no accountable person weighs in before a denial that cannot be undone is emailed.\n\nC. An appeal window opens only after the employee has received the denial. A denial can already have caused a missed event that an appeal cannot undo, so a human decision has to come before the email, not after.\n\nD. Claude keeps the routine policy check and the reasoning, which preserves most of the time savings. The coverage judgment and the final decision move to the manager, who holds the missing knowledge and acts before any irreversible email is sent.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-2-62",
      "scenario": "",
      "domain": 6,
      "stem": "A marketing coordinator finds a free 'campaign toolkit' Skill on a forum, packaged as a download from an author she does not know. It promises to automate her reporting. What should she do before using it?",
      "options": [
        "Ask Claude whether the Skill is safe to use, and enable it if Claude raises no concerns about it",
        "Enable it, and watch the first few reports closely for anything that looks wrong or out of place",
        "Enable it only in incognito chats, so that it cannot reach any of her saved conversations",
        "Follow her organization's approval process, and have the Skill's contents reviewed before use"
      ],
      "answer": 3,
      "explanation": "A Skill can carry instructions and scripts that act on whatever is in the conversation, so one from an unknown source should be reviewed and approved before it is enabled; Skills from trusted or organization-approved sources are the safer choice. Watching outputs does not reveal what a script does in the background, and incognito controls history and memory, not what a Skill can do.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-2-63",
      "scenario": "",
      "domain": 4,
      "stem": "A facilities lead is preparing an office-relocation plan with Claude. At the requirements stage she set a fit-out budget ceiling of $400,000. After the research and analysis stages, Claude's synthesized plan recommends a site whose fit-out estimate is $520,000, and the summary does not mention the budget. What is the best next step?",
      "options": [
        "Present the plan as it is, since the board can decide whether to raise the budget once it sees the preferred site.",
        "Restart from the research stage with a narrower search, since research must have collected the wrong set of sites.",
        "Ask Claude to lower the fit-out estimate until the site fits the budget ceiling, keeping the recommended site and the rest of the plan unchanged.",
        "Check the plan against the requirements set at the start, and have Claude revise within the ceiling or set out the trade-off."
      ],
      "answer": 3,
      "explanation": "D is right because the requirements set at the start are the test for the final plan: the synthesis must either respect the budget ceiling or make the trade-off explicit for the decision makers.\n\nA fails because it hides a breach of a stated constraint inside an unchanged recommendation.\n\nB fails because the research may be fine; the gap is that the synthesis ignored a requirement.\n\nC fails because changing an estimate to fit the budget falsifies the analysis instead of revising the plan.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-2-64",
      "scenario": "",
      "domain": 5,
      "stem": "A manager at Humongous Insurance asks why her Project instructions explain the reasons behind rules, such as \"Avoid jargon because most readers are new policyholders\", instead of just listing the rules.\n\nWhat is the main benefit of giving reasons?",
      "options": [
        "Reasons make instructions longer and more detailed, and longer instructions consistently produce better results.",
        "Claude tends to ignore rules that have no reason attached, so every rule needs a justification to be followed.",
        "Reasons mainly help auditors and colleagues understand the instructions later, rather than affecting answers.",
        "Knowing why a rule exists helps Claude apply it sensibly in situations the rule did not anticipate."
      ],
      "answer": 3,
      "explanation": "Explaining the purpose behind an instruction lets Claude generalise it correctly, for example simplifying technical terms in a new kind of document because it understands who the readers are.\n\nA is incorrect: Length alone does not improve results; the value comes from the context reasons provide.\n\nB is incorrect: Claude follows clear rules without reasons; reasons improve judgement in edge cases.\n\nC is incorrect: Reasons do help people, but the main benefit is that Claude applies the rule better in unanticipated cases.",
      "sources": [
        "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices"
      ]
    },
    {
      "id": "associate-foundations-community-mix-2-65",
      "scenario": "",
      "domain": 1,
      "stem": "A recruiter wants Claude to draft a rejection email to a finalist. She writes: 'Write a polite rejection email.' She wants the message to be warm, under 120 words, to mention that the team was impressed by the case study, to avoid giving a reason for the decision, and to keep the door open for future roles. Which prompt is most likely to produce a usable first draft?",
      "options": [
        "You are an experienced recruiter. Write a polite rejection email to a finalist, and check it carefully for tone and mistakes before you answer.",
        "Write a polite rejection email to a finalist. After I read it, I will tell you what to change about the tone, length and content.",
        "Write the most polite and professional rejection email you can for a finalist, choosing the warmest possible wording so that they leave the process with a good impression.",
        "Write a warm rejection email to a finalist, under 120 words, that praises their case study, gives no reason for the decision and invites future applications."
      ],
      "answer": 3,
      "explanation": "D is right because it states the audience, length, tone, content to include and content to avoid in one request.\n\nC fails because 'most polite' and 'warmest possible' are vague and leave out every real constraint.\n\nA fails because a role and a request for care are not a specification, and none of the preferences are given.\n\nB fails because it deliberately withholds constraints that were already known and forces avoidable rounds of revision.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-2-66",
      "scenario": "",
      "domain": 2,
      "stem": "Coho Winery uses Claude for several tasks: brainstorming social media hashtags, drafting internal meeting agendas, summarising staff survey comments, and drafting the allergen statement printed on product labels.\n\nWhich output most clearly requires formal expert review before use?",
      "options": [
        "The hashtag brainstorm, because posts are public and any wording could be seen by customers.",
        "A first-pass summary of survey comments for the team to discuss.",
        "The allergen statement for product labels.",
        "The internal meeting agenda, because it sets the decisions the leadership team will discuss."
      ],
      "answer": 2,
      "explanation": "Review effort should scale with impact. Content that affects health, legal compliance or public safety, such as allergen labelling, needs expert sign-off. Low-stakes internal drafts need only a sensible read-through.\n\nA is incorrect: Hashtags are low-risk and easy to adjust; a quick read is enough.\n\nB is incorrect: Internal discussion material deserves a sense check, but errors are lower-stakes than safety-critical label content.\n\nD is incorrect: An agenda is internal and easily corrected in the meeting itself.",
      "sources": [
        "https://www.anthropic.com/legal/aup"
      ]
    },
    {
      "id": "associate-foundations-community-mix-2-67",
      "scenario": "",
      "domain": 3,
      "stem": "A project manager has been in one chat for weeks on a product launch. Claude has started referring to a feature that was dropped and mixing up dates. What is the best approach?",
      "options": [
        "Keep going in the same chat and correct each wrong feature or date as soon as it appears in a reply.",
        "Have Claude summarize the current decisions, check the summary, and start a fresh chat or Project with it.",
        "Delete the chat and begin a new one from nothing, re-explaining the whole launch plan from her own memory.",
        "Switch to a more capable model in the same chat so it can keep the dates straight."
      ],
      "answer": 1,
      "explanation": "B is right because long chats accumulate stale details, so a checked summary carried into a clean start preserves what is right.\n\nA fails because patching leaves the stale context in place.\n\nD fails because the context is the problem.\n\nC fails because it throws away the decisions that were correct.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-2-68",
      "scenario": "",
      "domain": 6,
      "stem": "A team lead observes that a colleague sends Claude-generated customer emails without reading them, and one contained a wrong refund policy. Which Diligence lapse is this, and what is the best response?",
      "options": [
        "A model accuracy issue: switch the team to a more capable model so customer emails no longer contain policy errors.",
        "Unreviewed output went to a customer: address it by requiring a review step before sending and reinforcing accountability.",
        "A knowledge issue only: upload the current refund policy to the team's Project so that Claude quotes it correctly from now on.",
        "A policy issue: ban Claude-drafted customer emails, since one error shows the tool cannot be trusted with customers."
      ],
      "answer": 1,
      "explanation": "B is right because the lapse is sending external output nobody reviewed, so the fix is a review step and clear accountability.\n\nA fails because a stronger model can still err, and the missing review remains.\n\nC fails because better knowledge helps accuracy but leaves unreviewed emails going to customers.\n\nD fails because a ban is disproportionate when a review step closes the gap.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-2-69",
      "scenario": "",
      "domain": 1,
      "stem": "At Harbourline Logistics, an analyst asks Claude to summarize the quarterly carrier performance file and gets back something accurate but too general for the operations review. Two colleagues submit the same request and get the same flat result. Which cause should the analyst address first?",
      "options": [
        "The file is long, so a trimmed excerpt should be pasted in place of the whole document.",
        "The model tier is too light for analytical work, so the request should be rerun on a stronger one.",
        "The request named no audience and no decision, so nothing signalled which details mattered.",
        "The conversation includes no sample output, so an example should be attached before anything else."
      ],
      "answer": 2,
      "explanation": "Principle: When the same weak result reproduces across people, the request is the variable to inspect, not the material or the model. Vague output most often traces to an unstated audience, decision, or success criterion.\n\nA. Trimming the input can help when a document genuinely exceeds what fits, but nothing here points to that: the output is accurate, so the material was read. Shrinking the input removes detail without telling Claude which detail to keep.\n\nB. A stronger tier does help on genuinely hard reasoning, and it is a fast thing to try. It does not help here, because every tier will produce a general answer to a general request.\n\nC. Correct. Three people wrote effectively the same vague ask and got the same vague result, which points at the request, not the material or the model. Naming who reads it and what they must decide tells Claude what to include and what to drop.\n\nD. An example is a strong way to pin down shape and depth, and would likely improve the next draft. It is a second move, though: without knowing the audience, the example only teaches formatting, not relevance.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-2-70",
      "scenario": "",
      "domain": 1,
      "stem": "You want campaign ideas for a product launch. Which prompting strategy fits brainstorming?",
      "options": [
        "Ask for many varied ideas first (say, 20), then narrow them with your criteria in a follow-up",
        "Ask for the single best idea, so you don't have to sort through a long list of them",
        "Give no context at all, so Claude is unconstrained and free to surprise you",
        "Ask for a short list of ideas with final budgets and timelines already attached to each one of them"
      ],
      "answer": 0,
      "explanation": "Brainstorming works best as volume and variety first, then judgment (A). Asking for one best idea (B) skips the exploration. Budgets (D) belong to a later planning step. With no context (C), the ideas won't fit your product or audience.",
      "sources": []
    }
  ]
};
