// Claude Certified Associate – Foundations · Zero to Hero mock 1
// Source: codedevloper (Claude Certification Zero to Hero), https://github.com/codedevloper/claude-certification-zero-to-hero (unofficial practice material)
window.EXAM_DATA = {
  "id": "associate-foundations/codedevloper-1",
  "name": "Zero to Hero mock 1",
  "kind": "mock",
  "title": "Claude Certified Associate – Foundations",
  "subtitle": "Zero to Hero mock 1 · 70 questions",
  "timeLimitSec": 7200,
  "passScaled": 720,
  "note": "Unofficial CCAO-F practice by codedevloper (Claude Certification Zero to Hero): 70 questions in 120 minutes, like the real exam, weighted by the exam guide's domains. 16 are multiple response: the question says how many answers to select, and it scores only when every pick is right.",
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
    "name": "codedevloper (Claude Certification Zero to Hero)",
    "url": "https://github.com/codedevloper/claude-certification-zero-to-hero"
  },
  "questions": [
    {
      "id": "associate-foundations-codedevloper-1-1",
      "scenario": "",
      "domain": 2,
      "stem": "Bellows College needs Claude's draft research summary on student well-being adapted for three audiences: the governing board, students, and the student-services team.\n\nWhich TWO adaptations are appropriate?",
      "options": [
        "For the three audiences: send one shared draft so that each group receives a consistent message.",
        "For students: plain, supportive language focused on what changes for them and where to get help.",
        "For the board: a one-page summary leading with decisions needed, risks and resource implications.",
        "For students: include the full statistical appendix so they can see the methodology.",
        "For the student-services team: remove the recommendations so staff can form their own view of the findings."
      ],
      "answer": [
        1,
        2
      ],
      "explanation": "The same facts should be framed differently for each audience: decisions and risks for leaders, practical meaning and support for affected people, and actionable detail for operational teams.\n\nA is incorrect: Consistent facts matter, but identical wording ignores very different needs.\n\nD is incorrect: Most students need the practical implications, not detailed statistics; the appendix can be linked for those who want it.\n\nE is incorrect: Operational teams need recommendations to act on; removing them defeats the purpose.",
      "sources": [
        "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices"
      ]
    },
    {
      "id": "associate-foundations-codedevloper-1-2",
      "scenario": "",
      "domain": 3,
      "stem": "Adatum Insurance is setting team guidance on model choice in the Claude apps for three recurring tasks: summarising daily news clippings, drafting complex claims-dispute analyses, and reformatting tables.\n\nWhich TWO guidelines are sound?",
      "options": [
        "Use the most capable model for the three tasks, so that quality is consistent and nobody has to make model decisions day to day.",
        "Choose the model based on which one the team lead prefers.",
        "Use the lightest model for everything, because staying within usage limits matters more than small quality differences on any task.",
        "Use the most capable model for complex claims-dispute analyses, where reasoning quality matters most.",
        "Pilot each task on a lighter model, compare a few outputs with a stronger model, and step up only where quality differs meaningfully."
      ],
      "answer": [
        3,
        4
      ],
      "explanation": "Good model guidance is task-based and evidence-based: test lighter options, step up where quality requires it, and reserve the most capable models for complex work.\n\nA is incorrect: A blanket rule wastes capacity on simple tasks such as reformatting tables.\n\nB is incorrect: Preference is not a substitute for testing fit against task requirements.\n\nC is incorrect: Complex analyses can suffer on the lightest model; quality needs differ by task.",
      "sources": [
        "https://platform.claude.com/docs/en/about-claude/models/choosing-a-model",
        "https://support.claude.com/en/articles/9797557-usage-limit-best-practices"
      ]
    },
    {
      "id": "associate-foundations-codedevloper-1-3",
      "scenario": "",
      "domain": 6,
      "stem": "A recruiter at Datum Corp wants to paste 200 CVs into Claude and ask it to \"reject anyone who doesn't seem like a culture fit.\"\n\nWhat is the best response?",
      "options": [
        "Ask Claude to infer candidates' ages from graduation years to help screening.",
        "Proceed, but start with the first 50 CVs and review a few rejections to see whether the results look sensible.",
        "Proceed as asked, because Claude applies the same standard to every CV and is therefore free from the biases people have.",
        "Reframe it: summarise CVs against defined, job-related criteria, with a recruiter making and recording decisions."
      ],
      "answer": 3,
      "explanation": "Employment decisions are high-impact. Use clear, job-related criteria, keep humans accountable for decisions, and avoid vague criteria or inferences about protected characteristics.\n\nA is incorrect: Inferring protected characteristics for screening creates discrimination risk.\n\nB is incorrect: Reducing the number does not address the inappropriate criterion or lack of human decision-making.\n\nC is incorrect: Models can reflect biases, and \"culture fit\" is a vague criterion that can mask discrimination.",
      "sources": [
        "https://www.anthropic.com/legal/aup"
      ]
    },
    {
      "id": "associate-foundations-codedevloper-1-4",
      "scenario": "",
      "domain": 5,
      "stem": "Woodgrove Bank's operations team relies on six shared Projects. The team lead wants a lightweight maintenance routine.\n\nWhich TWO practices should the routine include?",
      "options": [
        "A small set of standard test questions run after each significant change to confirm answers are still correct.",
        "A named owner for each Project who reviews instructions and knowledge on a regular schedule, such as quarterly.",
        "Add every new document the team receives to every Project automatically, so that the knowledge in each Project stays complete.",
        "Review a Project when users report a serious error, rather than on a fixed schedule.",
        "Allow anyone on the team to edit instructions at any time without notice, so improvements reach everyone as quickly as possible."
      ],
      "answer": [
        0,
        1
      ],
      "explanation": "Ownership, scheduled reviews and simple regression checks with known questions are effective ways to keep configurations reliable as content and needs change.\n\nC is incorrect: Indiscriminate additions dilute knowledge and introduce conflicts.\n\nD is incorrect: Purely reactive maintenance lets errors reach people before they are caught.\n\nE is incorrect: Unmanaged edits make behaviour change unexpectedly and are hard to trace.",
      "sources": [
        "https://support.claude.com/en/articles/9519177-how-can-i-create-and-manage-projects"
      ]
    },
    {
      "id": "associate-foundations-codedevloper-1-5",
      "scenario": "",
      "domain": 1,
      "stem": "Woodgrove Bank's internal communications team is planning a quarterly town-hall pack with Claude: a summary of employee survey results, a Q&A list, and a speaker script that must reflect both.\n\nWhich TWO decomposition decisions are sound?",
      "options": [
        "Do the three in one prompt so they share the same context and stay consistent with each other.",
        "Draft the Q&A list and the script as separate steps that each receive the approved summary as input.",
        "Produce and validate the survey summary first, because the Q&A list and script both depend on it.",
        "Write the speaker script first, because it sets the narrative, then derive the survey summary and Q&A list from what the script says.",
        "Split the survey file into random chunks and ask a different chat to summarise each without combining them."
      ],
      "answer": [
        1,
        2
      ],
      "explanation": "Good decomposition follows the dependencies in the work. Upstream outputs that others rely on (the survey summary) come first and are checked, then downstream tasks each receive that verified input. This keeps the pack consistent and makes it easy to rework one piece without redoing everything.\n\nA is incorrect: A single prompt does not make the outputs consistent or checkable; an approved shared summary is what keeps later outputs aligned.\n\nD is incorrect: This reverses the dependency: the script should be grounded in the survey data, not the other way round.\n\nE is incorrect: Uncombined fragments cannot produce one coherent summary for later steps to rely on.",
      "sources": [
        "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices"
      ]
    },
    {
      "id": "associate-foundations-codedevloper-1-6",
      "scenario": "",
      "domain": 3,
      "stem": "After a very long chat about a product launch plan, Grace at Fabrikam Retail notices Claude has started forgetting decisions made near the beginning and is giving less focused answers.\n\nWhat is the most effective step?",
      "options": [
        "Stay in the same chat and restate the earlier decisions in each new message so Claude keeps them in view.",
        "Delete her earliest messages so the chat becomes shorter.",
        "Switch the chat to a lighter model, which handles long conversations more efficiently and keeps answers focused.",
        "Ask Claude for a summary of agreed decisions and open items, check it, and continue in a new chat from that summary."
      ],
      "answer": 3,
      "explanation": "Very long conversations can lose focus and use more of the usage allowance. A checked summary carried into a fresh chat keeps the important context while giving Claude a clean starting point.\n\nA is incorrect: Repeating material makes the conversation even longer, which worsens the problem.\n\nB is incorrect: The early decisions are what she needs; removing them loses that context entirely.\n\nC is incorrect: A lighter model does not restore lost focus from a very long conversation.",
      "sources": [
        "https://platform.claude.com/docs/en/build-with-claude/context-windows",
        "https://support.claude.com/en/articles/9797557-usage-limit-best-practices"
      ]
    },
    {
      "id": "associate-foundations-codedevloper-1-7",
      "scenario": "",
      "domain": 6,
      "stem": "Woodgrove Bank's strategy team is evaluating a confidential acquisition. An analyst wants to use the research feature with connectors to Drive and Gmail to gather everything related to the target company.\n\nWhat is the most important consideration?",
      "options": [
        "Use a personal account for the research, which keeps the confidential deal details away from the bank's shared systems.",
        "Confirm policy allows it, use the approved workspace, and connect only the needed sources, since research reads whatever they can access.",
        "Paste the deal details into a public forum to get more opinions.",
        "Connect every available connector, so the research is as complete as possible and nothing relevant to the target is missed."
      ],
      "answer": 1,
      "explanation": "Connectors give Claude access to data in connected accounts. Limit connections to what is needed and keep confidential work in approved, governed environments.\n\nA is incorrect: Avoiding organisational oversight for confidential work is a policy and security violation.\n\nC is incorrect: Public disclosure of confidential deal information is a serious breach.\n\nD is incorrect: Broad connector access exposes more confidential data than the task needs.",
      "sources": [
        "https://support.claude.com/en/articles/11088861-use-research-on-claude",
        "https://support.claude.com/en/articles/11176164-use-connectors-to-extend-claude-s-capabilities"
      ]
    },
    {
      "id": "associate-foundations-codedevloper-1-8",
      "scenario": "",
      "domain": 2,
      "stem": "Claude gave Mariam at Fourth Coffee an answer about local food-hygiene inspection frequency without saying where the information came from. She needs to rely on it for a store-opening plan.\n\nWhat should she do first?",
      "options": [
        "Use the answer as given, since food-hygiene inspection rules are broadly standardised and an unsourced summary is usually enough.",
        "Ask Claude to restate the answer in more formal, precise language so it can be quoted directly in the opening plan.",
        "Check the official authority's website, or ask Claude to find and cite the official source, then confirm it.",
        "Ask an experienced colleague whether the inspection frequency sounds about right, and proceed if they agree."
      ],
      "answer": 2,
      "explanation": "For requirements that carry consequences, verify against an authoritative primary source. Claude can help find and cite it, but the final check is against the official publication.\n\nA is incorrect: Requirements vary by location and over time, so an unsourced general answer is risky.\n\nB is incorrect: Rewording does not add a source or confirm the requirement.\n\nD is incorrect: An opinion that it \"sounds right\" is weaker than checking the official source.",
      "sources": [
        "https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations"
      ]
    },
    {
      "id": "associate-foundations-codedevloper-1-9",
      "scenario": "",
      "domain": 3,
      "stem": "A new user at Litware Publishing asks how Skills differ from Projects in the Claude apps.\n\nWhich explanation is most accurate?",
      "options": [
        "Skills and Projects are two names for the same capability: a place to store reusable instructions and files for later chats.",
        "Skills are packaged instructions and resources Claude loads when relevant; Projects are workspaces with chats, knowledge and instructions.",
        "Projects are loaded automatically into any chat whenever their content seems relevant; Skills are folders of uploaded reference files.",
        "Skills are a developer feature used through the API and Claude Code, not something users add in the Claude apps."
      ],
      "answer": 1,
      "explanation": "Skills give Claude procedural know-how (for example, how to produce a report in a house format) and load only when relevant. Projects group related chats with shared knowledge and instructions. They complement each other.\n\nA is incorrect: They serve different purposes: one packages reusable procedures, the other organises work and context.\n\nC is incorrect: That describes how Skills are loaded; Project knowledge applies to chats inside that Project.\n\nD is incorrect: Skills are available in the Claude apps across plans, not just for developers.",
      "sources": [
        "https://support.claude.com/en/articles/12512176-what-are-skills",
        "https://support.claude.com/en/articles/9517075-what-are-projects"
      ]
    },
    {
      "id": "associate-foundations-codedevloper-1-10",
      "scenario": "",
      "domain": 2,
      "stem": "Tailspin Travel tried two versions of Project instructions for drafting client itineraries. Version A produces more detailed itineraries; Version B produces shorter ones that agents edit less. Agents prefer B, but two clients complained B omitted transfer times.\n\nWhat is the best decision?",
      "options": [
        "Keep Version B, add an explicit requirement for transfer times, and confirm with fresh test itineraries.",
        "Keep Version B unchanged, since agents use it every day and their preference is the best measure of quality.",
        "Run Version A and Version B in alternate weeks for another month and compare edit time and complaints.",
        "Switch back to Version A, since its more detailed itineraries are less likely to omit any client-facing information."
      ],
      "answer": 0,
      "explanation": "Adjust based on evidence from all stakeholders: keep what works, fix the specific failure, and verify the change.\n\nB is incorrect: This ignores a client-facing omission.\n\nC is incorrect: The omission is already identified; more alternating delays the fix and keeps exposing clients to it.\n\nD is incorrect: This discards B's benefits; the specific gap can be fixed instead.",
      "sources": [
        "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices"
      ]
    },
    {
      "id": "associate-foundations-codedevloper-1-11",
      "scenario": "",
      "domain": 5,
      "stem": "Jamal at Trey Research uploaded a 400-page set of research reports to a Project on a paid plan. Claude still answers questions using the material but now seems to draw on a few relevant passages rather than the whole set at once.\n\nWhat is the most likely explanation?",
      "options": [
        "Knowledge near the context limit made the Project switch to retrieval, which finds the relevant passages.",
        "The upload partly failed, so Claude sees just some of the reports and is filling the gaps from general knowledge.",
        "Projects read the opening pages of each file, so long reports need to be split into many smaller uploads.",
        "Claude ignores Project knowledge whenever memory is turned on."
      ],
      "answer": 0,
      "explanation": "As of 2026-10-24, on paid plans, when Project knowledge approaches the context limit Claude automatically uses retrieval to find relevant parts of the knowledge, which expands capacity. Clear, well-structured documents help retrieval find the right passages.\n\nB is incorrect: Claude is answering accurately from the reports, which points to retrieval selecting passages rather than a failed upload.\n\nC is incorrect: There is no rule that Projects read the opening pages of files; large knowledge bases are handled through retrieval on paid plans.\n\nD is incorrect: Memory and Project knowledge are separate features; memory does not disable knowledge.",
      "sources": [
        "https://support.claude.com/en/articles/9517075-what-are-projects"
      ]
    },
    {
      "id": "associate-foundations-codedevloper-1-12",
      "scenario": "",
      "domain": 1,
      "stem": "Leila, a policy analyst at Bellows College, needs a briefing on how three peer institutions handle remote-work policies for staff. The information is spread across several public web pages that change over time.\n\nWhich approach best fits this research task?",
      "options": [
        "Use research or web search, ask for a source for each claim, then check the key sources herself.",
        "Ask Claude to write the briefing in the style of a news article without sources.",
        "Ask Claude to brainstorm what the three policies probably say, then circulate the result for colleagues to correct.",
        "Ask Claude in a plain chat to describe each peer's current policy in detail, since it has read a great deal about universities."
      ],
      "answer": 0,
      "explanation": "Research tasks about current, external facts call for tools that retrieve live sources, an explicit request for citations, and a verification step. Plain chat relies on training data, which can be out of date for specific organisations.\n\nB is incorrect: Dropping sources makes it impossible to verify claims in a research task.\n\nC is incorrect: Brainstorming generates possibilities, not verified facts about what institutions actually do.\n\nD is incorrect: Training data has a cutoff and may be incomplete or outdated for specific institutional policies.",
      "sources": [
        "https://support.claude.com/en/articles/11095361-when-should-i-use-web-search-extended-thinking-and-research",
        "https://support.claude.com/en/articles/11088861-use-research-on-claude"
      ]
    },
    {
      "id": "associate-foundations-codedevloper-1-13",
      "scenario": "",
      "domain": 1,
      "stem": "Daniel, an HR business partner at Northwind Lending, wants Claude to draft interview questions for a junior data analyst role. His first prompt, \"Give me interview questions for an analyst\", returned 30 generic questions covering roles he does not hire for.\n\nWhich TWO additions to his prompt would most improve the relevance of the output?",
      "options": [
        "A note that the hiring manager will review the output, so that Claude raises its standard and filters out generic questions.",
        "A request that Claude \"think harder than usual\" and take extra care, so that it reasons more deeply about which questions fit the role.",
        "The names and CVs of the candidates who have applied so far.",
        "The format he needs, such as eight behavioural questions with a short note on what a strong answer shows.",
        "The job description's key responsibilities and the three competencies the panel must assess."
      ],
      "answer": [
        3,
        4
      ],
      "explanation": "Relevance comes from context (what the role actually involves and what must be assessed) and from a defined output format (how many questions, what type, what supporting notes). Both remove guesswork. Extra effort requests and reviewer notes do not supply the missing information, and candidate CVs introduce personal data without improving the questions.\n\nA is incorrect: Knowing there will be a reviewer does not give Claude the role context or format that drive relevance.\n\nB is incorrect: Asking for more effort does not tell Claude which role, level or competencies matter, which is the actual gap.\n\nC is incorrect: Candidate personal data is not needed to write role-based questions and adds unnecessary privacy risk.",
      "sources": [
        "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices",
        "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/overview"
      ]
    },
    {
      "id": "associate-foundations-codedevloper-1-14",
      "scenario": "",
      "domain": 5,
      "stem": "Alpine Ski House, on a Claude Enterprise plan, wants to pilot the Microsoft 365 connector with its 15-person finance team. Managers have two worries: whether staff could use Claude to read the HR team's SharePoint files, and whether connecting can be limited to the pilot group.\n\nWhich TWO statements about access and permission scoping are accurate, as of 2026-10-24? (Choose 2.)",
      "options": [
        "Through the connector, Claude reaches the Microsoft 365 content that each person could already open themselves.",
        "IT can require assignment on the connector's apps in Microsoft Entra, limiting who can connect to the pilot group.",
        "Once the Microsoft administrator consents, members can search company mail and files beyond their own access.",
        "Tools that send email and post Teams messages switch on with the read tools as soon as the connector is enabled.",
        "The connector can be limited to chosen SharePoint sites, so the HR site can be left out of its search scope."
      ],
      "answer": [
        0,
        1
      ],
      "explanation": "The Microsoft 365 connector acts on each user's behalf and respects their existing Microsoft permissions, so whether someone can see HR files depends on SharePoint permissions, which are worth reviewing before the pilot. A Claude organisation owner enables the connector, a Microsoft Entra Global Administrator consents for the tenant, and IT can require assignment on both of the connector's Entra enterprise applications to limit who can connect. Permissions are read-only by default; write tools need extra consent and an admin setting.\n\nC is incorrect: Consent authorises the integration for the tenant; each person still reaches only what their own Microsoft permissions allow.\n\nD is incorrect: The connector is read-only by default; write tools need additional admin consent and must be enabled in the connector settings.\n\nE is incorrect: SharePoint and OneDrive search covers what the user can access across the tenant; restricting the connector to specific sites is not supported.",
      "sources": [
        "https://support.claude.com/en/articles/12542951-set-up-the-microsoft-365-connector",
        "https://support.claude.com/en/articles/12684923-microsoft-365-connector-security-guide"
      ]
    },
    {
      "id": "associate-foundations-codedevloper-1-15",
      "scenario": "",
      "domain": 2,
      "stem": "Jonas, an analyst at Trey Research, used Claude's research feature to prepare a briefing on a regulatory consultation. The report includes citations to several web pages.\n\nWhat is the best way to use the citations when fact-checking?",
      "options": [
        "Rely on the citations as they are, since research is designed to read each page and cite what supports the claim.",
        "Count the citations per section; sections with more independent sources can be trusted and need no further checking.",
        "Check that each citation link opens and comes from a reputable site, then accept the claims it supports.",
        "Open the cited pages for the key claims and confirm each page actually says what is attributed to it."
      ],
      "answer": 3,
      "explanation": "Citations make verification possible but are not verification in themselves. Spot-check that the cited source really supports the claim, focusing on the claims that matter most to the decision.\n\nA is incorrect: Research can misread or over-generalise sources; citations exist so you can check.\n\nB is incorrect: Volume of citations does not show that each claim is correctly supported.\n\nC is incorrect: A working link on a reputable site does not confirm that the page supports the specific claim attributed to it.",
      "sources": [
        "https://support.claude.com/en/articles/11088861-use-research-on-claude",
        "https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations"
      ]
    },
    {
      "id": "associate-foundations-codedevloper-1-16",
      "scenario": "",
      "domain": 2,
      "stem": "Graphic Design Institute's admissions office asks Claude to draft profiles of \"a typical successful applicant\" for marketing. Every draft describes applicants from the same narrow background and age range, though the institute's actual intake is diverse.\n\nWhat is the best interpretation and response?",
      "options": [
        "The drafts are probably accurate, because Claude has been trained on very large amounts of data about students and education.",
        "Stop using AI for any marketing content, since bias in outputs means the tool cannot be used responsibly in admissions.",
        "The drafts may reflect stereotypes; give Claude real intake data, ask for varied profiles, and review them before use.",
        "The issue is purely stylistic; ask for more colourful language."
      ],
      "answer": 2,
      "explanation": "Model outputs can reproduce stereotypes present in training data, especially when asked for a \"typical\" person. Ground the task in real data, ask for diversity explicitly, and include a human review focused on fairness and representation.\n\nA is incorrect: Large training data can still contain skewed patterns; it does not guarantee representative output.\n\nB is incorrect: Bias can be reduced with grounding, explicit instructions and review; abandoning the tool is not the only option.\n\nD is incorrect: Language style does not address who is being represented.",
      "sources": [
        "https://www.anthropic.com/news/claudes-constitution"
      ]
    },
    {
      "id": "associate-foundations-codedevloper-1-17",
      "scenario": "",
      "domain": 2,
      "stem": "A data coordinator at Proseware Education asks Claude to extract course codes, titles, credit values and prerequisites from 40 pages of course descriptions. The results will be imported into a spreadsheet.\n\nWhich output format should she request?",
      "options": [
        "A flexible list where each course is described in whatever layout best fits its information.",
        "A slide outline with one course per slide.",
        "A narrative summary of each course in short paragraphs, so that prerequisites and context are explained clearly.",
        "A table or CSV with fixed column names, one row per course, and an explicit value for missing fields."
      ],
      "answer": 3,
      "explanation": "When output feeds another tool, ask for a defined structure with fixed fields and a rule for missing data. This makes the result machine-friendly and makes gaps visible.\n\nA is incorrect: Inconsistent layouts break the import and hide missing values.\n\nB is incorrect: Slides are a presentation format, not a data-import format.\n\nC is incorrect: Paragraphs are hard to import and make it easy to miss a field.",
      "sources": [
        "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices"
      ]
    },
    {
      "id": "associate-foundations-codedevloper-1-18",
      "scenario": "",
      "domain": 3,
      "stem": "Hannah at Proseware Education wants a quick brainstorm about a personal topic and does not want it saved to Claude's memory or chat history.\n\nWhich option achieves this?",
      "options": [
        "Start an incognito chat, which is not saved to memory or chat history.",
        "Open Claude in her browser's private window, so the conversation is not stored once the window closes.",
        "Start the chat inside a new Project, since chats in a Project are kept out of her account memory and history.",
        "Turn memory off for that chat before sending the first message.",
        "Ask Claude at the end to forget everything discussed, which removes the chat from memory and from her history."
      ],
      "answer": 0,
      "explanation": "As of 2026-10-24, incognito chats are not saved to memory or chat history, so they meet both of Hannah's requirements. Memory can also be switched off for a single chat before the first message is sent, but that chat stays in chat history and can still be found when Claude searches past chats, so it does not keep the brainstorm out of history. (Note: on Team and Enterprise plans, incognito chats can still be subject to organisation retention and export policies.)\n\nB is incorrect: A private browser window affects what the browser stores locally, not what is saved to her Claude account.\n\nC is incorrect: Project chats appear in chat history and use the Project's own memory; a Project does not make a chat private.\n\nD is incorrect: Turning memory off for one chat keeps it out of memory, but the chat still stays in her chat history.\n\nE is incorrect: She can ask Claude to forget specific memories, but this does not stop the chat being saved in history; incognito does.",
      "sources": [
        "https://support.claude.com/en/articles/11817273-use-claude-s-chat-search-and-memory-to-build-on-previous-context"
      ]
    },
    {
      "id": "associate-foundations-codedevloper-1-19",
      "scenario": "",
      "domain": 6,
      "stem": "Northwind Lending's marketing team wants to use Claude to analyse customer feedback that includes names, email addresses and free-text comments.\n\nWhich TWO practices best reduce privacy risk while keeping the analysis useful?",
      "options": [
        "Use the organisation's approved Claude workspace that is covered by its data agreements.",
        "Remove names and email addresses before analysis, since themes do not depend on identity.",
        "Ask Claude to look up each customer's social media profiles to enrich the analysis.",
        "Keep the identifiers in the data, so Claude can link related comments from the same customer and personalise each finding.",
        "Share the analysis chat publicly so other teams can learn from it."
      ],
      "answer": [
        0,
        1
      ],
      "explanation": "Data minimisation and approved environments are core privacy practices: share only what the task needs, and use tools covered by the organisation's agreements and controls.\n\nC is incorrect: Compiling extra personal data goes beyond the purpose and increases privacy risk.\n\nD is incorrect: Identifiers add risk without improving theme analysis.\n\nE is incorrect: Publicly sharing a chat containing customer data could expose personal information.",
      "sources": [
        "https://www.anthropic.com/legal/privacy",
        "https://www.anthropic.com/legal/commercial-terms"
      ]
    },
    {
      "id": "associate-foundations-codedevloper-1-20",
      "scenario": "",
      "domain": 1,
      "stem": "An operations analyst at Alpine Ski House asks Claude why lift-ticket revenue dropped 12% in February, attaching daily sales and weather data. Claude's first answer confidently blames one factor.\n\nWhich follow-up prompt better suits an analysis task?",
      "options": [
        "Ask Claude to answer in one sentence to avoid overthinking.",
        "Ask for ten creative marketing ideas to recover February's lost revenue, since the cause has already been identified.",
        "Ask Claude to weigh several possible explanations against the data and rate how strongly the evidence supports each.",
        "Ask Claude to rewrite its answer in a more persuasive, confident tone so it is ready to present to the leadership team."
      ],
      "answer": 2,
      "explanation": "For analysis, ask Claude to weigh competing hypotheses against the evidence and to be explicit about confidence. This reduces premature conclusions and gives the analyst something they can verify.\n\nA is incorrect: Constraining the answer to one sentence discourages the reasoning that analysis needs.\n\nB is incorrect: This jumps to brainstorming solutions before the cause has been analysed.\n\nD is incorrect: Persuasion polishes the conclusion but does nothing to check whether it is right.",
      "sources": [
        "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices"
      ]
    },
    {
      "id": "associate-foundations-codedevloper-1-21",
      "scenario": "",
      "domain": 4,
      "stem": "A frontline team at Acme Logistics fears that Claude will be used to monitor them and replace their jobs. Their manager needs to introduce a Claude pilot for drafting delivery-exception notices.\n\nWhich communication approach is most appropriate?",
      "options": [
        "Tell the team that AI will make their roles obsolete, so they should adapt quickly.",
        "Promise the team that nothing about their work or roles will change as a result of the pilot, to reduce anxiety.",
        "Explain the specific task, what stays with the team (judgement and approval), how data is handled, and invite feedback.",
        "Say nothing about the pilot until it is complete, so the team is not distracted and the results are not influenced."
      ],
      "answer": 2,
      "explanation": "Transparent, specific communication builds trust: be clear about scope, human responsibilities, data handling and how feedback will be used, without overpromising in either direction.\n\nA is incorrect: This is speculative, increases anxiety and misrepresents a narrow drafting pilot.\n\nB is incorrect: An absolute promise is unlikely to be accurate and can damage trust later.\n\nD is incorrect: Secrecy increases mistrust and denies the team a chance to shape the pilot.",
      "sources": [
        "https://www.anthropic.com/legal/aup"
      ]
    },
    {
      "id": "associate-foundations-codedevloper-1-22",
      "scenario": "",
      "domain": 4,
      "stem": "Tailspin Travel's HR team used Claude to draft a new hybrid-working policy. The first draft was well received by managers but employees raised concerns in a pilot survey.\n\nWhich TWO next steps represent good iteration?",
      "options": [
        "Ignore the survey because managers approved the draft.",
        "Give Claude the survey comments, ask it to group the concerns and suggest specific policy changes for each group.",
        "Ask Claude to rewrite the survey comments in a more constructive, positive tone before sharing them with the policy group.",
        "Produce a revised draft and a short change log explaining what changed and why, then re-test with a small employee group.",
        "Start again from a blank page with a new prompt, so that the second draft is not anchored on the wording of the first."
      ],
      "answer": [
        1,
        3
      ],
      "explanation": "Iteration uses feedback as input: analyse it, make targeted changes, document what changed and validate again. This keeps what worked and fixes what did not.\n\nA is incorrect: Employee feedback is evidence about whether the policy will work; ignoring it defeats the pilot.\n\nC is incorrect: Altering feedback hides the problems the iteration is meant to fix.\n\nE is incorrect: Discarding the draft throws away the parts managers already supported.",
      "sources": [
        "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices"
      ]
    },
    {
      "id": "associate-foundations-codedevloper-1-23",
      "scenario": "",
      "domain": 2,
      "stem": "Claude answered a question for Fatima, a compliance assistant at Woodgrove Bank, using an uploaded 80-page internal procedures manual.\n\nWhich instruction best supports fast fact-checking of the answer?",
      "options": [
        "Ask Claude to add a confidence percentage to each statement, so she knows which parts to check most carefully.",
        "Ask Claude to back each statement with a direct quote from the manual and the section heading it comes from.",
        "Ask Claude to keep the answer to a few sentences, so there is less text for her to check against the 80-page manual.",
        "Ask Claude to answer from general banking knowledge instead."
      ],
      "answer": 1,
      "explanation": "Grounding answers in direct quotes with locations lets a reviewer check each claim in seconds. It also discourages statements that the source does not support, because each one must be tied to text.\n\nA is incorrect: A self-reported percentage is not evidence and cannot be checked against the manual.\n\nC is incorrect: Brevity does not help her locate the supporting text.\n\nD is incorrect: General knowledge is harder to verify and may not match the organisation's own procedures.",
      "sources": [
        "https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations"
      ]
    },
    {
      "id": "associate-foundations-codedevloper-1-24",
      "scenario": "",
      "domain": 4,
      "stem": "Proseware Education rolled out Claude for drafting parent newsletters. Adoption is low: teachers say it is \"one more tool\" and they forget to use it.\n\nWhich change is most likely to improve adoption?",
      "options": [
        "Send teachers a monthly reminder email that the tool is available, with a link to the login page.",
        "Fit Claude into the existing routine, with a shared Project already set up with the template and examples and a short how-to guide.",
        "Send teachers a detailed explainer on how language models work, so they understand the tool well enough to use it.",
        "Require newsletters to be drafted entirely by Claude from now on, so that using it becomes the default habit."
      ],
      "answer": 1,
      "explanation": "Adoption improves when Claude fits naturally into existing routines, with pre-configured Projects and clear guidance at the point of work, rather than being an extra, separate step.\n\nA is incorrect: Reminders do not remove the barrier; the tool still sits outside the teachers' routine.\n\nC is incorrect: Background knowledge helps, but the barrier is workflow fit rather than theory.\n\nD is incorrect: Mandating full automation ignores teachers' judgement and may reduce quality and trust.",
      "sources": [
        "https://support.claude.com/en/articles/9517075-what-are-projects"
      ]
    },
    {
      "id": "associate-foundations-codedevloper-1-25",
      "scenario": "",
      "domain": 2,
      "stem": "Alpine Ski House's analytics lead wants a lightweight, repeatable fact-checking routine for monthly performance reports drafted with Claude from uploaded booking data.\n\nWhich routine is most effective?",
      "options": [
        "Skim the report each month and check it thoroughly when a reader raises a concern, since errors are rare.",
        "Ask Claude to grade its own report from 1 to 10 each month and publish if it scores 8 or higher.",
        "Use a different model each month, so that any systematic mistakes from one model are caught by the next.",
        "A fixed checklist: reconcile headline figures to source data, check comparisons to last month, and get a second reviewer for decision-driving claims."
      ],
      "answer": 3,
      "explanation": "Good validation is systematic and proportionate: reconcile key figures to source data, check comparisons, and add human review where decisions depend on the output. A written routine makes the checks consistent month to month.\n\nA is incorrect: Reactive checking lets errors reach decision-makers first, and a skim does not reconcile figures to the source.\n\nB is incorrect: Self-grading is not independent and the score is not tied to specific checks.\n\nC is incorrect: Changing models adds variation without verifying the numbers.",
      "sources": [
        "https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations"
      ]
    },
    {
      "id": "associate-foundations-codedevloper-1-26",
      "scenario": "",
      "domain": 1,
      "stem": "The innovation team at Coho Winery wants Claude's help naming a new low-alcohol sparkling wine. In a first session they asked for \"the best name\" and got one safe option.\n\nHow should they adapt the prompt for a brainstorming task?",
      "options": [
        "Give Claude a strict naming template (two syllables, starting with \"C\") that every suggestion must match exactly.",
        "Ask for many varied options in different styles (playful, heritage, botanical), then shortlist and refine the best.",
        "Ask again for one name, but specify the brand values and stress that it must be the single strongest possible choice.",
        "Ask Claude to cite sources proving each name will sell well."
      ],
      "answer": 1,
      "explanation": "Different task types need different prompts. Brainstorming rewards volume and diversity first, then convergence in a later step. Analysis and factual tasks, by contrast, reward precision, constraints and evidence.\n\nA is incorrect: A rigid template suppresses the variety that makes brainstorming useful.\n\nC is incorrect: Brainstorming benefits from breadth; asking for one \"best\" answer narrows the space too early.\n\nD is incorrect: Sales evidence for new invented names does not exist, so this invites fabricated support.",
      "sources": [
        "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices"
      ]
    },
    {
      "id": "associate-foundations-codedevloper-1-27",
      "scenario": "",
      "domain": 4,
      "stem": "Claude helped Alpine Ski House draft user stories for a new rental booking process. In review, the finance team says none of the stories cover deposits and refunds, which are critical for them.\n\nWhat most likely went wrong in the requirements analysis?",
      "options": [
        "The inputs did not include finance stakeholders' needs, so the stories could only reflect the views provided.",
        "The stories were written too briefly, so details such as deposits and refunds were cut out to save space.",
        "Claude is cautious about financial topics, so it tends to leave payment-related requirements for people to write.",
        "The model used was optimised for speed, so it skipped the less common parts of the booking process."
      ],
      "answer": 0,
      "explanation": "Requirements generated with Claude are only as complete as the stakeholder input supplied. Before drafting, list the stakeholder groups and confirm each group's needs are represented, or ask Claude to identify perspectives that seem to be missing.\n\nB is incorrect: Length does not explain a whole missing stakeholder perspective.\n\nC is incorrect: Claude can write financial user stories; it simply was not given that stakeholder input.\n\nD is incorrect: Missing coverage is caused by missing inputs, not by model speed.",
      "sources": [
        "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices"
      ]
    },
    {
      "id": "associate-foundations-codedevloper-1-28",
      "scenario": "",
      "domain": 2,
      "stem": "Tailspin Travel's content team produces about 200 destination blurbs a month with Claude. Reviewing every blurb in depth takes too long, but errors have occasionally reached the website.\n\nWhat review approach balances effort and risk best?",
      "options": [
        "Check all blurbs for high-risk content such as visa or safety statements, and spot-check a sample of the rest.",
        "Ask Claude to review and correct its own blurbs before publishing, replacing the human review step with an automated check.",
        "Stop reviewing, since errors are rare and the time saved can be spent on producing more destination content each month.",
        "Review every blurb in full depth, regardless of its content, because any error on the website is equally damaging."
      ],
      "answer": 0,
      "explanation": "Risk-based review targets human attention where errors matter most, with sampling to monitor overall quality. Feedback from sampling tells the team when to tighten or relax checks.\n\nB is incorrect: Self-review can help but is not an independent check on high-risk claims.\n\nC is incorrect: Errors have already reached the website, so removing review increases risk.\n\nD is incorrect: Uniform deep review is the cost the team cannot sustain, and it spends effort on low-risk text.",
      "sources": [
        "https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations"
      ]
    },
    {
      "id": "associate-foundations-codedevloper-1-29",
      "scenario": "",
      "domain": 5,
      "stem": "Bellows College's admissions office plans one Project for both undergraduate and postgraduate enquiries. The two have different deadlines, fees and tone requirements, and staff keep getting answers that mix them up.\n\nWhat is the best configuration change?",
      "options": [
        "Create separate Projects for undergraduate and postgraduate enquiries, each with its own instructions and knowledge.",
        "Use a standalone chat without a Project for every enquiry.",
        "Keep one Project and add an instruction to \"be careful to use the correct programme's information\" in every answer.",
        "Keep one Project and remove the fee documents so that Claude cannot quote the wrong fees."
      ],
      "answer": 0,
      "explanation": "Projects work best when scoped to a coherent body of work. When two audiences need different rules and facts, separate Projects prevent cross-contamination and make each easier to maintain.\n\nB is incorrect: This loses the persistent instructions and knowledge entirely.\n\nC is incorrect: A vague instruction does not stop Claude drawing on the wrong set of fees and deadlines.\n\nD is incorrect: Removing needed information makes the Project less useful rather than more accurate.",
      "sources": [
        "https://support.claude.com/en/articles/9519177-how-can-i-create-and-manage-projects"
      ]
    },
    {
      "id": "associate-foundations-codedevloper-1-30",
      "scenario": "",
      "domain": 3,
      "stem": "Kofi, a compliance manager at Wide World Importers, must send a response letter to a customs regulator by Friday, three days away. The letter has to reconcile figures from six shipment files and explain two exceptions precisely. A colleague suggests drafting it on the fastest, lightest model because \"it answers in seconds\".\n\nWhich approach best balances speed and quality for this deliverable?",
      "options": [
        "Use a more capable model for this letter; a few extra seconds per reply matter little against a three-day deadline.",
        "Use the fastest model for the whole letter and ask it to double-check its own figures before he sends the final version.",
        "Use the fastest model to draft each exception separately, then paste the sections together and edit the joins himself.",
        "Use the fastest model now so he has a full draft today, then spend the remaining days editing it line by line."
      ],
      "answer": 0,
      "explanation": "Lighter models trade some reasoning quality for speed and lower usage. That trade pays off for routine, low-stakes work, but this letter is high-stakes, must reconcile several sources, and time is not the constraint. A more capable model lowers the risk of errors and the editing needed, while the response-time saving from a lighter model is negligible over three days.\n\nB is incorrect: Self-checking can catch some slips, but it does not give a lighter model the reasoning depth to reconcile six files reliably, and the speed gained is not needed.\n\nC is incorrect: Splitting the work loses the cross-file reconciliation that ties the exceptions together, and the joins add editing time.\n\nD is incorrect: A fast but weaker draft shifts effort into days of line-by-line editing, which costs far more time than the model's response speed saves.",
      "sources": [
        "https://platform.claude.com/docs/en/about-claude/models/choosing-a-model"
      ]
    },
    {
      "id": "associate-foundations-codedevloper-1-31",
      "scenario": "",
      "domain": 4,
      "stem": "Acme Logistics' planning team uses Claude to draft weekly driver schedules. A manager suggests asking Claude for the \"optimal\" schedule across 400 drivers with dozens of hard constraints and simply using whatever it produces.\n\nWhat is the most sensible approach?",
      "options": [
        "Avoid Claude entirely for anything related to scheduling.",
        "Ask Claude for the schedule several times and choose the version that looks most balanced, since repeated attempts reduce error.",
        "Use Claude to clarify constraints, explain trade-offs and review exceptions, but generate or check the schedule with a tool that tests every constraint.",
        "Accept Claude's schedule as optimal because language models are good at maths."
      ],
      "answer": 2,
      "explanation": "Know where Claude fits in a process. It excels at language, structure and reasoning about trade-offs, but exhaustive constraint checking across hundreds of records needs a deterministic tool or explicit verification.\n\nA is incorrect: Claude still adds value in clarifying constraints, explaining options and drafting communications.\n\nB is incorrect: Picking by appearance does not verify that hard constraints are met.\n\nD is incorrect: Large constraint-satisfaction problems need systematic checking; a fluent answer may silently break constraints.",
      "sources": [
        "https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations"
      ]
    },
    {
      "id": "associate-foundations-codedevloper-1-32",
      "scenario": "",
      "domain": 2,
      "stem": "Claude produced a competitor feature comparison table for Southridge Video's product team, using public web pages gathered with web search.\n\nWhich TWO checks most directly test the table's accuracy?",
      "options": [
        "Check that every row and column is filled in, since an empty or inconsistent cell is the usual sign that a source was misread.",
        "Confirm the table uses the company's brand colours.",
        "Open the cited sources for a sample of cells, especially surprising ones, and confirm they say what the table claims.",
        "Ask Claude to regenerate the table in a new chat and compare it with the first; cells that match in both versions can be treated as verified.",
        "Check source dates, because competitor features and prices change and older pages may be out of date."
      ],
      "answer": [
        2,
        4
      ],
      "explanation": "Accuracy checks go back to evidence: verify claims against the cited sources, prioritising surprising or high-impact cells, and confirm the sources are current. Formatting and regeneration do not test truth.\n\nA is incorrect: Consistent structure is about formatting, not whether the facts in the cells are true.\n\nB is incorrect: Visual styling has no bearing on accuracy.\n\nD is incorrect: Two similar outputs can both be wrong; consistency is not the same as accuracy.",
      "sources": [
        "https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations",
        "https://support.claude.com/en/articles/11088861-use-research-on-claude"
      ]
    },
    {
      "id": "associate-foundations-codedevloper-1-33",
      "scenario": "",
      "domain": 2,
      "stem": "A trainer at Adatum Insurance is explaining to new staff what a \"hallucination\" means in the context of Claude.\n\nWhich definition is most accurate?",
      "options": [
        "Content presented as fact that the sources or reality do not support, such as an invented quote or reference.",
        "Any content Claude invents, including the characters and events it writes when asked for a short story.",
        "A response in which Claude says it is unsure or does not have enough information to answer.",
        "An answer that is much longer or more detailed than the question required."
      ],
      "answer": 0,
      "explanation": "A hallucination is unsupported content presented as fact. Knowing this helps staff focus checks on claims, names, numbers and references, which is where fabrication causes harm.\n\nB is incorrect: Invented content in fiction is requested, not a factual error.\n\nC is incorrect: Stating uncertainty is the honest alternative to hallucinating, not an example of it.\n\nD is incorrect: Length is a style issue, not a hallucination.",
      "sources": [
        "https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations"
      ]
    },
    {
      "id": "associate-foundations-codedevloper-1-34",
      "scenario": "",
      "domain": 1,
      "stem": "A Contoso Health analyst asks Claude in a Project to answer questions from uploaded clinic procedures. Claude sometimes answers from general knowledge instead of the procedures, giving advice that differs from local practice.\n\nWhat is the best fix?",
      "options": [
        "Ask questions in shorter sentences.",
        "Turn on memory so that, over time, Claude learns the clinic's procedures from the questions staff ask.",
        "In the Project instructions, require answers only from the procedures, with quotes, and a clear note when they do not cover the question.",
        "Upload general medical reference textbooks as well, so Claude has a fuller picture and relies less on its own general knowledge."
      ],
      "answer": 2,
      "explanation": "When answers must reflect specific documents, say so explicitly, require quotes and give Claude permission to say the documents do not cover something. This reduces reliance on general knowledge.\n\nA is incorrect: Question length does not determine which source Claude relies on.\n\nB is incorrect: Memory does not replace explicit grounding in the approved documents.\n\nD is incorrect: More general material increases the chance of answers that differ from local procedures.",
      "sources": [
        "https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations"
      ]
    },
    {
      "id": "associate-foundations-codedevloper-1-35",
      "scenario": "",
      "domain": 1,
      "stem": "A marketing lead at Fabrikam Retail pastes a 12-page brand guideline and a product brief into one message, followed by \"Use the guideline to write three taglines for the brief.\" Claude sometimes confuses which text is the guideline and which is the brief.\n\nWhat is the simplest change that helps Claude keep the two documents apart?",
      "options": [
        "Wrap each document in labelled tags such as and , and refer to those labels in the instruction.",
        "Put the instruction in capital letters at the very top and repeat it at the bottom, so that it stands out clearly from both documents.",
        "Paste the two documents in two separate chats and ask Claude to combine them later.",
        "Remove the long brand guideline and rely on Claude's general knowledge of Fabrikam's tone, which keeps the prompt short and focused."
      ],
      "answer": 0,
      "explanation": "When a prompt mixes instructions with several pieces of reference material, labelled delimiters such as XML-style tags make the structure explicit. Claude can then follow instructions like \"apply the tone rules in to \" without mixing the sources up.\n\nB is incorrect: Emphasis does not tell Claude where one document ends and the other begins; clear delimiters do.\n\nC is incorrect: Claude cannot see a different chat's content unless it is brought into the conversation, so this breaks the task rather than clarifying it.\n\nD is incorrect: Claude has no reliable knowledge of a fictional company's internal brand rules; removing the source lowers accuracy.",
      "sources": [
        "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices"
      ]
    },
    {
      "id": "associate-foundations-codedevloper-1-36",
      "scenario": "",
      "domain": 1,
      "stem": "A sales operations analyst at VanArsdel Foods asks Claude to summarise win/loss interview notes. The summaries are accurate but mostly restate what each customer said rather than drawing out patterns.\n\nWhich refinement best targets the gap?",
      "options": [
        "Add the instruction \"be insightful\" at the end of the prompt.",
        "Ask Claude to make each individual interview summary shorter and tighter, so that the key point of each one stands out more clearly.",
        "Ask explicitly for cross-interview patterns: recurring win and loss reasons, how often each appears, and a quote for each.",
        "Ask Claude to rewrite the summaries in more formal, executive-ready language suitable for the sales leadership team."
      ],
      "answer": 2,
      "explanation": "When output is correct but not useful, the prompt usually asked for the wrong task. Refine by naming the analysis you want (patterns, frequency, evidence) so Claude knows to synthesise across sources rather than summarise each one.\n\nA is incorrect: A vague quality word does not specify what kind of synthesis is wanted.\n\nB is incorrect: Shorter per-interview summaries are still per-interview; they do not create cross-interview analysis.\n\nD is incorrect: Register has nothing to do with whether patterns are identified.",
      "sources": [
        "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices"
      ]
    },
    {
      "id": "associate-foundations-codedevloper-1-37",
      "scenario": "",
      "domain": 2,
      "stem": "Lucerne Clinics is piloting Claude to help administrative staff draft replies to patient enquiries about appointments, billing and general clinic information.\n\nWhich TWO situations should always be routed to a qualified human before anything is sent?",
      "options": [
        "A request for the clinic's parking information and opening hours over the holiday period.",
        "A thank-you note from a patient.",
        "A request to move a routine follow-up appointment to the following week because the patient will be travelling.",
        "A message describing new chest pain and asking whether to come in.",
        "A billing dispute where the patient says they are being charged for a procedure they did not have."
      ],
      "answer": [
        3,
        4
      ],
      "explanation": "Human review is essential where an error could cause harm or significant financial or legal consequences: clinical symptoms and contested charges are clear examples. Low-risk informational replies can follow a lighter process.\n\nA is incorrect: Factual, low-risk information can follow a lighter review process.\n\nB is incorrect: A courtesy acknowledgement carries little risk.\n\nC is incorrect: Routine scheduling is low risk and can follow a standard, lighter check.",
      "sources": [
        "https://www.anthropic.com/legal/aup"
      ]
    },
    {
      "id": "associate-foundations-codedevloper-1-38",
      "scenario": "",
      "domain": 6,
      "stem": "A new employee at Coho Winery asks how to tell whether a task is a good fit for Claude.\n\nWhich rule of thumb is most useful?",
      "options": [
        "Tasks are a good fit when Claude can complete them without any human involvement.",
        "Tasks involving numbers or data are the best fit, since writing tasks depend too much on personal judgement.",
        "Tasks where the output can be checked and errors are manageable, or where a human makes the final call.",
        "Any task is a good fit as long as it saves a meaningful amount of time compared with doing it by hand."
      ],
      "answer": 2,
      "explanation": "Assess fit by verifiability, consequence of errors and the presence of human decision-making, not only by convenience.\n\nA is incorrect: Many of the best uses combine Claude's drafting with human judgement.\n\nB is incorrect: Writing is one of Claude's main strengths.\n\nD is incorrect: Time saved does not justify uses that are high-risk, deceptive or impossible to verify.",
      "sources": [
        "https://www.anthropic.com/legal/aup"
      ]
    },
    {
      "id": "associate-foundations-codedevloper-1-39",
      "scenario": "",
      "domain": 4,
      "stem": "Northwind Lending's operations team wants to redesign, not just speed up, how it handles internal policy questions from 600 staff. Today, questions arrive by email and two specialists answer them manually.\n\nWhich TWO design elements are most important in the redesigned workflow?",
      "options": [
        "A shared Project with curated, approved policy documents and instructions to cite the relevant section and refer people to specialists when unsure.",
        "Instructing Claude to answer every question even when the policy is silent.",
        "Removing the two specialists from the process once Claude is available, so their time can be moved to other work and costs fall.",
        "An escalation path where unusual or high-impact questions go to the specialists, whose answers then improve the knowledge base.",
        "Letting each staff member upload their own copies of the policies to personal chats, so they can ask questions in the way that suits them."
      ],
      "answer": [
        0,
        3
      ],
      "explanation": "Redesigning a workflow means rethinking roles: Claude handles routine questions from curated sources, specialists handle exceptions and maintain the knowledge, and a feedback loop keeps improving the system.\n\nB is incorrect: Answering beyond the policy invites invented answers; escalation is safer.\n\nC is incorrect: Specialists remain essential for edge cases, accountability and keeping the knowledge base accurate.\n\nE is incorrect: Unmanaged copies diverge and lead to inconsistent answers.",
      "sources": [
        "https://support.claude.com/en/articles/9517075-what-are-projects",
        "https://support.claude.com/en/articles/9519177-how-can-i-create-and-manage-projects"
      ]
    },
    {
      "id": "associate-foundations-codedevloper-1-40",
      "scenario": "",
      "domain": 6,
      "stem": "An audit at Humongous Insurance finds that several teams uploaded customer complaint files to Projects shared with the whole organisation, although policy restricts them to the complaints team.\n\nWhat is the best corrective action?",
      "options": [
        "Ask Claude in each Project to forget the complaint files so they are no longer used.",
        "Delete every Project across the organisation and start again with stricter rules.",
        "Limit sharing to the complaints team, remove files where not allowed, report it, and reinforce training.",
        "Take no action, since the files stayed with employees and nothing left the organisation."
      ],
      "answer": 2,
      "explanation": "Governance failures need containment (fix access), correction (remove data where it does not belong), reporting and prevention (training and configuration).\n\nA is incorrect: Access is controlled by sharing settings and file management, not by asking Claude.\n\nB is incorrect: This is disproportionate and destroys legitimate work.\n\nD is incorrect: Internal over-sharing still breaches the policy and can expose customers' data.",
      "sources": [
        "https://support.claude.com/en/articles/9517075-what-are-projects"
      ]
    },
    {
      "id": "associate-foundations-codedevloper-1-41",
      "scenario": "",
      "domain": 4,
      "stem": "Woodgrove Bank's procurement team wants a comparison of three document e-signature vendors' published security certifications and pricing models, using information from the vendors' public websites.\n\nWhich approach best combines Claude's capabilities with verification?",
      "options": [
        "Ask Claude in an ordinary chat to list each vendor's certifications and pricing from what it already knows, to save time.",
        "Rely on each vendor's own comparison sheet, since vendors know their products best.",
        "Ask Claude to compare the vendors and choose one, so the procurement team can move straight to the paperwork.",
        "Use research to gather and cite the vendors' published information, then confirm key claims with the vendors."
      ],
      "answer": 3,
      "explanation": "Research tasks about third parties benefit from cited, current sources followed by targeted human confirmation, especially for claims that drive contractual or security decisions.\n\nA is incorrect: Certifications change and recall may be outdated; current, cited sources are needed.\n\nB is incorrect: Vendor comparison sheets are marketing; procurement decisions need claims confirmed, ideally with formal evidence.\n\nC is incorrect: The decision and its accountability stay with the procurement team.",
      "sources": [
        "https://support.claude.com/en/articles/11088861-use-research-on-claude"
      ]
    },
    {
      "id": "associate-foundations-codedevloper-1-42",
      "scenario": "",
      "domain": 4,
      "stem": "Fabrikam Retail's store-operations lead has 25 pages of interview notes from store managers about a new stock-counting process. She wants Claude's help turning them into requirements.\n\nWhich request will produce the most useful starting point?",
      "options": [
        "Ask Claude to write the full new process design straight away from the notes, so stakeholders have something concrete to react to.",
        "Ask Claude to summarise the notes in one paragraph.",
        "Ask Claude to extract distinct needs, group them by theme, mark must-have or nice-to-have with a quote, and list open questions.",
        "Ask Claude to add requirements that store managers probably forgot, so that the list is as complete as possible from the start."
      ],
      "answer": 2,
      "explanation": "Claude is effective at structuring qualitative input into candidate requirements. Asking for themes, priorities, source quotes and open questions keeps the analysis traceable and highlights where stakeholders still need to decide.\n\nA is incorrect: Designing before requirements are agreed skips the analysis and hides gaps in the notes.\n\nB is incorrect: A single paragraph loses the individual needs, priorities and evidence that requirements work depends on.\n\nD is incorrect: Invented requirements are not grounded in stakeholder input and should be raised as questions, not asserted.",
      "sources": [
        "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices"
      ]
    },
    {
      "id": "associate-foundations-codedevloper-1-43",
      "scenario": "",
      "domain": 3,
      "stem": "Ravi at VanArsdel Foods hits his plan's usage limit by mid-week. Most of his chats are short email rewrites and quick formatting fixes, all done on the most capable model.\n\nWhat change would most help him stay within his limits without hurting quality?",
      "options": [
        "Start each task in a fresh chat with his reference files re-uploaded, so Claude has a clean context.",
        "Keep using the most capable model for everything but write longer, more detailed prompts so fewer follow-ups are needed.",
        "Use a lighter model for routine rewrites and formatting, and keep the most capable one for complex analysis.",
        "Use the research feature for each rewrite, since it gathers more context and so reduces the number of messages he sends."
      ],
      "answer": 2,
      "explanation": "Model choice affects how quickly usage limits are reached. Matching lighter models to routine tasks and reserving the most capable model for demanding work preserves both quality and capacity.\n\nA is incorrect: Repeatedly attaching large files consumes more of the allowance.\n\nB is incorrect: Longer prompts on the heaviest model use more of the allowance, not less.\n\nD is incorrect: Research uses limits faster and adds nothing to a simple rewrite.",
      "sources": [
        "https://support.claude.com/en/articles/9797557-usage-limit-best-practices",
        "https://platform.claude.com/docs/en/about-claude/models/choosing-a-model"
      ]
    },
    {
      "id": "associate-foundations-codedevloper-1-44",
      "scenario": "",
      "domain": 5,
      "stem": "Carmen is setting up a Project at Wingtip Events for writing post-event reports. Every report must use the same section order, a neutral tone and the company's attendance-metric definitions.\n\nWhere should each piece of information go?",
      "options": [
        "Put the whole brief in the first message of each new chat, so that each report starts with a complete and current brief.",
        "Section order and tone in the Project instructions; the metric definitions document in Project knowledge.",
        "Put the metric definitions in Claude's account-level memory.",
        "Upload the tone and section guidance as a knowledge file and leave the Project instructions empty, to keep things in one place."
      ],
      "answer": 1,
      "explanation": "Project instructions shape how Claude behaves in every chat in the Project (role, tone, format). Project knowledge holds reference material Claude should draw on. Using each for its purpose keeps the Project predictable.\n\nA is incorrect: Repeating set-up in every chat is error-prone; Projects exist to hold this persistently.\n\nC is incorrect: Reference material that must be applied exactly belongs in Project knowledge, not in memory that captures selected topics.\n\nD is incorrect: Behavioural guidance such as tone and structure belongs in instructions, which tell Claude how to respond in every chat.",
      "sources": [
        "https://support.claude.com/en/articles/9517075-what-are-projects",
        "https://support.claude.com/en/articles/9519177-how-can-i-create-and-manage-projects"
      ]
    },
    {
      "id": "associate-foundations-codedevloper-1-45",
      "scenario": "",
      "domain": 2,
      "stem": "Nadia at Fabrikam Retail wants Claude to build a reusable one-page store-visit checklist that her team will edit and refer to over several weeks.\n\nWhich output format fits best?",
      "options": [
        "A screenshot of the chat.",
        "A short inline chat reply, so the checklist stays in the conversation flow where the team already discusses visits.",
        "An artifact, which sits beside the chat and can be revisited, edited and shared.",
        "A long, unstructured paragraph covering every item, so that nothing is lost when people copy it into emails."
      ],
      "answer": 2,
      "explanation": "Artifacts suit substantial, self-contained content that people will reuse or edit, such as documents, checklists or small tools. Quick answers and conversational explanations usually stay inline.\n\nA is incorrect: A screenshot cannot be edited and is awkward to reuse.\n\nB is incorrect: Inline replies are good for quick answers, but substantial content that will be reused and edited fits an artifact better.\n\nD is incorrect: A checklist needs structure; an unstructured paragraph is harder to use.",
      "sources": [
        "https://support.claude.com/en/articles/17153992-what-are-artifacts-and-how-do-i-use-them"
      ]
    },
    {
      "id": "associate-foundations-codedevloper-1-46",
      "scenario": "",
      "domain": 5,
      "stem": "Tom at Alpine Ski House wants a private Project to always use the latest version of the team's pricing guide, which colleagues edit in Google Docs.\n\nWhat is the best approach?",
      "options": [
        "Ask colleagues to email him changes so he can tell Claude about them.",
        "Add the Google Doc from Google Drive, so Claude uses the latest synced version.",
        "Copy the full text of the guide into the Project instructions, so Claude reads it first in each chat.",
        "Download a PDF of the guide on the first of each month and upload it to the Project, deleting the previous copy each time."
      ],
      "answer": 1,
      "explanation": "Google Docs added to chats and Projects through the Drive connector sync from Drive, so Claude uses the latest version. As of 2026-10-24, adding Drive files to Project knowledge is available for private Projects.\n\nA is incorrect: This is slow, error-prone and depends on people remembering to send updates.\n\nC is incorrect: Instructions are for guidance on behaviour; pasted reference text goes stale and bloats the instructions.\n\nD is incorrect: Manual re-uploads can be forgotten and create stale copies, while a Drive-linked Doc stays current.",
      "sources": [
        "https://support.claude.com/en/articles/10166901-use-google-workspace-connectors"
      ]
    },
    {
      "id": "associate-foundations-codedevloper-1-47",
      "scenario": "",
      "domain": 4,
      "stem": "After a successful pilot, Datum Corp's CFO asks for Claude to be rolled out to the legal team with the claim that it will \"eliminate contract errors.\" The pilot was in marketing.\n\nHow should the programme lead respond?",
      "options": [
        "Decline any legal use, because legal work is too complex for AI and the marketing pilot proves nothing about it.",
        "Agree to the claim but quietly add reviewers later.",
        "Agree, since the legal team would use the same tool and similar prompts as marketing.",
        "Explain that marketing results do not transfer directly, propose a scoped legal pilot with success measures and review, and drop the error claim."
      ],
      "answer": 3,
      "explanation": "Managing expectations means correcting overstatements, separating evidence from extrapolation, and proposing a measured way to test value in the new context.\n\nA is incorrect: A carefully scoped and reviewed pilot can test value; a blanket refusal is unnecessary.\n\nB is incorrect: Accepting an inaccurate claim misleads stakeholders even if controls are added afterwards.\n\nC is incorrect: Different tasks and risk levels mean results must be validated per use case, whatever the tool.",
      "sources": [
        "https://www.anthropic.com/legal/aup"
      ]
    },
    {
      "id": "associate-foundations-codedevloper-1-48",
      "scenario": "",
      "domain": 5,
      "stem": "Rosa is writing Project instructions for Coho Winery's sales team. Her draft says: \"Be helpful and professional.\"\n\nWhich revision makes the instructions most effective?",
      "options": [
        "State the users, supported tasks, tone and format, which knowledge files to rely on, and what to do when information is missing.",
        "Add \"IMPORTANT: be helpful and accurate\" in capitals at the top so Claude takes it seriously.",
        "Replace it with a detailed list of words, phrases and topics Claude must avoid with customers.",
        "Keep it short and let Claude infer the rest from the knowledge files, since they describe the service."
      ],
      "answer": 0,
      "explanation": "Strong system-level instructions explain the context and the expected behaviour: audience, purpose, style, sources and how to handle uncertainty. Specific guidance produces consistent results across chats.\n\nB is incorrect: Emphasis does not add the missing context about users, tasks or format.\n\nC is incorrect: A banned-word list ignores the core guidance on role, tasks and format.\n\nD is incorrect: Knowledge files describe the service, not the users, tone, format or what to do when information is missing; outputs will vary.",
      "sources": [
        "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices",
        "https://support.claude.com/en/articles/9519177-how-can-i-create-and-manage-projects"
      ]
    },
    {
      "id": "associate-foundations-codedevloper-1-49",
      "scenario": "",
      "domain": 5,
      "stem": "Graphic Design Institute's student-services team changed its Project instructions to make answers shorter. Afterwards, answers are shorter but no longer include the link to the booking system, which used to appear every time.\n\nWhat is the most likely cause, and the best fix?",
      "options": [
        "The Project knowledge was automatically deleted.",
        "Shorter answers cannot contain links, so the team must choose between brevity and including the booking link.",
        "The booking system may be offline, and Claude stops mentioning links to systems that are unavailable.",
        "The edit weakened the booking-link instruction; restore it explicitly and re-run standard test questions after each change."
      ],
      "answer": 3,
      "explanation": "Changes to instructions can have unintended side effects. Compare the old and new versions, restore the lost requirement and test with a standard question set after every edit.\n\nA is incorrect: Knowledge does not disappear because of an instruction edit; the instructions changed.\n\nB is incorrect: Short answers can include links if instructed.\n\nC is incorrect: Claude is not checking the system's status; the change coincides with the instruction edit.",
      "sources": [
        "https://support.claude.com/en/articles/9519177-how-can-i-create-and-manage-projects"
      ]
    },
    {
      "id": "associate-foundations-codedevloper-1-50",
      "scenario": "",
      "domain": 3,
      "stem": "Omar at Trey Research works across several client Projects. He wants Claude to remember his general writing preferences everywhere, but he does not want details from one client Project to appear in another.\n\nWhich understanding of memory is correct?",
      "options": [
        "Memory is one shared pool, so anything discussed in one client Project is available in every other Project's chats.",
        "Each Project has its own memory that other Projects do not use; account memory can hold general preferences.",
        "Memory is not available inside Projects, so he would need to restate his writing preferences in every Project chat.",
        "To keep clients separate, he must create a separate Claude account per client."
      ],
      "answer": 1,
      "explanation": "As of 2026-10-24, memory in the Claude apps is scoped: each Project keeps its own memory, and chats inside a Project use that Project's memory plus account-level memory, not other Projects' memory. A Project can also be set to ignore account memory.\n\nA is incorrect: Project memory is kept separate per Project rather than pooled across Projects.\n\nC is incorrect: Projects have their own memory; it is scoped to the Project.\n\nD is incorrect: Project-scoped memory already separates Projects, and a Project can also be set not to use account memory.",
      "sources": [
        "https://support.claude.com/en/articles/11817273-use-claude-s-chat-search-and-memory-to-build-on-previous-context"
      ]
    },
    {
      "id": "associate-foundations-codedevloper-1-51",
      "scenario": "",
      "domain": 6,
      "stem": "Tailspin Travel's marketing team wants to use Claude to produce persuasive campaign copy.\n\nWhich TWO practices reflect ethical use?",
      "options": [
        "Write copy that imitates a competitor's brand so customers confuse the two.",
        "Use Claude to generate fake scarcity messages, such as \"only 2 seats left\" when that is untrue.",
        "Make sure claims are truthful and substantiated, and avoid exploiting customers' fears or vulnerabilities.",
        "Remove the small-print disclaimers from offers, so that the main message is clearer and the ads look more appealing.",
        "Review copy for stereotypes or exclusionary language before publishing."
      ],
      "answer": [
        2,
        4
      ],
      "explanation": "Persuasion is legitimate when it is honest and respectful. Ethical use means truthful claims, no manipulation and inclusive language.\n\nA is incorrect: Deliberately confusing customers is deceptive and may infringe rights.\n\nB is incorrect: Fabricated scarcity is deceptive and manipulates customers.\n\nD is incorrect: Removing required disclaimers misleads customers.",
      "sources": [
        "https://www.anthropic.com/legal/aup"
      ]
    },
    {
      "id": "associate-foundations-codedevloper-1-52",
      "scenario": "",
      "domain": 6,
      "stem": "Wingtip Events used Claude to draft a keynote speech for its CEO. A journalist later asks whether AI was used.\n\nWhich response is most ethical?",
      "options": [
        "Explain that the speech was written entirely by AI, so the CEO should not be held responsible for any of its content.",
        "Answer honestly that AI helped draft the speech and the CEO reviewed and owns it, in line with policy.",
        "Say that the CEO wrote the speech personally, since the CEO approved the final text and AI help is an internal detail.",
        "Refuse to comment and delete the drafts."
      ],
      "answer": 1,
      "explanation": "Transparency about AI assistance, alongside clear human ownership of the content, supports trust.\n\nA is incorrect: This is inaccurate and disowns responsibility for the content.\n\nC is incorrect: Lying about AI use is deceptive and risks reputational harm if discovered.\n\nD is incorrect: Destroying records to avoid scrutiny is not transparent.",
      "sources": [
        "https://www.anthropic.com/news/claudes-constitution"
      ]
    },
    {
      "id": "associate-foundations-codedevloper-1-53",
      "scenario": "",
      "domain": 6,
      "stem": "Proseware Education's teachers are discussing ways to use Claude with students' work.\n\nWhich TWO uses are appropriate, assuming school policy allows them?",
      "options": [
        "Writing essays for students to submit as their own work.",
        "Asking Claude to determine whether a student is lying about being ill.",
        "Drafting general feedback themes on a set of anonymised essays, which the teacher then reviews and personalises.",
        "Generating varied practice questions on a topic for revision.",
        "Assigning final grades automatically to save teacher time, with teachers reading just the essays Claude marks as borderline."
      ],
      "answer": [
        2,
        3
      ],
      "explanation": "Appropriate uses support people's judgement and are easy to check, such as practice material and draft feedback. Inappropriate uses hand consequential judgements to Claude or enable dishonesty.\n\nA is incorrect: This undermines academic integrity and the purpose of assessment.\n\nB is incorrect: Claude cannot reliably make such a judgement, and using it this way could unfairly harm the student.\n\nE is incorrect: Final grading has real consequences for students and needs the teacher's judgement.",
      "sources": [
        "https://www.anthropic.com/legal/aup"
      ]
    },
    {
      "id": "associate-foundations-codedevloper-1-54",
      "scenario": "",
      "domain": 5,
      "stem": "Relecloud's sales team installed a custom Skill from an external website six months ago. A new version is now available from the same site, and the team wants to install it immediately.\n\nWhat is the most responsible maintenance step?",
      "options": [
        "Disable code execution permanently to avoid any Skill risk.",
        "Install it straight away, because the earlier version from the same site has worked safely for six months.",
        "Review the new version's files, instructions and external connections before enabling it.",
        "Enable it for the whole organisation first, then ask users to report anything unusual over the following week."
      ],
      "answer": 2,
      "explanation": "Skills can include instructions and code that influence Claude's actions. Treat updates from less-trusted sources like new software: review the contents, check for unexpected network access, and only then enable them.\n\nA is incorrect: Skills rely on code execution; a blanket disable removes their benefit instead of managing the risk.\n\nB is incorrect: A previous version being safe does not guarantee the new one is; each version should be reviewed.\n\nD is incorrect: Broad rollout before review spreads any risk across all users.",
      "sources": [
        "https://support.claude.com/en/articles/12512180-use-skills-in-claude"
      ]
    },
    {
      "id": "associate-foundations-codedevloper-1-55",
      "scenario": "",
      "domain": 6,
      "stem": "Margie's Travel's IT owner is deciding whether members on the company's Enterprise plan may let Claude send emails through the Gmail connector without approving each message.\n\nWhich approach best aligns with good governance?",
      "options": [
        "Let each user decide without any guidance.",
        "Disable every connector permanently, since any connector that can act on email is too risky to allow.",
        "Keep per-action approval for sending as the default, relaxing it only for reviewed, low-risk uses.",
        "Allow automatic sending by default, since the Enterprise plan already provides strong security and it saves time."
      ],
      "answer": 2,
      "explanation": "As of 2026-10-24, Owners can control whether members may run send, share, move and trash actions without per-action approval. Keeping human confirmation for actions with external effects is a sensible default.\n\nA is incorrect: Unguided individual choices produce inconsistent risk across the organisation.\n\nB is incorrect: This forgoes legitimate read-only benefits; governance can manage the risk proportionately.\n\nD is incorrect: Removing approval for outbound communication increases the risk of mistaken or manipulated messages.",
      "sources": [
        "https://support.claude.com/en/articles/10166901-use-google-workspace-connectors"
      ]
    },
    {
      "id": "associate-foundations-codedevloper-1-56",
      "scenario": "",
      "domain": 5,
      "stem": "Margie's Travel is creating a shared Project for its 12-person itinerary team on a Team plan. A senior planner will maintain it.\n\nWhich TWO configuration choices are sound?",
      "options": [
        "Upload every itinerary from the past ten years, so Claude has the widest possible set of examples to draw on for new trips.",
        "Leave the instructions blank so each planner can phrase their own each time.",
        "Give the senior planner \"Can edit\" access and most members \"Can view\" access, so they can chat but not change the set-up.",
        "Give every team member edit access, so that anyone who finds a useful supplier document can add it to the knowledge straight away.",
        "Upload only current, approved supplier guides and itinerary templates to the Project knowledge."
      ],
      "answer": [
        2,
        4
      ],
      "explanation": "On Team and Enterprise plans, Projects can be shared with view or edit permissions. Restricting edit rights to an owner and curating knowledge to current, relevant material keeps a shared Project reliable.\n\nA is incorrect: Bulk uploads of loosely relevant material add noise and make answers less focused.\n\nB is incorrect: Shared instructions are what make outputs consistent across the team.\n\nD is incorrect: Uncontrolled edits lead to conflicting or outdated knowledge and inconsistent answers.",
      "sources": [
        "https://support.claude.com/en/articles/9517075-what-are-projects"
      ]
    },
    {
      "id": "associate-foundations-codedevloper-1-57",
      "scenario": "",
      "domain": 3,
      "stem": "Blue Yonder Airlines' customer-insights team needs a first draft of 30 internal survey invitation variations within the hour. Quality needs are moderate, and a human will polish the final choice.\n\nWhich trade-off is most sensible?",
      "options": [
        "Prioritise speed with a faster model, then have the editor refine the chosen variations.",
        "Use the most capable model, because wording affects response rates and a stronger first draft saves editing.",
        "Ask for five variations now and have the team write the remaining 25 by adapting those themselves.",
        "Use the research feature so each variation is grounded in best practice on survey response rates."
      ],
      "answer": 0,
      "explanation": "When deadlines are tight, quality needs are moderate and a human will refine the output, a faster model is the efficient choice.\n\nB is incorrect: Depth matters less than speed here; quality needs are moderate and the human editor will polish the result anyway.\n\nC is incorrect: The team needs 30 options within the hour; shifting most of the writing to people defeats the purpose.\n\nD is incorrect: Research is slow and uses more allowance; it is not needed to generate short copy variations against a tight deadline.",
      "sources": [
        "https://platform.claude.com/docs/en/about-claude/models/choosing-a-model"
      ]
    },
    {
      "id": "associate-foundations-codedevloper-1-58",
      "scenario": "",
      "domain": 3,
      "stem": "A team lead at Contoso Health is introducing Claude's model families to colleagues.\n\nWhich description of the families is most accurate?",
      "options": [
        "Haiku is fastest and lowest-cost, Sonnet balances speed and intelligence, Opus targets complex work.",
        "The three families differ mainly in knowledge cut-off date, with Opus the most recent and Haiku the oldest.",
        "Haiku is specialised for images, Sonnet for written text and Opus for audio and voice tasks.",
        "Opus is the fastest family because it is the largest, while Haiku is slower but uses the least capacity."
      ],
      "answer": 0,
      "explanation": "Claude's families form a capability ladder. Haiku prioritises speed and cost, Sonnet offers the best balance for many tasks, and Opus targets the hardest reasoning and long-running work (as of 2026-10-24).\n\nB is incorrect: The families have different capability, speed and cost profiles; the names do not indicate training dates.\n\nC is incorrect: The families differ in capability, speed and cost, not in which single input type they handle.\n\nD is incorrect: Larger, more capable models are generally slower, not faster.",
      "sources": [
        "https://platform.claude.com/docs/en/about-claude/models/overview"
      ]
    },
    {
      "id": "associate-foundations-codedevloper-1-59",
      "scenario": "",
      "domain": 3,
      "stem": "Fourth Coffee's regional manager has four tasks this week: (1) a quick check of today's opening hours for a supplier's office, (2) an ongoing workspace for monthly store-performance reviews using the same templates, (3) a shareable interactive staff rota planner, and (4) a one-off question about how to phrase a thank-you note.\n\nWhich TWO feature matches are correct?",
      "options": [
        "Task 2: a Project holding the templates and review instructions.",
        "Task 2: a separate standalone chat each month, re-attaching the templates, so each month's review starts clean.",
        "Task 3: an artifact the manager can refine and share.",
        "Task 4: a new Project with uploaded etiquette guides.",
        "Task 1: the research feature, so that the supplier's opening hours are checked across several sources and cited."
      ],
      "answer": [
        0,
        2
      ],
      "explanation": "Match features to the shape of the work: chat (with web search if needed) for quick one-off questions, Projects for recurring work on shared materials, artifacts for standalone outputs to reuse or share, and research for deep multi-source investigation.\n\nB is incorrect: Recurring work on the same templates benefits from a Project rather than repeating the set-up each time.\n\nD is incorrect: A one-off question is well served by an ordinary chat; a Project adds unnecessary set-up.\n\nE is incorrect: Research takes longer and uses more of the usage allowance; a quick web search fits a simple fact lookup.",
      "sources": [
        "https://support.claude.com/en/articles/9517075-what-are-projects",
        "https://support.claude.com/en/articles/17153992-what-are-artifacts-and-how-do-i-use-them"
      ]
    },
    {
      "id": "associate-foundations-codedevloper-1-60",
      "scenario": "",
      "domain": 4,
      "stem": "A business analyst at Margie's Travel asks how Claude can best support requirements work without replacing stakeholder conversations.\n\nWhich description is most accurate?",
      "options": [
        "Claude can run the requirements process end to end, with the analyst reviewing the final document.",
        "Claude can organise notes, draft requirements and suggest gaps, while stakeholders confirm priorities and decide.",
        "Claude can determine the real business requirements from general industry knowledge, so stakeholder interviews become optional.",
        "Claude is best used after requirements are signed off, to turn them into polished documentation."
      ],
      "answer": 1,
      "explanation": "Claude augments requirements analysis by structuring information and surfacing gaps. Ownership of priorities and decisions stays with the people accountable for the outcome.\n\nA is incorrect: Claude augments the analyst's work; judgement, facilitation and decisions stay with people.\n\nC is incorrect: Claude cannot know an organisation's needs unless they are provided; stakeholders remain the source.\n\nD is incorrect: Claude is helpful during analysis, for example structuring interview notes and spotting gaps.",
      "sources": [
        "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices"
      ]
    },
    {
      "id": "associate-foundations-codedevloper-1-61",
      "scenario": "",
      "domain": 2,
      "stem": "Claude extracted action items from a two-hour project meeting transcript for Contoso Health. A team member points out that two commitments made near the end of the meeting are missing.\n\nWhat is the most useful next step?",
      "options": [
        "Ask Claude to work through the transcript section by section, quoting the line behind each action item, re-checking the end.",
        "Ask Claude to add two further plausible action items to the list, based on the overall themes of the meeting.",
        "Accept the list as it stands, since Claude rarely misses items and the two missing commitments may have been informal remarks.",
        "Reduce the transcript to the first hour to make it easier."
      ],
      "answer": 0,
      "explanation": "When output may be incomplete, ask Claude to ground each item in a quoted passage and to work systematically through the source. Quotes make each item verifiable and a section-by-section pass reduces skipped content in long inputs.\n\nB is incorrect: Inventing items to fill a gap creates fabricated commitments instead of finding the real ones.\n\nC is incorrect: A known gap has already been reported; it should be fixed rather than dismissed.\n\nD is incorrect: The missing items are near the end; cutting the transcript would remove them entirely.",
      "sources": [
        "https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations"
      ]
    },
    {
      "id": "associate-foundations-codedevloper-1-62",
      "scenario": "",
      "domain": 6,
      "stem": "Bellows College's ethics committee asks why over-reliance on AI tools is an ethical issue and not only a quality issue.\n\nWhich answer is most accurate?",
      "options": [
        "Over-reliance stops being a real risk once staff are trained to write good prompts.",
        "Over-reliance matters mainly for technical staff, who might lose coding skills if they rely on AI assistants.",
        "It can erode human skills and judgement, hide errors that affect people, and blur accountability.",
        "Over-reliance is mainly a cost issue, because heavy use of AI tools increases subscription and usage spending."
      ],
      "answer": 2,
      "explanation": "Responsible use keeps humans engaged and accountable. Over-reliance can let errors affect people unnoticed and weaken the human judgement that oversight depends on.\n\nA is incorrect: Good prompts improve output but do not make it correct; reviewing and owning the result still matters.\n\nB is incorrect: Any role that depends on AI output can be affected.\n\nD is incorrect: The concern is about people, fairness and accountability, not only cost.",
      "sources": [
        "https://www.anthropic.com/news/claudes-constitution"
      ]
    },
    {
      "id": "associate-foundations-codedevloper-1-63",
      "scenario": "",
      "domain": 4,
      "stem": "Contoso Health's operations manager is preparing a one-page summary for executives after a three-month Claude pilot in the scheduling team.\n\nWhich TWO items make the summary most credible?",
      "options": [
        "Projected savings from extending Claude to every department, extrapolated from the scheduling team's results, to show the full opportunity.",
        "Selected positive quotes with negative feedback removed.",
        "Measured results against the baseline, such as average time to draft a schedule notice before and after the pilot.",
        "Known limitations seen in the pilot and the controls the team uses to manage them.",
        "A statement that the model is the most advanced available, as proof of value."
      ],
      "answer": [
        2,
        3
      ],
      "explanation": "Stakeholders trust evidence: measured outcomes against a baseline, plus an honest account of limitations and how they are handled.\n\nA is incorrect: Untested extrapolation weakens credibility; executives need evidence.\n\nB is incorrect: Omitting negative feedback misrepresents the pilot and undermines trust.\n\nE is incorrect: Model reputation does not demonstrate value for this team's work.",
      "sources": [
        "https://www.anthropic.com/legal/aup"
      ]
    },
    {
      "id": "associate-foundations-codedevloper-1-64",
      "scenario": "",
      "domain": 4,
      "stem": "Booking agents at Lakeshore Coach Tours ask Claude about 40 times a day to work out baggage fees. The fee table and rules are fixed for the season and purely arithmetic, yet each answer needs a chat round trip, and occasionally two agents get different totals for the same booking.\n\nWhich workflow change would most improve efficiency and consistency?",
      "options": [
        "Have Claude build a small fee-calculator artifact from the table, test it on known bookings, and share it with the agents.",
        "Put the fee table in a shared Project with instructions, so agents ask Claude in a Project chat rather than a blank one.",
        "Write a detailed prompt template with the fee rules that each agent pastes into a new chat before every booking query.",
        "Ask Claude each morning to compute fees for the day's expected bookings in one long message, and circulate the results."
      ],
      "answer": 0,
      "explanation": "When the same rule-based calculation is repeated many times a day, a reusable tool beats repeated conversations. Claude can build interactive artifacts such as a small calculator; once it is checked against known cases and shared, agents get instant, identical answers without a chat for each booking. Claude stays useful for updating the tool when the rules change.\n\nB is incorrect: A Project removes the set-up, but each fee still needs a chat round trip, and answers can still vary between conversations.\n\nC is incorrect: A template standardises the prompt but keeps a full chat for every booking and does not guarantee identical totals.\n\nD is incorrect: Bookings arrive throughout the day, so a morning batch misses later ones, and a long message is harder to check line by line.",
      "sources": [
        "https://support.claude.com/en/articles/9487310-what-are-artifacts-and-how-do-i-use-them"
      ]
    },
    {
      "id": "associate-foundations-codedevloper-1-65",
      "scenario": "",
      "domain": 6,
      "stem": "Litware Publishing's editor wants to use Claude to write a book chapter \"in the exact style\" of a living novelist and publish it under the editor's name as original work.\n\nWhat is the main ethical concern, and the better path?",
      "options": [
        "There is no concern, because a writing style cannot be owned and Claude produces new sentences rather than copying text.",
        "Close imitation of a living author passed off as original raises authorship and IP concerns; develop an original voice instead.",
        "Imitation is acceptable as long as no sentence is copied word for word from the author's books.",
        "The concern is cost, because long chapters use more of the usage allowance."
      ],
      "answer": 1,
      "explanation": "Using AI to imitate a specific living creator and present the result as original work raises ethical and legal questions. Original creation and honest attribution avoid them.\n\nA is incorrect: Close imitation presented as original still raises authorship and possible infringement issues.\n\nC is incorrect: Avoiding verbatim copying does not resolve passing off a close imitation of a living author as original work.\n\nD is incorrect: Usage is not the ethical issue.",
      "sources": [
        "https://www.anthropic.com/legal/aup"
      ]
    },
    {
      "id": "associate-foundations-codedevloper-1-66",
      "scenario": "",
      "domain": 1,
      "stem": "Rahul at Adatum Insurance chained three steps with Claude: extract key clauses from a supplier contract, flag unusual terms, then draft a summary for procurement. The final summary misses an auto-renewal clause, even though the flagging step looked reasonable.\n\nWhere should Rahul look first?",
      "options": [
        "The model used for the summary step, since a lighter model may have dropped less prominent clauses.",
        "Chained prompts tend to lose information at hand-offs, so he should merge the three steps into one prompt and re-run it.",
        "The output of the first extraction step, because a clause omitted there could never reach the later steps.",
        "The summary step's tone and length instructions, because a strict word limit there could have squeezed the clause out of the final text."
      ],
      "answer": 2,
      "explanation": "In a chain, each step only sees what earlier steps passed on. When something is missing at the end, trace backwards and check the earliest step that should have captured it. Inspecting intermediate outputs is a key benefit of decomposition.\n\nA is incorrect: Changing the last step cannot recover information that was dropped earlier in the chain; the earliest step must be checked first.\n\nB is incorrect: Chaining is useful precisely because each stage can be inspected; merging the steps removes that advantage without finding the cause.\n\nD is incorrect: Tone and length settings in the last step cannot explain why the clause is missing from every step after extraction.",
      "sources": [
        "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices"
      ]
    },
    {
      "id": "associate-foundations-codedevloper-1-67",
      "scenario": "",
      "domain": 4,
      "stem": "Fourth Coffee's marketing director asks Aisha whether Claude can \"write all our social posts from now on, with no one checking them.\"\n\nWhich response communicates value and limitations most accurately?",
      "options": [
        "Claude can draft posts quickly in the brand voice, but a person should check accuracy, tone and timing before publishing.",
        "No, Claude is not suitable for marketing content, because social posts need a human creative touch that AI cannot provide.",
        "Yes, Claude is reliable for marketing content, so once the brand voice is set up the posts can be published as they are.",
        "Yes, provided the posts stay short, because short posts leave very little room for errors to appear."
      ],
      "answer": 0,
      "explanation": "Credible communication about Claude is balanced: state concrete benefits and the specific limitations, along with the controls that manage them.\n\nB is incorrect: Understating value ignores clear time savings in drafting.\n\nC is incorrect: Overstating reliability sets unrealistic expectations and risks public errors.\n\nD is incorrect: Short posts can still contain errors or poor timing; length does not remove the need for review.",
      "sources": [
        "https://www.anthropic.com/legal/aup"
      ]
    },
    {
      "id": "associate-foundations-codedevloper-1-68",
      "scenario": "",
      "domain": 6,
      "stem": "Tom at Acme Logistics asks whether there is anything he should never paste into Claude, even in the approved company workspace.\n\nWhich answer best reflects good practice?",
      "options": [
        "Never paste secrets such as passwords, keys or tokens, and follow policy for other restricted data.",
        "Anything already circulated by email inside the company is safe to paste, since it has already left the original system.",
        "In the approved workspace, system passwords and other restricted data are fine to include, because company agreements cover it.",
        "Personal data is the main concern; internal technical material such as configuration files can be pasted once names are removed."
      ],
      "answer": 0,
      "explanation": "Some information, such as credentials, should never be entered into a chat. Other categories depend on policy, environment and need.\n\nB is incorrect: Internal circulation does not change how sensitive information is; secrets in an email are still secrets.\n\nC is incorrect: Credentials should not be shared in chat in any workspace; their exposure can lead to account compromise.\n\nD is incorrect: Configuration files often contain passwords, keys or tokens, which should not be pasted; other internal data depends on policy.",
      "sources": [
        "https://www.anthropic.com/legal/privacy"
      ]
    },
    {
      "id": "associate-foundations-codedevloper-1-69",
      "scenario": "",
      "domain": 1,
      "stem": "A team lead at Alpine Ski House wants a quick checklist for diagnosing a poor Claude response.\n\nWhich first question is most useful?",
      "options": [
        "Did my prompt give Claude the context, task, format and constraints it needed?",
        "Did I phrase the request politely enough for Claude to make its best effort?",
        "Is the model having a technical problem today, and would trying again later give a better response?",
        "Was the response long enough to cover the topic in sufficient detail?"
      ],
      "answer": 0,
      "explanation": "Most underperformance traces back to the prompt or inputs. Checking for missing context, unclear tasks, unspecified formats and unstated constraints resolves the majority of issues.\n\nB is incorrect: Politeness is fine but does not supply missing requirements.\n\nC is incorrect: Outages are rare; most poor outputs trace to missing context or unclear instructions.\n\nD is incorrect: Length is only one aspect and may not be the problem at all.",
      "sources": [
        "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices"
      ]
    },
    {
      "id": "associate-foundations-codedevloper-1-70",
      "scenario": "",
      "domain": 1,
      "stem": "A project manager at Tailspin Travel gives Claude one example status update and asks for weekly updates for six different projects. Every update Claude writes copies the example's three-bullet structure and even reuses its phrase \"slight slippage on vendor sign-off\", including for projects that have no vendor.\n\nWhat is the most likely cause, and the best fix?",
      "options": [
        "The model is too small to generalise from an example; switch to the largest available model and keep the same single example.",
        "Remove the example and describe the format in words instead, since examples tend to be copied too literally.",
        "One example is being over-imitated; give several varied examples and say they show format, not content to reuse.",
        "Claude has run out of context after the first update; start a new chat for each project so each one has full room."
      ],
      "answer": 2,
      "explanation": "Claude pays close attention to examples. With only one, it may treat incidental details as requirements. Using several diverse examples and saying what they are meant to demonstrate lets Claude generalise the pattern without copying specific wording.\n\nA is incorrect: Larger models can also mirror a lone example closely; the cause is the narrow example set, not model size.\n\nB is incorrect: Examples are very effective for format; the problem is having just one, and dropping examples loses their benefit.\n\nD is incorrect: Six short updates are nowhere near a context limit, and the copying happens from the first update onwards.",
      "sources": [
        "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices"
      ]
    }
  ]
};
