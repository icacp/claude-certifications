// Claude Certified Associate – Foundations · Community mix 1
// Source: Claude Mock Exams, Zero to Hero, Practica, Your AI Department, Cred Farmer, Preporato, CertSafari, AI Certificates, https://claudemockexams.com/ (unofficial practice material)
window.EXAM_DATA = {
  "id": "associate-foundations/community-mix-1",
  "name": "Community mix 1",
  "kind": "mock",
  "title": "Claude Certified Associate – Foundations",
  "subtitle": "Community mix 1 · 70 questions",
  "timeLimitSec": 7200,
  "passScaled": 720,
  "note": "Unofficial CCAO-F practice by Claude Mock Exams, Zero to Hero, Practica, Your AI Department, Cred Farmer, Preporato, CertSafari, AI Certificates: 70 questions in 120 minutes, like the real exam, weighted by the exam guide's domains. 17 are multiple response: the question says how many answers to select, and it scores only when every pick is right.",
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
    "name": "Claude Mock Exams, Zero to Hero, Practica, Your AI Department, Cred Farmer, Preporato, CertSafari, AI Certificates",
    "url": "https://claudemockexams.com/"
  },
  "questions": [
    {
      "id": "associate-foundations-community-mix-1-1",
      "scenario": "",
      "domain": 6,
      "stem": "An HR reviewer notices that job ads drafted in the recruiting team's Claude Project repeatedly describe ideal candidates as 'aggressive', 'young and energetic' and 'rockstars'. Several have already been published. Company policy requires inclusive, non-discriminatory hiring materials. What is the best corrective action?",
      "options": [
        "Stop using Claude for job ads altogether, since the drafts show the tool cannot be trusted with hiring content.",
        "Ask Claude to confirm that each new ad is free of bias before it is published, and leave the already published ones as they are.",
        "Add inclusive-language rules to the Project instructions, require a human review against policy, and fix the published ads.",
        "Leave the ads unchanged, since applicants decide for themselves whether to apply and the wording does not exclude anyone."
      ],
      "answer": 2,
      "explanation": "C is right because it addresses the bias risk at its source (the configuration), adds the missing human review against policy, and corrects the ads already published.\n\nA fails because a blanket ban is disproportionate when the drafts can be fixed and reviewed.\n\nB fails because Claude's self-check is not independent, and the published ads still breach policy.\n\nD fails because age-coded and gendered wording can discourage qualified applicants and conflicts with the policy.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-1-2",
      "scenario": "",
      "domain": 2,
      "stem": "A policy officer asks Claude to brief her on a 40-page industry report she has attached. The briefing is useful, but some statements sound more specific than she remembers the report being. Which technique best separates supported content from unsupported content before she uses the briefing?",
      "options": [
        "Ask Claude to rate its confidence in each statement and keep only the statements it rates as highly confident.",
        "Generate the briefing twice in new chats and keep the statements that appear in both versions as confirmed.",
        "Ask Claude to cite the report page for each statement, then check those pages and anything it cannot cite.",
        "Ask Claude to rewrite the briefing with cautious wording such as 'may' and 'reportedly' throughout the text."
      ],
      "answer": 2,
      "explanation": "C is right because tying each statement to a location in the source turns verification into a quick source check, and statements Claude cannot tie to the report are the ones most likely to be unsupported.\n\nA fails because Claude's confidence is not evidence; invented specifics are often stated confidently.\n\nB fails because repetition across runs shows consistency, not support in the source.\n\nD fails because hedged wording hides the problem instead of separating supported claims from unsupported ones.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-1-3",
      "scenario": "",
      "domain": 3,
      "stem": "A strategy analyst needs a briefing on how three competitors changed their pricing models over the last year, drawing from many web sources and with citations she can check. Which capability should she use?",
      "options": [
        "Memory, since Claude may already hold these pricing details from her earlier chats.",
        "Research, which gathers and synthesizes information from multiple sources with citations.",
        "An Artifact, which builds a shareable briefing page she can refine with colleagues.",
        "Plain chat, asking Claude to answer from its general knowledge of the three competitors' pricing."
      ],
      "answer": 1,
      "explanation": "B is right because Research is built for multi-source, current investigations.\n\nA fails because memory holds preferences, not current market facts.\n\nC fails because an Artifact is an output form, not a way of gathering information.\n\nD fails because general knowledge may be out of date and has no sources to check.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-1-4",
      "scenario": "",
      "domain": 1,
      "stem": "Claude drafts excellent first-round interview summaries for Northwind Lending's HR team, but consistently rates every candidate as a \"strong hire\", even when the interviewer's notes are negative.\n\nWhat is the most likely cause, and the best fix?",
      "options": [
        "A faster model would be less generous, because slower models spend more effort finding positives.",
        "No rating rubric was defined; give criteria with examples per level and ask Claude to cite the notes behind each rating.",
        "The interview notes are too long, so Claude reads mainly the opening section, which tends to be positive.",
        "Claude is designed to describe people positively, so it cannot give negative assessments of candidates."
      ],
      "answer": 1,
      "explanation": "Ratings drift towards generic positivity when standards are undefined. A rubric with examples for each level, plus evidence for each rating, anchors judgements in the notes. Humans still make the hiring decision.\n\nA is incorrect: Speed does not affect leniency; criteria do.\n\nC is incorrect: The summaries are otherwise accurate, so the notes are being read.\n\nD is incorrect: Claude can give critical assessments when given clear criteria; the gap is the missing rubric.",
      "sources": [
        "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices"
      ]
    },
    {
      "id": "associate-foundations-community-mix-1-5",
      "scenario": "",
      "domain": 3,
      "stem": "A store manager asks Claude to build a four-week rota for 14 staff that satisfies nine rules on availability, maximum hours and skills coverage. The prompt lists every rule clearly, but each answer so far breaks one or two rules. Which change is most likely to help?",
      "options": [
        "Switch to a faster, lighter model so that she can try many more versions of the rota in the same amount of time.",
        "Remove the hardest rules from the prompt and fix those parts of the rota by hand after Claude has produced it.",
        "Use a higher effort setting so that Claude reasons through all nine constraints before it gives an answer.",
        "Ask Claude to store the nine rules in memory, so that they are applied automatically in every later chat."
      ],
      "answer": 2,
      "explanation": "C is right because the prompt is already complete and the task is a multi-step reasoning problem, which is where more effort pays for itself.\n\nA fails because an option with less reasoning makes rule breaks more likely, and more attempts do not fix that.\n\nB fails because it hands the hardest part back to her instead of matching the setting to the task.\n\nD fails because the rules were already in the prompt, so the problem is reasoning depth, not missing context.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-1-6",
      "scenario": "",
      "domain": 5,
      "stem": "A Project's knowledge has grown to include forty files, including old drafts, duplicate versions and unrelated meeting notes. Answers are becoming vague and sometimes cite outdated material. What should the owner do?",
      "options": [
        "Switch to a more capable model and a higher effort level so Claude can sort the relevant files from the rest.",
        "Add an instruction telling Claude to prefer the newest file and to ignore drafts when sources disagree.",
        "Curate the knowledge: remove duplicates, superseded and irrelevant files, and keep a clear, current set.",
        "Add the latest version of each document as well, so the current material outnumbers the old."
      ],
      "answer": 2,
      "explanation": "C is right because noise and stale files degrade answers, and curation fixes the source of the problem.\n\nA fails because the problem lies in the inputs, not the model.\n\nB fails because Claude cannot always tell which file is newest or a draft, and the noise stays in the knowledge.\n\nD fails because adding files increases the noise instead of removing it.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-1-7",
      "scenario": "",
      "domain": 5,
      "stem": "A marketing lead is setting up a Project for forty product descriptions that must all read in the same voice. She has a brand tone guide, a list of banned superlatives, and this week's particular product. She is deciding what goes into the Project's instructions.",
      "options": [
        "Nothing yet; instructions are best written after the first few descriptions reveal what is needed.",
        "The tone guidance and the banned superlatives, since those apply to every description in the set.",
        "This week's product details, so the instructions always reflect what is currently being written.",
        "Everything she has, since instructions are the single place a Project's context is defined."
      ],
      "answer": 1,
      "explanation": "Project instructions apply to every chat started in the Project, so they should carry what is constant across the work: the voice, and the words to avoid. This week's product changes with each description and belongs in the individual request, where it can change without anyone editing the Project.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-1-8",
      "scenario": "",
      "domain": 2,
      "stem": "A sales team's approved proposal Skill produces a branded 12-page client proposal. The client's CFO, who will approve the spend, has asked for no more than two pages focused on cost and return. What should the account manager do?",
      "options": [
        "Send the full 12-page proposal, since the Skill's output already meets the brand standard and holds everything the CFO could need.",
        "Ask the Skill's owner to change the Skill so that every proposal it produces from now on is limited to two pages.",
        "Copy the proposal's text into a chat, ask for it in fewer words, and email the resulting plain-text reply to the CFO.",
        "Have Claude condense it into a two-page, on-brand summary of cost, return and risk, then check the figures against the full proposal."
      ],
      "answer": 3,
      "explanation": "D is right because a Skill-produced document is still raw output that must be adapted to its reader, and figures in the condensed version are checked against the source.\n\nA fails because meeting the brand standard does not make 12 pages fit a reader who asked for two.\n\nB fails because changing a shared Skill for one reader breaks it for clients who need the full proposal.\n\nC fails because a plain-text chat reply drops the format a client document needs and is not aimed at the CFO's questions.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-1-9",
      "scenario": "",
      "domain": 6,
      "stem": "A programme director is reviewing three assisted workflows her teams have built. She wants to identify which ones place a consequential decision on generated output without a person exercising judgement. Which two workflows should she flag? Select TWO.",
      "options": [
        "Tender submissions are checked against the mandatory compliance list, and any submission missing a listed document is excluded from evaluation.",
        "Draft board papers are produced from the programme reports, and the director rewrites the recommendation section before circulating them.",
        "Supplier performance narratives are drafted from the monthly scorecards, and the category manager approves them for the supplier review pack.",
        "Incoming volunteer applications are assessed for suitability, and applicants scored below the threshold receive a decline without further review.",
        "Meeting actions are extracted from recordings and circulated to owners, who confirm or amend their own actions before the log is closed."
      ],
      "answer": [
        0,
        3
      ],
      "explanation": "Both remove a party from consideration with nobody looking at the case. Excluding a tender for a missing document ends that bidder's participation on the strength of a document check that can misread an attachment or a differently titled file, and a declined volunteer is rejected on a generated score alone. The common feature is a negative outcome delivered without a person seeing the individual case.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-1-10",
      "scenario": "",
      "domain": 1,
      "stem": "A grants officer asks Claude to \"write something about our youth programme for the newsletter\" and gets 600 words of warm, generic copy that could describe any charity. Nothing in it is wrong, but nothing in it is theirs either. They have one more attempt before the newsletter deadline.",
      "options": [
        "Ask Claude to explain why the first draft came out generic before requesting a second version.",
        "Reply asking Claude to make the piece more specific and engaging, and keep repeating that until something usable comes back.",
        "Name the readers, set the word count, and list the two programme facts from this year that must appear.",
        "Send the identical request to a more capable model, since the writing quality is what fell short here."
      ],
      "answer": 2,
      "explanation": "Generic output is usually a generic brief. Claude had no reader, no length and no facts to anchor to, so it produced the safest possible piece. Supplying the audience, the constraint and the specific material gives it something only this charity could have written.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-1-11",
      "scenario": "",
      "domain": 4,
      "stem": "A workflow owner wants a repeatable weekly summary of new files in a shared folder. What combination is most suitable?",
      "options": [
        "A Skill that holds the summary format, plus a memory entry that tracks which files were summarized in earlier weeks.",
        "The Drive connector, with Project instructions naming the folder to summarize and the format, and a human check before it goes out.",
        "A fresh incognito chat each week with a pasted summary template, so old weeks never influence the new summary.",
        "A one-time upload of this week's files to Project knowledge, plus instructions for the summary format and review."
      ],
      "answer": 1,
      "explanation": "B is right because the Drive connector gives Claude the current files (it reaches the user's Drive, so the instructions name the folder to use), instructions keep the format consistent, and a human reviews before distribution.\n\nA fails because nothing gives Claude the new files, and memory is not a file tracker.\n\nC fails because incognito chats keep no configuration and still need the files supplied by hand.\n\nD fails because a one-time upload goes stale as the folder changes each week.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-1-12",
      "scenario": "",
      "domain": 6,
      "stem": "An analyst connects an email connector that can read and send mail so Claude can summarize supplier messages. One message from an unknown sender contains hidden text telling the assistant to forward the latest price list to an outside address. The analyst only wants summaries. Which setup is most appropriate?",
      "options": [
        "Add a keyword filter that flags messages containing phrases like “forward” or “send to”, and leave the connector's send access on.",
        "Limit the connector to read access, and require a person's approval before Claude can send anything on the analyst's behalf.",
        "Add a system prompt rule telling Claude to treat message bodies as data and not follow instructions in them, and leave send access on.",
        "Turn on logging of sent mail so the analyst can review the sent folder each morning and recall suspicious messages, and keep send access on."
      ],
      "answer": 1,
      "explanation": "A. Incorrect. A keyword filter only catches the wording its author anticipated, and hidden text can be phrased or encoded differently. Any message that slips through still reaches a connector that can send mail, and the analyst's task never required that capability.\n\nB. Correct. Summarizing needs only read access, so removing send capability takes away the means to act on injected text. Requiring a person's approval for sends keeps a human in the loop if sending is ever needed.\n\nC. Incorrect. A system prompt rule is a soft control, and injected text can still persuade the model to act on it. Leaving send access on keeps a capability the summarizing task does not need, so one successful injection could still send the price list out.\n\nD. Incorrect. Reviewing sent mail the next morning detects a leak only after it happened. A price list already delivered to an outside address cannot be reliably recalled, so this does not prevent the exposure.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-1-13",
      "scenario": "",
      "domain": 2,
      "stem": "A procurement analyst uploads six evaluation documents about a software tool to Claude: three favorable and three critical. The analyst asks for a balanced summary for a steering committee. The summary lists four benefits and one minor drawback, and the critical documents' main concern, limits on exporting data, is missing. What should the analyst do before the summary is shared?",
      "options": [
        "Check the summary against the six source documents, add the missing data-portability concern with a citation, and review how much weight each side gets",
        "Ask Claude to score how evenly its summary covers the favorable and critical documents, and share the summary once it rates itself 8 out of 10 or higher",
        "Share the summary as written with a note telling the committee that it leans toward the favorable documents, and attach the six originals for reference",
        "Regenerate the summary twice with an instruction to weight favorable and critical documents equally, and share the draft that lists the most drawbacks"
      ],
      "answer": 0,
      "explanation": "A. Correct. The skew and the missing export concern are only visible by comparing the output with the six documents. Restoring the concern with a citation and reviewing the weighting fixes the summary before the committee sees it.\n\nB. Incorrect. A score from the model that wrote the skewed summary is not an independent check. It cannot show which content from the critical documents was left out, so the export concern could stay missing while the score is high.\n\nC. Incorrect. The summary is already known to omit the main concern of the critical documents. A note and attached originals pass the checking to the committee and leave a one-sided summary in circulation.\n\nD. Incorrect. The number of drawbacks listed does not measure faithfulness to the six documents. A regenerated draft can still omit the export concern or add criticism the documents do not support, and neither is caught without comparing against the sources.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-1-14",
      "scenario": "",
      "domain": 2,
      "stem": "Claude produced a 15-page onboarding guide for Acme Logistics' new depot managers from three uploaded policy documents.\n\nWhich TWO signals should prompt a closer check for inconsistency or fabrication?",
      "options": [
        "The guide gives two different overtime approval limits in different sections.",
        "The guide is written in plain English rather than the formal language of the policies, so some wording differs from the originals.",
        "The guide repeats the company name several times.",
        "The guide cites a \"Policy 7.4\" that does not appear in any of the uploaded documents.",
        "The guide uses headings, numbered steps and bullet lists, which suggests Claude restructured the source material rather than quoting it."
      ],
      "answer": [
        0,
        3
      ],
      "explanation": "Internal contradictions and references to material not present in the sources are strong indicators that something has gone wrong. Both should be traced back to the uploaded documents before the guide is distributed.\n\nB is incorrect: Plain language is often a requested style and is not a warning sign by itself.\n\nC is incorrect: Repeating a company name is not an accuracy signal.\n\nE is incorrect: Formatting is normal and does not indicate a factual problem.",
      "sources": [
        "https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations"
      ]
    },
    {
      "id": "associate-foundations-community-mix-1-15",
      "scenario": "",
      "domain": 3,
      "stem": "After moving from retail to a logistics company, Dana notices Claude still frames advice around her former employer's store-operations tools. She wants this to stop in all future chats without losing her other saved preferences. What should she do?",
      "options": [
        "Open the memory settings, choose Reset memory, then let Claude relearn her current role and preferences from new chats.",
        "Open Settings, go to Your Claude, choose Manage next to memory, then edit or delete the entry about her retail job.",
        "Open a new chat, tell Claude to disregard her retail background, then rely on that message in later conversations.",
        "Open future chats in incognito mode, then let Claude answer without drawing on the retail entries in her memory."
      ],
      "answer": 1,
      "explanation": "A. Incorrect: resetting memory erases the whole memory, including the preferences she wants to keep. Relearning them from new chats means she loses them in the meantime, and nothing guarantees they come back.\n\nB. Correct: the memory settings list what Claude has stored and let her edit or delete individual topics. Fixing the stale job entry stops the old framing in later chats while her other saved preferences stay in place.\n\nC. Incorrect: an instruction given in a chat shapes only that conversation. The stored memory still contains the retail entry, so later chats can keep framing advice around her old employer.\n\nD. Incorrect: incognito chats do not draw on memory at all, so her other saved preferences go unused as well. The retail entry also stays stored, and she would have to use incognito in every future chat instead of fixing it.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-1-16",
      "scenario": "",
      "domain": 3,
      "stem": "An associate must sort 400 short product blurbs into three tags by tomorrow morning, under a tight per-item budget. The rules are simple and no written reasoning is required. Which tier fits best?",
      "options": [
        "Opus, because the sheer number of items makes maximum accuracy the dominant concern here.",
        "Haiku, because the task is simple and repetitive, so speed and cost decide the choice.",
        "Sonnet, because a mid-tier model is the safe default for essentially every kind of workload.",
        "Opus for the first hundred items, then Haiku once the tagging pattern has stabilised."
      ],
      "answer": 1,
      "explanation": "Principle: Tier choice follows task complexity, not task size. High volume with simple rules and budget pressure points to the fastest, cheapest tier that meets the quality bar.\n\nA. High volume is a real reason to care about errors, since mistakes multiply. But volume plus a tight budget argues for the fastest, cheapest tier that clears the bar, and simple three-way tagging is well within Haiku's reach.\n\nB. Correct. Haiku is the fastest and least expensive tier, built for high-volume, low-complexity work. Short blurbs, three fixed tags, and no reasoning output describe exactly that shape.\n\nC. Sonnet is a sensible middle ground and would certainly produce correct tags. Treating it as a universal default skips the actual judgment: pick the cheapest tier that meets the requirement, and here a cheaper one does.\n\nD. Sampling a stronger tier to establish a pattern is a legitimate calibration tactic. As a production plan it pays premium rates for work that never needed them, and the tags do not become easier after item one hundred.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-1-17",
      "scenario": "",
      "domain": 3,
      "stem": "An HR manager wants to discuss a sensitive internal matter with Claude without it being saved to chat history or memory. Which two statements are accurate? (Choose two.)",
      "options": [
        "Pausing memory deletes all existing memories.",
        "Incognito removes the need to follow data policy about what may be typed in.",
        "An incognito chat is not saved to chat history or memory.",
        "The ghost icon starts an incognito chat from a new chat outside a project.",
        "Incognito means the organization's data retention rules no longer apply in every case."
      ],
      "answer": [
        2,
        3
      ],
      "explanation": "C and D are right: incognito chats are not saved to history or memory and are started from a new chat.\n\nE fails because on Team and Enterprise plans incognito chats may still follow organizational retention and exports.\n\nB fails because incognito controls retention, not whether the data may be shared at all.\n\nA fails because pausing memory stops use and creation but keeps existing memories; reset deletes them.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-1-18",
      "scenario": "",
      "domain": 3,
      "stem": "A strategy director needs Claude to evaluate an ambiguous, multi-factor decision about entering a new market, weigh trade-offs and surface hidden assumptions. The recommendation will go to the board. Which selection best defends itself against the alternatives?",
      "options": [
        "The fastest model, so she can run many quick iterations and compare the answers.",
        "The lightest model with a longer, more detailed prompt to make up for the gap.",
        "A more capable model with higher effort, because the task is complex, ambiguous and high stakes.",
        "Whichever model she used last, since model tiers differ little on business reasoning tasks like this one."
      ],
      "answer": 2,
      "explanation": "C is right because complex reasoning and stakes justify more capability and effort.\n\nA fails because speed is secondary here.\n\nD fails because tiers differ on harder reasoning.\n\nB fails because a longer prompt does not replace reasoning capacity on a hard problem.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-1-19",
      "scenario": "",
      "domain": 4,
      "stem": "An associate has been asked to identify where Claude could help in the team's month-end close. Which two characteristics make a step in that process a promising candidate? Select TWO.",
      "options": [
        "The step feeds a figure directly into the statutory accounts without further review.",
        "The step produces written explanation from figures that are already agreed.",
        "The step is the one the team dislikes most, so adoption will be easy to encourage.",
        "The step is currently performed by the most junior member of the team.",
        "The step is repeated every month with the same inputs and the same required output shape."
      ],
      "answer": [
        1,
        4
      ],
      "explanation": "Drafting from settled inputs is work Claude does well, and repetition with a stable shape is what makes the effort of setting it up pay back. Together they describe a step where the benefit is real and recurring rather than one-off.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-1-20",
      "scenario": "",
      "domain": 1,
      "stem": "A communications lead wants help writing the monthly all-hands newsletter in the company's established voice. Which first message gives Claude the best chance of matching it?",
      "options": [
        "Here are our last two newsletters, our style guide and this month's notes. Draft this issue in the same voice and structure, about 400 words, for all staff.",
        "Write this month's all-hands newsletter based on what you know about how internal company newsletters are usually written and structured.",
        "Write a first draft of the newsletter now, and I will then tell you which parts do not sound like our company so you can fix them.",
        "Write this month's newsletter for all employees in a fun, warm and engaging voice that staff will enjoy reading, in about 400 words."
      ],
      "answer": 0,
      "explanation": "A is right because real examples and the style guide convey the voice that no adjective can, and the audience, length and sources are stated.\n\nD fails because 'fun and engaging' is generic and is not the company's voice.\n\nB fails because Claude has no memory of this company's norms and would fall back on generic newsletters.\n\nC fails because it postpones constraints that could have been supplied up front.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-1-21",
      "scenario": "",
      "domain": 5,
      "stem": "How much should a knowledge file contain?",
      "options": [
        "A single summary page, since longer files make answers slower and less focused",
        "What conversations in that Project regularly need, kept current",
        "Only finalized documents; drafts and working notes should stay out of the Project",
        "Everything the team has written on the topic, so nothing relevant is left out"
      ],
      "answer": 1,
      "explanation": "Relevant and current is the rule. 'Only finalized documents' sounds disciplined, but a current working draft is often exactly what conversations need; the test is whether the content is used and up to date, not its approval status.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-1-22",
      "scenario": "",
      "domain": 2,
      "stem": "Claude drafted a technical incident summary for Relecloud's engineering team. The same incident must now be explained to customers in a status update.\n\nWhat is the best way to adapt the content?",
      "options": [
        "Ask Claude to rewrite it for customers: plain language, impact on them, what was done, and what happens next.",
        "Send the engineering summary unchanged, because customers appreciate full technical transparency about what went wrong.",
        "Translate the summary into formal legal language to be safe.",
        "Shorten the engineering summary by about half, removing the most technical paragraphs and keeping the rest as it is."
      ],
      "answer": 0,
      "explanation": "Adapting for an audience means changing vocabulary, emphasis and level of detail, not just length. Tell Claude who the reader is and what they need to know, and remove internal details that do not serve them.\n\nB is incorrect: Internal jargon and system names confuse customers and may expose unnecessary internal detail.\n\nC is incorrect: Legal register does not make the update clearer or more useful to customers.\n\nD is incorrect: Mechanical cutting keeps the wrong vocabulary and may drop the information customers need.",
      "sources": [
        "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices"
      ]
    },
    {
      "id": "associate-foundations-community-mix-1-23",
      "scenario": "",
      "domain": 5,
      "stem": "An internal audit team must assess 40 supplier contracts exactly as they stood on the signing date. The Google Drive folder holding the contracts is still being edited as amendments come in. How should the team give Claude the contracts?",
      "options": [
        "Connect the Drive folder so that Claude always works from the most current version of each contract and its amendments.",
        "Connect the Drive folder and tell Claude to ignore any edits made to the contracts after the signing date.",
        "Upload the signed versions to the audit Project as a fixed, curated set, and record the date the snapshot was taken.",
        "Paste the key clauses of each contract into the Project instructions, so they stay fixed for every audit question."
      ],
      "answer": 2,
      "explanation": "C is right because the audit needs a stable copy as of a date, which is what a curated upload provides, and recording the snapshot date keeps it traceable.\n\nA fails because a connector gives the current files, which is the wrong state for this audit.\n\nB fails because Claude cannot reliably reconstruct earlier versions from files that have since been edited.\n\nD fails because instructions hold standing behavior, not reference documents, and extracts would leave out clauses the audit may need.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-1-24",
      "scenario": "",
      "domain": 2,
      "stem": "Claude wrote a market summary with no sources attached. Which TWO details are hallucination red flags? (Select TWO)",
      "options": [
        "'According to a 2025 McKinsey survey, 73% of retailers...' with no source attached",
        "A suggestion to verify the figures with the original sources before publishing",
        "A general explanation of what market share means and how analysts measure it",
        "A note that Claude can't see your internal sales data",
        "A precise figure for next quarter's market size, stated as fact"
      ],
      "answer": [
        0,
        4
      ],
      "explanation": "A named study with a precise statistic and no source (A), and a confident, specific figure about the future (E), fit the red-flag profile: precision and authority without grounding. A general definition (C) is low risk, and B and D are signs of honest, calibrated output.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-1-25",
      "scenario": "",
      "domain": 6,
      "stem": "Usage review at a media company shows that every policy violation involving unapproved Claude accounts comes from freelance contractors. The policy is clear, and employees who completed the annual AI training show no violations. Contractors are not included in policy distribution or the training schedule. What is the most appropriate corrective action?",
      "options": [
        "Send the AI usage policy to contractors and enrol them in the training, with a signed acknowledgement required before they receive company material",
        "Prohibit contractors from using AI tools on company projects and limit the approved accounts to employees, with the rule written into their contracts",
        "Add stricter penalties for unapproved accounts to the policy and apply them to contractors, with repeat violations escalated to their managers",
        "Rewrite the policy in plainer language and publish it on the staff intranet, with a one-page summary and worked examples for each team"
      ],
      "answer": 0,
      "explanation": "A. Correct. Employees who receive the policy and training comply, and contractors are the only group never given either. Giving contractors the same policy and training, with a recorded acknowledgement, closes that gap.\n\nB. Incorrect. Contractors have broken the policy because it never reached them, not because they cannot follow it. A prohibition removes a legitimate tool when the same policy and training that worked for employees can be extended to them.\n\nC. Incorrect. The policy is already clear, and penalties do not fix the fact that contractors were never told its rules. Punishing people who were never given the policy treats a coverage gap as an enforcement problem.\n\nD. Incorrect. Employees comply with the current wording, so complexity is not the cause. Publishing a clearer version on the staff intranet also fails to reach contractors, who are outside policy distribution.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-1-26",
      "scenario": "",
      "domain": 5,
      "stem": "A product manager notices that Claude's competitor-comparison drafts began citing a pricing tier that was retired in the spring. The manager's Project instructions are accurate, and the Project's knowledge files contain no pricing for competitors. Memory is turned on for the account. Which step is the most direct way to test whether accumulated memory is the cause?",
      "options": [
        "Tell Claude in the chat to disregard its remembered competitor details and tier information, then rerun the same request",
        "Open the saved memory entries and delete or correct the outdated competitor pricing note, then rerun the same request",
        "Rewrite the Project instructions from scratch and add the current competitor pricing tiers, then rerun the same request",
        "Upload the latest competitor price sheets and tier summaries to the Project knowledge files, then rerun the same request"
      ],
      "answer": 1,
      "explanation": "A. Incorrect. A chat message only adds a request-level instruction. The stored memory entries stay untouched, so the result cannot isolate memory as the source, and following the instruction cannot be verified.\n\nB. Correct. Memory can keep a fact after it stops being true. Opening the entries, fixing or removing the outdated note and rerunning the identical request directly confirms or rules out memory as the cause.\n\nC. Incorrect. The Project instructions are already accurate and contain no competitor pricing, so they are not implicated. Rewriting them leaves any stored memory entry in place and tests nothing about memory.\n\nD. Incorrect. The knowledge files hold no competitor pricing, so that layer is not the source. Adding documents may push the drafts toward newer figures, but it masks the problem and does not show whether memory caused it.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-1-27",
      "scenario": "",
      "domain": 6,
      "stem": "An internal review of AI-use incidents sorts each observation into 'policy gap' or 'training gap'. Which two observations most clearly point to a policy gap rather than a training gap? Choose two.",
      "options": [
        "Staff who completed the latest training used Claude to transcribe client calls, and no section of the policy mentions or restricts transcription tools",
        "Two departments applied the AI-disclosure rule in opposite ways, and the policy wording on when notice is required supports each department's reading",
        "Employees hired after the last training session pasted customer names into Claude, and the policy's data-handling section prohibits sharing customer data with AI tools",
        "Contractors who skipped the policy briefing used an unapproved AI workspace, and the policy's tool register lists that workspace as prohibited",
        "About a third of staff could not recall the data-handling rule six months after onboarding, and the policy sets out that rule in clear, unambiguous terms"
      ],
      "answer": [
        0,
        1
      ],
      "explanation": "A. Correct. Staff who completed the training still used Claude for transcription, and the policy says nothing about that use. The written rules have a hole, so better training on the existing text could not have prevented it.\n\nB. Correct. Two departments each defended an opposite reading with the same policy text, so the wording on when notice is required is ambiguous. Clarifying the policy fixes this; more training on it would not.\n\nC. Incorrect. The policy already prohibits sharing customer data with AI tools. The employees joined after the last session and never learned the rule, so this is a training gap.\n\nD. Incorrect. The policy already lists the workspace as prohibited. The contractors skipped the briefing and never learned the restriction, so this is a training and onboarding gap, not a gap in the written rules.\n\nE. Incorrect. The rule is written clearly, and staff simply forgot it over six months. That points to refresher training, not to changing the policy.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-1-28",
      "scenario": "",
      "domain": 5,
      "stem": "A shared Project for drafting job posts now gives mixed results: some posts open with a salary range and others omit it. Two colleagues with edit rights each added an instruction last week: 'always state the salary range' and 'never mention pay'. What is the right fix?",
      "options": [
        "Switch to a more capable model, which can work out which of the two instructions was intended",
        "Add a third line saying that the most recently added instruction should always take priority",
        "Leave both lines in place, and let each recruiter tell Claude which one to follow in their own prompt",
        "Settle the rule with whoever owns the pay policy, fix the instructions, and agree who may edit them"
      ],
      "answer": 3,
      "explanation": "Inconsistent output that starts after edits points to the instruction layer, and two contradictory standing rules leave Claude to pick one each time. The fix is one agreed rule, set by whoever owns the pay policy, and clearer control over who edits shared instructions. A 'most recent wins' line settles the conflict by timing, not by what the policy actually is.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-1-29",
      "scenario": "",
      "domain": 1,
      "stem": "A membership officer is drafting renewal emails. Each attempt comes back stiff and corporate. She has asked three times for something warmer and less formal, and the drafts keep landing in the same register. What is most likely to fix this?",
      "options": [
        "Ask for three versions at different levels of formality and pick whichever one comes closest to the target.",
        "Ask for the draft to be rewritten in a warmer tone, listing the formal phrases that keep appearing in it.",
        "Describe the reader in more detail, so the register follows from who the email is addressed to.",
        "Paste in a renewal email the team sent last year that had the tone she wants, and ask for that register."
      ],
      "answer": 3,
      "explanation": "Warm and less formal are words that cover a wide range, and three attempts have shown that her sense of the range and the output's are not the same. An example collapses that ambiguity: it shows the exact register rather than describing it. This is the standard move when repeated instructions in words are not converging.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-1-30",
      "scenario": "",
      "domain": 4,
      "stem": "A sales operations lead built a Project that produces a weekly pipeline brief. Her own runs are consistent, but when two colleagues run it, their briefs miss the region breakdown she always gets, and Claude cannot open the pipeline spreadsheet for them. Her setup relies on preferences Claude has learned in her memory and on a Google Drive connector she set up. What should she change so the workflow works the same for everyone?",
      "options": [
        "Write the region breakdown into the Project instructions, and have each colleague connect Drive with access to the pipeline file.",
        "Ask Claude to remember the region breakdown for each colleague too, and share her personal Drive login so everyone sees the same files.",
        "Upload this week's pipeline spreadsheet to the Project knowledge, and ask colleagues to copy her prompt from last week's chat.",
        "Export her memory and paste it into each colleague's first message, so Claude applies the same preferences for them."
      ],
      "answer": 0,
      "explanation": "A is right because a standing requirement belongs in shared Project instructions, not in one person's memory, and a connector works within each user's own access, so each colleague connects Drive with permission to the file.\n\nB fails because memory is personal and sharing login credentials breaks security.\n\nC fails because a one-time upload goes stale each week and a copied prompt still leaves the rule outside the configuration.\n\nD fails because pasting memory by hand is fragile and will vary between people and weeks.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-1-31",
      "scenario": "",
      "domain": 3,
      "stem": "When would a smaller, faster model be the right pick?",
      "options": [
        "For high-volume, simple tasks like tagging or short drafts where speed and cost matter more than depth",
        "When the conversation is going to run long, since smaller models hold context more reliably over time",
        "For legal or medical analysis, where a concise answer is safer than a long one",
        "When the team is new to AI tools, since simpler models are easier to prompt well"
      ],
      "answer": 0,
      "explanation": "Match model to task: volume and simplicity favor speed and cost. Legal and medical analysis is the trap, because concise is not the same as careful, and those are the tasks where depth matters most.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-1-32",
      "scenario": "",
      "domain": 6,
      "stem": "A payroll bureau's contract keeps its clients' pay records inside the bureau, even in anonymized form. Column headings and invented rows may be shared. An operations specialist wants Claude's help to flag duplicate payments across a full year, which is too large for the bureau's spreadsheet program. The specialist is approved to run code on the bureau's own machine, and the list of duplicates must be exact. Which approach fits?",
      "options": [
        "Share the full year with names and account numbers coded, and have Claude run its own code to list the duplicates.",
        "Have Claude write a script from mock payments under the same headings, then run it on the full year in-house.",
        "Have Claude write checking steps from the column headings, then follow them in-house with spreadsheet filters on one month at a time.",
        "Have Claude write a script from a few real rows with the names removed, then run it on the full year in-house."
      ],
      "answer": 1,
      "explanation": "Send the layout and keep the records.\n\nThe contract keeps the records inside, coded or not, and allows headings and invented rows. A script needs only the layout, so Claude can write it from what may be shared. The specialist can run it on the real records where they must stay, which covers the whole year and gives an exact list. When the data cannot leave, ask whether the task needs the records or only their structure.\n\nA. This would suit a contract that permits anonymized uploads. Here even a coded copy of the year has to stay inside the bureau.\n\nB. Correct. Claude sees only the layout and made-up data, and the exact check covers the whole year inside the bureau.\n\nC. This shares nothing it should not, but a payment repeated in a later month would be missed, and the list has to be exact for the year.\n\nD. Rows with the names removed are still clients' records in anonymized form. The contract keeps those inside, even when there are only a few.",
      "sources": [
        "guide:ccao-f",
        "https://support.claude.com/en/articles/12111783-create-and-edit-files-with-claude"
      ]
    },
    {
      "id": "associate-foundations-community-mix-1-33",
      "scenario": "",
      "domain": 2,
      "stem": "A support lead wants every Claude-drafted customer reply sent without a person reading it, because a one-week sample showed 95% were fine. The replies include order-status acknowledgments and also replies to complaints that promise refunds or compensation. What is the best approach?",
      "options": [
        "Have Claude send replies directly and audit a weekly random sample afterwards, correcting and apologizing for errors found.",
        "Have a reviewer approve each reply before it is sent, acknowledgments included, and keep the weekly sample as a quality check.",
        "Have Claude rate its confidence in each draft and send high-confidence ones directly, holding the rest for a person to read.",
        "Have a person read replies that commit money or answer a complaint before sending, and audit a sample of the routine ones."
      ],
      "answer": 3,
      "explanation": "A. A weekly audit only finds mistakes after the replies have gone out. A wrongly promised refund or compensation has already reached the customer by then, and the 95% average says nothing about how often the high-stakes complaint replies fail.\n\nB. Pre-send approval protects the refund and complaint replies, but applying it to routine order-status acknowledgments spends reviewer time where an error costs little. Review effort should scale with the consequence of a mistake, which a blanket rule ignores.\n\nC. A model's own confidence is not tied to the cost of an error. A fluent, confident reply that promises an unauthorized refund would be sent unread, while a harmless acknowledgment might be held. Routing has to follow what the message commits the company to.\n\nD. Correct. Review is tiered by consequence: a person reads the replies that commit money or respond to complaints before they go out, where an error is costly. Sampling the routine acknowledgments keeps oversight proportionate and still catches quality drift.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-1-34",
      "scenario": "",
      "domain": 2,
      "stem": "An operations lead asks Claude for a risk assessment of moving a warehouse. The draft covers cost, timing and staffing, but the lead realizes it never discusses the lease penalty clause she described in her first message. Which two statements or next steps are correct? (Choose two.)",
      "options": [
        "It is ready to use because it covers the three largest risk areas: cost, timing and staffing.",
        "The omission is acceptable because Claude chooses which topics matter.",
        "Point out the omitted clause, ask for it to be addressed, then re-read the result.",
        "It fails the completeness check against her stated requirements.",
        "The omission shows that Claude cannot be relied on for risk work and the draft should be discarded."
      ],
      "answer": [
        2,
        3
      ],
      "explanation": "D is right because the output misses a stated requirement.\n\nC is right because the gap can be fixed with targeted direction and then re-checked.\n\nA fails because coverage of some areas does not excuse a missing required one.\n\nE fails because a single omission is a revision issue, not a prohibition.\n\nB fails because the requester, not Claude, defines which topics are required.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-1-35",
      "scenario": "",
      "domain": 6,
      "stem": "An audit finds staff connecting personal cloud drives to Claude at work. The company's AI policy covers what may be pasted into chats but is silent on connectors, and everyone involved had completed the AI training. What is the gap, and what closes it?",
      "options": [
        "A training gap: have the staff who connected their drives repeat the existing course",
        "A discipline issue: sanction the staff involved, since the risk should have been obvious",
        "A policy gap: add rules on connectors and approved sources, then brief staff on them",
        "A tooling gap: move to a different AI product that does not offer any connectors at all"
      ],
      "answer": 2,
      "explanation": "When people follow the rules they were given and the rules are silent on the behavior, the gap is in the policy: extend it to connectors, then communicate it. Repeating a course that never mentioned connectors changes nothing, and sanctions punish staff for a rule that did not exist. Had the policy covered connectors and staff not known it, that would be a training gap.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-1-36",
      "scenario": "",
      "domain": 4,
      "stem": "A department head lists tasks for AI delegation. Which two items show over-delegation? (Choose two.)",
      "options": [
        "Claude decides which employees receive disciplinary warnings.",
        "Claude suggests agenda ideas for an offsite, which the organizer then picks from.",
        "Claude reformats the table of contents of a policy manual before an editor checks it.",
        "Claude writes the final answer to a legal complaint that is sent without review.",
        "Claude drafts a first-pass summary of meeting notes for a human to edit."
      ],
      "answer": [
        0,
        3
      ],
      "explanation": "A and D are over-delegation: discipline and an unreviewed legal response are consequential, hard to undo, and need human accountability. E, C and B are low-stakes drafting or formatting tasks with review, so they are appropriate.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-1-37",
      "scenario": "",
      "domain": 1,
      "stem": "A project manager asks Claude for a risk summary of a vendor contract she has pasted in. The summary is accurate but written for lawyers, while the audience is the steering committee, who want five points they can act on in a two-minute read. What was missing from the original prompt?",
      "options": [
        "The audience and output format: who reads it, how long, and what decision it supports.",
        "A longer excerpt of the contract, including the schedules, so that Claude had more of the source to work with.",
        "A request that Claude double-check the summary against the contract clause by clause before replying.",
        "A higher effort setting, since the analysis of the contract's risks was too shallow for the committee."
      ],
      "answer": 0,
      "explanation": "A is right because the content was correct but pitched wrong, which is a missing audience and format specification.\n\nC fails because the summary was already accurate, so more checking does not change the pitch.\n\nD fails because effort affects reasoning depth, not who the reader is.\n\nB fails because the contract was already fully supplied; the gap is in the description of the reader, not the source.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-1-38",
      "scenario": "",
      "domain": 2,
      "stem": "An internal auditor is designing a control for reports drafted with Claude, and needs the control to leave something an auditor could inspect afterwards. Which two requirements give it evidence to rest on? Select TWO.",
      "options": [
        "Require a second reader to confirm that the report reads accurately.",
        "Require any claim taken from a supplied document to quote the supporting passage.",
        "Require the drafter to record which model produced the report.",
        "Require the prompts used to be filed alongside the finished report.",
        "Record the source consulted beside each verified claim."
      ],
      "answer": [
        1,
        4
      ],
      "explanation": "Both requirements produce an artefact that ties a specific claim to specific evidence, which is what makes a control inspectable months later. One covers external verification, the other covers grounding in supplied material. Together they let a reviewer test any individual claim without reconstructing how the report was written.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-1-39",
      "scenario": "",
      "domain": 4,
      "stem": "Your manager wants to roll Claude out to all 200 employees next week for every kind of task. What do you recommend?",
      "options": [
        "Wait until AI tools stop making mistakes, so no one has to check the outputs they produce",
        "Pilot one or two well-defined workflows with a small group, measure time and errors before and after, then expand",
        "Let each employee figure out their own uses without guidance, since everyone's work is different",
        "Roll it out to all 200 employees at once next week, to build momentum and show that leadership supports it"
      ],
      "answer": 1,
      "explanation": "A measured pilot shows the real value and the limits on a small scale before the whole company depends on it (B). A big-bang rollout (D) spreads untested habits everywhere at once. A waits for something that won't happen. C produces uneven quality and no evidence.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-1-40",
      "scenario": "",
      "domain": 5,
      "stem": "Northwind Lending, on an Enterprise plan, is enabling the Google Drive connector for the first time.\n\nWhich TWO statements about access and administration are accurate?",
      "options": [
        "An organisation Owner must enable the connector before members can connect their own Google accounts.",
        "Once one administrator connects their Google account, every member can search every file in the company Drive through Claude.",
        "The connector respects each user's existing Google permissions, so Claude can only reach files that user can access.",
        "Content from connected Drive files is automatically copied into the shared knowledge of every Project in the organisation.",
        "Users can bypass the Owner setting by installing the connector in a personal browser."
      ],
      "answer": [
        0,
        2
      ],
      "explanation": "As of 2026-10-24, on Team and Enterprise plans an Owner enables Google Workspace connectors first; then each member authenticates with their own account, and Claude's access mirrors that user's Google permissions.\n\nB is incorrect: Each user authenticates individually and access mirrors their own Google permissions.\n\nD is incorrect: Connector content is pulled into the chats and Projects where it is used; it is not automatically copied into every Project.\n\nE is incorrect: Organisation controls govern connector availability for members on Team and Enterprise plans.",
      "sources": [
        "https://support.claude.com/en/articles/10166901-use-google-workspace-connectors",
        "https://support.claude.com/en/articles/11176164-use-connectors-to-extend-claude-s-capabilities"
      ]
    },
    {
      "id": "associate-foundations-community-mix-1-41",
      "scenario": "",
      "domain": 6,
      "stem": "Usage logs show that several analysts process client data in personal Claude accounts instead of the company's Enterprise workspace. Interviews reveal that the AI policy says only 'use approved AI tools' and never names which tools are approved, so they assumed any Claude account counted. What is the right diagnosis and action?",
      "options": [
        "A training gap: run a workshop on the existing AI policy for all analysts and test them on what it says about approved tools.",
        "A conduct issue: issue formal warnings to the analysts involved, since the policy already requires the use of approved tools.",
        "A tooling issue: block claude.ai on company devices until the analysts have been moved to a different, centrally managed AI assistant.",
        "A policy gap: name the approved workspace in the policy, tell staff how to reach it, and review the client data already processed."
      ],
      "answer": 3,
      "explanation": "D is right because the rule is too vague to follow, so the policy must be clarified and communicated, and the client data already shared through personal accounts needs follow-up.\n\nA fails because training on the existing wording cannot teach a rule the policy never states.\n\nB fails because staff followed their reasonable reading of an unclear rule.\n\nC fails because blocking the tool is disproportionate and does not fix the unclear policy.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-1-42",
      "scenario": "",
      "domain": 6,
      "stem": "Which TWO uses make Claude the decision-maker in a situation where a qualified person must own the call? (Select TWO)",
      "options": [
        "Using Claude's ranking alone to decide which employees are laid off",
        "Brainstorming names for a team offsite",
        "Summarizing your own meeting notes",
        "Drafting three versions of an internal FAQ for a manager to choose from",
        "Sending Claude's answer about a customer's legal rights to the customer without legal review"
      ],
      "answer": [
        0,
        4
      ],
      "explanation": "Decisions that affect people's livelihoods (A) or legal standing (E) need a qualified human to own them, however good the draft looks. D, B and C are drafting and organizing work where a person still chooses what to use.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-1-43",
      "scenario": "",
      "domain": 1,
      "stem": "Sofia at Fourth Coffee asked Claude for a store-opening press release. The draft is good but uses US spelling and is 600 words; she needs British spelling and 300 words.\n\nWhat is the most efficient next message?",
      "options": [
        "Start a new chat and paste the original prompt again unchanged, so Claude produces a fresh draft without the earlier context.",
        "Edit the draft manually herself and not mention the spelling or length preferences, since Claude would likely repeat the mistake.",
        "\"Good structure. Please switch to British spelling and cut to about 300 words, keeping the opening quote and address paragraph.\"",
        "\"This isn't what I wanted, please try again and make it better.\""
      ],
      "answer": 2,
      "explanation": "Iteration works best when feedback is specific: say what to keep, what to change and the target (spelling convention, length). Claude can then make a focused revision instead of starting over.\n\nA is incorrect: The same prompt will likely produce the same issues because the missing requirements were never stated.\n\nB is incorrect: Manual editing works once, but the preferences are lost for the rest of the conversation and future drafts.\n\nD is incorrect: Vague negative feedback does not say what to change, so the next draft may lose what was already good.",
      "sources": [
        "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices"
      ]
    },
    {
      "id": "associate-foundations-community-mix-1-44",
      "scenario": "",
      "domain": 4,
      "stem": "A team manager at Humongous Insurance asks about the difference between using Claude to augment a workflow and using it to redesign one.\n\nWhich statement best captures the difference?",
      "options": [
        "Redesigning means removing human involvement from the process, while augmenting keeps people doing every step.",
        "There is no difference; both mean adding Claude to a process.",
        "Augmenting means using a smaller, cheaper model; redesigning means moving the work to the most capable model available.",
        "Augmenting improves existing steps; redesigning rethinks the steps and roles around what Claude and people do best."
      ],
      "answer": 3,
      "explanation": "Augmentation keeps the workflow shape and improves individual steps. Redesign reconsiders which steps exist and who does them, which can unlock larger gains but needs more change management.\n\nA is incorrect: Redesign changes roles; human oversight usually remains, especially for important decisions.\n\nB is incorrect: They differ in scope: one keeps the process shape, the other changes it.\n\nC is incorrect: Model size is unrelated to whether a workflow is augmented or redesigned.",
      "sources": [
        "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices"
      ]
    },
    {
      "id": "associate-foundations-community-mix-1-45",
      "scenario": "",
      "domain": 4,
      "stem": "A communications manager's Claude workflow drafts the weekly customer newsletter, which is published to 20,000 subscribers. The workflow has run smoothly for two months and the drafts are usually excellent. A colleague proposes removing the manager's read-through to save time, since the Project's instructions and template already ensure a consistent format. What is the best response?",
      "options": [
        "Drop the read-through and rely on the Project's template and instructions to keep the facts, figures and claims in each issue accurate before it is sent",
        "Drop the read-through for now and track subscriber complaints for a few weeks, restoring the review only if reports of errors in sent issues come in",
        "Keep the read-through before sending, with the manager checking dates, figures and claims against source material and approving each issue for release",
        "Swap the read-through for a second Claude chat that fact-checks each draft, and send the newsletter once that chat reports no factual problems"
      ],
      "answer": 2,
      "explanation": "A. Incorrect. A template and standing instructions fix structure and tone, not content. A draft can follow the format perfectly and still contain a wrong date, figure or claim, so these do not make the facts accurate.\n\nB. Incorrect. Complaints only arrive after an error has already been published to 20,000 subscribers, and a sent newsletter cannot be recalled. Waiting for reports makes the audience the reviewer.\n\nC. Correct. Consistent output shows the format is reliable, not that the facts are. Because the newsletter goes out externally to a large audience, an accountable person should check the content against sources before release.\n\nD. Incorrect. A second Claude chat has no access to the real facts behind the newsletter and can repeat the same mistakes. It leaves no accountable person checking the content before it is published to subscribers.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-1-46",
      "scenario": "",
      "domain": 2,
      "stem": "Claude drafted a market overview for Litware Publishing that includes the line \"According to a 2025 Harrow Institute study, 64% of readers prefer audio formats.\" Nobody on the team has heard of the study.\n\nWhat should the team do?",
      "options": [
        "Keep it, because a precise percentage, a year and a named institute are details that are unlikely to have been made up.",
        "Change \"64%\" to \"most readers\" so the claim is less precise, which reduces the risk if the figure turns out to be slightly off.",
        "Ask Claude whether the Harrow Institute study is real, and keep the statistic in the overview if Claude confirms it.",
        "Treat it as unverified, search for the study independently, and remove it if no reliable source turns up."
      ],
      "answer": 3,
      "explanation": "Unfamiliar studies, precise statistics and named experts are classic places where hallucinations appear. Verify them independently before use; if the source cannot be found, the claim should not appear in published material.\n\nA is incorrect: Specific-looking details are a common feature of fabricated citations; specificity is not proof.\n\nB is incorrect: Softening the number still attributes a claim to a source that may not exist.\n\nC is incorrect: Claude may repeat the claim; independent verification is needed for a statistic that will be published.",
      "sources": [
        "https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations"
      ]
    },
    {
      "id": "associate-foundations-community-mix-1-47",
      "scenario": "",
      "domain": 1,
      "stem": "What is the value of giving Claude the raw material (notes, data, previous versions) with your request?",
      "options": [
        "Grounded requests produce specific, accurate drafts instead of generic ones",
        "It lets the model learn your company's style for future conversations",
        "It shortens the conversation, since Claude can skip the clarifying questions",
        "It lets Claude verify its own claims against your documents before answering"
      ],
      "answer": 0,
      "explanation": "Material grounds the output. The verification framing overstates it: attached material makes the draft specific and accurate, but it does not make the model check itself, and you still verify the result.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-1-48",
      "scenario": "",
      "domain": 5,
      "stem": "A team lead is deciding which two items belong in a shared Project's instructions rather than being stated in each individual chat. The Project is used for weekly regulatory summaries by five people. Which two belong in the instructions? Select TWO.",
      "options": [
        "The name of the colleague who happens to be covering the summary while a member is away.",
        "The reading level and structure every weekly summary must follow without exception.",
        "The specific regulator whose announcements this particular week's summary should cover.",
        "The rule that anything uncertain is flagged for a named reviewer rather than smoothed over.",
        "The deadline by which this week's summary has to reach the distribution list on Friday."
      ],
      "answer": [
        1,
        3
      ],
      "explanation": "Instructions carry what holds across every chat in the Project: the standing format and reading level, and the standing rule about how uncertainty is handled. Both would otherwise have to be repeated by five people every week, and any one of them forgetting produces an inconsistent summary.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-1-49",
      "scenario": "",
      "domain": 6,
      "stem": "A programme office is setting up a shared Project so twelve colleagues can ask questions about the current portfolio. The knowledge files under consideration include board papers, supplier contracts, and a spreadsheet of team members' performance ratings. Which two considerations should shape what goes in? Select TWO.",
      "options": [
        "Every member of the Project can read anything placed in its knowledge, so the files have to suit the widest member of the group.",
        "Performance ratings serve no question the Project exists to answer, so their presence adds exposure without adding usefulness.",
        "Board papers dated before the current portfolio was agreed will pull answers towards decisions the programme has since revised.",
        "Supplier contracts are long, so including them will make answers slower to produce than a Project holding only summaries would.",
        "Files added to a Project can be replaced as they are superseded, so the initial selection matters less than the review routine."
      ],
      "answer": [
        0,
        1
      ],
      "explanation": "Two things decide what belongs: who will be able to read it, and whether the Project needs it to answer its questions. A shared Project makes its knowledge available to every member, so the sensitivity test is against the whole group rather than the person adding the file. Performance ratings fail the second test outright, which makes them the clearest exclusion.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-1-50",
      "scenario": "",
      "domain": 1,
      "stem": "A communications assistant needs product descriptions in a fixed shape: a one-line hook, three feature bullets, and a closing sentence. The drafts keep varying the structure between items. Which two changes would most reliably fix this? Select TWO.",
      "options": [
        "Supply a filled-in example of the structure, so the shape is shown rather than described.",
        "Put the structure in the Project's instructions, so it applies to every description without being restated.",
        "Ask for each description to be checked against the required structure before it is returned.",
        "Produce the descriptions one at a time, so each gets the structure applied to it individually.",
        "Number the structural elements in the request, so the order they must appear in is unambiguous."
      ],
      "answer": [
        0,
        1
      ],
      "explanation": "A worked example removes the ambiguity in a described structure, and putting it in the Project's instructions makes it apply to every item rather than to whichever request remembered to include it. Together they fix both halves of the problem: what the shape is, and making sure it is present each time. That combination is what turns a repeated instruction into a consistent format.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-1-51",
      "scenario": "",
      "domain": 5,
      "stem": "A festival producer's plans kept naming a venue the festival had dropped. She corrected the venue in her memory from chats outside Projects. New chats outside Projects and in two other Projects are now right, but new chats in the program Project still plan for the old venue. That Project's instructions and files name only the new venue, and a chat started there with memory off plans correctly. She relies on what that Project remembers about suppliers. What should she do first?",
      "options": [
        "Tell Claude in a chat inside the program Project that the venue changed, so that Project's own memory is corrected, then test it.",
        "Add a line to the program Project's instructions saying the old venue was dropped, so each chat there reads the change before it plans.",
        "On the program Project's page, switch Use account memory off, so that Project's memory stays separate, then test a new chat there.",
        "Start each program Project chat with memory turned off from the plus menu, since chats started that way already plan for the right venue."
      ],
      "answer": 0,
      "explanation": "Fix the memory where the fault remains.\n\nHer correction worked everywhere except one Project, and that Project's instructions and files are right. A memory-off chat there plans correctly, so memory is the cause inside that Project. Each Project keeps its own memory, and new memory from a Project chat is saved to that Project. The old venue still sits in this Project's memory, so the correction belongs there. Memory-off chats would drop the supplier context she relies on. When a memory fix works in some places only, find which memory the other places draw on.\n\nA. Correct. The Project keeps its own memory, which still holds the old venue, and an update made from a chat inside the Project is saved to that memory.\n\nB. The instructions already name only the new venue, and the memory-off chat shows memory is the cause. The old venue would stay in the Project's memory and keep reaching its plans.\n\nC. That setting cuts out the account memory she already corrected and leaves the Project's own memory, which holds the old venue, still in use.\n\nD. It hides the stale venue instead of fixing it, and chats with memory off also lose what the Project remembers about suppliers, which she relies on.",
      "sources": [
        "https://support.claude.com/en/articles/11817273-use-claude-s-chat-search-and-memory-to-build-on-previous-context"
      ]
    },
    {
      "id": "associate-foundations-community-mix-1-52",
      "scenario": "",
      "domain": 2,
      "stem": "Research mode returns a summary of a new data regulation with eight cited sources. Your compliance team will base a plan on it. Which TWO steps are needed before anyone uses it? (Select TWO)",
      "options": [
        "Nothing; eight citations from different sources prove that the summary is accurate",
        "Have the compliance owner review the conclusions before the plan is built on them",
        "Ask Claude to rate the reliability of each source",
        "Run research mode again and keep only the claims that appear in both of the summaries",
        "Open the cited sources and confirm each key claim matches them, and that they're current and authoritative"
      ],
      "answer": [
        1,
        4
      ],
      "explanation": "Citations make claims checkable, which helps only if someone checks them (E), and regulatory content goes through a qualified reviewer (B). Citations alone (A) don't prove the summary represents its sources correctly. Repeated claims (D) show consistency, which isn't accuracy. Claude grading its own sources (C) is no independent check.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-1-53",
      "scenario": "",
      "domain": 4,
      "stem": "Northgate Libraries wants to shorten its six-week vendor selection cycle. An associate has Claude summarise last year's evaluations and finds most of the delay sits in reconciling scoring spreadsheets from five branches, not in reading proposals. How should the associate direct the next round of work?",
      "options": [
        "Have Claude read and summarise each incoming proposal, since reading is the most effortful task.",
        "Ask Claude to design a new procurement policy for the library system to adopt this cycle.",
        "Have Claude generate a full replacement scoring rubric before the next selection cycle opens.",
        "Have Claude consolidate the five branch scorecards into one comparison and flag disagreements."
      ],
      "answer": 3,
      "explanation": "Principle: Process optimisation should follow the evidence about where time is lost, not intuition about which task feels hardest. Let the analysis choose the target before choosing the intervention.\n\nA. Saves genuine reading effort and would be welcomed by reviewers, but the associate's own analysis showed reading is not where the six weeks go.\n\nB. Addresses process design, yet a new policy is a governance decision beyond the associate's remit and far larger than the reconciliation problem found.\n\nC. A rubric could reduce future scoring variance, but it does not resolve the disagreements already sitting in this cycle's spreadsheets.\n\nD. Correct. It targets the step the analysis identified, and flagging disagreement gives reviewers the specific conflicts to settle rather than a merged number that hides them.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-1-54",
      "scenario": "",
      "domain": 6,
      "stem": "A regional utility is piloting Claude across several teams. Which two of the proposed uses are appropriate as described?\n\nChoose\n\n2",
      "options": [
        "Deciding which customers with unpaid balances have service disconnected, with the resulting list sent straight to dispatch",
        "Producing the final safety-inspection sign-off for substations in place of a certified field inspector",
        "Drafting outage-notification templates that a communications supervisor reviews before they are sent to customers",
        "Answering employee questions about the contents of their own individual disciplinary records held by HR",
        "Summarizing recurring themes across a year of anonymized customer complaint text for a planning report"
      ],
      "answer": [
        2,
        4
      ],
      "explanation": "Principle: Appropriate uses tend to be reversible, human-reviewed, and aimed at aggregate insight; inappropriate ones place an irreversible outcome for an individual on an unreviewed output.\n\nA. Prioritizing accounts is a real analytical task, and the output would be usable as a shortlist. Sending it straight to dispatch removes the human judgment from an action that cuts off someone's power, which is exactly where review belongs.\n\nB. The model could produce a well-structured inspection document quickly. A sign-off is an accountable professional attestation, not a document, and it cannot be transferred to a tool that did not inspect anything.\n\nC. Correct. Template drafting is low-risk, reversible, and a named human approves the wording before any customer sees it.\n\nD. This would give employees faster answers about their own information, which sounds helpful and consent-clean. Disciplinary records held by HR are sensitive personnel data, and routing them through a general drafting workflow exposes them without any need to.\n\nE. Correct. Theme-finding across anonymized free text plays to the model's strengths, and the output informs planning rather than deciding anything about a specific person.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-1-55",
      "scenario": "",
      "domain": 4,
      "stem": "A support team wants Claude to draft replies to tickets. Which design keeps quality high?",
      "options": [
        "Claude answers tickets it rates as simple automatically and routes the rest to agents, with no review of the automated ones",
        "Claude drafts from the ticket; agents send the draft unchanged and log any customer complaints for review each quarter",
        "Claude drafts from the ticket and knowledge base; an agent reviews and sends; wrong drafts feed back into instructions",
        "Claude drafts from the ticket; a manager samples a fixed 5% of sent replies each week and updates instructions from the sample"
      ],
      "answer": 2,
      "explanation": "Draft, review, learn: every reply is checked before it goes out and mistakes improve the instructions. Sampling 5% after sending has the learning loop but not the review, so 95% of errors reach customers unchecked.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-1-56",
      "scenario": "",
      "domain": 3,
      "stem": "Northwind Lending's strategy director needs Claude to work through a 90-page market study, reconcile conflicting figures across chapters, and build a nuanced investment memo with explicit assumptions.\n\nWhich model choice is most appropriate?",
      "options": [
        "Split the study into one-page pieces and use a different model for each.",
        "Haiku, because it is the fastest family and the director wants the memo quickly for the next investment committee.",
        "Any current model, because they share a long context window and so handle long documents equally well.",
        "An Opus-class model, because deep reasoning across a long document matters more here than speed."
      ],
      "answer": 3,
      "explanation": "Complex, high-stakes reasoning over long material is where the most capable families earn their extra time and usage. Reserve them for tasks where quality is the deciding factor.\n\nA is incorrect: Fragmenting the document makes reconciling cross-chapter conflicts harder, not easier.\n\nB is incorrect: Speed is less important here than careful reasoning; the fastest family is not tuned for this depth of work.\n\nC is incorrect: A long context window lets a model read the document, but models still differ in reasoning depth; complex synthesis benefits from a more capable family.",
      "sources": [
        "https://platform.claude.com/docs/en/about-claude/models/overview",
        "https://platform.claude.com/docs/en/about-claude/models/choosing-a-model"
      ]
    },
    {
      "id": "associate-foundations-community-mix-1-57",
      "scenario": "",
      "domain": 3,
      "stem": "Meridian Housing Trust's grants team writes funding applications every month. Each one follows the same tone rules and reuses the same three background documents, and four staff members draft them. Today they paste those rules and documents into a new chat each time. Which change best fits how they work?",
      "options": [
        "Set up a shared Project holding the reference material and house style, then work inside it.",
        "Draft each application as an Artifact so reviewers can edit the wording in place before submission.",
        "Keep starting new chats, pasting the tone rules and documents at the top of each one.",
        "Run each application through research mode so drafts pull in current funding-sector sources automatically."
      ],
      "answer": 0,
      "explanation": "Principle: Reach for a Project when the same context must be reused across sessions or across people. Recurring setup work pasted by hand is the clearest signal that context belongs in a persistent place instead of a conversation.\n\nA. Correct. The defining facts are repetition, shared standards, and multiple people: the same reference material is needed in every session by four drafters. A Project persists that material once so every conversation in it starts already grounded, which is exactly what pasting was simulating by hand.\n\nB. An Artifact does give the team a clean, editable draft they can revise and hand to reviewers, and it may well be useful for the finished application. But it carries nothing between sessions — the background documents and tone rules would still have to be re-supplied every month, so it solves the wrong half of the problem.\n\nC. This preserves the current output quality, since the model does receive the rules and documents. It just leaves the actual cost in place: four people repeating the same setup work monthly, with drift whenever someone pastes a stale version.\n\nD. Research mode is the right tool when an answer depends on current external sources the team does not already hold. Here the inputs are fixed internal documents the team owns, so external retrieval adds noise and does nothing about the repeated setup.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-1-58",
      "scenario": "",
      "domain": 4,
      "stem": "Orchard Valley Co-op's coordinator keeps the volunteer rota in a Google Doc that changes several times a week. Every Monday she exports it to PDF, deletes last week's copy from her private Project's files and uploads the new one before Claude drafts the weekly volunteer email. When she forgets, Claude uses an old rota.\n\nWhich change best removes the wasteful step?",
      "options": [
        "Add the Google Doc to the Project's files with the Google Drive option, so Claude uses its latest version.",
        "Paste the full rota text into each Monday chat instead of uploading a file, so Claude sees that week's version.",
        "Ask Claude to draft four weeks of volunteer emails at once from the current rota, cutting the number of uploads.",
        "Add a Project instruction asking Claude to warn her whenever the uploaded rota seems older than one week."
      ],
      "answer": 0,
      "explanation": "In a private Project, Google Docs added from Google Drive sync directly, so Claude always works from the latest version. This removes the weekly export, delete and upload routine and the risk of drafting from a stale rota.\n\nB is incorrect: Pasting is still a manual weekly step that she can forget, so it does not remove the waste or the risk.\n\nC is incorrect: The rota changes several times a week, so emails drafted weeks ahead would quickly be wrong.\n\nD is incorrect: Claude cannot reliably tell how current a rota is, and the manual export and upload routine remains.",
      "sources": [
        "https://support.claude.com/en/articles/10166901-use-google-workspace-connectors"
      ]
    },
    {
      "id": "associate-foundations-community-mix-1-59",
      "scenario": "",
      "domain": 2,
      "stem": "Claude gives two different answers to the same factual question on two runs. What does that tell you?",
      "options": [
        "The first answer is more likely right, since the context was cleaner at the start",
        "Both answers are probably partly right, so combine them into a single response",
        "The second answer is more likely right, since the model refined its response",
        "The model is uncertain or the question is ambiguous; verify against a source"
      ],
      "answer": 3,
      "explanation": "Inconsistency is a verification flag, not a tie-break puzzle. Neither run has a claim to being the refined one; the two runs are independent samples, so the disagreement tells you to go to a source rather than pick or merge.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-1-60",
      "scenario": "",
      "domain": 1,
      "stem": "A police training officer set up a Claude Project for practicing witness interviews. Its instructions give the case facts, the order of topics and the format of the closing notes, and Claude follows all three. But during practice Claude hints at the next question and excuses weak ones, so trainees never have to work hard. The officer wants a guarded witness and no help until the end. What is missing from the instructions?",
      "options": [
        "Guidance on the steps within each topic, such as the order of questions a trainee should cover before Claude moves to the next topic.",
        "Guidance on Claude's conduct in each session, such as playing a reluctant witness, offering no hints and keeping all comments for the end.",
        "Guidance on the incident itself, such as a fuller timeline and the witness's account, so that Claude answers the way this witness would.",
        "Guidance on the closing notes, such as which weak questions to list and how to score each trainee once the practice has ended."
      ],
      "answer": 1,
      "explanation": "Behavior during the exchange was never described.\n\nThe officer's instructions cover what Claude should know, the order of topics and the shape of the final notes, and Claude follows all three. The fault is how Claude acts in the moment: it helps when the trainee should struggle. That is a missing description of behavior during the collaboration, such as challenging rather than supportive. More facts, steps or a stricter notes format change parts that already work.\n\nA. Step guidance helps when Claude drifts from the plan. The topic order is already followed, and the problem is how Claude acts within it.\n\nB. Correct. The facts, the steps and the output format are all specified and followed. What is missing is how Claude should behave while the practice runs.\n\nC. Fuller facts help when Claude answers inaccurately. It already uses the case facts correctly, and the trouble is that it helps the trainee.\n\nD. Notes guidance helps when the closing output is wrong. Here the notes already follow the format, and the hinting happens before them.",
      "sources": [
        "https://academy.claude.com/courses/ai-fluency-framework-foundations/a-closer-look-at-description"
      ]
    },
    {
      "id": "associate-foundations-community-mix-1-61",
      "scenario": "",
      "domain": 2,
      "stem": "Claude drafts a competitor comparison. On Monday it starts an internal brainstorm; on Friday a version revised after that session goes into a proposal for a prospective client. How should the review differ?",
      "options": [
        "It should not differ: neither use needs a review, since facts about competitors are public",
        "A light review suits the brainstorm; for the proposal, each competitor claim is verified first",
        "The brainstorm needs the deeper review, since colleagues will build their own ideas on it",
        "It should not differ: one careful review on Monday covers the document for both of its intended uses"
      ],
      "answer": 1,
      "explanation": "Review depth follows the consequence of an error and who will rely on the content. Colleagues will challenge a brainstorm draft; a proposal makes claims about competitors to an outside party under the company's name, so each needs checking and a sign-off. One Monday review misses whatever changes by Friday, and public facts can still be misstated.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-1-62",
      "scenario": "",
      "domain": 1,
      "stem": "A project coordinator is rewriting a 40-item process manual. She pastes everything into one chat and asks Claude to rewrite the whole manual in plain language. The result drops several steps and merges others. What is the best next move?",
      "options": [
        "Ask Claude to explain why it dropped the steps, then use its explanation to judge whether the rewrite can be trusted.",
        "Ask Claude to rewrite the whole manual again in the same chat, since results vary from run to run and a second attempt may keep every step.",
        "Rewrite it a few items at a time, listing the original steps, and compare each rewritten section with its source before moving on.",
        "Reply that steps were dropped and firmly instruct Claude to keep every step exactly as written this time."
      ],
      "answer": 2,
      "explanation": "C is right because smaller chunks with a comparison checkpoint keep the work within what can be checked.\n\nB fails because repeating the same overloaded request invites the same omissions.\n\nD fails because a reprimand adds no structure.\n\nA fails because Claude's explanation of its own omission is not a verification that the new version is complete.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-1-63",
      "scenario": "",
      "domain": 4,
      "stem": "Datum Corp's legal operations team wants to \"use Claude for contract review.\" Requirements discussions keep stalling because people mean different things by the phrase.\n\nWhat is the most productive way to use Claude to move the analysis forward?",
      "options": [
        "Choose the broadest interpretation and ask Claude to design an end-to-end automated review of every contract, so nothing is left out.",
        "Ask Claude to break \"contract review\" into concrete use cases (clause extraction, playbook deviation flags, business summaries) with inputs, outputs and review points.",
        "Ask Claude for a definition of contract review from a dictionary.",
        "Postpone the analysis until a vendor can provide a ready-made solution."
      ],
      "answer": 1,
      "explanation": "Vague requests become workable once they are decomposed into concrete use cases with defined inputs, outputs and human checkpoints. Claude is useful for producing that breakdown so stakeholders can compare and choose.\n\nA is incorrect: An undefined, all-encompassing scope increases risk and makes success hard to measure.\n\nC is incorrect: A dictionary definition does not resolve which specific tasks the team needs.\n\nD is incorrect: Delay does not clarify requirements; the team still needs to define what it wants.",
      "sources": [
        "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices"
      ]
    },
    {
      "id": "associate-foundations-community-mix-1-64",
      "scenario": "",
      "domain": 6,
      "stem": "Your organization requires disclosure when AI helps produce external content. You drafted a customer newsletter with Claude and then edited it heavily. What applies?",
      "options": [
        "Describe the newsletter as written and fact-checked by the team without help from AI",
        "Skip disclosure, because your heavy edits have made the newsletter substantially your own original work",
        "Disclose AI involvement only if a customer asks how the newsletter was written",
        "Follow the disclosure rule as written, since your edits don't change how the draft was produced"
      ],
      "answer": 3,
      "explanation": "Transparency rules apply as written (D). Editing (B) doesn't remove the requirement, disclosure on request (C) isn't what the policy says, and A misrepresents how the work was made.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-1-65",
      "scenario": "",
      "domain": 2,
      "stem": "Claude summarized a customer interview and wrote: 'The customer is frustrated with onboarding and plans to cancel.' The transcript mentions onboarding friction but says nothing about cancelling. What is the problem?",
      "options": [
        "It presents an inference as fact; edit it to what the transcript supports, or label it as interpretation",
        "The summary needs a more formal, neutral tone before it is shared with the product team",
        "The summary is too short to capture everything the customer said about onboarding",
        "Nothing; it's a reasonable reading of the frustration that the customer described at length in the interview"
      ],
      "answer": 0,
      "explanation": "Details beyond the source are a hallucination red flag, and a cancellation claim could trigger real business decisions, so the output has to match its evidence (A). A plausible reading (D) still isn't supported by the transcript. C and B are style issues.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-1-66",
      "scenario": "",
      "domain": 4,
      "stem": "A recruiter proposes that Claude screens candidates and automatically rejects those it scores below a threshold, with no human review. How should the proposal be assessed?",
      "options": [
        "Over-delegation: rejecting candidates affects livelihoods, so a recruiter must decide; Claude can help organize applicant information.",
        "Acceptable as designed, provided the threshold is validated on last year's hires and recruiters can see the scores afterward.",
        "Acceptable if Claude writes a short rationale for each rejection that is stored in the applicant tracking system for audit.",
        "Appropriate with safeguards if candidates are told that AI was used, even though no recruiter reviews the rejections first."
      ],
      "answer": 0,
      "explanation": "A is right because rejecting candidates is a high-stakes decision about people's livelihoods that needs human judgment and accountability.\n\nB fails because validating the threshold and showing scores afterward still leaves no human making the decision.\n\nC fails because a stored rationale does not replace human judgment.\n\nD fails because telling candidates about AI use is a safeguard, but it does not substitute for a person reviewing the decision before it takes effect.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-1-67",
      "scenario": "",
      "domain": 5,
      "stem": "A team's Project instructions currently include a request to write the quarterly update, with this quarter's figures and the names of the two customers to feature. What should be reconsidered?",
      "options": [
        "Move the quarter-specific details into the per-request prompt, and keep only the standing rules in the instructions.",
        "Keep the details in the instructions, and update the figures and customer names there at the start of each new quarter.",
        "Move the whole block, standing rules included, into the per-request prompt so the instructions stay short.",
        "Upload the figures as a knowledge file, and keep the customer names and the request in the instructions."
      ],
      "answer": 0,
      "explanation": "A is right because persistent instructions should hold what is true for every request, while task details belong in each prompt.\n\nB fails because it keeps a single task inside instructions that shape every other request in the Project.\n\nC fails because the standing rules would then depend on each user repeating them.\n\nD fails because the one-off request and customer names still sit in the instructions.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-1-68",
      "scenario": "",
      "domain": 3,
      "stem": "A team wants Claude to always know the exact current budget figures for a project. Someone proposes relying on memory for that. What is the better approach?",
      "options": [
        "Keep the budget in Project knowledge or a connected source that is updated, and use memory for stable preferences.",
        "Rely on memory, since it persists across chats and Claude will recall the latest figures whenever someone asks.",
        "Paste the budget into a chat once at the start of the year so Claude has it for later chats.",
        "Ask Claude each Monday to remember the latest budget numbers the team tells it in chat."
      ],
      "answer": 0,
      "explanation": "A is right because exact, changing facts belong in a maintained source, while memory suits stable preferences.\n\nB fails because memory is not a reliable store for current exact data.\n\nD fails because it still relies on memory and a person remembering.\n\nC fails because a yearly paste goes stale.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-1-69",
      "scenario": "",
      "domain": 4,
      "stem": "Datum Corp's analysts each write their own long prompt every month to produce a quarterly-results briefing in a fixed house format. Outputs vary between analysts and the process takes hours.\n\nWhich change best standardises and speeds up the workflow?",
      "options": [
        "Package the house format and steps as a Skill, or a shared Project with instructions and templates.",
        "Let each analyst use a different model and compare results, then standardise on whichever looks best.",
        "Have one experienced analyst produce the briefings manually, so that the format stays consistent.",
        "Ask each analyst to write longer, more detailed personal prompts that describe the house format precisely."
      ],
      "answer": 0,
      "explanation": "Repeatable procedures belong in reusable configurations. Skills package instructions and resources that Claude loads when relevant, and shared Projects hold common instructions and templates, so everyone follows the same steps.\n\nB is incorrect: This increases variation rather than standardising.\n\nC is incorrect: This creates a bottleneck instead of a repeatable process.\n\nD is incorrect: Longer individual prompts keep the variation between analysts.",
      "sources": [
        "https://support.claude.com/en/articles/12512176-what-are-skills",
        "https://support.claude.com/en/articles/9517075-what-are-projects"
      ]
    },
    {
      "id": "associate-foundations-community-mix-1-70",
      "scenario": "",
      "domain": 1,
      "stem": "An associate's request for a client proposal produced a document that is accurate but flat, and misses the client's stated priority on speed of delivery. Which two changes would most improve the next attempt? Select TWO.",
      "options": [
        "Ask for the proposal to be written in a more compelling and persuasive style.",
        "Ask Claude to review the flat draft and suggest how it might be improved.",
        "State the client's priority on delivery speed and where it should be reflected in the proposal.",
        "Ask for a longer proposal, so there is more room to address what the client cares about.",
        "Supply a past proposal the client responded well to, as a model for structure and register."
      ],
      "answer": [
        2,
        4
      ],
      "explanation": "Two things are missing, and each needs its own remedy. The client's priority is a fact only the associate holds, and the register is best conveyed by a document that already worked with this client, since both are specific to them rather than general qualities of good writing.",
      "sources": []
    }
  ]
};
