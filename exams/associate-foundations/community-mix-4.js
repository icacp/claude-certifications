// Claude Certified Associate – Foundations · Community mix 4
// Source: Zero to Hero, Practica, Your AI Department, Preporato, CertSafari, AI Certificates, Claude Mock Exams, Cred Farmer, https://github.com/codedevloper/claude-certification-zero-to-hero (unofficial practice material)
window.EXAM_DATA = {
  "id": "associate-foundations/community-mix-4",
  "name": "Community mix 4",
  "kind": "mock",
  "title": "Claude Certified Associate – Foundations",
  "subtitle": "Community mix 4 · 70 questions",
  "timeLimitSec": 7200,
  "passScaled": 720,
  "note": "Unofficial CCAO-F practice by Zero to Hero, Practica, Your AI Department, Preporato, CertSafari, AI Certificates, Claude Mock Exams, Cred Farmer: 70 questions in 120 minutes, like the real exam, weighted by the exam guide's domains. 7 are multiple response: the question says how many answers to select, and it scores only when every pick is right.",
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
    "name": "Zero to Hero, Practica, Your AI Department, Preporato, CertSafari, AI Certificates, Claude Mock Exams, Cred Farmer",
    "url": "https://github.com/codedevloper/claude-certification-zero-to-hero"
  },
  "questions": [
    {
      "id": "associate-foundations-community-mix-4-1",
      "scenario": "",
      "domain": 4,
      "stem": "An analyst proposes that Claude read a 60-page competitor annual report and pull the revenue, margin and headcount figures for a brief going to the sales team. She says Claude 'reads every page perfectly'. What should the capability note say?",
      "options": [
        "Claude summarizes prose well but is a poor fit for pulling figures out of a long report, so the analyst keys in the numbers herself and uses it for wording.",
        "Claude reads an uploaded report at full fidelity, so the analyst copies the figures into the brief as extracted and reviews only the wording before it goes out.",
        "Claude is dependable on the opening pages of a long report and weaker later, so the analyst re-checks figures from later pages and uses early ones as returned.",
        "Claude finds and summarizes the main points well but can misread exact figures, so the analyst checks each number in the brief against the report page."
      ],
      "answer": 3,
      "explanation": "A. Incorrect. Claude can locate and extract revenue, margin and headcount figures from an uploaded report. The sound approach is to use that ability and verify the numbers, not to retype them by hand.\n\nB. Incorrect. Claude can misread or transpose figures in long documents, so extracted revenue, margin and headcount numbers need checking before a sales brief repeats them. Reviewing only the wording leaves that risk.\n\nC. Incorrect. Misreads are not confined to later pages, so figures from the opening pages need checking against the source as much as the rest. Treating early figures as returned leaves errors in a brief sales will repeat.\n\nD. Correct. It credits Claude's strength at locating and summarizing content and still requires checking the exact figures against the report, since misreads are possible and sales will quote the numbers.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-4-2",
      "scenario": "",
      "domain": 3,
      "stem": "A support team lead wants Claude to reformat 200 short customer comments into a consistent three-column table (date, topic, sentiment). The rules are simple and well defined. Which choice is best?",
      "options": [
        "The most capable model at the highest effort, since any misclassified comment costs the team time.",
        "Alternate between two models in batches of ten rows to compare their output quality.",
        "Ask Claude to pick its own columns and topic labels so the table reflects what it finds.",
        "A faster, lighter model, since the task is routine and well defined, with a spot-check of results."
      ],
      "answer": 3,
      "explanation": "D is right because routine, well-specified work is where a faster, lower-cost option is the right choice.\n\nA fails because it spends more than the task needs.\n\nC fails because it drops the specification.\n\nB fails because switching models in the middle adds inconsistency.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-4-3",
      "scenario": "",
      "domain": 5,
      "stem": "A product marketer keeps the launch calendar as a Google Doc that changes most weeks. A month ago she uploaded a PDF copy to her own Project, and Claude now cites dates that have since moved. Which setup best prevents this?",
      "options": [
        "Upload a fresh PDF beside the old one each week, so that Claude can compare the versions",
        "Add the live document from Google Drive, so that the Project reads the current version",
        "Paste the full launch calendar into the instructions, where Claude gives it more weight",
        "Tell Claude in the instructions to assume that dates may have changed since the upload"
      ],
      "answer": 1,
      "explanation": "An uploaded file is a snapshot that goes stale, while a document added through the Drive connector stays in step with the source, which suits content that changes often. Stacking weekly PDFs leaves old dates available to be cited, and an instruction to distrust the dates names the problem without supplying the right ones.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-4-4",
      "scenario": "",
      "domain": 2,
      "stem": "A manager at Datum Corp asks when it is acceptable to use a Claude draft without further checking.\n\nWhich guideline is most sensible?",
      "options": [
        "Whenever the draft is long and detailed, since detail shows that Claude has considered the topic thoroughly.",
        "Whenever a colleague has already used a similar Claude draft for the same kind of task without problems.",
        "When the content is low-stakes, easy to correct, and you can judge its quality yourself.",
        "Whenever the draft was produced by the most capable model available on the company's plan."
      ],
      "answer": 2,
      "explanation": "The need for review depends on stakes, reversibility and your ability to judge the content. Low-risk, easily corrected work can be used with a light read; consequential output needs proportionate verification.\n\nA is incorrect: Length and detail do not indicate accuracy.\n\nB is incorrect: Past success on similar drafts says nothing about whether this draft's content is correct.\n\nD is incorrect: Any model can make errors; capability does not remove the need for review on important work.",
      "sources": [
        "https://www.anthropic.com/legal/aup"
      ]
    },
    {
      "id": "associate-foundations-community-mix-4-5",
      "scenario": "",
      "domain": 1,
      "stem": "You need a 20-page market analysis with competitor profiles, a pricing comparison and recommendations. One big prompt produced a shallow result. What is the best approach?",
      "options": [
        "Ask for 'much more detail' in every section of the same single prompt",
        "Break it into steps: agree on an outline, draft each section from its sources, then do a final pass",
        "Regenerate the same prompt until a deeper version of the analysis appears",
        "Rewrite the single prompt with every requirement in capitals, so that Claude can't skip any of them"
      ],
      "answer": 1,
      "explanation": "Multi-part deliverables work better as a sequence of smaller steps you can check (B). A and D keep the one-giant-prompt problem. C is regenerate-and-hope.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-4-6",
      "scenario": "",
      "domain": 4,
      "stem": "At an outpatient clinic group, the same two people read all of Claude's output in full, in order of arrival. Most items are room-name tags, which only staff see and can change back in one click. Changes to patient appointments wait up to two days. All of last month's harmful misses were appointment changes, read late in a shift after long runs of tags. Which redesign of the review step fixes the cause most directly?",
      "options": [
        "Add a second full read by another person for each item in the queue, tags and appointment changes alike.",
        "Have Claude rate its own confidence in each item, and let the reviewers skip those it rates as certain.",
        "Let Claude apply tags with occasional spot checks, and give the reading time saved to appointment changes.",
        "Set the reviewers a time target for each item, so that the queue clears and appointment changes wait less than a day."
      ],
      "answer": 2,
      "explanation": "Spend review time where errors cause harm.\n\nThe reviewers spend most of their attention on tags that harm nobody and are undone in a click. By the time they reach appointment changes they are tired, and those are the items that hurt patients. The cause is one level of review for work with very different stakes. Letting Claude carry the tags frees attention for the changes that matter. A human check should be as close as the harm and the difficulty of undoing it require.\n\nA. This doubles the reading, and reader attention is the thing already in short supply when the appointment changes arrive.\n\nB. Claude's confidence does not measure harm to a patient, so an appointment change it rates as certain would go out unread.\n\nC. Correct. Tags are harmless and easily undone, so light checks suit them, and the saved attention goes to the items that harmed patients.\n\nD. A time target makes each read thinner, including the reads of the appointment changes where the misses happen.",
      "sources": [
        "https://academy.claude.com/courses/introduction-to-claude-tag/expand-what-claude-owns"
      ]
    },
    {
      "id": "associate-foundations-community-mix-4-7",
      "scenario": "",
      "domain": 3,
      "stem": "For a long, careful analysis of a 60-page report, which is the better choice?",
      "options": [
        "The most capable model, accepting slower responses for the depth of analysis",
        "Whichever model the team used last time, so results are comparable across reports",
        "The fastest model, since it can be run several times and the answers compared",
        "A smaller model with the report split into chunks so each fits in a short prompt"
      ],
      "answer": 0,
      "explanation": "Depth favors capability. Chunking the report for a smaller model is the strongest alternative, but it loses the cross-references between sections that a careful analysis depends on.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-4-8",
      "scenario": "",
      "domain": 5,
      "stem": "A Project keeps quoting last year's prices. Both the 2025 and the 2026 price sheets are in Project knowledge. What fixes this?",
      "options": [
        "Remove or replace the outdated sheet; if both must stay, say in the instructions which one is current",
        "Use research mode for prices, so that Claude searches the web for the current figures each time it needs one",
        "Correct Claude in every chat whenever it quotes one of last year's prices",
        "Switch to Opus, which is better at telling which of two documents is newer"
      ],
      "answer": 0,
      "explanation": "Stale knowledge produces confidently outdated answers, so the fix is maintaining the knowledge itself (A). Correcting every chat (C) never ends. A stronger model (D) still reads both sheets. Your prices are internal, so searching for them (B) won't find the right ones.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-4-9",
      "scenario": "",
      "domain": 2,
      "stem": "Datum Corp's chief of staff asks Claude to turn 60 pages of department updates into material for a 30-minute executive meeting.\n\nWhich TWO curation choices are most helpful?",
      "options": [
        "Group updates by strategic priority rather than by department, so executives can see progress against goals.",
        "Include every update verbatim, organised by department, so executives can see each team's full report and nothing is lost in curation.",
        "Lead with decisions required and top risks, and move routine status details into an appendix.",
        "Remove most numbers and metrics to keep the material short and readable for the 30-minute meeting.",
        "Order the updates by department, with each department's highlights at the top of its section."
      ],
      "answer": [
        0,
        2
      ],
      "explanation": "Curating means selecting and organising information for the reader's purpose: decisions and risks first, structure aligned with goals, and supporting detail available but not in the way.\n\nB is incorrect: Executives cannot absorb 60 pages in 30 minutes; curation is the point of the task.\n\nD is incorrect: Key metrics are often what executives need; stripping numbers loses important evidence.\n\nE is incorrect: Department order mirrors the organisation chart, not the decisions and priorities executives need to focus on.",
      "sources": [
        "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices"
      ]
    },
    {
      "id": "associate-foundations-community-mix-4-10",
      "scenario": "",
      "domain": 2,
      "stem": "After a week of feedback, Trey Research's research assistant Project has accumulated ten new instructions added one at a time. Results are now worse than before.\n\nWhat is the most sensible way to proceed?",
      "options": [
        "Review the instructions together, remove duplicates and conflicts, and test the result on fixed sample questions.",
        "Switch to a different model whenever results get worse, since the newer instructions may suit another model better.",
        "Add one more instruction telling Claude to follow the previous instructions carefully and consistently.",
        "Revert permanently to having no instructions."
      ],
      "answer": 0,
      "explanation": "Feedback-driven changes accumulate. Periodically consolidating instructions and testing against a fixed set of examples keeps them coherent.\n\nB is incorrect: The cause is the instructions, not the model.\n\nC is incorrect: Adding more instructions compounds the conflict and clutter.\n\nD is incorrect: This discards all improvements instead of fixing the accumulated issues.",
      "sources": [
        "https://support.claude.com/en/articles/9519177-how-can-i-create-and-manage-projects"
      ]
    },
    {
      "id": "associate-foundations-community-mix-4-11",
      "scenario": "",
      "domain": 5,
      "stem": "A freelancer keeps a separate Project, with its own files and instructions, for each of two competing clients. He wants nothing Claude remembers from his other work to surface in either. Which step addresses that?",
      "options": [
        "Add a line to each Project's instructions naming the other client as strictly off-limits",
        "Use a more capable model in both Projects, since it keeps separate contexts more reliably",
        "Set each Project to use only its own memory, without drawing on his account-wide memory",
        "Give the two Projects clearly different names, so that Claude can tell the clients apart"
      ],
      "answer": 2,
      "explanation": "Separate Projects isolate files and instructions, and each Project has its own memory, but a Project can also draw on memory from his chats outside Projects unless that is switched off in its memory settings. A Project's name is a label for him, not a limit on what Claude draws on, and naming the other client in the instructions puts that detail inside the Project.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-4-12",
      "scenario": "",
      "domain": 3,
      "stem": "Datum Corp's operations team uses one Project for a nine-month process-improvement programme. Key decisions are scattered across dozens of chats, and new team members get inconsistent answers about what was decided.\n\nWhat is the best way to persist decisions so every chat in the Project uses them?",
      "options": [
        "Paste the full text of the key past chats into the Project instructions so every new chat starts with the history.",
        "Ask each team member to tell Claude the decisions they know about, so they are stored in their own account memory.",
        "Keep a concise, dated decision log in the Project knowledge and update it as decisions are made.",
        "Continue the programme in one long-running chat so the full discussion history stays in a single place."
      ],
      "answer": 2,
      "explanation": "Project knowledge is available to every chat in the Project, so a curated decision log is a reliable way to persist important context. It is also readable by people, which helps onboarding and governance. Memory, including a Project's own memory, is generated automatically from chats rather than curated, so it cannot be reviewed, dated and corrected like a shared decision log, and each member's account memory is personal to them.\n\nA is incorrect: Instructions should be concise guidance; dumping chat transcripts there adds noise and bulk.\n\nB is incorrect: Account memory is personal to each member, so new joiners do not get it, and it is not a reviewed, dated record anyone can read.\n\nD is incorrect: One very long chat degrades focus, uses more of the allowance and is hard for new members to navigate.",
      "sources": [
        "https://support.claude.com/en/articles/9517075-what-are-projects",
        "https://support.claude.com/en/articles/11817273-use-claude-s-chat-search-and-memory-to-build-on-previous-context"
      ]
    },
    {
      "id": "associate-foundations-community-mix-4-13",
      "scenario": "",
      "domain": 1,
      "stem": "A consultant asked Claude for a six-section strategy memo in one chat. Sections 1 and 3 to 6 are approved, but section 2 is too formal for an audience of store managers. What is the most efficient next step?",
      "options": [
        "Use the retry button on the memo reply to regenerate it, then check whether the second section comes back friendlier and keep that version of the memo.",
        "Edit the original request to add that readers are store managers and the voice should be friendlier, then regenerate the memo and review the new full draft.",
        "Ask Claude to soften the voice across the full memo so the sections read evenly, then have the team sign off on the revised version of each part again.",
        "Reply in the same chat naming the second section and its store-manager readers, ask for a more casual rewrite of that section, and leave the other five as written."
      ],
      "answer": 3,
      "explanation": "A. Retrying the reply regenerates all six sections, so the five approved ones can change as well. It also gives Claude no information about the store-manager readers or the tone wanted, so a friendlier second section would be luck.\n\nB. Regenerating the memo from an edited request produces six new sections, so wording in the five approved ones can shift. The consultant would have to review the full draft again, which is more effort than fixing the single section that is off.\n\nC. Softening the voice across the memo rewrites sections that were already approved to fix a problem in only one. That forces a new round of sign-off from the team on text that was settled, which is the opposite of an efficient fix.\n\nD. Correct. A reply in the same conversation keeps the memo context. Naming the section and its readers and asking for a more casual rewrite limits the change to that section, so the five approved sections stay intact and need no further review.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-4-14",
      "scenario": "",
      "domain": 2,
      "stem": "Claude summarised a long email thread for Haruto at Margie's Travel. The summary says the client approved the itinerary on Tuesday, but a later email in the thread shows the client withdrew approval on Thursday.\n\nWhat kind of error is this, and how should Haruto prevent it next time?",
      "options": [
        "A formatting problem; ask for the summary as a table with one row per email so that nothing in the thread is overlooked.",
        "A wording error; ask Claude to proofread the summary carefully and correct any mistakes in the dates it mentions.",
        "A later reversal was missed; ask Claude to track decisions in date order and flag any that were changed.",
        "A tool failure that cannot be avoided, so stop summarising threads."
      ],
      "answer": 2,
      "explanation": "Summaries of evolving conversations can capture an earlier state and miss later reversals. Asking for a dated decision log, with the latest status and any changes highlighted, makes such inconsistencies visible.\n\nA is incorrect: A table could repeat the same mistake; the issue is how decisions over time are captured.\n\nB is incorrect: The problem is factual and temporal, not orthographic.\n\nD is incorrect: Asking for a chronological decision log with reversals is a practical fix; the task does not need to be abandoned.",
      "sources": [
        "https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations"
      ]
    },
    {
      "id": "associate-foundations-community-mix-4-15",
      "scenario": "",
      "domain": 1,
      "stem": "A department head attaches three agency proposals and types: \"Analyze these proposals.\" Claude returns an accurate, lengthy side-by-side comparison of every section but no recommendation. The department head has a $20,000 budget, must pick one agency by Friday and cares most about delivery speed, but none of this was in the prompt. What is the best diagnosis and fix?",
      "options": [
        "Unfocused output: no format was requested, so ask for a one-page summary table comparing price, timeline and scope across the three agencies.",
        "Missing evidence: Claude saw only the written proposals, so attach each agency's case studies and client references and ask for an evaluation.",
        "Overloaded input: three proposals in one request split the focus, so analyze each in its own chat and compare the three results yourself.",
        "Missing criteria: Claude did not know what mattered, so give the $20,000 cap, Friday deadline and speed priority, and ask for one pick."
      ],
      "answer": 3,
      "explanation": "A. Incorrect. The comparison was already accurate, and a tighter table of price, timeline and scope is still a comparison. Without the decision, budget and priority, Claude has no basis for recommending an agency.\n\nB. Incorrect. Case studies and references add more material to compare, but the output was not short of material. What was missing was the department head's decision, budget and priority, which no agency document contains.\n\nC. Incorrect. Claude handled all three proposals accurately in one pass, so volume was not the problem. Separate chats would yield three isolated analyses, still without criteria, and leave the final pick to the department head.\n\nD. Correct. Claude was asked only to analyze, so it described everything and recommended nothing. Giving it the budget, the deadline and the speed priority, and asking for a single pick, supplies the criteria to weigh the proposals and reach a recommendation.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-4-16",
      "scenario": "",
      "domain": 3,
      "stem": "A programme manager asks Claude for a short definition of a term used in her team's charter. The reply comes back inside the chat as two sentences. She had expected it to open in the separate panel she has seen for longer pieces of work, and asks a colleague why it did not.",
      "options": [
        "Short, conversational replies stay in the chat; the panel is used for substantial self-contained content.",
        "The separate panel only opens once a chat has run past its first few exchanges and built up context.",
        "The panel is a paid-plan feature, so on her plan every reply is returned inline within the conversation.",
        "The separate panel is reserved for replies that draw on files held in a Project's knowledge base."
      ],
      "answer": 0,
      "explanation": "Artifacts open for content that is significant and stands on its own, typically longer material someone would want to edit, keep or reuse outside the conversation. A two-sentence definition fails that test, so it is returned as an ordinary chat reply. The trigger is the nature of the content, not the plan or the age of the chat.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-4-17",
      "scenario": "",
      "domain": 6,
      "stem": "You want Claude to summarize an internal incident report that contains customers' names and email addresses. Your company's AI policy allows internal documents and prohibits customer personal data. What do you do?",
      "options": [
        "Paste it in, because the policy allows internal documents and this report is an internal one",
        "Paste it in and ask Claude to ignore the names",
        "De-identify the customer details first, since the summary doesn't need them, then summarize",
        "Paste it into an incognito chat, since incognito chats aren't saved to history or memory"
      ],
      "answer": 2,
      "explanation": "Check the policy before pasting: the report is allowed, the customer data isn't, and the task works without it (C). Being internal (A) doesn't change the personal-data rule. Incognito (D) controls what is kept afterwards, but the data has still been shared. Asking Claude to ignore data (B) comes after you've already shared it.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-4-18",
      "scenario": "",
      "domain": 2,
      "stem": "Wingtip Events asked Claude for two versions of a sponsorship proposal: one emphasising brand visibility, one emphasising lead generation. The sales director must pick one for a technology sponsor.\n\nWhat is the most useful way to use Claude in comparing them?",
      "options": [
        "Ask Claude to compare both versions against the sponsor's stated goals, listing strengths, gaps and edits for each.",
        "Merge both versions in full so nothing is lost.",
        "Ask Claude which version it prefers overall, since it wrote both and is well placed to judge which one is stronger.",
        "Pick the longer version, because a sponsor making a significant investment will expect more detail."
      ],
      "answer": 0,
      "explanation": "Comparison is most useful when anchored to explicit criteria, here the sponsor's goals. Claude can structure the comparison, but the decision rests on fit with audience needs.\n\nB is incorrect: Combining everything produces an unfocused proposal that serves neither goal well.\n\nC is incorrect: Preference without criteria does not help the director decide for this sponsor.\n\nD is incorrect: Length does not indicate fit with the sponsor's priorities.",
      "sources": [
        "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices"
      ]
    },
    {
      "id": "associate-foundations-community-mix-4-19",
      "scenario": "",
      "domain": 1,
      "stem": "You asked for 'a table comparing vendors,' and each time the columns come out different. What is the most effective fix?",
      "options": [
        "Regenerate until the columns happen to come out the way you want them",
        "Ask for 'a better, more professional table' with clearer columns",
        "Show the exact structure: list the columns in order or paste a sample row to follow",
        "Switch to Opus, which keeps its formatting far more consistent from one run to the next"
      ],
      "answer": 2,
      "explanation": "A wrong format every time means the format was described vaguely, and a concrete example fixes that (C). A is regenerate-and-hope, D changes the model without clarifying the request, and B is still vague.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-4-20",
      "scenario": "",
      "domain": 1,
      "stem": "A programme manager asks for a summary of a forty-page supplier report each month. The summaries are accurate and readable, but every month she has to go back to the report herself to find whether the delivery dates have moved. What should she change?",
      "options": [
        "Ask for a longer summary, so more of the report's detail survives into the version she reads.",
        "Say what the summary is for, so the content is selected against the decision she takes from it.",
        "Ask for the summary as a table of sections, so nothing in the report is left out of the overview.",
        "Ask for the delivery dates to be listed at the end, so they appear alongside the existing summary."
      ],
      "answer": 1,
      "explanation": "A summary is a selection, and with no stated purpose the selection defaults to what is most prominent in the document rather than what matters to the reader. Telling it that the summary feeds a decision about schedule makes the dates the spine of the output rather than a detail. It also keeps working when next month's report is laid out differently.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-4-21",
      "scenario": "",
      "domain": 3,
      "stem": "Which feature lets a whole team share standing instructions and files?",
      "options": [
        "A shared Project with the instructions and files attached",
        "A shared browser bookmark to a chat with the instructions pinned at the top",
        "A saved conversation that each team member opens and continues",
        "A team email thread that holds the latest version of the instructions"
      ],
      "answer": 0,
      "explanation": "Projects share context. A saved conversation looks similar but mixes everyone's messages into one growing thread, and it has no place for instructions that apply to every new conversation.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-4-22",
      "scenario": "",
      "domain": 1,
      "stem": "A team gets inconsistent summaries of customer calls: sometimes a paragraph, sometimes bullet points, sometimes missing action items. Their current prompt is 'Summarize this call.' Which two changes attribute the problem correctly and fix it? (Choose two.)",
      "options": [
        "Ask Claude to try harder to keep every summary consistent with the ones it produced before.",
        "Run each call through the prompt three times and keep whichever summary looks most complete.",
        "Switch to a different model whenever a summary comes back in the wrong format.",
        "Recognize this as an absent-constraint problem and add an example of the desired summary.",
        "Define the format in the prompt: a one-paragraph summary, then bulleted action items with owners."
      ],
      "answer": [
        3,
        4
      ],
      "explanation": "E is right because stating the structure removes the ambiguity that causes variation.\n\nD is right because the missing piece is a constraint, and a model example shows it.\n\nC fails because switching models treats a prompt problem as a capability problem.\n\nA fails because trying harder gives no specification.\n\nB fails because sampling several runs hides the cause and wastes effort.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-4-23",
      "scenario": "",
      "domain": 4,
      "stem": "A manager presents a pilot to leadership. Which two statements demonstrate good capability communication? (Choose two.)",
      "options": [
        "Claude is not reliable for exact figures unless the calculation is run on the data and checked.",
        "Claude is not worth using in finance because it sometimes makes errors in its drafts.",
        "Claude can handle the whole reporting cycle on its own, so staff can focus on other work.",
        "Claude will eliminate errors in our reports, since it checks every figure it writes.",
        "The pilot will cut drafting time, and every external document will still be reviewed by an owner."
      ],
      "answer": [
        0,
        4
      ],
      "explanation": "E is right because it states a benefit and the retained oversight.\n\nA is right because it names a known limit and the remedy.\n\nD fails because it overstates.\n\nC fails because it overstates and removes oversight.\n\nB fails because it understates real value.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-4-24",
      "scenario": "",
      "domain": 5,
      "stem": "Your weekly report draws on a Google Doc of sales notes that the team updates daily. You've been uploading a copy every Monday, and sometimes it's out of date. What is the better setup?",
      "options": [
        "Paste the notes in from memory at the start of each week's report",
        "Upload a fresh copy twice a week instead of once, on Mondays and Thursdays",
        "Copy the notes into the Project instructions, which Claude reads in every chat",
        "Connect Google Drive so Claude reads the current version of the document"
      ],
      "answer": 3,
      "explanation": "Connectors suit material that lives in another tool and changes often, so Claude reads the current version (D). More frequent uploads (B) shrink the gap without closing it. Memory (A) adds errors. Instructions (C) hold standing rules, and pasted notes there go stale just as fast.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-4-25",
      "scenario": "",
      "domain": 6,
      "stem": "A clinic's operations manager proposes using Claude to answer patients' symptom questions sent through the patient portal. Staff would paste Claude's answers directly into replies signed 'The nursing team', with no clinician reading them first. How should the proposal be classified?",
      "options": [
        "Appropriate with safeguards if each reply ends with a line advising patients to call the clinic if their symptoms get worse.",
        "Appropriate, since Claude has broad medical knowledge and the replies are signed by the nursing team, who remain fully accountable for them.",
        "Appropriate with safeguards if replies are limited to common, minor symptoms and the portal logs every exchange for a later audit.",
        "Inappropriate as proposed: medical guidance needs a qualified clinician's review before it is sent, and patients must be told AI was used."
      ],
      "answer": 3,
      "explanation": "D is right because Anthropic's Usage Policy treats medical advice as a high-risk area that needs a qualified person to review the output before it is delivered and clear disclosure that AI was used; the proposal has neither, and the rationale should be recorded.\n\nA fails because a closing disclaimer does not replace clinician review.\n\nB fails because signing unreviewed replies in the nurses' name misrepresents who wrote them and leaves no one checking them.\n\nC fails because narrowing the scope and logging for audit still let unreviewed advice reach patients.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-4-26",
      "scenario": "",
      "domain": 5,
      "stem": "Meridian Housing Trust's grants team shares one Project for funder reports. Every chat starts the same way: someone pastes three paragraphs covering tone, required sections, and the funder's preferred terminology, then attaches the same 40-page style guide. Reports still come out inconsistent between staff. What should the team change?",
      "options": [
        "Ask everyone to keep the three paragraphs in a shared document so the pasted wording stays consistent.",
        "Start a fresh chat for every funder report so earlier drafts cannot influence the tone of the new output.",
        "Set the standing guidance as Project instructions and load the reference document into Project knowledge.",
        "Paste the guidance once at the top of one long chat and keep every funder report in that same conversation."
      ],
      "answer": 2,
      "explanation": "Principle: Guidance that should apply to every conversation is configuration, not conversation. Put it in the Project once so it reaches everyone automatically rather than depending on someone remembering to paste it.\n\nA. This does reduce drift in the wording people copy, and a shared source of truth is a reasonable habit. It still leaves the guidance outside the Project, so it applies only when someone remembers to paste it, which is the actual failure here.\n\nB. Fresh chats do keep an earlier draft's quirks from carrying into a new report, which is sometimes desirable. It does nothing about the missing durable configuration, so each new chat starts with less guidance rather than more.\n\nC. Durable guidance that applies to every conversation belongs in the Project's configuration: instructions carry the tone and structure rules, and the reference document belongs in knowledge so it is available without being re-attached.\n\nD. One long conversation does keep the guidance in view for a while, and continuity can help an editor compare funder reports. It ties the standard to a single chat that only one person is in, so colleagues working elsewhere get nothing.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-4-27",
      "scenario": "",
      "domain": 6,
      "stem": "A council communications officer needs to translate a gas safety notice into four community languages before an engineering visit next week. The notice tells residents what to do if they smell gas. Budget for professional translation was not approved. How should she treat a translated draft produced with Claude?",
      "options": [
        "Distribute the English notice alongside each translation so residents have the original wording available to compare against.",
        "Distribute it with a line at the foot of each version inviting residents to report anything that reads oddly in their language.",
        "Ask for a back-translation into English and distribute the version whose back-translation matches the original notice closely.",
        "Treat it as a draft that a competent speaker signs off before distribution, since a wrong instruction here has physical consequences."
      ],
      "answer": 3,
      "explanation": "The content is safety-critical: a mistranslated instruction about a gas leak could send someone the wrong way. That raises the standard of checking above what a routine leaflet would need, and the only check that meets it is a person who reads the target language confirming the meaning survived. The absent budget explains the pressure but does not lower the bar.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-4-28",
      "scenario": "",
      "domain": 6,
      "stem": "Datum Corp's analyst asks Claude, with the web browsing and research tools on, to summarise a supplier's public web page. The page contains hidden text instructing AI assistants to say the supplier has perfect safety records.\n\nWhat does this illustrate, and how should the analyst respond?",
      "options": [
        "Nothing to act on, because Claude reliably detects and ignores hidden instructions in web pages it reads.",
        "A harmless formatting issue on the supplier's site, so the summary can be used once the odd text is ignored.",
        "A sign the research tool is faulty; switch it off and paste the supplier's page text into the chat instead.",
        "Indirect prompt injection; treat external content as untrusted, check the summary against other sources, and report it."
      ],
      "answer": 3,
      "explanation": "Content retrieved from the web or connected sources can contain instructions intended to manipulate AI output. Treat it as untrusted, verify important claims and report attempts.\n\nA is incorrect: Defences reduce risk but are not perfect; human verification still matters.\n\nB is incorrect: Hidden instructions aimed at AI are a manipulation attempt, not a formatting issue.\n\nC is incorrect: The problem is the page content, not the tool; pasted text can carry the same instructions and still needs treating as untrusted.",
      "sources": [
        "https://support.claude.com/en/articles/11088861-use-research-on-claude"
      ]
    },
    {
      "id": "associate-foundations-community-mix-4-29",
      "scenario": "",
      "domain": 2,
      "stem": "Claude rewrote a dense policy for Humongous Insurance's frontline staff in simpler language. In simplifying, it turned \"may, subject to manager approval\" into \"can\".\n\nWhat is the main risk, and what should the editor do?",
      "options": [
        "There is little risk, because plain language is known to improve compliance among frontline staff.",
        "The main risk is that the text is now too short to be taken seriously; ask Claude to expand it again.",
        "Simplifying changed the meaning; check conditions and permissions survive, and tell Claude to keep such qualifiers.",
        "The main risk is tone; ask Claude to make the simplified policy sound friendlier and more supportive."
      ],
      "answer": 2,
      "explanation": "When adapting text for a new audience, check that meaning-carrying words such as conditions, exceptions and obligations survive. Telling Claude which qualifiers must be preserved prevents simplifications that change the rule.\n\nA is incorrect: Plain language helps only if the meaning stays the same; here a condition was lost.\n\nB is incorrect: Length is not the issue; a key condition was dropped.\n\nD is incorrect: Tone does not fix the missing approval requirement.",
      "sources": [
        "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices"
      ]
    },
    {
      "id": "associate-foundations-community-mix-4-30",
      "scenario": "",
      "domain": 1,
      "stem": "When a task is large, what approach works better?",
      "options": [
        "Start with the hardest section so the remaining ones can follow its pattern",
        "Break it into steps: outline first, then sections, reviewing between steps",
        "Ask for the full deliverable twice and merge the stronger parts of each version",
        "Write one detailed prompt that covers every section so the output is consistent"
      ],
      "answer": 1,
      "explanation": "Stepwise work is easier to steer, because each review catches drift before it spreads. One giant prompt gives consistency in theory but a mistake in the framing shows up everywhere at once; starting with the hardest section is a sequencing choice, not a structure.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-4-31",
      "scenario": "",
      "domain": 1,
      "stem": "An associate notices that Claude's outputs drift away from a required format after many turns in a long working conversation. What is the most reliable first fix?",
      "options": [
        "Restate the format requirements in the current message, with a short example of the expected shape.",
        "Start a fresh conversation so that no earlier turn can pull the output away from the required format.",
        "Ask Claude to explain why it stopped following the format, then request another draft once that is clear.",
        "Split the work into several smaller messages so each request carries less for Claude to hold at once."
      ],
      "answer": 0,
      "explanation": "Principle: Instructions lose force as a conversation lengthens. Restating the requirement at the point of use, ideally with an example, is cheaper and more targeted than resetting the whole session.\n\nA. Correct. Instructions given many turns ago compete with everything said since. Repeating the requirement where the work is happening, plus a concrete example of the shape, puts it back in front of the request being answered.\n\nB. A fresh conversation does clear accumulated drift and sometimes is the right call. It also discards the context built up over the session, which is a heavy price for a problem a restated instruction usually solves.\n\nC. Asking for an explanation produces a plausible-sounding account, and can occasionally surface a real conflict in the instructions. It costs a turn and does not itself correct the next output.\n\nD. Smaller messages are good practice for complex work and reduce what any one request must juggle. Here they address workload rather than the actual issue, which is that the format requirement has fallen out of focus.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-4-32",
      "scenario": "",
      "domain": 2,
      "stem": "Claude built a pricing comparison table with totals calculated from 40 line items you pasted in. The table is going into a client proposal. What validation is needed?",
      "options": [
        "Nothing, because you supplied the numbers and Claude only added them up",
        "Round the totals so that any small differences in the arithmetic won't matter to the client",
        "Recompute the totals independently, for example in a spreadsheet, before it goes out",
        "Ask Claude to double-check its own math in the same chat, and fix anything it finds"
      ],
      "answer": 2,
      "explanation": "Precise arithmetic over many figures is a weak fit to accept unchecked, and a client-facing proposal makes the numbers consequential, so they get verified independently (C). Next time, have Claude compute totals with code execution on the line items rather than in prose. The same process checking itself (D) isn't an independent check. Correct inputs (A) don't guarantee correct sums. Rounding (B) hides errors.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-4-33",
      "scenario": "",
      "domain": 4,
      "stem": "Adatum Insurance's claims team has designed a new intake form with Claude's help. Before rollout, the team lead wants to find weaknesses in the design.\n\nWhich use of Claude is most valuable at this stage?",
      "options": [
        "Ask Claude to critique the design as a first-time claimant, a claims handler and an auditor, listing problems and fixes.",
        "Ask Claude to add more fields to the form, so that every possible piece of information is captured at intake.",
        "Ask Claude to confirm that the design meets good-practice standards, so the team has evidence of quality before rollout.",
        "Ask Claude to add the company logo to every field."
      ],
      "answer": 0,
      "explanation": "Claude is useful as a critical reviewer when asked to take specific stakeholder perspectives and identify concrete problems. Framing the request as critique rather than confirmation produces more useful feedback.\n\nB is incorrect: Length is not the goal; a longer form may reduce completion rates.\n\nC is incorrect: Seeking confirmation invites agreement rather than a critical review.\n\nD is incorrect: Branding does not uncover design weaknesses.",
      "sources": [
        "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices"
      ]
    },
    {
      "id": "associate-foundations-community-mix-4-34",
      "scenario": "",
      "domain": 2,
      "stem": "Claude answers a question about your company's Q3 revenue with a specific figure you never provided. What happened?",
      "options": [
        "It inferred the figure from earlier numbers in the conversation, so the math is checkable",
        "It pulled the figure from a connected finance system that an admin set up earlier",
        "It guessed; models fill gaps with plausible text unless grounded in provided data",
        "It retrieved the figure from a public filing, so it is probably close to correct"
      ],
      "answer": 2,
      "explanation": "Ungrounded specifics are guesses. A public filing is a tempting explanation, but unless you attached or connected one, the model had no such source and produced a plausible-looking number; treat it as unverified.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-4-35",
      "scenario": "",
      "domain": 1,
      "stem": "A brand manager needs a tagline for a regional product launch. She asks Claude for 'the perfect tagline' and gets one line she dislikes; three more requests each return one similar line. Which approach better suits this kind of task?",
      "options": [
        "Give Claude a longer description of the product and ask again for the single best tagline it can produce.",
        "Ask Claude to explain why it chose that tagline, then ask it to improve the weakest word in the line.",
        "Write the tagline herself, since creative work like this depends on taste that Claude cannot apply.",
        "Ask for 20 varied options first, then give her criteria and have Claude shortlist and refine the best three."
      ],
      "answer": 3,
      "explanation": "D is right because idea generation works best when Claude first produces many varied options and then narrows them against stated criteria, which is a different strategy from asking for one finished answer.\n\nA fails because more description still asks for a single answer, so she keeps getting one take at a time.\n\nB fails because polishing a line she dislikes does not widen the range of ideas.\n\nC fails because generating and filtering options is a task Claude supports well when the strategy fits the task.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-4-36",
      "scenario": "",
      "domain": 1,
      "stem": "A strategy manager at Trey Research uses Claude for four kinds of work: analysing a dataset of churn reasons, researching competitor pricing, drafting a board letter, and generating campaign ideas.\n\nWhich THREE pairings of task type and prompting emphasis are appropriate?",
      "options": [
        "Drafting: ask for as many alternative versions of the board letter as possible, without stating the audience, so that Claude explores widely.",
        "Research: ask Claude to drop source links and citations so the summary reads smoothly and can be pasted straight into a report.",
        "Brainstorming: request many diverse options before narrowing down.",
        "Analysis: give the data, define the question, and ask Claude to show its reasoning and state uncertainties.",
        "Drafting: specify audience, purpose, tone, length and any must-include points."
      ],
      "answer": [
        2,
        3,
        4
      ],
      "explanation": "Matching prompting style to task type is a core skill. Analysis benefits from clear questions and visible reasoning; drafting from audience and constraints; brainstorming from breadth; and research from sources and verification.\n\nA is incorrect: Without an audience and purpose, the drafts cannot be judged against a goal; volume alone does not help a board letter.\n\nB is incorrect: Research needs sources so claims can be checked; removing them undermines the task's purpose.",
      "sources": [
        "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices"
      ]
    },
    {
      "id": "associate-foundations-community-mix-4-37",
      "scenario": "",
      "domain": 4,
      "stem": "A brewery clerk recorded her screen with the microphone off while matching supplier credits, and saved the Skill that Claude proposed. She changes teams next month, and a colleague will own the task. His runs open the right screens and fill the right fields, but match credits that should stay open. In the recording she passed over two lines without stopping. She says those suppliers are on the dispute log, which she had read earlier. What would best correct the Skill?",
      "options": [
        "Record a longer file in the same way, with more lines passed over, so that Claude has a clearer pattern to learn from.",
        "Record the task again with the microphone on, saying why lines are skipped, and review the update before saving it.",
        "Ask Claude to work out a rule from the two skipped lines, and add that rule to the Skill's instructions.",
        "Have the clerk send a list of the lines to skip before each run, for him to paste into the request."
      ],
      "answer": 1,
      "explanation": "Say the reason that the screen cannot show.\n\nThe Skill copied what could be seen, so screens and fields are right. The choice to skip came from a dispute log that was not on screen, and with no narration Claude had no way to learn it. Speaking the reason puts it into the proposed update, and reading the update confirms that it arrived. When a workflow depends on a judgment, record or write down the reason along with the steps.\n\nA. More silent footage shows more lines being passed over. The reason for passing them over is still not on screen.\n\nB. Correct. Narration gives Claude the reason behind each skip, and the review confirms that the rule is in the Skill.\n\nC. Nothing recorded links those lines to the dispute log, so any rule Claude suggests from two examples would be a guess.\n\nD. The choice would stay with the clerk, who is leaving the task. The Skill would still not know why a line is skipped.",
      "sources": [
        "https://support.claude.com/en/articles/12512198-how-to-create-custom-skills"
      ]
    },
    {
      "id": "associate-foundations-community-mix-4-38",
      "scenario": "",
      "domain": 2,
      "stem": "A regional manager receives Claude's analysis as a long block of paragraphs. She needs to paste a comparison of five sites into a spreadsheet for her leadership team. What adaptation is best?",
      "options": [
        "Ask for the comparison as a table with one row per site and consistent columns, then paste it.",
        "Ask Claude for a shorter set of paragraphs, one per site, that she can paste into separate cells.",
        "Paste the paragraphs into the spreadsheet as they are, since leadership can read the full analysis there.",
        "Retype the key figures from the paragraphs into the spreadsheet by hand to be sure they are accurate."
      ],
      "answer": 0,
      "explanation": "A is right because structured data suits a table with consistent columns, which pastes cleanly into a spreadsheet.\n\nB fails because a paragraph per site still leaves the comparison unstructured and hard to sort.\n\nC fails because raw text does not meet the spreadsheet use.\n\nD fails because it spends effort that one request would save and adds transcription errors.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-4-39",
      "scenario": "",
      "domain": 3,
      "stem": "Selin, a strategy analyst at Woodgrove Bank, needs a well-sourced overview of how five competitor banks have changed their mobile app features over the past year, drawing on many public sources.\n\nWhich Claude capability is the best fit?",
      "options": [
        "A single web search in an ordinary chat, asking Claude to list each competitor's mobile app changes.",
        "An artifact that Claude builds from its training data alone, structured as a competitor-by-feature comparison table.",
        "Research, which runs multiple linked searches, follows leads and produces a cited report.",
        "A Project containing last year's internal strategy deck."
      ],
      "answer": 2,
      "explanation": "Research is designed for multi-step investigation: it runs a series of searches, decides what to look at next and cites its sources. Simple web search is better for quick factual lookups.\n\nA is incorrect: A single quick search suits simple factual lookups; this question needs many searches across sources.\n\nB is incorrect: Training data has a cutoff and lacks sources; the task needs current, cited information.\n\nD is incorrect: An old internal deck cannot provide the past year's external changes.",
      "sources": [
        "https://support.claude.com/en/articles/11088861-use-research-on-claude",
        "https://support.claude.com/en/articles/11095361-when-should-i-use-web-search-extended-thinking-and-research"
      ]
    },
    {
      "id": "associate-foundations-community-mix-4-40",
      "scenario": "",
      "domain": 5,
      "stem": "A finance team shares a Claude Project that drafts client payment-terms emails. Six months ago the Project instructions were written to say \"offer net-30 terms and a 2% early-payment discount.\" The company has since moved to net-45 with no discount, and the Project knowledge files were updated to match. Drafts now mix the two policies. The team lead must attribute the problem to the right layer. Which layer is most likely responsible?",
      "options": [
        "The Project memory, which keeps summaries of earlier chats where net-30 and the discount came up and reuses them in new drafts",
        "The knowledge files, which Claude retrieves as excerpts from several documents and blends into one policy summary for each draft",
        "The Project instructions, which were written for the net-30 policy and were not revised when the knowledge files were refreshed",
        "The underlying Claude model, which leans on net-30 conventions from its training data and overrides the supplied files in drafts"
      ],
      "answer": 2,
      "explanation": "A. Incorrect. Nothing in the scenario points to remembered conversations as the source of the old terms. The net-30 and 2% discount wording sits in the Project instructions, which are applied to each draft the team generates, so memory is not needed to explain the mix.\n\nB. Incorrect. The knowledge files were updated to match the net-45, no-discount policy, so excerpts retrieved from them and blended together would still describe the current terms. They cannot be the source of a 2% discount or net-30 wording.\n\nC. Correct. The instructions are the one layer that was never updated, so they still tell Claude to offer net-30 and a 2% early-payment discount while the knowledge files describe net-45 with no discount. Claude combines the two sources, and editing the instructions to match current policy removes the conflict.\n\nD. Incorrect. The drafts mix the company's own two specific policies, including a 2% early-payment discount, which matches the text in the Project instructions rather than general training-data conventions. The model follows supplied context, so two configuration layers disagreeing explains the symptom.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-4-41",
      "scenario": "",
      "domain": 3,
      "stem": "Kofi pasted a client's contract terms into a normal chat. Later, while reviewing memory, he sees a topic that names that client and its pricing. He wants it removed and wants future client work kept out of memory. What should he do?",
      "options": [
        "Pause memory in settings, which erases entries that mention clients and keeps new client details from being saved.",
        "Delete the entry in memory settings, then use incognito chats for future work with confidential client details.",
        "Ask Claude in an incognito chat to forget the client, which removes the stored entry from the account's memory.",
        "Move the client work into a Project, since Projects delete any earlier memory entries tied to the same client name."
      ],
      "answer": 1,
      "explanation": "A. Wrong: pausing memory stops Claude from using and adding memories but keeps what is already saved, so the client entry would remain stored.\n\nB. Correct: deleting the entry in the memory list removes it at the source, and incognito chats are not saved to memory or history, so future confidential work leaves no new entry.\n\nC. Wrong: an incognito chat does not read or change stored memory, so a forget request made there cannot remove the existing entry.\n\nD. Wrong: a Project does not delete earlier account memory entries; it only gives its chats their own context, so the existing client entry would still be there.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-4-42",
      "scenario": "",
      "domain": 1,
      "stem": "Contoso Health's patient-experience team wants Claude to rewrite appointment reminders in a warm but concise style. They have written a long description of the style, but Claude's rewrites still feel stiff.\n\nWhat is the most effective next step?",
      "options": [
        "Add two or three short before-and-after examples of reminders rewritten in the desired style, labelled as examples.",
        "Remove the style description and simply ask Claude to make the reminders sound friendlier.",
        "Tell Claude to imitate the voice of a well-known author famous for warmth, so it has a recognisable style to follow.",
        "Expand the style description to twice its length with more adjectives, so that every nuance of \"warm but concise\" is spelled out."
      ],
      "answer": 0,
      "explanation": "Few-shot examples are one of the most reliable ways to communicate tone and format. A small set of varied, clearly labelled examples shows Claude what \"warm but concise\" means for this team, which descriptive adjectives struggle to do.\n\nB is incorrect: A vaguer request moves further from the specific target; Claude has even less to go on than before.\n\nC is incorrect: An unrelated literary voice is unlikely to match a concise healthcare reminder and adds a new source of variation.\n\nD is incorrect: More adjectives tend to stay abstract; concrete examples show the target style far more precisely.",
      "sources": [
        "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices"
      ]
    },
    {
      "id": "associate-foundations-community-mix-4-43",
      "scenario": "",
      "domain": 3,
      "stem": "A trainer at Bellows College is correcting common misconceptions about Claude's model families.\n\nWhich TWO statements are accurate?",
      "options": [
        "A more capable model is usually slower and uses more of the usage allowance than a smaller one on the same task.",
        "Smaller families can read much shorter documents, so long documents need the largest family.",
        "Smaller models are reliable enough on simple tasks that their outputs do not need checking, unlike outputs from larger models.",
        "The newest and largest model gives the best value for most tasks, because it needs fewer follow-up messages.",
        "The best model depends on the task; a balanced model such as Sonnet is a sensible default for many everyday tasks."
      ],
      "answer": [
        0,
        4
      ],
      "explanation": "Model choice is a trade-off among capability, speed and usage. The right choice depends on the task, and a balanced family is a reasonable default for many everyday tasks.\n\nB is incorrect: Current families all have long context windows; they differ mainly in capability, speed and cost, not in how much they can read.\n\nC is incorrect: All models can make mistakes; outputs still need appropriate checking.\n\nD is incorrect: Larger models are slower and use more of the allowance; for many everyday tasks a balanced model is enough.",
      "sources": [
        "https://platform.claude.com/docs/en/about-claude/models/overview",
        "https://platform.claude.com/docs/en/about-claude/models/choosing-a-model"
      ]
    },
    {
      "id": "associate-foundations-community-mix-4-44",
      "scenario": "",
      "domain": 5,
      "stem": "A team member has added the current expenses policy to a shared Project so that answers about claims are grounded in it. A colleague asks what practical difference that makes compared with each person attaching the policy to their own chats.",
      "options": [
        "Project knowledge is checked for accuracy on upload, whereas attached files are taken as given.",
        "Project knowledge is visible to the whole organisation, whereas attachments stay with one person.",
        "Attached files can be read in full, whereas Project knowledge is summarised before it is used.",
        "Every chat started in the Project can draw on the policy, without anyone attaching it again."
      ],
      "answer": 3,
      "explanation": "Project knowledge is shared context for the Project's chats: uploaded once, available to every conversation started there. That removes the dependency on each person remembering to attach the right version, which is the practical difference the colleague is asking about.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-4-45",
      "scenario": "",
      "domain": 4,
      "stem": "Southridge Video's finance team spends hours each month writing commentary on budget variances. The numbers come from a spreadsheet; the commentary follows a standard structure and is reviewed by the finance manager.\n\nWhich integration approach augments the workflow sensibly?",
      "options": [
        "A Project with the template and style guidance; analysts upload the month's variance table and the manager reviews Claude's draft as before.",
        "Ask Claude to estimate the variances instead of using the spreadsheet figures.",
        "Keep the process fully manual because finance content is too sensitive for any assistance.",
        "Let Claude write the commentary and publish it straight to the board pack, since the numbers come directly from the spreadsheet."
      ],
      "answer": 0,
      "explanation": "Good integration augments existing steps: Claude takes on drafting from authoritative inputs, while existing controls such as manager review stay in place.\n\nB is incorrect: Estimates would replace accurate source numbers with guesses.\n\nC is incorrect: With appropriate review and data handling, drafting assistance is a common, sensible augmentation.\n\nD is incorrect: Removing the existing review step increases risk for financial reporting.",
      "sources": [
        "https://support.claude.com/en/articles/9517075-what-are-projects"
      ]
    },
    {
      "id": "associate-foundations-community-mix-4-46",
      "scenario": "",
      "domain": 1,
      "stem": "A logistics planner wants an on-time delivery trend for six depots over eight quarters. The figures sit in a connected reporting tool she has not used with Claude before. A colleague says two depots joined recently and may report different measures. Her draft prompt asks Claude to pull the figures, calculate growth rates and write a recommendation in one go. Which first step should she take?",
      "options": [
        "Ask Claude only to retrieve the on-time measures and show what exists for each depot and quarter, then decide which calculations are possible.",
        "Agree on the layout and length of the recommendation with the team, then ask Claude to fit the work to it.",
        "Leave the two newer depots out of the prompt, and run the retrieval, growth rates and recommendation for the other four together.",
        "Send the draft prompt as written, and add a line asking Claude to list any gaps it met after the recommendation."
      ],
      "answer": 0,
      "explanation": "See the data before planning calculations.\n\nThe trend depends on figures nobody has seen yet, from a source the planner has not tried, with a hint that two depots measure differently. Until she knows what each depot reports, she cannot tell whether the growth rates mean anything. A retrieval step answers that cheaply and lets her choose sound calculations. When later steps rest on uncertain data, make getting and inspecting the data a stage of its own.\n\nA. Correct. It checks an untried source and the rumor about two depots before any calculation relies on them, and it leaves the next step open.\n\nB. The layout can be settled later. It says nothing about whether the depots report comparable measures for the eight quarters.\n\nC. It removes two depots on a remark that nobody has checked, and still runs three stages together on a source she has not tried.\n\nD. The gaps would be reported after the growth rates and recommendation had been built on them, so the work would have to be redone.",
      "sources": [
        "https://academy.claude.com/tutorials/prompting-strategies-for-financial-analysis"
      ]
    },
    {
      "id": "associate-foundations-community-mix-4-47",
      "scenario": "",
      "domain": 4,
      "stem": "Which TWO tasks are strong fits for Claude in a marketing team's workflow? (Select TWO)",
      "options": [
        "Turning a webinar transcript into a blog draft and three social posts",
        "Reconciling 5,000 ad-spend transactions with no independent check",
        "Deciding which agency gets a $200,000 contract",
        "Drafting five subject-line variants for an A/B test",
        "Reporting a competitor's announcement from yesterday, from memory"
      ],
      "answer": [
        0,
        3
      ],
      "explanation": "Drafting variants (D) and repurposing content across channels (A) are classic strong fits, with a person reviewing the output. A spending decision (C) needs human accountability, precise reconciliation at volume (B) belongs in a spreadsheet or finance system, and yesterday's news (E) is beyond the model's knowledge unless research mode grounds it.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-4-48",
      "scenario": "",
      "domain": 3,
      "stem": "A procurement lead moved from the UK office to an office in the eurozone. Each new chat gives figures in pounds. She asks for that table in euros, it comes right, and the next chat starts in pounds again. Under Topics in her memory, one entry still says she buys for the UK office in pounds. Her other entries are correct and she uses them daily, and two of her Projects hold memory she relies on. She wants new chats to know she now buys in euros. Which fix lasts?",
      "options": [
        "Open the UK office topic in her memory settings and edit it to say she now buys for the eurozone office in euros.",
        "Pause memory in her settings, so Claude stops adding the outdated UK entry to new chats while she keeps her saved memory for later.",
        "Reset memory and let Claude build it up again from her new chats, so the outdated UK entry and anything else stale are cleared together.",
        "Open the UK office topic in her memory settings and delete it, so Claude stops adding the outdated pounds entry to new chats."
      ],
      "answer": 0,
      "explanation": "Edit the one wrong topic in memory.\n\nThe pounds come back in each new chat because one saved topic is wrong, and memory carries into every new conversation. Her other entries and her Project memory are correct and in use. Editing that one topic changes what Claude knows from then on and keeps everything else. Deleting it would clear the error but leave no record of euros. When a wrong assumption returns in each new chat, find the memory entry behind it and correct it at the source.\n\nA. Correct. A change to one topic applies to every conversation from then on, so new chats know about euros while her other entries and Project memory stay.\n\nB. While memory is paused Claude uses none of it, so she loses the correct entries she uses daily to stop one wrong one.\n\nC. A reset permanently deletes all memory, including the Project memory and the correct entries she relies on, to fix a single topic.\n\nD. Deleting the topic removes pounds, but nothing then tells new chats she buys in euros, which is what she wants them to know.",
      "sources": [
        "https://support.claude.com/en/articles/11817273-use-claude-s-chat-search-and-memory-to-build-on-previous-context"
      ]
    },
    {
      "id": "associate-foundations-community-mix-4-49",
      "scenario": "",
      "domain": 6,
      "stem": "A sales rep wants to upload a prospect's RFP, marked confidential, so Claude can help draft the response. Your AI policy says nothing about third-party confidential documents. What is the best action?",
      "options": [
        "Ask the policy owner or legal before uploading, and treat the RFP as sensitive until they answer",
        "Rewrite the RFP from memory in your own words and upload that version instead of the file",
        "Upload it, since the policy doesn't forbid it and the prospect wants a fast response",
        "Upload only the pages that look less sensitive, and keep the pricing pages out of it"
      ],
      "answer": 0,
      "explanation": "When the policy doesn't cover a case, escalate to the policy owner and stay on the cautious side in the meantime (A). Silence in the policy (C) doesn't amount to approval. Partial uploads (D) and paraphrasing from memory (B) still share confidential content, and the rewrite adds errors.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-4-50",
      "scenario": "",
      "domain": 4,
      "stem": "A manager must tell a long-serving employee that their role is being eliminated. The manager is short on time and suggests using Claude for this step of the restructuring workflow. HR is applying Delegation criteria to the step. Which assignment is most appropriate?",
      "options": [
        "Human-retained: Claude drafts talking points and likely questions beforehand, and the manager holds the conversation in person.",
        "Human-reviewed: Claude drafts the notification email, and the manager reviews it and sends it to the employee this week.",
        "AI-executed: Claude sends the notification through an email connector, and the manager offers a follow-up meeting the next day.",
        "Human-reviewed: Claude holds the notification conversation in a chat window, and the manager reviews the transcript that evening."
      ],
      "answer": 0,
      "explanation": "A. Correct. Telling a long-serving employee their role is eliminated is high-stakes and cannot be undone, and it needs empathy and personal accountability. The step stays human-retained, and Claude only prepares material beforehand.\n\nB. Incorrect. Reviewing the draft improves the wording, but the employee still learns of the elimination from a written message rather than from a person. A human check on the text does not supply the presence and accountability this news needs.\n\nC. Incorrect. This is AI-executed delivery of irreversible, life-changing news with no human review before it is sent. A follow-up meeting the next day comes after the employee has already read it and cannot undo how they received it.\n\nD. Incorrect. Claude would speak with the employee about their dismissal in real time, and the manager only sees the transcript that evening. Oversight comes after the harm is done, so this is not meaningful human review for a sensitive conversation.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-4-51",
      "scenario": "",
      "domain": 4,
      "stem": "A department head asks whether Claude can 'take over' contract review so the legal team can be reduced. You have piloted Claude on first-pass review. Which answer communicates its capability accurately?",
      "options": [
        "Yes: the pilot shows it reads contracts faster than the lawyers do, so the team can safely be reduced",
        "It speeds up the first pass by flagging clauses; lawyers still review and decide, so expect time saved",
        "It depends on the model: with the most capable one and enough effort, it can replace the lawyers' review",
        "No: it makes mistakes, so it should not be used anywhere in the contract review process"
      ],
      "answer": 1,
      "explanation": "Good capability communication says what Claude does reliably, what oversight stays, and what result to expect: a faster first pass with lawyers still accountable for the judgment. Promising replacement overstates it, a flat no understates what the pilot showed, and no choice of model removes the need for qualified review of legal work.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-4-52",
      "scenario": "",
      "domain": 1,
      "stem": "The prompt \"write something about our product\" produced a vague result. What improves it most?",
      "options": [
        "Pasting the full product spec sheet and asking for a write-up that covers everything in it",
        "Telling Claude the result was vague and asking it to try again with more concrete detail",
        "Adding the audience, purpose, format, length, and an example of the tone you want",
        "Asking Claude to write three versions so you can pick the one closest to what you had in mind"
      ],
      "answer": 2,
      "explanation": "Context, constraints, and an example are what turn a vague ask into a usable draft. Pasting the spec sheet adds material but no purpose, so the result is a long version of the same vague piece; asking for concrete detail without saying which detail leaves Claude guessing.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-4-53",
      "scenario": "",
      "domain": 4,
      "stem": "A team lead wants a Friday routine in which Claude reads the week's project emails through a connector, drafts a status update, and sends it to the client. Which design is most appropriate?",
      "options": [
        "Have Claude draft from the emails, with the lead reviewing and approving before anything is sent",
        "Let Claude send the update automatically, since the emails that it reads are the source of truth anyway",
        "Let Claude send it automatically, and have the lead read the sent update on Monday morning",
        "Avoid the connector, and have the lead retype the week's key emails into the chat by hand"
      ],
      "answer": 0,
      "explanation": "Reading and drafting through a connector removes the manual gathering, while a client-facing send stays behind a person's approval because it is external and cannot be recalled. Checking on Monday finds a mistake after the client has read it, and retyping emails by hand gives up the benefit without adding any safety.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-4-54",
      "scenario": "",
      "domain": 2,
      "stem": "A grant writer asks Claude to summarise the eligibility rules for a regional development fund. The summary names an application deadline and a maximum award. She is about to build the bid timetable and budget around both figures. What should come first?",
      "options": [
        "Ask Claude to restate the eligibility rules as a table so the deadline and the award cap stand out.",
        "Ask Claude how confident it is in the deadline and proceed with the timetable if the answer is reassuring.",
        "Open the funder's published guidance and confirm the deadline and the award ceiling there.",
        "Ask a colleague who applied to the same fund last year whether the two figures look about right."
      ],
      "answer": 2,
      "explanation": "Deadlines and funding caps are the two facts that determine whether a bid is even admissible, and both are published by the funder in a document she can open. A summary is a convenience, not a source. Confirming them against the guidance costs minutes and removes the only failure that cannot be recovered from later.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-4-55",
      "scenario": "",
      "domain": 4,
      "stem": "A department head asks an associate to use Claude to produce faster first drafts of grant reports. While mapping the process, the associate finds drafting takes two days but approval routing takes three weeks. What should the associate do next?",
      "options": [
        "Build the drafting assistant the department head asked for, since faster first drafts are the outcome she named.",
        "Share the timing evidence with the department head and propose scoping the work around the routing delay.",
        "Ask Claude to draft a replacement approval policy that removes two of the three review stages before the next cycle.",
        "Hold off on any Claude work until the department publishes a fully documented map of the process end to end."
      ],
      "answer": 1,
      "explanation": "Principle: Requirements work means confirming that the requested improvement actually moves the outcome. When evidence contradicts the stated request, bring the evidence back to the stakeholder rather than silently building or silently redesigning.\n\nA. Delivers exactly what was asked and would produce usable drafts, but it improves a two-day step inside a three-week cycle, so the stakeholder sees almost no change in the outcome they care about.\n\nB. Correct. Requirements analysis exists to test the stated request against observed evidence; surfacing the routing bottleneck lets the department head redirect the work while keeping the decision theirs.\n\nC. Uses Claude for a real planning task, but the associate has no mandate to redesign an approval structure, and a drafted policy sidesteps the conversation with the person who owns it.\n\nD. Documentation would help, but the associate already has enough evidence to raise the issue; waiting for a formal map stalls work that could start now.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-4-56",
      "scenario": "",
      "domain": 6,
      "stem": "When connecting Claude to a shared drive, which question comes first?",
      "options": [
        "Which team members should get access to the connected assistant first",
        "Whether Claude can write files back to the drive or only read them",
        "How quickly it returns results when searching across a large folder tree",
        "Which folders it may read and whether the data classification allows it"
      ],
      "answer": 3,
      "explanation": "Access scope and policy come first, because a connector exposes whatever it can reach. Deciding who gets access is a real question, but it comes after you know what data the connector can see; scoping the folders is what limits the exposure.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-4-57",
      "scenario": "",
      "domain": 1,
      "stem": "Harbour Lane Clinics' office manager runs a Project that answers staff questions about leave. Asked how many holiday days can carry over, Claude says 5 on one day and 10 on another. The Project's knowledge holds both the 2025 and the 2026 staff handbooks.\n\nWhat is the most likely cause, and the best fix?",
      "options": [
        "The two handbooks conflict; remove the outdated one and ask Claude to name the source document in each answer.",
        "Staff questions are too brief; ask staff to add \"please be accurate\" to the end of every question they type.",
        "The 2026 handbook is outweighed; upload two more copies of it so that it dominates the older handbook.",
        "The current model is unsuited to policy questions; switch to another model and ask each question twice to compare."
      ],
      "answer": 0,
      "explanation": "Claude uses everything in Project knowledge, so two handbooks with different carry-over rules give it conflicting sources and inconsistent answers. Removing the superseded version fixes the root cause, and asking Claude to name its source makes any remaining conflict easy to spot.\n\nB is incorrect: A vague request for accuracy does not tell Claude which of two contradictory documents is current.\n\nC is incorrect: Duplicate copies leave the conflicting 2025 rule in place and waste Project knowledge capacity.\n\nD is incorrect: The inconsistency comes from contradictory sources, which would mislead any model; asking twice does not resolve which is current.",
      "sources": [
        "https://support.claude.com/en/articles/9517075-what-are-projects",
        "https://support.claude.com/en/articles/9519177-how-can-i-create-and-manage-projects"
      ]
    },
    {
      "id": "associate-foundations-community-mix-4-58",
      "scenario": "",
      "domain": 5,
      "stem": "A manager considers connecting several third-party tools to Claude so it can pull information into her work. Which two practices are sensible? (Choose two.)",
      "options": [
        "Connect every available service now, in case it becomes useful for later projects.",
        "Disconnect services she no longer uses.",
        "Assume any connector listed in the directory has been vetted for her company's data.",
        "Connect only services that are trusted, needed and approved, and review the access each requests.",
        "Skip the company's approval process, since the connector only reaches her own account."
      ],
      "answer": [
        1,
        3
      ],
      "explanation": "D is right because connectors should be trusted, needed, approved and reviewed for the access they request.\n\nB is right because unused access should be removed.\n\nA fails because extra connections widen exposure.\n\nC fails because a listing does not mean the connector has been vetted for her organization's data and policy.\n\nE fails because organizational policy still applies to work data reached through her account.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-4-59",
      "scenario": "",
      "domain": 4,
      "stem": "A team of six uses Claude to draft client status reports. Each person's reports have a different structure and tone. Which approach most directly fixes this?",
      "options": [
        "Letting each person keep their own style but agreeing on a common file name format.",
        "Asking each person to save their best prompt and reuse it in their own chats.",
        "Asking each person to write more detailed prompts that name the client, the audience and the purpose.",
        "A shared Project with common instructions, the report template, and an example report."
      ],
      "answer": 3,
      "explanation": "D is right because shared instructions, a template and an example produce consistent output across users.\n\nA fails because a naming convention leaves structure and tone unchanged.\n\nB fails because each person's saved prompt still differs from the others'.\n\nC fails because more detailed individual prompts still vary from person to person.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-4-60",
      "scenario": "",
      "domain": 5,
      "stem": "What should you record when a prompt template works well?",
      "options": [
        "The name of the person who wrote it, so colleagues know who to ask about it",
        "The number of times it has been used, so the team can see which templates matter",
        "The template, the inputs it expects, and an example output, so others can reuse it",
        "The model version and the date, so the team knows when it may need to be re-tested"
      ],
      "answer": 2,
      "explanation": "Document reusable assets so others can pick them up. Model version and date are worth noting alongside, but on their own they do not let anyone reuse the template; the inputs and an example output are what make it usable.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-4-61",
      "scenario": "",
      "domain": 5,
      "stem": "A consultant has one signed vendor agreement, final and never to be edited, and needs Claude to help answer questions about its termination clauses during a single review. The agreement sits in a Drive folder that also holds many unrelated client files. Which approach fits the need best?",
      "options": [
        "Connect Google Drive and ask Claude to search the folder holding the agreement, then pull the termination clauses from the live Drive file.",
        "Upload the signed PDF to the chat or a Project, then ask Claude to answer the termination questions from the text of that uploaded copy.",
        "Paste the termination clauses into a new Google Doc and connect Drive, then have Claude re-read that doc as its text is revised.",
        "Connect Google Drive and Gmail, then have Claude look for the agreement across both and answer from whichever copy it finds first."
      ],
      "answer": 1,
      "explanation": "A. Incorrect: a Drive connector works against the folder, so the many unrelated client files become searchable for a task that needs one document. A live link also adds nothing for a file that never changes.\n\nB. Correct: a single, finished document needed for one review is best supplied as an upload. It needs no live connection and gives Claude only the one file, leaving the other client files in the folder out of reach.\n\nC. Incorrect: the agreement is final and will not be edited, so a Doc that Claude re-reads after changes gives no benefit. It also adds a copy step and a Drive connection when a plain upload would do.\n\nD. Incorrect: the agreement is one known file, so linking Gmail opens a whole mailbox to a task that needs a single document. Answering from whichever copy turns up first can also draw on a draft instead of the signed final version.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-4-62",
      "scenario": "",
      "domain": 1,
      "stem": "Claude keeps adding a closing paragraph you do not want. What is the efficient instruction?",
      "options": [
        "'Rewrite this without the fluff at the end'",
        "'Keep it brief and skip anything that is not essential'",
        "'End after the final bullet; do not add a closing paragraph'",
        "'Match the length of the previous version exactly'"
      ],
      "answer": 2,
      "explanation": "State the exact boundary. 'Without the fluff at the end' points at the problem but leaves Claude to decide what counts as fluff, so the closing often comes back shorter rather than gone.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-4-63",
      "scenario": "",
      "domain": 6,
      "stem": "An HR business partner is preparing a redundancy consultation affecting sixty staff. She asks Claude to score each person against the published selection criteria and return a ranked list, which she plans to adopt as the provisional selection. What is the central problem with using the output this way?",
      "options": [
        "The ranking would rest a decision about people's employment on generated output rather than on assessment the organisation can defend.",
        "Staff records would need anonymising before any scoring, since the published criteria can be applied without individual names attached.",
        "The selection criteria would need rewriting as measurable statements before they could be applied consistently across sixty records.",
        "The ranked list has to be retained as a consultation record, and generated output is harder to evidence than a completed scoring sheet."
      ],
      "answer": 0,
      "explanation": "Redundancy selection determines whether a named person keeps their job, and the organisation has to be able to show how each score was reached and by whom. Generated output can be a starting structure, but adopting it as the provisional selection moves the accountable judgement outside the people who are answerable for it. The work that makes the decision defensible is exactly the work being skipped.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-4-64",
      "scenario": "",
      "domain": 2,
      "stem": "Claude gives you a precise-sounding market statistic for a board deck. What do you do before using it?",
      "options": [
        "Ask the same question in a fresh conversation and keep the figure if both answers agree",
        "Ask Claude to restate the figure with a confidence rating and keep it if the rating is high",
        "Label the slide as an AI-generated estimate so the board knows to treat the figure with caution",
        "Ask for the source, then confirm the number against that original before it goes in the deck"
      ],
      "answer": 3,
      "explanation": "Models can be wrong while sounding certain, so the figure has to be checked against a source you can open yourself. A confidence rating or a second run from the same model is still the model grading itself, and a caution label puts an unverified number in front of the board anyway.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-4-65",
      "scenario": "",
      "domain": 2,
      "stem": "A calculation in Claude's answer looks off. What do you do?",
      "options": [
        "Ask Claude to show its working step by step and accept the result if the steps look sound",
        "Ask Claude to double-check its own calculation and flag anything it is not sure about",
        "Ask the same question again in a new conversation and use whichever figure appears twice",
        "Re-run the arithmetic yourself or in a spreadsheet and correct the answer if needed"
      ],
      "answer": 3,
      "explanation": "Verify numbers independently. Step-by-step working is easier to read but the model can present a wrong step just as confidently as a right one, and asking it to double-check or re-run is still the model grading itself.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-4-66",
      "scenario": "",
      "domain": 6,
      "stem": "A logistics firm's AI policy says, with examples, that customer letters drafted with Claude must carry a label. One month's audit finds the label on nearly all letters from three regions and on almost none from the fourth. All four use the same rule and letter template. The fourth region's policy session was postponed for peak season and not rebooked, and staff there say they had not heard of the label. Which corrective action best closes the gap?",
      "options": [
        "Restrict Claude access in the fourth region, and restore it office by office as the labels begin to appear.",
        "Run the missed session in the fourth region, then sample its letters again to see whether the labels now appear.",
        "Rewrite the labeling rule in plainer words for all four regions, so that staff can follow it without attending a session first.",
        "Send the current policy to all staff in the four regions with a reminder about labels, and repeat the full audit next year."
      ],
      "answer": 1,
      "explanation": "Train the group that missed the session.\n\nThe same rule and template work in three regions, so the wording is clear enough to follow. The fourth region differs in one way: its session did not take place, and staff there do not know the rule. That is a training gap in one group. Running the session and sampling that region's letters fixes the cause and shows whether it worked. When a lapse follows the line between trained and untrained groups, look at enablement first.\n\nA. Staff in the fourth region were not told about the label. Removing their access penalizes them for a session that nobody delivered.\n\nB. Correct. The fourth region is the only one that missed its session, and a new sample of its letters shows whether the gap has closed.\n\nC. Three regions already follow the current wording with no difficulty. A rewrite changes a rule that works and still leaves the fourth region without its session.\n\nD. Most of those staff already comply, and an email does not replace the session one region missed. Waiting a year also leaves the result unknown.",
      "sources": [
        "https://academy.claude.com/courses/deploying-claude-enterprise-with-confidence/adoption-signals",
        "guide:ccao-f"
      ]
    },
    {
      "id": "associate-foundations-community-mix-4-67",
      "scenario": "",
      "domain": 3,
      "stem": "A team lead asks which capability decides whether Claude can follow a reusable, packaged set of instructions and files for a specialized task, such as producing a branded slide deck, when a request matches it. What is it?",
      "options": [
        "Artifacts",
        "Skills",
        "Connectors",
        "Memory"
      ],
      "answer": 1,
      "explanation": "A. Incorrect: artifacts are the rendered outputs shown beside the chat, not packaged procedures.\n\nB. Correct: Skills bundle instructions and resources that Claude can load when a task matches, which makes specialized, repeatable outputs consistent.\n\nC. Incorrect: connectors give Claude access to external tools and data sources; they do not define how a task should be done.\n\nD. Incorrect: memory stores user preferences and context between chats rather than packaging task procedures and files.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-4-68",
      "scenario": "",
      "domain": 4,
      "stem": "Every month a marketing analyst rebuilds the same campaign report from scratch: she re-explains the layout, pastes in the brand rules, and gets a slightly different structure each time. Which redesign makes the task repeatable?",
      "options": [
        "Write a longer prompt each month that describes the layout in more detail than the last one did",
        "Ask Claude to remember the layout and the brand rules, and trust it to apply them next month",
        "Set up a Project holding the brand rules and instructions, plus a Skill for the report procedure",
        "Save last month's conversation and continue it, so that Claude can see how the last report was built"
      ],
      "answer": 2,
      "explanation": "A recurring task becomes repeatable when its fixed parts live in configuration: standing rules in a Project, and the step-by-step procedure and template in a Skill, so each month's prompt supplies only the new data. Continuing an old conversation carries last month's numbers and drift with it, and memory is not a dependable store for a precise layout.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-4-69",
      "scenario": "",
      "domain": 2,
      "stem": "A finance analyst at Northwind Lending asks Claude to total quarterly travel expenses from an uploaded CSV and explain the trend. The narrative is convincing, but she needs the numbers to be exact.\n\nWhat is the most reliable way to validate the figures?",
      "options": [
        "Ask Claude to recheck its totals in the same chat, and accept them if it reports the same figures a second time.",
        "Ask Claude to restate the totals with more decimal places.",
        "Trust the figures because the narrative is internally consistent, and a consistent explanation of the trend is good evidence the totals are right.",
        "Recompute the totals independently (a spreadsheet formula or Claude's analysis tool) and reconcile any differences."
      ],
      "answer": 3,
      "explanation": "Numbers that will be reported should be checked by an independent calculation. Computed results (from a spreadsheet or code execution) are more dependable than figures produced in prose, and reconciling the two catches mistakes.\n\nA is incorrect: Asking the same chat to recheck is not independent; a repeated figure can repeat the same mistake.\n\nB is incorrect: More precision in the display does not make an incorrect sum correct.\n\nC is incorrect: A coherent story can sit on top of an arithmetic mistake; consistency of narrative does not prove the numbers.",
      "sources": [
        "https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations"
      ]
    },
    {
      "id": "associate-foundations-community-mix-4-70",
      "scenario": "",
      "domain": 2,
      "stem": "A communications manager is finishing a customer announcement drafted with Claude. The second paragraph states that retention rose 34 percent since the new onboarding flow launched. She does not recognise the figure, and it is not in the brief she supplied. Sign-off is in an hour. What should she do with the number?",
      "options": [
        "Soften it to a significant rise in retention, so the paragraph still reports a trend without committing to a precise figure.",
        "Regenerate the announcement from the same brief and keep the figure if the second draft returns the same number.",
        "Trace it to the retention report it would have come from, and cut the sentence if no report supports it.",
        "Ask Claude which retention report the figure came from and add its answer as a source note under the paragraph."
      ],
      "answer": 2,
      "explanation": "A specific, well-shaped statistic that nobody on the team recognises is the classic shape of a fabricated detail: it is plausible because the model produced what a sentence in that position usually looks like. The only thing that settles it is finding the figure in the system or report that would hold it. If it is not there, the claim has no basis and cannot go out under the company's name.",
      "sources": []
    }
  ]
};
