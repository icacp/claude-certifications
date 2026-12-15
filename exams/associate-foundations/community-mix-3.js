// Claude Certified Associate – Foundations · Community mix 3
// Source: Practica, AI Certificates, Claude Mock Exams, Preporato, Zero to Hero, CertSafari, Cred Farmer, Your AI Department, https://certprep.practica.asia/ (unofficial practice material)
window.EXAM_DATA = {
  "id": "associate-foundations/community-mix-3",
  "name": "Community mix 3",
  "kind": "mock",
  "title": "Claude Certified Associate – Foundations",
  "subtitle": "Community mix 3 · 70 questions",
  "timeLimitSec": 7200,
  "passScaled": 720,
  "note": "Unofficial CCAO-F practice by Practica, AI Certificates, Claude Mock Exams, Preporato, Zero to Hero, CertSafari, Cred Farmer, Your AI Department: 70 questions in 120 minutes, like the real exam, weighted by the exam guide's domains. 15 are multiple response: the question says how many answers to select, and it scores only when every pick is right.",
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
    "name": "Practica, AI Certificates, Claude Mock Exams, Preporato, Zero to Hero, CertSafari, Cred Farmer, Your AI Department",
    "url": "https://certprep.practica.asia/"
  },
  "questions": [
    {
      "id": "associate-foundations-community-mix-3-1",
      "scenario": "",
      "domain": 4,
      "stem": "A finance team spends two days each month producing a variance report. Investigation shows most of that time is spent chasing four cost-centre managers for their commentary, and about ninety minutes writing up the narrative once the commentary arrives.",
      "options": [
        "Use Claude to draft chasing emails to the four managers, since that is where the time is going.",
        "Use Claude for the ninety-minute write-up, and address the chasing as a separate process problem.",
        "Use Claude to draft the whole report including the commentary, so the chasing becomes unnecessary.",
        "Leave the process as it is, since a tool cannot make four managers reply any faster than they currently do."
      ],
      "answer": 1,
      "explanation": "The write-up is real work that Claude does well, and it should be taken. The chasing is a problem of other people's priorities, and no drafting tool changes that, so it needs a different remedy rather than being folded into the same solution.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-3-2",
      "scenario": "",
      "domain": 3,
      "stem": "Which TWO tasks justify Opus over Sonnet? (Select TWO)",
      "options": [
        "Writing a two-line reply to a colleague who asked whether the quarterly report will be ready on time",
        "A strategy recommendation synthesizing six long reports, where an error would be expensive",
        "Reformatting a list of 30 names and email addresses into a sortable table",
        "Working out how obligations interact across five related contracts before a negotiation",
        "Summarizing the notes from a short weekly team meeting"
      ],
      "answer": [
        1,
        3
      ],
      "explanation": "Opus is for complex, high-stakes reasoning across a lot of material (B, D). Sonnet is the everyday default, and quick, simple tasks like C, A and E suit Sonnet or Haiku.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-3-3",
      "scenario": "",
      "domain": 4,
      "stem": "A marketing team applies the same 6-step brand-review procedure, including a fixed checklist and a scoring template, to documents in many different chats and Projects. Members currently paste the procedure into each conversation, and some skip steps. Which approach lets Claude apply the procedure whenever it is relevant, without pasting it each time?",
      "options": [
        "Add the six steps and scoring template to a shared Project's instructions, so Claude applies them to each document reviewed in that Project",
        "Package the six steps and scoring template as a Skill, so Claude loads and applies them when a document review comes up",
        "Add the six steps and scoring template to personal preferences, so Claude applies them to each document discussed in the user's chats",
        "Attach the checklist and scoring template as a file to each chat, so Claude applies the steps to each document reviewed there"
      ],
      "answer": 1,
      "explanation": "A. Incorrect. Project instructions only apply to chats inside that one Project. Reviews run in other Projects or in standalone chats would get no procedure, so the team would still paste it there.\n\nB. Correct. A Skill bundles instructions and resources such as a template, and Claude loads it when the task matches the Skill's description. The same procedure is then available across chats and Projects without pasting.\n\nC. Incorrect. Preferences are set per person, so each member must enter them and some will not. They are also meant for general style and background, and they sit in unrelated conversations instead of being applied when a brand review comes up.\n\nD. Incorrect. Attaching the file to each chat is the same manual per-conversation step as pasting, and it is the step people already skip. Nothing makes the procedure available in a chat where nobody attached it.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-3-4",
      "scenario": "",
      "domain": 2,
      "stem": "Each month a volunteer lead at an animal shelter attaches the month's figures and types the request summarize our shelter results. Claude gives good text in the chat. She copies it into a separate file, formats it by hand for the trustees, and they comment on that file over two weeks. File creation and artifacts are turned on, and she is happy with the wording. What change to her request most directly removes the extra work?",
      "options": [
        "Choose a more capable model for the monthly summary, since a stronger model should give a more finished result for the trustees.",
        "Ask for a longer summary with a section for each area of the shelter's work, since the trustees comment on many parts of it.",
        "Ask for the finished piece itself, a one-page document for the trustees that she and they can share, comment on and keep working on.",
        "Keep the monthly chats in a Project with past figures attached, so each summary can draw on the earlier months for the trustees."
      ],
      "answer": 2,
      "explanation": "Name the document you want, not just the text.\n\nShe asks for a summary, and a summary is what she gets: good text in the chat. The extra work comes from the request, not from the model or the wording. Asking for a one-page document for the trustees gets an artifact she can share and that people can keep working on, so the copying and hand formatting go away. When work will be kept, shared and edited, ask for the finished deliverable by name.\n\nA. A stronger model helps when the answer is weak, but this model gave good text for exactly what was asked, which was a summary.\n\nB. More detail helps when the content falls short, but she is already happy with the wording, and a longer summary would still land in the chat.\n\nC. Correct. Naming the document and its readers gets something she can share and keep working on, which removes the copying and hand formatting.\n\nD. A Project helps with context across months, but the problem is the form of the output, and each summary would still arrive as chat text.",
      "sources": [
        "https://academy.claude.com/courses/claude-101/creating-with-artifacts"
      ]
    },
    {
      "id": "associate-foundations-community-mix-3-5",
      "scenario": "",
      "domain": 6,
      "stem": "A colleague forwards an operations analyst a spreadsheet of supplier contract values that carries no sensitivity label and asks for a quick chart. He plans to upload it to Claude for analysis. What should he do first?",
      "options": [
        "Upload it, since a file that carries no sensitivity label can be treated as not confidential",
        "Find out how the data is classified, and whether policy allows it in this tool, before uploading",
        "Upload only the first ten rows, and see whether Claude warns him that the data looks sensitive",
        "Ask Claude whether supplier contract values are usually confidential, and follow its answer"
      ],
      "answer": 1,
      "explanation": "Upload judgment starts with classification: commercial terms are often confidential, and a missing label means the question has not been answered, not that the answer is no. The data owner or the policy decides, and the check comes before the upload. A ten-row test has already shared the data, and Claude cannot know how his organization classifies its own contracts.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-3-6",
      "scenario": "",
      "domain": 2,
      "stem": "An accounts payable clerk has Claude extract vendor, invoice number and total from 80 scanned invoices into a table that will drive this week's payment run. The clerk compares five randomly chosen rows with the original invoices and all five match. What is the soundest next step?",
      "options": [
        "Spot-check ten more random rows against the originals, then release the payment run if those also match the invoices.",
        "Have Claude re-extract the invoices in a second pass, then release the payment run if both tables agree on each row.",
        "Check the ten largest totals against the originals, then release the payment run with the smaller invoices left as extracted.",
        "Compare each row with its invoice, or reconcile the grand total with the batch total, then release the payment run."
      ],
      "answer": 3,
      "explanation": "A. Incorrect. Fifteen checked rows still leave 65 unverified, and each of those rows triggers a payment. One misread vendor, invoice number or total would go out as a wrong payment, so a larger sample does not give the coverage this run needs.\n\nB. Incorrect. A second extraction by Claude is not independent of the first, because the same model can misread the same smudged or oddly laid-out invoice in the same way. Two tables agreeing proves consistency, not that they match the invoices.\n\nC. Incorrect. Vendor and invoice number feed the payment as well as the total, so a wrong vendor or a duplicated invoice number on a small invoice still sends money to the wrong place. Leaving the smaller rows unchecked leaves that exposure open.\n\nD. Correct. Each row drives a payment, so the table needs checking beyond a sample: either a row-by-row comparison with the invoices, or a reconciliation of the table's grand total with the batch total, before the run is released.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-3-7",
      "scenario": "",
      "domain": 2,
      "stem": "Claude summarized a 30-page vendor contract you attached and wrote: 'The contract auto-renews for 24 months unless cancelled 90 days before expiry.' This line is going into an email to your director. What is the most efficient way to check it?",
      "options": [
        "Regenerate the summary and check whether the same line comes back a second time",
        "Ask Claude to quote the exact clause with its section number, then read that clause yourself",
        "Send it as is, because the contract was attached, so Claude worked from the actual contract text",
        "Ask Claude whether it's sure, and send the summary if it confirms the line"
      ],
      "answer": 1,
      "explanation": "A grounded claim can point to its evidence, so asking for the clause and reading it yourself is fast and conclusive (B). Asking for reassurance (D) gets a fluent answer either way. Consistency across regenerations (A) doesn't prove accuracy. An attached source (C) lowers the risk of errors without removing it, and this line describes a contract commitment.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-3-8",
      "scenario": "",
      "domain": 1,
      "stem": "Mei, a programme manager at Proseware Education, asks Claude in one message to analyse 40 pages of course feedback, identify the top themes, propose fixes, draft an email to faculty and build a slide outline. The result is shallow in every part.\n\nWhat approach is most likely to improve quality?",
      "options": [
        "Ask Claude to keep every part shorter and more concise, so it has room to cover all five deliverables in one response.",
        "Send the same all-in-one prompt again, since outputs vary between attempts and a second run is likely to go deeper.",
        "Split the work into sequential steps (themes, then fixes, then email and outline), checking each output before the next.",
        "Remove the feedback document and describe the themes from memory instead."
      ],
      "answer": 2,
      "explanation": "Complex, multi-stage requests usually work better as a chain of focused sub-tasks. Each step gets Claude's full attention, you can check intermediate results (for example the theme list) before building on them, and errors are caught early instead of spreading.\n\nA is incorrect: Shorter output makes each part even shallower; the problem is depth, not length.\n\nB is incorrect: Rerunning an overloaded prompt does not address the cause, which is too many distinct tasks competing in one response.\n\nD is incorrect: Discarding the source data removes the evidence the analysis depends on.",
      "sources": [
        "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices"
      ]
    },
    {
      "id": "associate-foundations-community-mix-3-9",
      "scenario": "",
      "domain": 2,
      "stem": "Margie's Travel's operations manager wants a simple interactive tool that lets agents enter trip length and party size and see an estimated insurance premium band. She has no coding skills.\n\nWhich approach in the Claude app is most suitable?",
      "options": [
        "Ask Claude to describe the band rules clearly in prose and have agents work out the premium band by hand each time.",
        "Ask Claude to build an interactive artifact with the inputs and her band rules, test it on known cases, then share it.",
        "Ask Claude to create the premium bands itself using typical industry averages, so she does not need to supply the rules.",
        "Paste the rules into a long inline reply and ask agents to search it each time."
      ],
      "answer": 1,
      "explanation": "Artifacts can be small interactive tools, not only documents. When the rules come from the business and are tested against known cases, a non-technical user can create a useful internal helper.\n\nA is incorrect: This works but misses the request; an interactive artifact meets it directly without coding.\n\nC is incorrect: Pricing rules must come from the business; invented bands would be unreliable.\n\nD is incorrect: A long inline reply is hard to use repeatedly compared with a dedicated tool.",
      "sources": [
        "https://support.claude.com/en/articles/17153992-what-are-artifacts-and-how-do-i-use-them"
      ]
    },
    {
      "id": "associate-foundations-community-mix-3-10",
      "scenario": "",
      "domain": 1,
      "stem": "At Brightpath Lending an associate needs 40 loan-decline letters condensed into one-line internal notes. The first ten notes come back factually accurate but inconsistent in tone and sentence structure, even after the associate added three more sentences of instruction. What should the associate do next?",
      "options": [
        "Add explicit written rules covering tone, verb tense, and the order of sentences.",
        "Break the batch into groups of ten and submit each group as a separate request.",
        "Paste two finished notes written the way they want and ask for the rest to match.",
        "Ask Claude to review its own notes and rewrite the ones that differ from the others."
      ],
      "answer": 2,
      "explanation": "Principle: When output quality fails on form rather than facts, showing beats telling. A couple of examples of the finished article usually outperform another paragraph of instructions.\n\nA. More rules do tighten output, and naming tense specifically would fix one visible symptom. The associate has already tried this once without success: format consistency is hard to describe in prose and easy to demonstrate, so another round of rules is the slower path.\n\nB. Smaller batches genuinely help when quality degrades across a long output. Inconsistency appeared inside the first ten notes, so the batch size is not what is producing it.\n\nC. Correct. Two worked examples fix tone, length, and structure at once, in a form that prose instructions struggle to convey. The desired pattern becomes something Claude can copy rather than infer.\n\nD. Self-review can catch outliers and is a reasonable final pass. Without a stated standard, \"consistent with the others\" is ambiguous, and Claude may converge on the wrong house style.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-3-11",
      "scenario": "",
      "domain": 2,
      "stem": "Claude's summary of your spreadsheet says support tickets fell 18%, but its own table shows 2,400 last quarter and 2,150 this quarter. What should you do?",
      "options": [
        "Average the two and report a fall of about 14% as a reasonable middle estimate",
        "Ask Claude which of the two figures is correct, and use whichever one it confirms",
        "Keep the table and delete the percentage, on the view that a table is harder to get wrong than prose",
        "Go back to the spreadsheet, recompute the change yourself, and correct whichever part is wrong"
      ],
      "answer": 3,
      "explanation": "An output that disagrees with itself is a signal to return to the source: the table implies a fall of about 10%, so at least one part is wrong, and only the spreadsheet can say which. Asking Claude to pick is the model grading itself, and keeping the table assumes counts that have not been checked either.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-3-12",
      "scenario": "",
      "domain": 2,
      "stem": "A sales operations lead asks Claude to compare two vendors using only an attached comparison spreadsheet. Claude's answer includes a feature that appears in neither vendor's column. What is the most likely issue, and the best response?",
      "options": [
        "A reasonable inference from Claude's general knowledge of the two vendors, which can stay in the final comparison.",
        "A formatting problem in the spreadsheet that hid a column, so she should export and attach a new file.",
        "Unsupported content: Claude added a detail not in the source. Remove it and tell Claude to use only the spreadsheet.",
        "Evidence that the vendors left a key feature out of their responses, which she should raise with them."
      ],
      "answer": 2,
      "explanation": "C is right because a claim absent from the supplied source is unsupported and should be removed, with the instruction tightened.\n\nA fails because an invented feature in a vendor comparison can mislead a purchase.\n\nB fails because the spreadsheet is not the cause.\n\nD fails because it blames the vendors for something Claude added.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-3-13",
      "scenario": "",
      "domain": 3,
      "stem": "A consultant starts a four-month client engagement. Dozens of conversations will all need the same contract terms, stakeholder list, and style rules. Which approach to context is most dependable?",
      "options": [
        "Create a Project with the documents as knowledge and the style rules as its instructions",
        "Paste the contract terms and stakeholder list into the first message of each conversation",
        "Keep one conversation going for the full four months, so that nothing she has said is lost",
        "Rely on memory to pick up the terms, stakeholders, and rules as they come up in conversation"
      ],
      "answer": 0,
      "explanation": "Context that every conversation must have belongs in a Project, where documents and instructions are loaded on purpose each time. Memory helps with general context, but Claude decides much of what it saves, so it is not a dependable store for exact contract terms. One four-month conversation degrades as it grows, and pasting each time invites drift.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-3-14",
      "scenario": "",
      "domain": 4,
      "stem": "Graphic Design Institute's head of operations is planning a move to a new student information system next year and wants Claude to help build the project plan.\n\nWhich TWO uses of Claude are most appropriate?",
      "options": [
        "Producing a plan from a generic project template, then adding the institute's details later.",
        "Committing the institute to final go-live dates based on Claude's draft, so the vendor can begin scheduling work straight away.",
        "Generating a checklist of questions to ask the vendor and internal teams to uncover hidden dependencies.",
        "Drafting a phased plan with milestones, dependencies and risks based on the scope, dates and constraints she provides.",
        "Approving the project budget on finance's behalf once Claude has estimated the costs from the vendor's price list."
      ],
      "answer": [
        2,
        3
      ],
      "explanation": "Claude is a strong planning partner: it drafts structured plans from provided context and surfaces questions that reveal risks. Commitments and approvals remain with the accountable people.\n\nA is incorrect: A generic plan ignores the institute's own constraints, systems and calendar.\n\nB is incorrect: Plans need validation by the people doing the work; Claude's draft dates are a starting point, not commitments.\n\nE is incorrect: Budget approval is a human governance decision, not something to delegate to Claude.",
      "sources": [
        "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices"
      ]
    },
    {
      "id": "associate-foundations-community-mix-3-15",
      "scenario": "",
      "domain": 4,
      "stem": "Acme Logistics' customer operations team uses Claude daily. Usage reports show they hit limits early each week.\n\nWhich TWO changes are most likely to improve efficiency without reducing quality?",
      "options": [
        "Use research for every question, so that answers are complete first time and fewer follow-up messages are needed.",
        "Continue in one long-running chat, so that Claude keeps the team's full context and nobody has to re-explain anything.",
        "Use a lighter model for routine formatting and rewriting tasks.",
        "Combine related questions into one well-specified message instead of many quick follow-ups.",
        "Attach every team file to every chat."
      ],
      "answer": [
        2,
        3
      ],
      "explanation": "Efficiency comes from fewer, clearer requests, the right model for the task and avoiding unnecessary heavy features or attachments.\n\nA is incorrect: Research uses more of the allowance and is unnecessary for routine questions.\n\nB is incorrect: Very long conversations consume more usage as the history grows.\n\nE is incorrect: Large unnecessary attachments add usage without improving answers.",
      "sources": [
        "https://support.claude.com/en/articles/9797557-usage-limit-best-practices"
      ]
    },
    {
      "id": "associate-foundations-community-mix-3-16",
      "scenario": "",
      "domain": 4,
      "stem": "Graphic Design Institute's communications officer asks Claude to draft each of 12 programme brochures from scratch, explaining the format every time.\n\nWhich workflow change best improves efficiency?",
      "options": [
        "Write the brochures manually and use Claude only for spelling.",
        "Draft each brochure in a new chat with a different layout each time, then choose the layout that works best for the set.",
        "Ask Claude to write all 12 brochures in one very long reply without a template.",
        "Store one approved template and example in a Project with instructions, then draft each brochure from its own facts."
      ],
      "answer": 3,
      "explanation": "Templates and examples stored in a Project remove repeated set-up and improve consistency, letting each request focus on the specific content.\n\nA is incorrect: This forgoes most of the time savings.\n\nB is incorrect: Varying the format for each brochure creates inconsistency across the set.\n\nC is incorrect: One huge reply without a template risks inconsistent quality and is hard to review.",
      "sources": [
        "https://support.claude.com/en/articles/9519177-how-can-i-create-and-manage-projects"
      ]
    },
    {
      "id": "associate-foundations-community-mix-3-17",
      "scenario": "",
      "domain": 1,
      "stem": "A program officer is writing a 12-page annual grant report with Claude over a week, one section a day. On day four, the draft contradicts a decision about reporting periods that she made on day one. Which two practices would best keep the stages consistent? (Choose two.)",
      "options": [
        "Keep the approved outline and a short decision log in a Project so that every section is drafted with them.",
        "Paste the full text of every earlier chat into each new chat so that Claude sees everything that was said.",
        "Ask Claude to write the executive summary first, so that later sections can be fitted to its wording.",
        "Check each finished section against the outline and the funder's requirements before starting the next one.",
        "Hold all review until the full report is drafted, so that she can read it once from start to finish."
      ],
      "answer": [
        0,
        3
      ],
      "explanation": "A is right because a Project carries the agreed outline and decisions into every stage instead of relying on her to repeat them.\n\nD is right because a validation checkpoint between sections catches drift while it is still cheap to fix.\n\nB fails because pasting whole transcripts carries superseded ideas along with the decisions and makes contradictions more likely.\n\nC fails because a summary written before the sections exist fixes the conclusions in advance.\n\nE fails because waiting until the end lets one early contradiction spread through several sections.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-3-18",
      "scenario": "",
      "domain": 5,
      "stem": "In a team Project, where should each of these go: (1) 'Always write in British English and use our headline format'; (2) the 40-page brand guidelines PDF; (3) the team's seven-step procedure for turning a brief into a campaign one-pager in the standard template; (4) the brief for this week's campaign?",
      "options": [
        "(1) Project instructions, (2) a Skill, (3) Project instructions, (4) Project knowledge",
        "(1) Project instructions, (2) Project knowledge, (3) a Skill, (4) the chat prompt",
        "(1) Project knowledge, (2) Project instructions, (3) the chat prompt, (4) a Skill",
        "(1) The chat prompt, (2) the chat prompt, (3) Project knowledge, (4) Project instructions"
      ],
      "answer": 1,
      "explanation": "Standing rules go in instructions, reference documents in knowledge, a repeatable procedure with a template in a Skill, and details for one task in the chat (B). C swaps rules and documents, retypes the procedure every time and makes a one-week brief permanent. D retypes standing rules in every chat and stores a temporary brief as a permanent rule. A packages a reference PDF as a procedure and stores the temporary brief permanently.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-3-19",
      "scenario": "",
      "domain": 6,
      "stem": "Fabrikam Retail is writing its first AI usage policy for Claude across business teams.\n\nWhich THREE elements should the policy include?",
      "options": [
        "Which tools and plans are approved for work use.",
        "A rule that the most capable available model is used for every task, so quality does not depend on individual choices.",
        "Human review requirements for AI-assisted output, by risk level.",
        "A requirement that staff do not mention AI use to customers, to protect the company's brand.",
        "Data classifications that may or may not be used with Claude, with examples."
      ],
      "answer": [
        0,
        2,
        4
      ],
      "explanation": "Effective AI policies cover approved tools, data handling rules and review requirements scaled to risk, along with clear ownership and an exception process.\n\nB is incorrect: Model choice is a task-level decision, not a governance requirement.\n\nD is incorrect: Concealment conflicts with transparency expectations and some disclosure obligations.",
      "sources": [
        "https://www.anthropic.com/legal/aup"
      ]
    },
    {
      "id": "associate-foundations-community-mix-3-20",
      "scenario": "",
      "domain": 5,
      "stem": "A marketing Project's instructions say both 'Always keep every answer under 100 words' and 'Always include a full step-by-step explanation of the reasoning'. Teammates report that some answers are terse and others run long, with no pattern. What is the best correction?",
      "options": [
        "Add a third instruction asking Claude to balance brevity and explanation consistently, and keep both existing rules in the instructions unchanged.",
        "Remove the 100-word limit from the instructions, and keep the explanation rule as the single standing guidance on how long replies should be.",
        "Move the 100-word limit into Project knowledge, and keep the explanation rule in the instructions so each rule is stored in a separate place.",
        "Replace both rules with one instruction that makes brief replies the default, and asks for a worked explanation only when the user requests reasoning."
      ],
      "answer": 3,
      "explanation": "A. Incorrect: the two contradictory standing rules stay in place, and a general request to balance them does not say which one wins for a given request. Claude keeps guessing, so answers stay uneven.\n\nB. Incorrect: this discards the brevity requirement the team wrote instead of reconciling it with the explanation rule. Answers would become uniformly long rather than short or detailed according to the type of request.\n\nC. Incorrect: Project knowledge holds reference material, not standing behavior rules, and both rules would still apply to the same requests. Changing where a rule is stored does not tell Claude which one takes precedence.\n\nD. Correct: with two unconditional rules that cannot both be met, Claude has to guess which one to follow, which produces the uneven answers. One rule that states when each behavior applies removes the contradiction and keeps both goals.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-3-21",
      "scenario": "",
      "domain": 6,
      "stem": "An audit finds that employees use Claude for many different tasks, but the AI policy says nothing about using it with supplier contracts, and teams have given conflicting guidance. What is the best corrective action?",
      "options": [
        "Treat it as a training gap and run a refresher on the existing AI policy for every team that uses Claude.",
        "Treat it as a policy gap: define and publish a clear rule for supplier contracts, then communicate it.",
        "Ban the use of Claude with any contracts until each team agrees its own approach to supplier contracts.",
        "Send a reminder asking staff to use their judgment and be careful with supplier contracts in the meantime."
      ],
      "answer": 1,
      "explanation": "B is right because there is no rule to follow, so the gap is in the policy and needs a clear, communicated rule.\n\nA fails because there is no existing rule on supplier contracts to train on.\n\nC fails because a blanket ban with team-by-team approaches keeps the inconsistency.\n\nD fails because a reminder does not tell people what to do.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-3-22",
      "scenario": "",
      "domain": 2,
      "stem": "A policy analyst uses Claude to draft a plain-language explanation of a new data-privacy regulation for staff. Claude's draft is clear, but it interprets one ambiguous clause in a way that, if wrong, would cause staff to share data they should not. How should she classify that part of the draft?",
      "options": [
        "Ready to use, because the interpretation is plausible, clearly written and consistent with the rest of the plain-language draft.",
        "Ready to use once Claude adds a confidence level next to that clause so staff know how certain it is.",
        "Needs revision: asking Claude to reword the sentence more carefully will resolve the ambiguity in the clause.",
        "Needs human correction: the legal interpretation should be confirmed by the legal or compliance team before staff rely on it."
      ],
      "answer": 3,
      "explanation": "D is right because an ambiguous regulatory interpretation with real consequences needs expert judgment, not another prompt.\n\nA fails because plausible text is not correct text.\n\nC fails because rewording cannot resolve what the clause legally means.\n\nB fails because a confidence statement from Claude is not expert validation.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-3-23",
      "scenario": "",
      "domain": 1,
      "stem": "Priya, an operations coordinator at Acme Logistics, types \"Write something about the new warehouse shift rota\" into Claude. The draft is generic, too long and aimed at no one in particular. She needs a 150-word notice for forklift drivers explaining that night shifts move from 22:00 to 21:00 starting 3 March.\n\nWhich revised prompt is most likely to produce a usable notice on the first attempt?",
      "options": [
        "\"Write a polished, professional notice about the changes to the warehouse shift rota. Make it excellent, engaging and clear so that everybody understands it.\"",
        "\"Write about the rota. If it is wrong I will ask again.\"",
        "\"Write a 150-word notice for forklift drivers: night shift starts 21:00 instead of 22:00 from 3 March. Friendly, direct tone; end with the shift supervisor as the contact.\"",
        "\"You are the world's best internal communications expert with 20 years of logistics experience. Write about the new shift rota.\""
      ],
      "answer": 2,
      "explanation": "Effective prompts state the audience, the purpose, the key facts, the length and the tone. Treat Claude like a capable new colleague who has no background: everything it needs to get the task right should be in the request. Adjectives such as \"excellent\" or an inflated role do not substitute for concrete requirements.\n\nA is incorrect: Adding praise words does not supply the missing facts, audience, length or tone, so Claude still has to guess.\n\nB is incorrect: Planning to retry instead of stating requirements wastes turns; the gaps are predictable and can be closed up front.\n\nD is incorrect: A grand role without the actual details (who, what changed, when, how long) leaves the same gaps as the original prompt.",
      "sources": [
        "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices"
      ]
    },
    {
      "id": "associate-foundations-community-mix-3-24",
      "scenario": "",
      "domain": 2,
      "stem": "A project manager asks Claude to summarize a 30-page vendor proposal that she has attached. The summary is fluent and well organized. She skims the proposal's table of contents and sees a 'Termination and Liability' section, but the summary never mentions it. How should she classify the output?",
      "options": [
        "Ready to use, because the summary is clear, well organized and already covers most of the proposal's major commercial sections.",
        "Needs revision: it omits a section of the source, so she should have Claude cover it and then check the result against the proposal.",
        "Ready to use once Claude confirms in the chat that the summary covers every section of the proposal.",
        "Needs human correction only, because contract terms such as termination and liability are beyond what Claude can reliably summarize."
      ],
      "answer": 1,
      "explanation": "B is right because the gap is an omission against the source that Claude can fix with direction, followed by a check.\n\nA fails because fluency does not make a summary complete.\n\nD fails because the problem is fixable by Claude, so the human-correction category is excessive.\n\nC fails because Claude's own statement of completeness is not an independent check.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-3-25",
      "scenario": "",
      "domain": 4,
      "stem": "Relecloud's customer-success manager wants a better onboarding email sequence for new business customers. She has the current five emails and open-rate data.\n\nHow can Claude best support the redesign?",
      "options": [
        "Share the current emails and data, ask for diagnosed weak points and two alternative sequences, then test with a small group.",
        "Replace the whole sequence for new customers with Claude's first redesign, so results are measurable as quickly as possible.",
        "Ask Claude to predict the open rate each new email will achieve, so she can pick the strongest sequence before sending anything.",
        "Ask Claude to write a brand-new sequence without seeing the current one."
      ],
      "answer": 0,
      "explanation": "Solution design with Claude works well as an iterative loop: give it the current state and evidence, ask for options with reasoning, and test before scaling.\n\nB is incorrect: Rolling out an untested redesign to everyone removes the chance to learn and adjust.\n\nC is incorrect: Claude cannot reliably predict precise future metrics; testing is needed.\n\nD is incorrect: Without the current emails and data, Claude cannot build on what is working or fix what is not.",
      "sources": [
        "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices"
      ]
    },
    {
      "id": "associate-foundations-community-mix-3-26",
      "scenario": "",
      "domain": 3,
      "stem": "A marketing lead's draft social posts keep including last year's product names that have since been renamed. A colleague suggests moving to the most advanced model. What is the best response?",
      "options": [
        "Rerun the same prompt several times and keep the drafts that happen to use the new names.",
        "Ask Claude to remember the new names for next time, without giving it the naming guide.",
        "Supply the current product names and naming guide as context, since the cause is missing information, not capability.",
        "Agree, since the most advanced models are trained on more recent information and will know the renamed products."
      ],
      "answer": 2,
      "explanation": "C is right because a model cannot know private or recent naming it was not given.\n\nD fails because a bigger model does not add information it never received.\n\nB fails because it relies on memory without supplying and checking the facts.\n\nA fails because repetition does not add the missing information.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-3-27",
      "scenario": "",
      "domain": 5,
      "stem": "A Project's outputs have become worse. The owner decides to rewrite instructions, replace all knowledge, clear memory, reconfigure the Skill and change the model at the same time. What is wrong with this approach?",
      "options": [
        "It changes every layer at once, so the cause remains unknown; she should check each layer for what changed and fix the responsible one.",
        "Nothing is wrong: a full rebuild is the fastest way to restore quality, and the old configuration can be archived first.",
        "It is incomplete: she should also move the work into a new Project so that no hidden settings carry over from the old one.",
        "Only the model change is a problem, since it adds a new variable; the other four changes are routine maintenance."
      ],
      "answer": 0,
      "explanation": "A is right because diagnosing layer by layer identifies the cause, fixes it and preserves what works.\n\nB fails because blanket changes may break working components and leave the cause unknown.\n\nC fails because it adds yet another change instead of diagnosing.\n\nD fails because every one of the simultaneous changes hides which layer was responsible.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-3-28",
      "scenario": "",
      "domain": 4,
      "stem": "A strategy analyst has finished the research and code-executed analysis stages of a supplier-consolidation plan. Claude's synthesized plan recommends cutting from nine suppliers to three and cites 'industry evidence that consolidation lowers unit costs by 12%'. That figure did not appear in any source or result she reviewed. What should she do before circulating the plan?",
      "options": [
        "Ask Claude to map each recommendation to the finding and source it rests on, then verify or remove the unsupported 12% claim.",
        "Keep the claim but soften it to 'roughly 10%', since a more conservative figure is less likely to be challenged by the steering group.",
        "Rerun the whole research stage with a broader brief, so that the synthesis has more sources to draw its figures from.",
        "Ask Claude whether the 12% figure is accurate, and keep it if Claude confirms it and names an industry source for it."
      ],
      "answer": 0,
      "explanation": "A is right because the synthesis should rest on findings checked in earlier stages; a figure that appears only at synthesis is unsupported until it is traced and verified, or removed.\n\nB fails because rounding down does not make an unsupported number supported.\n\nC fails because more research does not show where this particular figure came from.\n\nD fails because Claude confirming its own claim is not independent, and a named source would still need checking.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-3-29",
      "scenario": "",
      "domain": 3,
      "stem": "A user wants to reduce how quickly a working session eats into her allowance, without giving up the quality she needs on the two genuinely hard questions in it. The session also contains a dozen small formatting and tidying requests. Which two adjustments target the consumption directly? Select TWO.",
      "options": [
        "Rename the chat to reflect the session's purpose so the work is easier to find afterwards.",
        "Ask the two hard questions first, so the session's most demanding work happens while fresh.",
        "Turn on research for the whole session so every answer is grounded in gathered sources.",
        "Use a lighter tier for the dozen small formatting and tidying requests in the session.",
        "Reserve the extended reasoning option for the two hard questions rather than leaving it on."
      ],
      "answer": [
        3,
        4
      ],
      "explanation": "Consumption is driven by which tier is running and which features are engaged, among other factors. Dropping the tier for a dozen trivial requests and switching the extended reasoning option on only where reasoning is the bottleneck both reduce the work being done on questions that never needed it.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-3-30",
      "scenario": "",
      "domain": 3,
      "stem": "Tailspin Travel's product team wants to tag 2,000 short app-store reviews by theme (pricing, bugs, usability) each week. Tags must be consistent, and the work is simple and repetitive.\n\nWhich model family is the most natural starting point?",
      "options": [
        "Whichever model was released most recently, regardless of the task.",
        "No model; tagging cannot be done by language models.",
        "Opus, because consistency of tags matters, and the most capable model should be used whenever consistency is a requirement.",
        "Haiku, because the task is simple, high-volume and speed-sensitive; check a sample for accuracy."
      ],
      "answer": 3,
      "explanation": "Simple, repetitive tasks such as classification often run well on the fastest family. Start there, check quality on a sample, and move up only if accuracy falls short.\n\nA is incorrect: Release date does not determine the best fit for a specific workload.\n\nB is incorrect: Classification and tagging are well-suited tasks for language models.\n\nC is incorrect: Using the most capable model for simple classification spends more capacity than the task needs.",
      "sources": [
        "https://platform.claude.com/docs/en/about-claude/models/overview",
        "https://platform.claude.com/docs/en/about-claude/models/choosing-a-model"
      ]
    },
    {
      "id": "associate-foundations-community-mix-3-31",
      "scenario": "",
      "domain": 4,
      "stem": "Coho Winery's logistics coordinator wants to reduce the time it takes to process distributor orders. She can describe each step of the current process in detail.\n\nHow can Claude help most effectively at the start?",
      "options": [
        "Ask Claude to guarantee a 50% time reduction.",
        "Ask Claude to recommend new logistics software straight away, since a better tool is the fastest way to cut processing time.",
        "Ask Claude to map the steps, find hand-offs, delays and duplication, and suggest options to test, stating assumptions.",
        "Ask Claude to design a completely new order process from best practice, without describing the current one, to avoid bias."
      ],
      "answer": 2,
      "explanation": "Process optimisation starts with an accurate picture of the current state. Claude can map steps, highlight likely bottlenecks and propose experiments, as long as assumptions are explicit and results are tested in practice.\n\nA is incorrect: Claude cannot guarantee outcomes for a process it has only seen described; results need testing.\n\nB is incorrect: Choosing tools comes after understanding where the bottlenecks are.\n\nD is incorrect: Without the current process, Claude cannot identify where time is actually lost.",
      "sources": [
        "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices"
      ]
    },
    {
      "id": "associate-foundations-community-mix-3-32",
      "scenario": "",
      "domain": 2,
      "stem": "Coho Winery's tasting-room team has used a Claude-drafted visitor FAQ for a month. Staff note that three questions are often asked but missing, and two answers are often misunderstood.\n\nWhich TWO adjustments are most appropriate?",
      "options": [
        "Ask Claude to add 50 more likely questions, so that the FAQ anticipates everything visitors could possibly ask.",
        "Remove the FAQ and return to relying on staff knowledge, since the gaps show the document cannot keep up with visitors' questions.",
        "Rewrite the two misunderstood answers with Claude, testing the new wording with a few staff before publishing.",
        "Keep the misunderstood answers because they are technically accurate.",
        "Ask Claude to draft answers for the three missing questions, using source material staff provide."
      ],
      "answer": [
        2,
        4
      ],
      "explanation": "Use real-world feedback to make targeted changes: fill observed gaps with grounded content and fix confusing answers, then test the changes.\n\nA is incorrect: Adding unrequested questions makes the FAQ harder to use.\n\nB is incorrect: The FAQ has value; targeted fixes are better than removal.\n\nD is incorrect: If readers misunderstand, the answer fails its purpose.",
      "sources": [
        "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices"
      ]
    },
    {
      "id": "associate-foundations-community-mix-3-33",
      "scenario": "",
      "domain": 1,
      "stem": "A team lead at Litware Publishing is learning to use Claude for larger assignments and asks why colleagues recommend splitting big tasks into smaller prompts.\n\nWhich statement best describes the main benefit?",
      "options": [
        "Splitting tasks means each part is simple enough that the combined result no longer needs any human review.",
        "Smaller prompts are needed because any prompt over a page long will exceed the context window and be cut off.",
        "Claude tends to follow just the first instruction in a long prompt, so later requests in the same message are often ignored.",
        "Each focused step is easier for Claude to do well and easier for a person to check before the next one builds on it."
      ],
      "answer": 3,
      "explanation": "Decomposition improves quality by giving each sub-task full attention and makes errors visible at intermediate checkpoints. It is a quality and control technique, not a workaround for a hard rule about single instructions.\n\nA is incorrect: Decomposition creates natural review points; it does not remove the need for human judgement.\n\nB is incorrect: A one-page prompt is far below current context windows; quality and checkability, not hard limits, are the usual reasons to decompose.\n\nC is incorrect: Claude can follow several instructions in one prompt; decomposition helps when sub-tasks are distinct and depend on each other.",
      "sources": [
        "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices"
      ]
    },
    {
      "id": "associate-foundations-community-mix-3-34",
      "scenario": "",
      "domain": 3,
      "stem": "A user believes that choosing Claude Opus and turning on extended thinking guarantees a correct answer. What does extended thinking actually do?",
      "options": [
        "It lets Claude reason before it replies, which can improve results on hard problems, takes more time and usage, and does not ensure accuracy.",
        "It lets Claude search the web before it replies, which improves how current its facts are, takes more time and usage, and still needs checking.",
        "It lets Claude hand a hard question to a larger model, which can improve results on it, takes more time and usage, and does not ensure accuracy.",
        "It enlarges the context window Claude works with, which helps on long conversations, takes more time and usage, and still needs checking."
      ],
      "answer": 0,
      "explanation": "A. Correct: extended thinking gives Claude a reasoning phase before its reply. That can help on hard problems, but it costs extra time and usage and does not make the answer reliably right, so the output still has to be checked.\n\nB. Web search is a separate capability that has to be enabled on its own. Extended thinking changes how Claude reasons before answering and does not fetch live sources, so it does nothing for how current the facts are.\n\nC. Extended thinking runs inside the model the user already picked. It does not pass a question to a larger model, so choosing Opus and enabling it still yields that one model, reasoning for longer.\n\nD. The context window is a fixed property of the model and conversation. Extended thinking does not enlarge it. It gives Claude a reasoning phase before it replies, so long conversations gain nothing from it.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-3-35",
      "scenario": "",
      "domain": 2,
      "stem": "A sales director wants a one-page interactive pricing calculator that her team can adjust during calls and share with clients, refining it over several sessions. Which output form is the best fit?",
      "options": [
        "An Artifact built from the pricing rules.",
        "A long email draft that explains each price rule.",
        "An inline chat reply containing a pricing table.",
        "A plain text list of the formulas she can copy."
      ],
      "answer": 0,
      "explanation": "A is right because an Artifact suits standalone, interactive content that is iterated and shared.\n\nC fails because a chat table is static.\n\nB fails because an email is not an interactive tool.\n\nD fails because formulas alone cannot be used live.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-3-36",
      "scenario": "",
      "domain": 6,
      "stem": "Lena, a team manager at Lucerne Clinics, wants Claude to help rewrite a sick-leave summary that contains staff names and medical diagnoses. Her organisation has an approved Claude Enterprise workspace and a policy on health data.\n\nWhat should she do first?",
      "options": [
        "Check the policy on health data; if allowed, use only the approved workspace, otherwise remove identifying details first.",
        "Paste it anywhere, because Claude does not store anything.",
        "Ask Claude whether it is permitted to process health data, and follow its answer, since it knows its own data handling.",
        "Paste it into her personal free account, which is quicker, and delete the chat afterwards so nothing is kept."
      ],
      "answer": 0,
      "explanation": "Health information is highly sensitive. Follow organisational policy, use the approved environment, and minimise or de-identify data where possible.\n\nB is incorrect: Data handling depends on the account, settings and policies; it is not safe to assume nothing is retained.\n\nC is incorrect: Claude cannot know her organisation's policies; the policy owner decides.\n\nD is incorrect: Personal accounts may not have the organisation's contractual and administrative protections for sensitive data.",
      "sources": [
        "https://www.anthropic.com/legal/privacy",
        "https://www.anthropic.com/legal/commercial-terms"
      ]
    },
    {
      "id": "associate-foundations-community-mix-3-37",
      "scenario": "",
      "domain": 4,
      "stem": "An associate is using Claude to turn a vague stakeholder request into a workable use case. Which two moves make the resulting requirements most reliable?\n\nChoose\n\n2",
      "options": [
        "Ask Claude to select the single best use case so the team can avoid a long debate.",
        "Give Claude real examples of the current inputs and outputs so it can name concrete gaps.",
        "Ask Claude to estimate the dollar savings of the project and put that figure in the brief.",
        "Have Claude write the requirements in technical language so engineering can build from them directly.",
        "Have Claude list its assumptions and open questions, then check those with the stakeholder."
      ],
      "answer": [
        1,
        4
      ],
      "explanation": "Principle: Claude is strongest at requirements work when it is fed real material and made to expose its own uncertainty. Confirmation with the stakeholder, not fluency of output, is what makes requirements dependable.\n\nA. Produces a fast decision and a clear recommendation, but selection is the stakeholder's call, and a single option hides the tradeoffs the requirements were supposed to expose.\n\nB. Correct. Real artifacts ground the analysis in what the work actually looks like, so the gaps Claude names are the team's gaps rather than generic ones.\n\nC. Gives executives a number they often want, but a savings figure invented without measured baselines becomes a commitment the associate cannot support later.\n\nD. Helps a future handoff, but translating a vague request straight into build-ready specification skips the confirmation step and locks in unverified assumptions.\n\nE. Correct. Making assumptions explicit turns them into questions a human can confirm or correct, which is the cheapest place to catch a misread requirement.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-3-38",
      "scenario": "",
      "domain": 1,
      "stem": "Your prompt 'Write an email about the new expense tool' produced something generic. Which TWO additions would improve it most? (Select TWO)",
      "options": [
        "A switch to the most capable model at the highest effort level",
        "A request for ten versions so that you can pick the best one of them",
        "The tool's key facts, pasted in: launch date, how to get access, where to get help",
        "An instruction to 'make it amazing' and to be as creative and engaging as it can",
        "Who the email is for and what it should get them to do"
      ],
      "answer": [
        2,
        4
      ],
      "explanation": "Generic output comes from missing context, and the audience and goal (E) and the source material (C) are two of the five parts of a complete business prompt. Enthusiasm (D) adds no information. More versions (B) of an underspecified email are more generic emails. A stronger model (A) still can't know facts you didn't give it.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-3-39",
      "scenario": "",
      "domain": 1,
      "stem": "Claude's first draft of a customer apology is too long and too formal. Which follow-up works best?",
      "options": [
        "'Please improve this draft and make it much better than the first one you wrote.'",
        "Start a new chat and paste in the same prompt you used the first time",
        "Regenerate the response and pick whichever of the versions reads better",
        "'Cut this to about 120 words, warmer and more direct; keep the refund details and open with the apology.'"
      ],
      "answer": 3,
      "explanation": "Specific feedback gives Claude concrete changes to make (D). A gives it nothing to act on, and C and B roll the dice again on an unchanged request.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-3-40",
      "scenario": "",
      "domain": 2,
      "stem": "Readers of Fabrikam Retail's internal newsletter, drafted with Claude, say the articles are too formal. The editor wants to adjust.\n\nWhat is the best next step?",
      "options": [
        "Keep the formal style, because it is safer for company-wide communication and readers will adjust to it over time.",
        "Ask readers to get used to the formal style.",
        "Update the instructions with the new tone guidance and examples, then check the next issue against reader feedback.",
        "Stop using Claude for the newsletter, since a tone problem shows it cannot match the company's culture."
      ],
      "answer": 2,
      "explanation": "Feedback should change the configuration that produces the output. Updating instructions with examples and checking the effect closes the loop.\n\nA is incorrect: The goal is a newsletter people read; feedback indicates a gap.\n\nB is incorrect: This places the burden on readers rather than fixing the output.\n\nD is incorrect: The tone is adjustable; abandoning the tool is unnecessary.",
      "sources": [
        "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices"
      ]
    },
    {
      "id": "associate-foundations-community-mix-3-41",
      "scenario": "",
      "domain": 6,
      "stem": "An HR analyst has prepared an engagement-survey export for code-executed analysis: names are removed and each respondent has a random code. The file still includes department, job grade and age band, and two departments have only three employees each. Policy requires that no individual can be re-identified from data shared with AI tools. What should she do before uploading?",
      "options": [
        "Upload it as it is, since names are removed and the random codes cannot be traced back to any employee.",
        "Upload it to an HR-only Project and tell Claude not to report results for the two small departments.",
        "Merge the small departments into larger groups and widen the age bands, so no combination of fields points to one person.",
        "Delete the department, job grade and age band columns entirely, even though the analysis is meant to compare departments."
      ],
      "answer": 2,
      "explanation": "C is right because removing names is not enough when a combination of fields can single someone out: in a three-person department, grade and age band can identify a respondent, so small groups are generalized before sharing while the comparison stays possible.\n\nA fails because the remaining fields can re-identify people even without names.\n\nB fails because the identifiable records are still uploaded; an instruction only limits what is reported.\n\nD fails because it protects the data by destroying the analysis the work needs, when generalizing would meet the policy.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-3-42",
      "scenario": "",
      "domain": 5,
      "stem": "A team keeps a shared policy handbook in Google Drive that is updated frequently. They want Claude's answers to reflect the current text. Which choice is best?",
      "options": [
        "Upload a copy to the Project and ask Claude to flag any sections of it that look out of date.",
        "Upload a fresh copy to the Project once a quarter, after the handbook's scheduled review.",
        "Paste the handbook into the Project instructions so Claude treats it as standing rules.",
        "Connect Google Drive so Claude can reach the current handbook, within the user's own access."
      ],
      "answer": 3,
      "explanation": "D is right because a connector reads the current file within the user's own access.\n\nA fails because Claude cannot tell from a snapshot which sections have since changed.\n\nB fails because a handbook updated frequently will be stale between quarterly uploads.\n\nC fails because instructions are for behavior and a pasted copy would also go stale.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-3-43",
      "scenario": "",
      "domain": 5,
      "stem": "Lucerne Clinics' HR team is writing instructions for a Project that answers staff questions about leave policies using uploaded policy documents.\n\nWhich THREE instructions are most appropriate?",
      "options": [
        "Use plain language and keep answers under 150 words unless the person asks for more detail.",
        "If the documents are unclear, choose the interpretation most favourable to the employee.",
        "Avoid mentioning that answers come from documents, so they sound more authoritative.",
        "If the documents do not cover a question, say so and direct the person to the HR inbox.",
        "Answer only from the uploaded policy documents and name the policy and section used."
      ],
      "answer": [
        0,
        3,
        4
      ],
      "explanation": "Effective instructions define the source of truth, the behaviour when the source is silent, and the expected format. Escalating uncertain cases and citing sources keeps answers verifiable.\n\nB is incorrect: Resolving ambiguity on Claude's own judgement can produce inconsistent, unauthorised answers; unclear cases should be escalated.\n\nC is incorrect: Hiding sources makes answers harder to verify and undermines trust.",
      "sources": [
        "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices",
        "https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations"
      ]
    },
    {
      "id": "associate-foundations-community-mix-3-44",
      "scenario": "",
      "domain": 1,
      "stem": "A marketing coordinator asks Claude in one request to produce a full 30-page customer onboarding course: audience analysis, learning objectives, module outlines, lesson scripts, quizzes and a launch plan. The output is long but shallow and does not fit the product. What is the best way to proceed?",
      "options": [
        "Accept the draft as a base and have product colleagues correct the mismatches afterward, since the structure is already in place.",
        "Stage it: agree audience and objectives, approve an outline, then draft one module at a time, reviewing each before moving on.",
        "Switch to a more capable model and resend the full request, since a stronger model handles long multi-part outputs in more depth.",
        "Resend the same request with a note asking for much more detail and depth in every module, quiz and lesson script."
      ],
      "answer": 1,
      "explanation": "B is right because a multi-part deliverable benefits from staged prompts with a checkpoint between steps, so errors are caught while cheap to fix.\n\nD fails because repeating the same overloaded request reproduces the same problem.\n\nC fails because the cause is the structure of the request, not model capability.\n\nA fails because it pushes the whole rework onto colleagues instead of validating early.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-3-45",
      "scenario": "",
      "domain": 6,
      "stem": "A project coordinator is about to paste a client's confidential contract into a chat to get a summary. The organization's policy classifies client contracts as confidential and requires approval to share them with AI tools. What should she do first?",
      "options": [
        "Paste only the clauses she needs summarized, since a partial extract is not the whole confidential contract.",
        "Use an incognito chat and delete it afterward, so the contract is not kept in her history or memory.",
        "Paste it in, since summarizing is a low-risk task and the client will never see the chat itself.",
        "Check the policy and obtain the required approval, or redact the sensitive parts, before sharing anything."
      ],
      "answer": 3,
      "explanation": "D is right because the classification and policy determine what may be shared, so approval or redaction comes before sharing.\n\nA fails because extracted clauses from a confidential contract are still confidential.\n\nB fails because incognito and deletion do not undo a disclosure that policy did not allow.\n\nC fails because a low-risk task does not override the approval the policy requires.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-3-46",
      "scenario": "",
      "domain": 4,
      "stem": "A finance team is redesigning its month-end process. Which step is the best candidate to remain human-retained?",
      "options": [
        "Approving the final journal entry adjustments that are posted to the ledger and cannot be easily reversed.",
        "Summarizing last month's variance commentary into a short briefing that the controller reads before the close meeting.",
        "Drafting reminder emails to department heads about submission deadlines that the controller has already set.",
        "Formatting the draft close schedule into the standard template that the team has used for the past two years."
      ],
      "answer": 0,
      "explanation": "A is right because irreversible, high-stakes steps with named accountability stay with people. B, D and C are low-stakes language or formatting steps that Claude can handle with human review, so they fail as candidates for human retention.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-3-47",
      "scenario": "",
      "domain": 2,
      "stem": "A finance manager asks Claude to write a section for the board pack describing a regulatory filing deadline. Claude states a specific date and cites a rule number. Which two actions best verify this? (Choose two.)",
      "options": [
        "Ask the compliance or legal contact to confirm the deadline before the pack is circulated.",
        "Keep the date as written, because it is specific, includes a rule number and is stated confidently.",
        "Ask Claude to cite the rule number again and check that it repeats the same one.",
        "Ask Claude to mark the date as 'verified' in the text so that board members know it was checked.",
        "Look up the rule number and the deadline on the regulator's own website."
      ],
      "answer": [
        0,
        4
      ],
      "explanation": "E is right because the regulator's site is an authoritative independent source.\n\nA is right because a responsible expert confirms a deadline with legal consequences.\n\nC fails because repetition is consistency, not truth.\n\nD fails because a label does not verify anything.\n\nB fails because confident specifics are the pattern in which invented details appear.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-3-48",
      "scenario": "",
      "domain": 4,
      "stem": "Bellows College designed a Claude-assisted process in which advisers draft course-recommendation emails for students. After a month, advisers say they spend as long fixing drafts as they used to spend writing.\n\nWhat is the best first step in redesigning the process?",
      "options": [
        "Sample drafts with advisers' edits, ask Claude to categorise the corrections, and fix the commonest causes.",
        "Ask advisers to send drafts with fewer edits, since small imperfections matter less than the time saved.",
        "Stop the process, since a month of extra editing shows that Claude is not suited to drafting advice for students.",
        "Switch to the most capable model straight away, since drafting quality is mainly determined by model size."
      ],
      "answer": 0,
      "explanation": "When a design underperforms, study the evidence. Categorising human corrections reveals whether the problem lies in missing context, unclear instructions or the wrong task split, and points to targeted fixes.\n\nB is incorrect: Sending uncorrected drafts would expose students to errors.\n\nC is incorrect: The evidence points to fixable causes; analysing the edits shows what to change.\n\nD is incorrect: Changing the model without understanding the corrections may not address the real cause.",
      "sources": [
        "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices"
      ]
    },
    {
      "id": "associate-foundations-community-mix-3-49",
      "scenario": "",
      "domain": 5,
      "stem": "Claude summarised a Google Slides deck from Drive for Wei at Southridge Video, but missed all the numbers shown in the embedded chart images.\n\nWhat explains this, and what should Wei do?",
      "options": [
        "The deck is too long; split it into one-slide files.",
        "The Drive connector extracts text only, so embedded images are skipped; provide the figures as text or upload the charts.",
        "Slides files are read in part through the Drive connector, so Wei should export the deck to Word first.",
        "Claude declines to report numbers from presentations, to avoid misquoting financial data, so the figures must be typed in."
      ],
      "answer": 1,
      "explanation": "As of 2026-10-24, the Drive connector reads text from supported files and does not process images embedded in documents. Knowing this helps users spot gaps and supply missing visual data another way.\n\nA is incorrect: Length is not the cause; images would still be skipped in shorter files.\n\nC is incorrect: Slides text is read; only the embedded images are skipped.\n\nD is incorrect: There is no such refusal; the issue is how content is extracted from Drive files.",
      "sources": [
        "https://support.claude.com/en/articles/10166901-use-google-workspace-connectors"
      ]
    },
    {
      "id": "associate-foundations-community-mix-3-50",
      "scenario": "",
      "domain": 3,
      "stem": "A communications officer writes a weekly stakeholder digest. Each time she opens a fresh chat and pastes in the same style guide, org chart and terminology list before asking for a draft. The pasting now takes longer than reviewing the draft itself. Which part of the product removes that repetition?",
      "options": [
        "Create a Project, add the three reference files to its knowledge, and start each week's digest as a chat inside it.",
        "Turn on research mode for every digest so Claude gathers the style guide and terminology list itself before drafting.",
        "Ask Claude to produce each week's digest as an artifact so the reference material stays attached to that artifact.",
        "Keep one long-running chat open and scroll back each week to the earlier messages that contain the reference files."
      ],
      "answer": 0,
      "explanation": "A Project holds knowledge that every chat started inside it can draw on, so the reference files are uploaded once and available to all future digests. The repetition is the symptom of treating a recurring task as a series of unrelated one-off chats; a Project is the surface built for exactly this shape of work.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-3-51",
      "scenario": "",
      "domain": 2,
      "stem": "A communications team produces the same monthly board report every month, with strict brand formatting. Which option offers the most consistent formatted output over time?",
      "options": [
        "Re-typing the formatting request from memory each month, adjusting it as needed.",
        "A Skill that contains the report's structure and brand rules, used each month.",
        "Describing the format once in an incognito chat and asking Claude to remember it.",
        "Letting each team member format the report in their own way from last month's copy."
      ],
      "answer": 1,
      "explanation": "B is right because recurring, formatted documents are exactly what a Skill packages.\n\nA fails because memory-based prompting drifts between runs and people.\n\nC fails because incognito chats do not retain anything between chats.\n\nD fails because personal formatting causes inconsistency.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-3-52",
      "scenario": "",
      "domain": 4,
      "stem": "An operations manager reviews a five-step assisted workflow. A person checks the output at step five, just before it reaches the customer. Errors found there require redoing steps two to five. Which two changes would most improve this? Select TWO.",
      "options": [
        "Add a check after step two, where the errors that force the rework originate.",
        "Record what the step-five check catches, so the recurring causes can be addressed at source.",
        "Move the step-five check earlier so that the customer-facing output is produced after it.",
        "Add a second reviewer at step five, so fewer errors reach the customer undetected.",
        "Split step five into two smaller steps, so a failure requires less of the work to be redone."
      ],
      "answer": [
        0,
        1
      ],
      "explanation": "A check placed only at the end finds errors after three further steps have been built on them, which is why the rework is so expensive. Checking where the errors arise cuts the cost of each one, and recording what the final check catches turns repeated failures into fixes rather than repeated corrections. One improves the flow, the other stops the same faults recurring.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-3-53",
      "scenario": "",
      "domain": 1,
      "stem": "Beatriz, an HR coordinator at Northwind Traders, has asked Claude four times to redraft a job advert for a warehouse supervisor. Each draft guesses details she never gave, such as the salary range, shift pattern and who the role reports to, and she keeps correcting them one at a time.\n\nWhat is the most effective next step in her iteration?",
      "options": [
        "Ask Claude to list the details it needs and the assumptions it is making, answer them, then request a new draft.",
        "Ask for three alternative drafts each round, so she can pick the one whose guessed details happen to be closest.",
        "Add \"Do not invent details\" to her request and ask Claude to produce the next draft of the advert again.",
        "Correct the wrong details together in one message this time, and ask Claude to carry the fixes into the next draft."
      ],
      "answer": 0,
      "explanation": "Repeated guessing shows that the request lacks information, not that Claude needs more attempts. Asking Claude to surface the information it needs and the assumptions it is making turns hidden gaps into explicit questions. Once she answers them, the next draft is built on real facts rather than guesses, which ends the cycle of one-at-a-time corrections.\n\nB is incorrect: More variations multiply the guessed details rather than removing them, and she still has to check each one.\n\nC is incorrect: Forbidding invention leaves the gaps unfilled; the draft will contain placeholders or vague wording because the facts were never supplied.\n\nD is incorrect: This fixes the errors she has already spotted, but other missing details may still be guessed; surfacing every gap first is more reliable.",
      "sources": [
        "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices"
      ]
    },
    {
      "id": "associate-foundations-community-mix-3-54",
      "scenario": "",
      "domain": 5,
      "stem": "A policy team connected Google Drive for its policy Q&A work. Answers increasingly quote draft policies, a colleague's personal notes and superseded versions stored in the same shared drive. Which two actions keep the connected knowledge current and free of noise? (Choose two.)",
      "options": [
        "Also upload every policy file to the Project, so that Claude has two copies of each one to compare.",
        "Say in the Project instructions to use only the approved-policies folder, and add only approved files.",
        "Ask in each prompt that Claude guess which version of a policy is likely to be the newest one.",
        "Disconnect Drive and rely on Claude's general knowledge of typical company policies instead.",
        "Move superseded versions and drafts out of the approved folder, or archive them, as policies change."
      ],
      "answer": [
        1,
        4
      ],
      "explanation": "B is right because the Drive connector reaches the user's whole Drive, so the instructions must say which folder is authoritative, and only approved files should be added to the Project.\n\nE is right because keeping superseded and draft versions out of that folder keeps the connected knowledge current over time.\n\nA fails because duplicate copies add noise and go stale.\n\nC fails because guessing at versions is unreliable and leaves the noise in place.\n\nD fails because general knowledge does not contain the organization's own policies.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-3-55",
      "scenario": "",
      "domain": 6,
      "stem": "Southridge Video's AI policy requires staff to use the company's Claude Team workspace for work and to label AI-assisted public content. Ben prefers his personal account because he has his own Projects set up there.\n\nWhat should Ben do?",
      "options": [
        "Ask a colleague to approve an exception informally over chat.",
        "Use his personal account for the most confidential work, where keeping things separate from shared systems matters most.",
        "Keep using his personal account for work, since his Projects are already set up there and the outputs are the same.",
        "Recreate the Projects in the company workspace without copying restricted data, and follow the labelling rule."
      ],
      "answer": 3,
      "explanation": "Organisational AI policies define approved tools and practices. Follow them, and use formal exception routes when there is a genuine need.\n\nA is incorrect: Exceptions should go through the policy's formal process, not informal approval.\n\nB is incorrect: Confidential work is exactly what should stay in the governed workspace.\n\nC is incorrect: Convenience does not override policy; personal accounts sit outside company controls.",
      "sources": [
        "https://www.anthropic.com/legal/commercial-terms"
      ]
    },
    {
      "id": "associate-foundations-community-mix-3-56",
      "scenario": "",
      "domain": 5,
      "stem": "An operations lead at Northbrook Clinic Network sets up a Project for the quarterly compliance newsletter and connects both Google Drive and Gmail. The newsletter draws only on one shared Drive folder of approved policy notices, which a compliance officer maintains. Which configuration best fits this work?",
      "options": [
        "Connect both Google Drive and Gmail, and rely on carefully worded prompts to keep the newsletter inside the policy folder.",
        "Keep Gmail connected so colleagues' emailed corrections to the notices can be picked up as well.",
        "Leave both connectors in place but also upload copies of the approved notices as Project knowledge for redundancy.",
        "Scope Drive access to the approved-notices folder and remove the Gmail connection from the Project."
      ],
      "answer": 3,
      "explanation": "Principle: Configure connector access to the narrowest source the work genuinely needs. Extra reach is not free capability; it is extra material that can end up in an output nobody intended.\n\nA. Prompt-level scoping does steer where Claude looks and is useful for one-off requests. It leaves broader access configured than the work requires, so a vague prompt or a new colleague can pull material from outside the approved set.\n\nB. Email corrections are genuinely useful signal, and connecting Gmail would surface them. It also routes unapproved, unreviewed text into a compliance newsletter, which is precisely the material the approval process exists to filter out.\n\nC. Uploaded copies do guarantee the notices are present even if the connector has trouble. They create a second copy that will drift out of step with the officer's folder, which is worse than having only the maintained source.\n\nD. Access should match what the work actually needs. Scoping to the maintained folder keeps the newsletter on approved material and removes a connector that only adds unreviewed content.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-3-57",
      "scenario": "",
      "domain": 5,
      "stem": "A communications team wants every draft from their Project to have the same structure and voice, no matter who is using it. Which Project instruction is the strongest?",
      "options": [
        "Write for non-technical readers in plain language, use headline, key points and next steps, stay under 250 words, and ask for missing details instead of guessing.",
        "Follow the team's communications best practice, match the brand voice closely, and make every draft polished, clear and ready to publish.",
        "Write in an engaging, confident and professional voice that will impress readers, and adapt the structure freely to each topic and audience.",
        "Be professional and concise, stay on-brand, choose whatever structure best suits the request, and leave the final polish to the human reviewer."
      ],
      "answer": 0,
      "explanation": "A is right because it is specific and testable (audience, structure, length) and says how to handle missing information.\n\nB fails because 'best practice' and 'polished' are not rules Claude or a reviewer can check.\n\nC fails because it is a vague wish and lets the structure change per topic, so drafts will not match.\n\nD fails because leaving the structure open defeats the goal of the same structure for every user.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-3-58",
      "scenario": "",
      "domain": 3,
      "stem": "A long chat about a proposal has become slow, and Claude has started mixing up details from early drafts with the current version. What is the best move?",
      "options": [
        "Keep going in the same chat and correct each mistake as soon as it appears in a draft",
        "Paste the entire chat history into a new chat, so that nothing from any of the earlier drafts is lost along the way",
        "Start fresh with a summary of current decisions and the latest draft, and keep references in Project knowledge",
        "Switch to Haiku for speed, since the slowdown is the main problem with the long chat"
      ],
      "answer": 2,
      "explanation": "Restart, summarize and persist is the fix for an overloaded chat: a fresh context with only what matters (C). A keeps the overload, B moves it to a new chat, and D changes speed without fixing the mix-ups.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-3-59",
      "scenario": "",
      "domain": 1,
      "stem": "Over a week, Kenji at Relecloud has refined a prompt that turns meeting notes into action-item lists. Some revisions improved results and others made them worse, and he can no longer tell which change did what.\n\nWhich TWO practices would make his iteration more reliable?",
      "options": [
        "Test each new version on a different, freshly chosen set of notes, so that every version is judged against a wide variety of real meetings.",
        "Judge each version on a single run and keep whichever reads best at a glance.",
        "Rewrite the whole prompt from scratch every time a result disappoints.",
        "Keep a simple log of each prompt version and what improved or got worse.",
        "Change one element of the prompt at a time and compare outputs on the same set of sample notes."
      ],
      "answer": [
        3,
        4
      ],
      "explanation": "Treat prompt iteration like a small experiment: hold the test inputs constant, vary one thing, and record the outcome. This turns trial and error into evidence about which instructions actually help.\n\nA is incorrect: Changing the inputs and the prompt together makes it impossible to tell which caused a difference.\n\nB is incorrect: One impression is noisy; outputs vary, so comparisons need a few consistent test cases.\n\nC is incorrect: Full rewrites change many variables at once and discard improvements that were working.",
      "sources": [
        "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices",
        "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/overview"
      ]
    },
    {
      "id": "associate-foundations-community-mix-3-60",
      "scenario": "",
      "domain": 6,
      "stem": "A manager notices that several team members paste customer data into Claude. The organization's AI policy clearly says customer data must be de-identified first, and it was communicated in a memo, but staff say they did not know how to de-identify files. What is the right diagnosis and action?",
      "options": [
        "A compliance failure by individuals: issue written warnings to the staff involved and re-send the original memo.",
        "A tooling gap: block spreadsheet uploads to Claude until IT finds a way to de-identify files automatically.",
        "A policy gap: rewrite the policy with a more detailed definition of customer data and re-issue it to staff.",
        "A training gap: the rule exists but people lack skills, so provide practical training with examples and tools."
      ],
      "answer": 3,
      "explanation": "D is right because the rule exists and is clear, but people cannot apply it, which is a training gap that practical training closes.\n\nA fails because warnings and the same memo do not give staff the skill they lack.\n\nB fails because blocking uploads is a disproportionate response to a skills gap.\n\nC fails because the policy is already clear, so rewriting it does not close the gap.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-3-61",
      "scenario": "",
      "domain": 6,
      "stem": "A colleague found a free third-party Skill online that promises to summarize any contract, and wants to add it to the legal team's Project, which has the Google Drive connector enabled. What should happen first?",
      "options": [
        "Install it, but turn off the Google Drive connector while the team is testing it on a few contracts",
        "Vet it like any software touching company data: publisher, what it does with files, policy; then get approval",
        "Install it if its reviews are good and other legal teams have used it without any problems",
        "Install it, since Skills only change how Claude formats output and can't reach the connected files"
      ],
      "answer": 1,
      "explanation": "Trust in third-party Skills and connectors is part of judging whether a use is appropriate, so it gets vetted and approved before it touches legal files (B). Skills can carry instructions and code, so they do more than format output (D). Turning the connector off for a test (A) skips the question of what happens when it is on. Reviews (C) say nothing about your organization's policy or data.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-3-62",
      "scenario": "",
      "domain": 3,
      "stem": "Every month you turn a 9,000-row sales export into a two-page summary for regional managers, with exact totals by region and a short commentary. Which setup fits?",
      "options": [
        "Research mode, so that every figure in the summary comes with a citation you can check",
        "The most capable model at the highest effort, so the arithmetic in the prose is accurate every month",
        "Paste all 9,000 rows into a chat and ask Claude to add up each region and then write the short commentary",
        "Code execution on the uploaded export for exact totals, with the summary as an Artifact you can revise"
      ],
      "answer": 3,
      "explanation": "Exact figures from a data file are the code-execution trigger, and a document you will revise and share is the Artifact trigger (D). Totals written out in prose (C) are estimates. Research (A) searches outside sources and has nothing to do with your export. A stronger setting (B) still produces arithmetic in prose; computation that must be exact belongs in code.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-3-63",
      "scenario": "",
      "domain": 6,
      "stem": "A Graphic Design Institute administrator in the EU wants Claude to draft letters to students using enrolment data. Their data protection officer asks about lawful processing.\n\nWhich approach is most appropriate?",
      "options": [
        "Proceed once Claude confirms that the processing is lawful under the relevant data protection rules.",
        "Proceed, because drafting letters is a routine administrative task and does not count as processing personal data.",
        "Send the full enrolment database, so the letters can be as personalised and accurate as possible.",
        "Work with the data protection officer on purpose, legal basis and minimum data, then use only an approved account."
      ],
      "answer": 3,
      "explanation": "Regulatory requirements apply to AI-assisted processing like any other. Involve accountable roles, confirm purpose and legal basis, minimise data and use approved tools.\n\nA is incorrect: Legal determinations belong to the organisation's accountable roles, not to Claude.\n\nB is incorrect: Using enrolment data to draft letters is processing personal data, and data protection obligations apply whatever tool is used.\n\nC is incorrect: Sending more data than needed conflicts with data minimisation.",
      "sources": [
        "https://www.anthropic.com/legal/privacy"
      ]
    },
    {
      "id": "associate-foundations-community-mix-3-64",
      "scenario": "",
      "domain": 6,
      "stem": "A manager at Contoso Health asks who is responsible when a report drafted with Claude contains an error that reaches a client.\n\nWhich statement reflects sound governance?",
      "options": [
        "The people who used and approved the output remain accountable, which is why review matters.",
        "The client is responsible, because recipients are expected to check anything they rely on.",
        "Anthropic is responsible for errors in Claude's outputs, since the model generated the content.",
        "Nobody can be held responsible, because errors from AI tools are unpredictable by nature."
      ],
      "answer": 0,
      "explanation": "AI assistance does not transfer accountability. Governance assigns ownership for outputs and requires proportionate review before they are used.\n\nB is incorrect: The sender is accountable for what they send.\n\nC is incorrect: Organisations remain responsible for how they use and approve outputs.\n\nD is incorrect: Unpredictability is a reason for review, not a removal of accountability.",
      "sources": [
        "https://www.anthropic.com/legal/aup"
      ]
    },
    {
      "id": "associate-foundations-community-mix-3-65",
      "scenario": "",
      "domain": 6,
      "stem": "Adatum Insurance's team is listing possible Claude uses: drafting internal training quizzes, summarising public industry reports, brainstorming event themes, and automatically deciding which claims are denied with no human involvement.\n\nWhich proposed use is most clearly inappropriate as described?",
      "options": [
        "Drafting internal training quizzes on claims procedures for new staff.",
        "Brainstorming themes and session titles for the annual customer event.",
        "Summarising public industry reports on claims trends for the leadership team.",
        "Automatically deciding claim denials with no human involvement."
      ],
      "answer": 3,
      "explanation": "Decisions with significant consequences for individuals, such as insurance claim denials, should not be fully automated without human oversight. Anthropic's Usage Policy sets additional requirements for high-risk uses that affect people's access to services, including human review.\n\nA is incorrect: This is a low-risk drafting task where a human can easily check the result.\n\nB is incorrect: Brainstorming is low-stakes and benefits from Claude's creativity.\n\nC is incorrect: Summarising public material is a standard, low-risk use, with normal accuracy checks.",
      "sources": [
        "https://www.anthropic.com/legal/aup"
      ]
    },
    {
      "id": "associate-foundations-community-mix-3-66",
      "scenario": "",
      "domain": 1,
      "stem": "An associate is preparing a prompt that will be reused to draft weekly client updates. Their colleagues have different writing habits and the client has complained about inconsistency. Which two elements will do most to make the output repeatable? Select TWO.",
      "options": [
        "A fixed section structure the update must follow every week.",
        "An instruction to keep the update as concise as the material allows.",
        "A request that Claude vary the opening each week so the updates do not feel templated.",
        "An instruction to write in a professional and client-appropriate tone.",
        "An example of a past update the client responded well to."
      ],
      "answer": [
        0,
        4
      ],
      "explanation": "Repeatability comes from things that are the same every time and cannot be interpreted differently by different colleagues. A fixed structure settles what goes where, and a worked example settles register and level of detail by demonstration rather than description.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-3-67",
      "scenario": "",
      "domain": 4,
      "stem": "A finance team's month-end commentary procedure lives in a Skill that one analyst uploaded to her own account. Three colleagues each made their own edited copy, and the commentary now differs in structure and checks depending on who runs it. The team lead wants consistent results across users. What should the team do?",
      "options": [
        "Let each colleague keep their own copy, and compare the four outputs at month end to choose the best one to send.",
        "Merge the four copies into one long prompt that each analyst pastes into a new chat at the start of every month-end close.",
        "Ask each colleague to save a memory describing their edits, so that Claude reconciles the versions on each run.",
        "Agree one maintained version of the Skill, share it with the team through the approved process, and retire personal copies."
      ],
      "answer": 3,
      "explanation": "D is right because consistency across users comes from everyone running the same maintained version of the procedure, distributed in the way the organization approves.\n\nA fails because it keeps four procedures and adds a comparison step every month.\n\nB fails because a pasted prompt drifts again and loses what the Skill packages.\n\nC fails because memory is per user and is not a way to version a shared procedure.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-3-68",
      "scenario": "",
      "domain": 5,
      "stem": "Tailspin Travel's Project instructions contain both \"Always respond in bullet points\" and, later, \"Write responses as flowing paragraphs suitable for emails.\" Outputs alternate unpredictably between the two.\n\nWhat is the best fix?",
      "options": [
        "Delete the instructions entirely and specify format in each chat.",
        "Add a further instruction telling Claude to choose whichever format best suits each request, so it can resolve the conflict itself.",
        "Move the bullet-point rule to the top of the instructions, because the earliest instruction is the one Claude gives priority.",
        "State when each format applies, for example bullets for internal notes and paragraphs for customer emails."
      ],
      "answer": 3,
      "explanation": "Contradictory instructions produce inconsistent results. Review instructions for conflicts and make conditions explicit so Claude knows which rule applies in which situation.\n\nA is incorrect: This removes useful shared guidance instead of fixing the conflict.\n\nB is incorrect: This leaves the conflict unresolved and the outputs still unpredictable.\n\nC is incorrect: Reordering does not clarify intent; both rules still apply to the same situations.",
      "sources": [
        "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices"
      ]
    },
    {
      "id": "associate-foundations-community-mix-3-69",
      "scenario": "",
      "domain": 2,
      "stem": "An associate asks Claude for a summary of a 40-page policy document and receives a fluent one-page result. Which check most directly tests the summary for completeness rather than accuracy?",
      "options": [
        "Verify that each statistic in the summary matches the number printed in the source document.",
        "List the document's section headings and check each required topic appears in the summary.",
        "Read the summary aloud to hear whether the argument holds together on its own terms.",
        "Ask a colleague whether the summary's tone suits the leadership audience it is written for."
      ],
      "answer": 1,
      "explanation": "Principle: Accuracy and completeness fail differently: accuracy fails on what is stated, completeness on what is absent. Only a comparison against the source's full scope catches omissions.\n\nA. This is a sound accuracy check and worth doing, but it tests whether what is present is right, not whether anything is missing.\n\nB. Correct. Completeness is a coverage question: mapping the source's structure against the output reveals omitted topics, which fluent summaries hide well.\n\nC. This tests readability and internal coherence, both useful before circulation, but a smooth summary can omit an entire section without sounding wrong.\n\nD. Audience fit matters for the final draft, and a colleague's read is a real check, but tone tells you nothing about which content was dropped.",
      "sources": []
    },
    {
      "id": "associate-foundations-community-mix-3-70",
      "scenario": "",
      "domain": 3,
      "stem": "A bank team uses one prompt to pull the same five fields from loan letters. An internal trend chart takes thousands of letters, uses up most of the team's limit, and can accept five wrong letters in 50. A regulator filing takes 60 letters, and one wrong letter means a costly refiling. On 50 checked letters, repeat runs gave Haiku 46 right and Opus all 50. Which model choice should the operations manager defend?",
      "options": [
        "Opus for the chart and the filing, because one standard across the team makes the two sets of figures easier to defend.",
        "Haiku for the chart and the filing, with a person checking one filing letter in ten before they go out.",
        "Haiku for the chart and Opus for the filing, because the two uses can accept very different numbers of wrong letters.",
        "Haiku for the chart and the filing, because the prompt, the fields, and the letters are the same in the two uses."
      ],
      "answer": 2,
      "explanation": "The cost of an error sets the level.\n\nThe same task feeds two uses that differ in what an error costs. The chart accepts up to five wrong letters in 50, and Haiku made four, so the less costly model is enough where the volume is high. One wrong letter in the filing means a costly refiling, and only Opus had no errors. Work out the accuracy each use needs from the cost of a wrong answer, then choose a model for each use separately.\n\nA. Haiku already meets what the chart can accept. Using Opus there spends a tight limit on accuracy that the chart does not need.\n\nB. A check on one letter in ten leaves most wrong letters in the filing. One wrong letter is enough to cause the refiling.\n\nC. Correct. Haiku meets what the chart can accept and saves usage, while only Opus met the level that the filing needs.\n\nD. The task is the same, but the cost of an error is not. The filing cannot accept the errors that Haiku made.",
      "sources": [
        "https://academy.claude.com/courses/introduction-to-evals/when-to-use-what-model"
      ]
    }
  ]
};
