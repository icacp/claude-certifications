// Claude Certified Associate – Foundations · Practica mock 1
// Source: Practica Cert Prep, https://certprep.practica.asia/ (unofficial practice material)
window.EXAM_DATA = {
  "id": "associate-foundations/practica-1",
  "name": "Practica mock 1",
  "kind": "mock",
  "title": "Claude Certified Associate – Foundations",
  "subtitle": "Practica mock 1 · 70 questions",
  "timeLimitSec": 7200,
  "passScaled": 720,
  "note": "Unofficial CCAO-F practice by Practica Cert Prep: 70 questions in 120 minutes, like the real exam, weighted by the exam guide's domains. 17 are multiple response: the question says how many answers to select, and it scores only when every pick is right.",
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
    "name": "Practica Cert Prep",
    "url": "https://certprep.practica.asia/"
  },
  "questions": [
    {
      "id": "associate-foundations-practica-1-1",
      "scenario": "",
      "domain": 6,
      "stem": "A company has strict rules on employee health data. A manager wants to use Claude to draft a message about an employee's sick leave. Which two steps align with good data protection? (Choose two.)",
      "options": [
        "Paste the employee's full HR file so Claude has the complete picture.",
        "Include the diagnosis so the message can explain the absence accurately.",
        "Let Claude decide which of the employee's details are too sensitive to include in the draft.",
        "Follow the organization's policy on whether and how this data may be used with AI tools.",
        "Use only the minimum information needed and leave out unnecessary medical details."
      ],
      "answer": [
        3,
        4
      ],
      "explanation": "E is right because minimum necessary data reduces exposure.\n\nD is right because policy decides permitted use.\n\nB fails because a diagnosis is unnecessary sensitive data.\n\nC fails because classification and decisions belong to people and policy.\n\nA fails because a full file shares far more than needed.",
      "sources": []
    },
    {
      "id": "associate-foundations-practica-1-2",
      "scenario": "",
      "domain": 1,
      "stem": "A fundraising coordinator writes: 'Write a thank-you letter to our donors. Keep it not too long.' The letter will go to 60 donors who funded a new school library this year. Which two additions would most improve the first draft? (Choose two.)",
      "options": [
        "Add a line saying 'You are the world's best fundraising copywriter' at the top of the prompt.",
        "Add what the gifts paid for this year, such as the number of books bought and the opening date, which Claude cannot know.",
        "Ask Claude to include recent national statistics on charitable giving to make the letter more persuasive.",
        "Ask for five versions in very different tones so that she can decide later what she actually wants.",
        "Replace 'not too long' with a concrete limit, such as about 200 words on a single page."
      ],
      "answer": [
        1,
        4
      ],
      "explanation": "B is right because the specific results of the gifts are context Claude does not have by default, and they make a thank-you letter credible.\n\nE is right because 'not too long' is ambiguous, while a concrete length is a constraint Claude can meet.\n\nA fails because a flattering role adds no facts or constraints.\n\nC fails because it invites confident invented figures that would need checking and do not serve the purpose of thanking donors.\n\nD fails because it postpones decisions she can already state and multiplies the review work.",
      "sources": []
    },
    {
      "id": "associate-foundations-practica-1-3",
      "scenario": "",
      "domain": 2,
      "stem": "An operations coordinator uses Claude to draft a procedure for storing and handling a cleaning chemical in the company warehouse. The draft reads well, but she has no safety training and cannot judge whether the handling steps are correct. What should she do before the procedure is used?",
      "options": [
        "Compare the draft with a second Claude chat's version and adopt the steps that both versions agree on.",
        "Ask Claude to add references to the relevant safety regulations, so that readers can check the steps themselves.",
        "Send the draft to the company's qualified safety officer for review and sign-off before it reaches staff.",
        "Issue it to staff marked 'draft', and update it if the warehouse team reports any problems with the steps."
      ],
      "answer": 2,
      "explanation": "C is right because an error could cause physical harm and the coordinator cannot judge the content herself, so it must be escalated to a qualified human who signs off before use.\n\nA fails because agreement between two Claude outputs is not independent verification.\n\nB fails because references Claude adds may themselves be unsupported, and they shift the checking onto staff.\n\nD fails because a 'draft' label does not protect anyone who follows an unsafe step.",
      "sources": []
    },
    {
      "id": "associate-foundations-practica-1-4",
      "scenario": "",
      "domain": 2,
      "stem": "A communications specialist used Claude to draft a press release about a product recall. The manager says: 'Claude wrote it, so if something is wrong that is on the tool.' How should the specialist respond?",
      "options": [
        "Explain that they remain accountable for it, so it needs verified facts plus legal and leadership review before issue.",
        "Suggest adding a note at the bottom that the release was AI-assisted, so readers know to treat it with caution.",
        "Agree, since the tool generated the content and the team only requested it, so any errors in the release trace back to the tool.",
        "Publish quickly to meet the news cycle, then correct any errors that customers or journalists report."
      ],
      "answer": 0,
      "explanation": "A is right because accountability stays with the people publishing, and an external, high-stakes release needs verification and sign-off.\n\nC fails because responsibility does not transfer to a tool.\n\nB fails because an AI-assisted note does not remove the duty to be accurate.\n\nD fails because a recall notice with errors can cause harm that later corrections do not undo.",
      "sources": []
    },
    {
      "id": "associate-foundations-practica-1-5",
      "scenario": "",
      "domain": 1,
      "stem": "An analyst asks Claude to 'make this report better'. The returned version has changed the structure, shortened sections she wanted kept, and altered the tone. Which diagnosis best explains the result?",
      "options": [
        "Claude is unreliable at editing tasks in general, so she should edit the report herself and use Claude only for drafting.",
        "An ambiguous instruction: 'better' was never defined, so Claude chose its own criteria. She should say what to improve and what to keep.",
        "The report was too long for a single request, so it should be split across several smaller chats, with one section handled in each chat.",
        "The effort level was too low for a full report, so a higher setting would have preserved the structure and tone."
      ],
      "answer": 1,
      "explanation": "B is right because an undefined goal lets Claude pick its own criteria, which is an ambiguity in the instruction.\n\nA fails because the behavior follows from the vague request, not from a general weakness.\n\nC fails because length was not the source of the changes.\n\nD fails because more effort on a vague request still guesses the intent.",
      "sources": []
    },
    {
      "id": "associate-foundations-practica-1-6",
      "scenario": "",
      "domain": 2,
      "stem": "A team lead asks Claude to turn her rough notes from a 30-minute internal planning meeting into a recap for the six attendees. She checks the recap against her notes: every decision, action item, owner and date is present and correct, and the wording is plain. How should she classify it?",
      "options": [
        "Needs revision: recaps are usually improved by a second pass, so she should ask Claude for a more polished version first.",
        "Needs human correction: meeting outcomes should be confirmed by a manager before any AI-drafted recap is circulated.",
        "Ready to use: it meets the requirements and matches the source, and the audience and stakes call for nothing further.",
        "Ready to use only after a second Claude chat confirms that the recap is complete and that nothing important is missing."
      ],
      "answer": 2,
      "explanation": "C is right because the recap has been checked against the source and meets the stated requirements, and an internal recap for the attendees carries low stakes, so it is ready to use.\n\nA fails because revision is for outputs with a specific gap, and polishing a draft that is already fit for purpose adds effort without value.\n\nB fails because human correction is for content that needs expertise or facts Claude lacks, and she has already checked it against her notes.\n\nD fails because a second Claude chat is not independent verification and is not needed once the source check is done.",
      "sources": []
    },
    {
      "id": "associate-foundations-practica-1-7",
      "scenario": "",
      "domain": 6,
      "stem": "Which two proposed uses should be classified as appropriate with safeguards rather than simply appropriate? (Choose two.)",
      "options": [
        "Drafting a customer-facing statement on a regulatory incident.",
        "Formatting the agenda for the next all-hands meeting.",
        "Brainstorming names for a team social event next month.",
        "Rewriting an already published public blog post for clarity.",
        "Summarizing employee survey comments that contain personal details."
      ],
      "answer": [
        0,
        4
      ],
      "explanation": "E and A need safeguards: E involves personal data and A is external, high-stakes and needs verification and approval. C, D and B are low-risk tasks, so they are simply appropriate.",
      "sources": []
    },
    {
      "id": "associate-foundations-practica-1-8",
      "scenario": "",
      "domain": 3,
      "stem": "A change manager gives Claude transcripts of six stakeholder interviews that disagree with each other, with a clear prompt stating the audience, the decision to be made and the format. On the faster, lighter model she uses for routine drafting, the synthesis lists each person's views but does not weigh the conflicts. What is the best next step?",
      "options": [
        "Rerun it on a more capable model with higher effort, since weighing conflicting views is complex reasoning.",
        "Add more detail to the prompt about the audience and the format, since the output did not meet expectations.",
        "Keep the lighter model and summarize the transcripts herself first, so the task becomes simple enough for it.",
        "Split the six transcripts into six separate chats so that each interview gets the model's full attention."
      ],
      "answer": 0,
      "explanation": "A is right because the prompt already supplies the context and format, and the gap is the reasoning needed to weigh conflicting views, which is where a more capable tier and higher effort earn their cost.\n\nB fails because the specification was already clear, so more of it does not add reasoning.\n\nC fails because it moves the hardest part of the work back to her to protect a model choice that does not fit the task.\n\nD fails because separating the transcripts removes the comparison the synthesis needs.",
      "sources": []
    },
    {
      "id": "associate-foundations-practica-1-9",
      "scenario": "",
      "domain": 5,
      "stem": "A shared Skill that formats board papers was updated by a colleague last week. Since then, the papers omit a required section. Instructions, knowledge and memory are unchanged. What is the most likely cause and action?",
      "options": [
        "The Skill version changed; review and restore or fix the Skill, then re-test.",
        "Effort is too low for long papers; raise the effort level and regenerate them.",
        "The knowledge has grown too large; trim the reference files and re-test.",
        "The instructions need a rule listing every required section of a board paper."
      ],
      "answer": 0,
      "explanation": "A is right because the only layer that changed is the Skill, and the symptom began with its update.\n\nB fails because more effort does not restore a section the new Skill no longer produces.\n\nC fails because the knowledge was unchanged.\n\nD fails because adding a rule patches the symptom while the changed Skill stays wrong.",
      "sources": []
    },
    {
      "id": "associate-foundations-practica-1-10",
      "scenario": "",
      "domain": 2,
      "stem": "Which of the following work products most clearly requires escalation to a qualified human reviewer before use?",
      "options": [
        "A reformatted agenda for next week's staff meeting, with times, owners and pre-reading for each item.",
        "A rewrite of the internal how-to guide for new starters on booking meeting rooms.",
        "A brainstormed list of icebreakers and warm-up games for a team offsite meeting.",
        "A medical-leave eligibility decision letter to an employee, based on Claude's reading of the leave policy."
      ],
      "answer": 3,
      "explanation": "D is right because it is a consequential decision affecting an individual and potentially legal obligations, so HR or legal review is essential.\n\nC fails because icebreakers carry negligible risk.\n\nB fails because an internal guide is low stakes and easily corrected.\n\nA fails because reformatting an agenda has minimal consequence.",
      "sources": []
    },
    {
      "id": "associate-foundations-practica-1-11",
      "scenario": "",
      "domain": 5,
      "stem": "A Project owner suspects that her setup is degrading. Which two checks are the most relevant? (Choose two.)",
      "options": [
        "Check whether anyone edited the instructions recently.",
        "Look for stale, superseded or contradictory documents in the knowledge.",
        "Check whether outputs got worse at busier times of the day.",
        "Count how many chats have been run in the Project so far.",
        "Ask Claude in the Project whether its own answers have degraded."
      ],
      "answer": [
        0,
        1
      ],
      "explanation": "B and A are right because knowledge freshness and instruction changes are two of the layers to examine.\n\nD fails because the number of chats is not itself a cause.\n\nC fails because it is irrelevant.\n\nE fails because Claude's self-report is not diagnostic.",
      "sources": []
    },
    {
      "id": "associate-foundations-practica-1-12",
      "scenario": "",
      "domain": 4,
      "stem": "A finance team lead is writing a one-page pilot proposal for a CFO who has never used AI. The pilot uses Claude to draft monthly variance commentary from the ledger export, with code execution for the figures. Which expected-outcome statement belongs in the proposal?",
      "options": [
        "Commentary will be produced automatically each month, removing the need for analyst review because code execution computes the figures.",
        "Analysts should get a usable first draft in minutes; they still check figures and judgments, so drafting time falls but review time stays.",
        "Claude will match the quality of senior analysts from the first month, so the team can reduce its headcount at the end of the three-month pilot.",
        "Benefits are hard to predict with AI, so the proposal should promise no outcomes and let the CFO judge after the pilot ends."
      ],
      "answer": 1,
      "explanation": "B is right because it sets a realistic, specific outcome and names the review that stays with analysts.\n\nA fails because computed figures still need checking and the commentary involves judgment, so review cannot be removed.\n\nC fails because it overstates quality and promises a business outcome the pilot cannot support.\n\nD fails because it understates the use case and gives the CFO nothing to evaluate the pilot against.",
      "sources": []
    },
    {
      "id": "associate-foundations-practica-1-13",
      "scenario": "",
      "domain": 1,
      "stem": "A consultant is preparing a market-entry recommendation and wants to use Claude well. Which two steps reflect good task decomposition? (Choose two.)",
      "options": [
        "Ask Claude to list the key questions the recommendation must answer, and confirm the list before research begins.",
        "Ask Claude for the final recommendation first, then work backward to find evidence that supports it.",
        "Draft the evidence sections separately and review each against its sources before asking for the synthesis.",
        "Combine research, analysis, risks and the executive summary into one prompt to avoid extra back and forth.",
        "Skip the outline and go straight to drafting sections, since an outline adds a round of review without adding content."
      ],
      "answer": [
        0,
        2
      ],
      "explanation": "A is right because agreeing the questions first sets direction while changes are cheap.\n\nC is right because reviewed building blocks make the synthesis trustworthy.\n\nB fails because reasoning backward from a conclusion builds in confirmation bias.\n\nD fails because a bundled prompt hides errors until the end.\n\nE fails because dropping the outline removes the checkpoint that keeps a large piece coherent.",
      "sources": []
    },
    {
      "id": "associate-foundations-practica-1-14",
      "scenario": "",
      "domain": 6,
      "stem": "A lettings agency wants to install a third-party 'tenant scoring' Skill that rates rental applicants from their income documents and references and recommends accept or reject. Agents would see each recommendation before replying to the applicant. How should this proposal be classified?",
      "options": [
        "Appropriate as is, since agents see every recommendation before replying and the Skill only advises rather than deciding.",
        "Inappropriate, because housing is a high-risk area in which AI recommendations are not permitted to be used by agencies.",
        "Appropriate with safeguards if the Skill's vendor confirms in writing that its scoring has been tested for bias.",
        "Appropriate with safeguards: vet the Skill through IT and policy, have agents truly review and decide, and tell applicants AI was used."
      ],
      "answer": 3,
      "explanation": "D is right because the proposal combines two risks: an unvetted third-party Skill handling applicants' personal documents, and a housing decision, which Anthropic's Usage Policy treats as high-risk and which needs meaningful review by a person with authority to change the outcome, plus disclosure to the applicant.\n\nA fails because merely seeing a recommendation is not meaningful review, and the Skill has not been vetted.\n\nB fails because the policy allows such uses when the high-risk safeguards are in place.\n\nC fails because a vendor's own assurance is not the organization's review and adds neither human decision making nor disclosure.",
      "sources": []
    },
    {
      "id": "associate-foundations-practica-1-15",
      "scenario": "",
      "domain": 5,
      "stem": "A consultant works for two competing clients and keeps both in one Project to save time. Drafts for Client A start to use Client B's terminology. What is the best fix?",
      "options": [
        "Add a Project instruction telling Claude to keep each client's terminology separate and to check which client a request is for.",
        "Keep the single Project but delete its memory every week, and name the client at the start of every prompt.",
        "Keep the single Project but prefix each uploaded file name with the client's name so Claude can tell them apart.",
        "Separate the work into one Project per client, each with its own knowledge, instructions and scoped memory."
      ],
      "answer": 3,
      "explanation": "D is right because separate Projects isolate unrelated work streams, each with its own knowledge, instructions and memory.\n\nA fails because an instruction does not stop shared context from bleeding between clients.\n\nB fails because it is a manual workaround that still leaves both clients' knowledge in one Project.\n\nC fails because labels do not isolate anything: competing clients' material is still shared in one context.",
      "sources": []
    },
    {
      "id": "associate-foundations-practica-1-16",
      "scenario": "",
      "domain": 4,
      "stem": "A team maps its weekly reporting process step by step. Which allocation reflects good delegation?",
      "options": [
        "Claude computes the figures with code execution and drafts the commentary, and the manager presents both unreviewed since code did the maths.",
        "Claude pulls figures from the attached data via code execution, drafts commentary, and the analyst reviews both before the manager presents.",
        "The analyst drafts the commentary, Claude checks it for errors, and Claude's corrected version goes to leadership in the manager's name.",
        "The analyst types every figure from the data by hand, then Claude formats the slides, because figures are too risky to delegate."
      ],
      "answer": 1,
      "explanation": "B is right because Claude does the executable and drafting work and a human reviews both before the presentation.\n\nA fails because code-computed figures and drafted commentary still need review before they reach leadership; skipping it is a Diligence lapse.\n\nC fails because the content goes out without the analyst or manager reviewing Claude's changes, and accountability stays with the person presenting.\n\nD fails because it refuses a suitable delegation that code execution handles well.",
      "sources": []
    },
    {
      "id": "associate-foundations-practica-1-17",
      "scenario": "",
      "domain": 1,
      "stem": "A team lead has had four rounds of back-and-forth in one chat trying to get a tight 200-word product description. Early messages described a different product, and Claude's drafts keep mixing features of both. What is the best approach?",
      "options": [
        "Keep iterating in the same chat, adding a firmer reminder about which product is meant to each new request.",
        "Switch to the most capable model in the same chat so that it can keep the two products' details apart.",
        "Start a fresh chat with one clean prompt that states the correct product, audience, word limit and key features.",
        "Ask Claude to restate which product is meant and its key features, and continue once its restatement is correct."
      ],
      "answer": 2,
      "explanation": "C is right because the conversation has accumulated wrong assumptions, so restarting with a rewritten, complete prompt is cleaner than patching.\n\nA fails because stronger reminders layered over contradictory history keep the confusion.\n\nB fails because the issue is contaminated context, not capability.\n\nD fails because a correct restatement is not evidence that the old context about the other product no longer interferes with the drafts.",
      "sources": []
    },
    {
      "id": "associate-foundations-practica-1-18",
      "scenario": "",
      "domain": 5,
      "stem": "A legal operations manager has written new Project instructions for drafting contract summaries for six colleagues. Before rolling them out, how should she check that the instructions produce uniform output?",
      "options": [
        "Ask Claude to review the instructions and rate how clear they are, and roll them out if the rating comes back high.",
        "Run one ideal request that she wrote herself, roll out if the summary looks right, then fix any issues as complaints come in.",
        "Run several real requests from different colleagues, including edge cases such as a missing clause, then compare and revise.",
        "Roll them out to all six colleagues at once and ask each to report anything unusual at the end of the first month."
      ],
      "answer": 2,
      "explanation": "C is right because testing with varied, real requests and edge cases shows whether the instructions hold across users and situations, and comparing outputs shows what to revise.\n\nA fails because a clarity rating is not evidence of how the instructions behave on real requests.\n\nB fails because one ideal request hides the cases where outputs diverge.\n\nD fails because it tests on live work and finds problems only after inconsistent summaries are in use.",
      "sources": []
    },
    {
      "id": "associate-foundations-practica-1-19",
      "scenario": "",
      "domain": 1,
      "stem": "A school administrator wants Claude to draft a letter to parents about a change in bus routes. Which two additions to her prompt would most improve the first draft? (Choose two.)",
      "options": [
        "Add a line telling Claude to be extremely careful, double-check everything and make no mistakes in the letter.",
        "Add that the readers are parents, some with English as a second language, so plain words and a short format are needed.",
        "Add the actual new route list and effective date, since Claude cannot know them.",
        "Add that Claude should use the most formal, official tone it can manage, since the letter comes from the school.",
        "Add a request that Claude work out the likely new routes from the neighborhood names to save her typing them out."
      ],
      "answer": [
        1,
        2
      ],
      "explanation": "C is right because the route details are context Claude does not have by default.\n\nB is right because the audience and reading level shape the wording and format.\n\nA fails because an exhortation to be careful adds no information.\n\nD fails because maximum formality is not what this audience needs and is not tied to the goal.\n\nE fails because guessing route details invites fabrication in a notice that parents will act on.",
      "sources": []
    },
    {
      "id": "associate-foundations-practica-1-20",
      "scenario": "",
      "domain": 4,
      "stem": "A compliance director with little AI experience tells colleagues that Claude 'just makes things up', so it should not be used to help staff find answers in the 300-page internal policy manual. The team lead wants to respond accurately. Which statement is the most balanced?",
      "options": [
        "Claude is unreliable only on topics outside the manual, so once the manual is uploaded to a Project its answers can be used without checking.",
        "The director is right: Claude invents answers, so the team should limit it to rewording emails and keep it away from policy questions.",
        "With the manual in a Project, Claude can find and summarize the relevant sections and point to them; staff check that text before acting.",
        "Claude is very accurate on policy documents, and any remaining errors will be caught by staff over time as they keep using it."
      ],
      "answer": 2,
      "explanation": "C is right because it states what Claude does well with the manual supplied, the limit that it can still be wrong, and the human check that stays in place.\n\nA fails because grounding reduces errors but does not remove them, so checking is still needed.\n\nB fails because it understates a real, useful capability.\n\nD fails because it overstates accuracy and leaves error-catching to chance instead of a defined review step.",
      "sources": []
    },
    {
      "id": "associate-foundations-practica-1-21",
      "scenario": "",
      "domain": 3,
      "stem": "A consultant uses memory-enabled chats and notices that Claude references a former client's industry in an unrelated task. She wants that information removed. What should she do?",
      "options": [
        "Switch to a different model, which does not carry over the remembered details.",
        "Delete the chat in which she first discussed that client, which removes the memories it created.",
        "Leave it, since unused memories fade on their own after a few weeks of other work.",
        "Find the entry in her memory settings and edit or delete it, or tell Claude in a chat to forget it."
      ],
      "answer": 3,
      "explanation": "D is right because memories are viewed, edited and deleted from memory settings, or via a request in chat.\n\nB fails because deleting a conversation does not remove memories generated from it.\n\nC fails because incorrect memory persists until fixed.\n\nA fails because switching models does not change what is remembered.",
      "sources": []
    },
    {
      "id": "associate-foundations-practica-1-22",
      "scenario": "",
      "domain": 3,
      "stem": "An HR coordinator needs to answer a single quick question: how to phrase a polite reminder email to staff about timesheets. Which capability fits best?",
      "options": [
        "A new Project with uploaded policies and a custom Skill.",
        "Code-executed analysis on a spreadsheet.",
        "A research run across the web and her connected files.",
        "A plain chat, since it is a one-off drafting task."
      ],
      "answer": 3,
      "explanation": "D is right because a quick one-off draft needs no extra setup.\n\nA fails because a Project and Skill are overbuilt for one email.\n\nC fails because there is nothing to investigate across sources.\n\nB fails because there is no data to compute.",
      "sources": []
    },
    {
      "id": "associate-foundations-practica-1-23",
      "scenario": "",
      "domain": 2,
      "stem": "A nonprofit's development lead asks Claude to draft the budget narrative for a grant application. The funder's guidelines require the headings 'Personnel', 'Equipment' and 'Sustainability', and a maximum of two pages. The draft is persuasive and its figures are accurate. Which two findings mean it is not yet fit for purpose? (Choose two.)",
      "options": [
        "It uses phrases the development lead would not normally choose, although they are clear and accurate.",
        "It runs to three and a half pages, well over the funder's two-page maximum.",
        "It was produced in a few minutes, so it has not had the time a human writer would spend on it.",
        "It folds sustainability into the equipment section instead of giving it the required heading.",
        "It is written in a more confident tone than the organization's previous applications were."
      ],
      "answer": [
        1,
        3
      ],
      "explanation": "B and D are right because fitness for purpose is judged against the stated requirements, and the funder's page limit and required headings are explicit requirements the draft does not meet.\n\nA fails because wording preferences are an editing matter, not a failure against the requirements.\n\nC fails because how quickly a draft was produced says nothing about whether it meets the requirements.\n\nE fails because a more confident tone is not a requirement breach when the content is accurate; she can adjust it while editing.",
      "sources": []
    },
    {
      "id": "associate-foundations-practica-1-24",
      "scenario": "",
      "domain": 6,
      "stem": "A manager reviews how her team used Claude last quarter. Which two observed patterns are Diligence lapses? (Choose two.)",
      "options": [
        "An analyst drafted a memo with Claude, then rewrote its conclusions after checking them against the data.",
        "A consultant sent a client Claude's summary of a contract dispute without reading it against the contract.",
        "A planner used an incognito chat for a one-off brainstorm, as the team's policy allows for that kind of work.",
        "A researcher asked Claude to cite its sources, then opened each one to confirm it said what was claimed.",
        "A lead put Claude's market-size estimate in the board pack as the team's own verified analysis, unchecked."
      ],
      "answer": [
        1,
        4
      ],
      "explanation": "B is right because sending unreviewed output to a client abandons responsibility for its accuracy.\n\nE is right because presenting unchecked AI output as verified team analysis is both a verification and a transparency lapse.\n\nA fails because checking and rewriting the draft is Diligence in practice.\n\nC fails because using incognito in line with policy is a permitted choice, not a lapse.\n\nD fails because opening and checking each cited source is exactly the verification Diligence calls for.",
      "sources": []
    },
    {
      "id": "associate-foundations-practica-1-25",
      "scenario": "",
      "domain": 2,
      "stem": "After a two-hour outage of a customer booking portal, the IT lead gives the communications officer Claude's internal incident report, full of system names, error codes and notes on which team missed an alert. The officer must send a notice to customers. What is the best way to adapt it?",
      "options": [
        "Send the report with the error codes removed, since customers value full transparency about technical causes.",
        "Ask Claude to shorten the report by half while keeping its structure, terminology and the details of each step.",
        "Rewrite it for customers: what happened, the impact on bookings, what they need to do, and what happens next.",
        "Convert the report into a table of timestamps and system events so that customers can follow the timeline."
      ],
      "answer": 2,
      "explanation": "C is right because adapting for a new audience means keeping what customers need, namely what happened, how it affects them and what to do, and dropping internal detail.\n\nA fails because the notes on internal teams and system names still do not serve customers, and they expose internal matters.\n\nB fails because a shorter internal report is still written for engineers.\n\nD fails because a technical timeline suits the internal review, not a customer notice.",
      "sources": []
    },
    {
      "id": "associate-foundations-practica-1-26",
      "scenario": "",
      "domain": 5,
      "stem": "A Project's instructions require a five-section market brief for every response. Users who need only a one-paragraph answer to a quick question keep overriding the format in their prompts, each in a different way, and the short answers vary widely. What is the best fix in the persistent instructions?",
      "options": [
        "Remove the format rules from the instructions so that users can describe the format they want in each prompt.",
        "Keep the five-section brief as the default and define a named short-answer format, with when to use it, in the instructions.",
        "Add a line telling Claude to ignore any format requests made in prompts, so that every single response uses the full five sections.",
        "Ask users with quick questions to open a separate chat outside the Project and paste in their own short template there."
      ],
      "answer": 1,
      "explanation": "B is right because persistent instructions should anticipate the use cases users actually bring, so both the full brief and the short answer come out the same way for everyone.\n\nA fails because moving format into each prompt makes outputs depend on each user.\n\nC fails because forcing a five-section brief on quick questions ignores a real use case and users will keep working around it.\n\nD fails because each user's own template keeps the short answers inconsistent.",
      "sources": []
    },
    {
      "id": "associate-foundations-practica-1-27",
      "scenario": "",
      "domain": 4,
      "stem": "A department head asks what Claude can do for her team of non-technical staff. Which explanation is the most accurate and balanced?",
      "options": [
        "Claude is accurate enough on business writing that staff can send its drafts directly once they have used it for a few weeks.",
        "Claude mostly guesses from patterns, so it is safe only for brainstorming and should not be used on real work documents.",
        "Claude drafts and summarizes quickly and well, but it can state wrong specifics confidently, so staff review outputs and own the result.",
        "Claude already knows your company's products and policies, so staff can ask it anything about them without uploading files."
      ],
      "answer": 2,
      "explanation": "C is right because it names a real strength, a real limit and the oversight that stays with staff.\n\nA fails because it overstates reliability and removes review.\n\nB fails because it understates what Claude does well on real work.\n\nD fails because Claude only knows company specifics that it is given through uploads, Projects or connectors.",
      "sources": []
    },
    {
      "id": "associate-foundations-practica-1-28",
      "scenario": "",
      "domain": 2,
      "stem": "A marketing analyst used Claude to compile a competitor overview for an internal brainstorm and gave it a light read. Her manager now wants three of its market-share figures quoted in the company's public blog. What should change before the figures are published?",
      "options": [
        "Each figure should be traced to an authoritative source, and the post should pass the company's usual approval before release.",
        "Nothing needs to change, since the overview has already been read once and was accepted for the internal brainstorm.",
        "The figures should be rounded and labeled as estimates, which removes the need to verify them at source before the post goes live.",
        "Claude should be asked to confirm the three figures in a fresh chat, and the post can go out once it agrees with them."
      ],
      "answer": 0,
      "explanation": "A is right because the same content moves from an internal draft to external publication, which raises the consequence of error, so the specifics must be independently verified and the post approved.\n\nB fails because a light read suited the brainstorm, not public use.\n\nC fails because labeling a figure as an estimate does not make an unverified number acceptable in public.\n\nD fails because Claude agreeing with itself is not independent verification.",
      "sources": []
    },
    {
      "id": "associate-foundations-practica-1-29",
      "scenario": "",
      "domain": 6,
      "stem": "A marketing intern asks Claude to generate dozens of fake customer reviews to post on the company's product page as if written by real customers. How should this be classified?",
      "options": [
        "Appropriate with safeguards if each review is based on real feedback themes from the support inbox and is approved by the marketing lead.",
        "Appropriate if the reviews are kept positive but realistic, and an internal log records which ones were generated.",
        "Inappropriate: it is deceptive and conflicts with responsible use and Anthropic's Usage Policy; the rationale should be documented.",
        "Appropriate with safeguards if the reviews are posted gradually and capped at a small share of the total on the page."
      ],
      "answer": 2,
      "explanation": "C is right because presenting fabricated reviews as written by real customers is deceptive, and Anthropic's Usage Policy names fake reviews as prohibited; the rationale should be recorded.\n\nA fails because basing them on real themes does not make the attributions genuine.\n\nB fails because an internal log does not change what customers are led to believe.\n\nD fails because posting fewer of them does not change the deception.",
      "sources": []
    },
    {
      "id": "associate-foundations-practica-1-30",
      "scenario": "",
      "domain": 6,
      "stem": "A company policy requires disclosure when AI materially contributed to external research reports. A consultant has been delivering AI-assisted reports without any disclosure. What kind of issue is this and what is the right action?",
      "options": [
        "A quality issue: have a second consultant check the reports' accuracy, since disclosure matters only if errors occur.",
        "A training gap on prompting: teach the consultant to write better prompts so less AI-generated text remains.",
        "No issue while clients are satisfied, though future reports could mention AI use in the methodology section.",
        "A transparency and compliance gap: correct it by disclosing as the policy requires and checking past deliverables."
      ],
      "answer": 3,
      "explanation": "D is right because failing to disclose when policy requires it is a transparency and compliance gap, corrected by disclosing and reviewing past deliverables.\n\nA fails because the disclosure duty does not depend on whether errors occur.\n\nB fails because the problem is non-disclosure, not prompt quality.\n\nC fails because client satisfaction does not excuse non-compliance, and past reports still lack the required disclosure.",
      "sources": []
    },
    {
      "id": "associate-foundations-practica-1-31",
      "scenario": "",
      "domain": 1,
      "stem": "A customer success lead asks Claude for talking points to open a renewal call. Claude produces generic points about 'building long-term partnerships'. The lead realizes she never mentioned that this customer is unhappy about two support delays last quarter. What is the most accurate diagnosis and fix?",
      "options": [
        "The model is too weak for sales conversations, so she should switch to a more capable one and rerun the same request.",
        "Renewal talking points depend on judgment about the relationship, so the task is unsuitable for Claude and should be prepared by hand.",
        "Claude ignored the instruction to be specific, so she should repeat the request and stress it in capital letters.",
        "Missing context: she should add the customer's two support issues, the account history and the goal of the call, then regenerate."
      ],
      "answer": 3,
      "explanation": "D is right because the output was generic precisely because the specific situation was never supplied, which is a specification gap that new context fixes.\n\nA fails because no model can use facts it was not given.\n\nC fails because nothing was ignored; the instruction never existed.\n\nB fails because the task is well suited to Claude once it has the account context.",
      "sources": []
    },
    {
      "id": "associate-foundations-practica-1-32",
      "scenario": "",
      "domain": 4,
      "stem": "A project manager must produce a recommendation on whether to outsource the company's customer-support tier 1. She plans to start by asking Claude 'Should we outsource?' What is the better first step in an end-to-end workflow?",
      "options": [
        "Ask Claude for a draft recommendation first, then commission research to support whichever option the draft favours.",
        "Ask Claude to interview her about goals, constraints, volumes and success measures, and write up the requirements before any research.",
        "Run research on tier-1 outsourcing costs, vendors and industry case studies straight away, then define the requirements from what it turns up.",
        "Ask 'Should we outsource?' as planned, but use the most capable model with extended thinking so the answer is better reasoned."
      ],
      "answer": 1,
      "explanation": "B is right because requirements analysis comes first: goals, constraints, volumes and success measures ground the research and analysis that follow.\n\nA fails because it starts from a conclusion and then gathers evidence to fit it.\n\nC fails because research run before the requirements are known collects material that may not answer her actual question.\n\nD fails because a stronger model cannot supply goals and constraints she never stated.",
      "sources": []
    },
    {
      "id": "associate-foundations-practica-1-33",
      "scenario": "",
      "domain": 6,
      "stem": "A project manager wants Claude to prepare a first draft of a performance improvement plan for an employee based on notes she supplies. Which classification is best?",
      "options": [
        "Appropriate with safeguards: Claude drafts, the manager and HR review, the decision stays with people, and the notes are handled per policy.",
        "Appropriate as is: the manager supplied the notes herself, so the draft can go to the employee once she has checked the formatting and the tone.",
        "Appropriate with safeguards if Claude also decides which performance targets the employee must meet, with HR informed afterward.",
        "Inappropriate, because performance documents are an employment matter and should be written without AI assistance."
      ],
      "answer": 0,
      "explanation": "A is right because drafting is a suitable task, but the stakes call for review, human decisions and policy-compliant data handling.\n\nB fails because a formatting check is not a review of the content before it reaches the employee.\n\nC fails because setting the targets is the consequential decision and must stay with people.\n\nD fails because there is a valid assisted use when people review and decide.",
      "sources": []
    },
    {
      "id": "associate-foundations-practica-1-34",
      "scenario": "",
      "domain": 4,
      "stem": "A marketing manager runs a weekly competitor update. She has been pasting a long prompt from a note each week, and results differ each time. Which redesign best gives consistency?",
      "options": [
        "Keep pasting the long prompt, but add 'stay consistent with last week's update' so Claude matches the previous run.",
        "Rotate the prompt among teammates each week so that it keeps improving over time, and store the best-performing version in a shared note.",
        "Switch to the most capable model with extended thinking each week, since more reasoning makes results less variable.",
        "Move standing rules into Project instructions, put the template in a Skill or knowledge, and connect the sources that change."
      ],
      "answer": 3,
      "explanation": "D is right because durable configuration (instructions, a template in a Skill or knowledge, and connected sources) yields consistent runs.\n\nA fails because a pasted prompt in a new chat cannot reliably see last week's output, so the request does not create consistency.\n\nB fails because different authors produce different prompts and outputs.\n\nC fails because model capability does not provide the structure that makes runs repeatable.",
      "sources": []
    },
    {
      "id": "associate-foundations-practica-1-35",
      "scenario": "",
      "domain": 3,
      "stem": "A team wants to keep a client's brief, brand guidelines and past deliverables available to every chat about that client, along with standing instructions about tone. Which capability fits best?",
      "options": [
        "A Project with the documents as knowledge and the tone rules as instructions.",
        "Memory, so Claude recalls the client's brief and tone in each chat.",
        "Research, which can gather the client's materials each time.",
        "A new chat each time, re-pasting the client's brief and guidelines at the start of every chat."
      ],
      "answer": 0,
      "explanation": "A is right because Projects hold shared knowledge and standing instructions across chats.\n\nB fails because memory is not a document library.\n\nD fails because re-pasting is error-prone and inconsistent.\n\nC fails because Research is for gathering external information, not storing a brief.",
      "sources": []
    },
    {
      "id": "associate-foundations-practica-1-36",
      "scenario": "",
      "domain": 2,
      "stem": "A marketing analyst asked Claude to extract the key findings from an attached customer survey. Claude's summary says 72% of respondents prefer the new packaging. The attached data shows 52%. Everything else in the summary matches. What is the best action?",
      "options": [
        "Regenerate the whole summary and use whichever of the two versions reads more clearly to the audience.",
        "Correct the figure from the data and recheck any other figures derived from it before the summary is used.",
        "Remove all the percentages from the summary so that no other wrong figure from the survey can reach the readers.",
        "Use the summary as it is, since one figure out of many is unlikely to change the overall findings."
      ],
      "answer": 1,
      "explanation": "B is right because the error is verified against the source, and related figures could be contaminated.\n\nD fails because a wrong headline number can drive a wrong decision.\n\nA fails because choosing by appearance ignores accuracy.\n\nC fails because discarding all numbers throws away correct, valuable content.",
      "sources": []
    },
    {
      "id": "associate-foundations-practica-1-37",
      "scenario": "",
      "domain": 4,
      "stem": "While planning next year's support staffing, an operations manager finds a conflict. Research with cited sources puts the industry average at 4.2 support tickets per customer a year; code-executed analysis of the company's own ticket export gives 7.9. Which two actions keep the end-to-end workflow sound? (Choose two.)",
      "options": [
        "Average the two figures and use about 6 tickets per customer as the planning assumption.",
        "Ask Claude to show the code and filters it used, and spot-check the result against the raw export.",
        "Drop the internal figure, since a cited industry benchmark is more authoritative than one company's data.",
        "State both figures in the plan, explain which one drives the staffing estimate and why, and flag the gap.",
        "Ask Claude to rerun the research until it finds a benchmark closer to the internal figure."
      ],
      "answer": [
        1,
        3
      ],
      "explanation": "B is right because the analysis stage should be checked before its result drives the plan: the code and filters show what was counted, and a spot-check confirms it.\n\nD is right because the synthesis should say which input it relies on and surface the discrepancy for the decision makers.\n\nA fails because averaging two inconsistent numbers produces a figure that describes neither.\n\nC fails because the company's own verified data usually fits its own staffing better than a general benchmark.\n\nE fails because searching for a confirming source is cherry-picking, not research.",
      "sources": []
    },
    {
      "id": "associate-foundations-practica-1-38",
      "scenario": "",
      "domain": 5,
      "stem": "A bid team is configuring a Project for responding to requests for proposals (RFPs). Which two requirements are best packaged as a Skill rather than placed in the Project instructions or knowledge? (Choose two.)",
      "options": [
        "A step-by-step procedure that turns an RFP's requirements into a compliance matrix in a fixed spreadsheet layout.",
        "The standing rule that every response is written for procurement officers, in formal British English.",
        "The current product specification sheets that every response must quote from accurately and in full.",
        "A pricing-table builder that applies discount rules with a script, also used by two other sales teams.",
        "Keeping this bid's working notes apart from the notes of a competing bid the team is also preparing."
      ],
      "answer": [
        0,
        3
      ],
      "explanation": "A is right because a repeatable procedure with a fixed output layout is what a Skill packages.\n\nD is right because a scripted, reusable procedure shared across teams also belongs in a Skill.\n\nB fails because a standing audience and tone rule belongs in the Project instructions.\n\nC fails because reference documents belong in the Project knowledge.\n\nE fails because isolating work streams is done with separate Projects, not a Skill.",
      "sources": []
    },
    {
      "id": "associate-foundations-practica-1-39",
      "scenario": "",
      "domain": 6,
      "stem": "A support team classifies a proposed use, Claude drafting first responses to customer complaints, as 'appropriate with safeguards'. Which two elements should the documented rationale include? (Choose two.)",
      "options": [
        "The specific risks identified, such as wrong refund promises, and the safeguard that addresses each one.",
        "A statement that Claude, not the agent, is accountable for any errors in the replies it drafted.",
        "Claude's own rating of how confident it is in its drafts, as evidence that the use is safe.",
        "Who reviews each reply before sending, and what change in the use would trigger a new classification.",
        "The full list of staff who will use the tool, in place of a description of how they will use it."
      ],
      "answer": [
        0,
        3
      ],
      "explanation": "A is right because a documented rationale ties each identified risk to the safeguard that controls it.\n\nD is right because it names the human review point and the conditions under which the classification must be revisited.\n\nB fails because accountability for what is sent stays with people.\n\nC fails because the model's self-assessment is not evidence of safety.\n\nE fails because a list of users does not explain the risks or the controls.",
      "sources": []
    },
    {
      "id": "associate-foundations-practica-1-40",
      "scenario": "",
      "domain": 5,
      "stem": "A freelance editor works on a six-month book project for one author and on short jobs for several other clients, each in its own Project. She wants Claude to build up and remember the book's style decisions over many sessions, without those decisions appearing in her other clients' Projects. Which setup fits?",
      "options": [
        "Keep the book work in standalone chats with memory on, and start each book session by asking Claude to recall the style decisions.",
        "Create a dedicated Project for the book: its memory stays apart from her other Projects, and settled style rules go in its instructions.",
        "Use incognito chats for all the other clients' jobs, so that only the book's style decisions are ever saved to her general account memory.",
        "Upload a running style sheet to each client's Project, so every Project has the book's decisions and can ignore what does not apply."
      ],
      "answer": 1,
      "explanation": "B is right because each Project has its own memory, so a dedicated book Project keeps its accumulated decisions out of her other Projects, and settled rules belong in its instructions.\n\nA fails because, by default, a Project also draws on account memory from standalone chats, so the book's decisions would reach the other clients' work.\n\nC fails for the same reason: her account memory carries into her other Projects unless 'Use account memory' is turned off there, and the other clients lose memory altogether.\n\nD fails because it deliberately spreads one client's material into every other client's Project.",
      "sources": []
    },
    {
      "id": "associate-foundations-practica-1-41",
      "scenario": "",
      "domain": 1,
      "stem": "A finance associate asks Claude to forecast next quarter's revenue from a table of five years of monthly sales that she attached. The answer is a confident number, but she has no idea how it was derived. Which diagnosis is best?",
      "options": [
        "Five years of monthly data is too little for a reliable forecast, so she should upload a longer sales history before asking again.",
        "Forecasting is outside what Claude can do reliably, so she should build the forecast herself in a spreadsheet.",
        "The model is hallucinating figures, so she should switch to a more capable model and ask for the forecast again.",
        "No method was specified. She should ask Claude to state its method and assumptions and to run the calculation in code on her data."
      ],
      "answer": 3,
      "explanation": "D is right because the strategy did not fit the task type: a numerical forecast needs a stated method and exact computation on the data, with assumptions visible for review.\n\nC fails because nothing points to a model fault; the specification was thin.\n\nA fails because five years of monthly data is enough to begin, so more data is not the gap.\n\nB fails because Claude can help with forecasting when the method is explicit and a human reviews the result.",
      "sources": []
    },
    {
      "id": "associate-foundations-practica-1-42",
      "scenario": "",
      "domain": 6,
      "stem": "An employee finds a third-party Skill on a public site that promises to automate expense reports. She wants to add it to her Claude account and use it on company data. What is the best action?",
      "options": [
        "Check whether the organization permits it and have IT or security review it first, because a Skill can contain instructions and scripts.",
        "Read through the Skill's instruction file herself, and use it on company data if nothing in it looks suspicious to her.",
        "Install it, since it has many positive reviews on the site, and test it on a handful of real expense reports first.",
        "Ask Claude to inspect the Skill for security issues, and use it on company data if Claude finds none."
      ],
      "answer": 0,
      "explanation": "A is right because third-party Skills need trust and review, and policy must permit them, since a Skill can carry instructions and scripts.\n\nB fails because her own read-through is not the organization's review and may miss what the scripts do.\n\nC fails because popularity is not a review, and real expense reports are still company data.\n\nD fails because Claude's assessment is not a substitute for a security review.",
      "sources": []
    },
    {
      "id": "associate-foundations-practica-1-43",
      "scenario": "",
      "domain": 5,
      "stem": "An education team sets up a Project for lesson planning. Which two choices follow good Project configuration? (Choose two.)",
      "options": [
        "Add the curriculum standards document to the Project knowledge.",
        "Put both lesson planning and unrelated finance work in the same Project to simplify.",
        "Leave the instructions blank and describe the format in each prompt.",
        "Include every old draft lesson plan ever created as knowledge.",
        "Write instructions that set the grade level, format and tone for every plan."
      ],
      "answer": [
        0,
        4
      ],
      "explanation": "A is right because standards are reference knowledge.\n\nE is right because standing preferences belong in instructions.\n\nB fails because it mixes unrelated work streams.\n\nD fails because noisy, outdated files degrade answers.\n\nC fails because it forfeits consistency.",
      "sources": []
    },
    {
      "id": "associate-foundations-practica-1-44",
      "scenario": "",
      "domain": 3,
      "stem": "A team assistant uses Claude every morning to turn a short list of bullet points into a polite three-line reminder email. She is currently using the most capable model at the highest effort and wonders whether that is necessary. What is the best advice?",
      "options": [
        "Keep the current setting, since the most capable model at high effort will write the best possible reminder every morning.",
        "Use a faster, lighter option, since the task is simple and low stakes, and step up only for complex or high-stakes work.",
        "Try a different model each morning for a few weeks and then keep the one whose emails she likes most.",
        "Switch to the lightest option for all her Claude work, including the monthly cost analysis she also runs."
      ],
      "answer": 1,
      "explanation": "B is right because routine, well-defined work is where the faster, lower-cost option is the right choice.\n\nA fails because the extra capability adds cost and wait time without improving a three-line email.\n\nD fails because the lightest option does not suit complex analysis such as her monthly cost review.\n\nC fails because trial and error by taste gives no principled selection.",
      "sources": []
    },
    {
      "id": "associate-foundations-practica-1-45",
      "scenario": "",
      "domain": 5,
      "stem": "An HR policy Q&A Project answered expense questions reliably for a year. Since last week it sometimes gives the approval limit as $500 and sometimes as $1,000. Last week a colleague uploaded the revised expense policy to the Project's knowledge. The instructions are unchanged and the memory has been reviewed and is clean. Which action should the owner take first?",
      "options": [
        "Check the knowledge for both versions of the expense policy, remove the superseded one, and re-test the question.",
        "Add an instruction telling Claude to quote the $1,000 limit whenever a question about expense approvals comes up.",
        "Switch the Project to a more capable model, which should reconcile the two conflicting documents on its own.",
        "Remove the revised policy the colleague uploaded and restore the configuration the Project had last month."
      ],
      "answer": 0,
      "explanation": "A is right because answers that alternate between two values right after a knowledge upload point to the knowledge layer: the old and revised policies are probably both present and contradict each other.\n\nB fails because it hard-codes a figure in the instructions without confirming which one is current and leaves the contradiction in place.\n\nC fails because a model change does not remove contradictory documents.\n\nD fails because it removes the current policy and keeps the superseded one.",
      "sources": []
    },
    {
      "id": "associate-foundations-practica-1-46",
      "scenario": "",
      "domain": 1,
      "stem": "An operations manager types into a new chat: 'Write an announcement about the new expense policy.' The result is a generic memo that mentions rules she does not recognize. The real policy is a three-page PDF, the audience is 400 field staff who read on their phones, and the one point that must stand out is the new 14-day submission deadline. What should she do?",
      "options": [
        "Attach the PDF and restate the request with the audience, the mobile-friendly format, the tone, and the 14-day deadline as the key message.",
        "Ask Claude to write a longer, more detailed announcement so that more of the policy's rules are likely to be covered for staff.",
        "Paste the first generic draft back and tell Claude to be more accurate this time.",
        "Ask Claude to act as the company's finance director so that it can draw the policy from its own knowledge of how such policies are written."
      ],
      "answer": 0,
      "explanation": "A is right because it supplies the context Claude cannot have by default (the actual policy), the audience, format and the key constraint, which is what a fit-for-purpose first response needs.\n\nB fails because length does not add missing facts, so a longer draft just invents more.\n\nD fails because a role does not give Claude knowledge of a private policy.\n\nC fails because 'be more accurate' gives no new information, so the same gap remains.",
      "sources": []
    },
    {
      "id": "associate-foundations-practica-1-47",
      "scenario": "",
      "domain": 4,
      "stem": "A customer-service manager is reviewing a complaint process: reading the email, drafting a reply, deciding on a goodwill refund above a set amount, and sending a sensitive apology to a distressed customer. Which assignment best follows delegation criteria?",
      "options": [
        "Claude reads the email and decides all refunds, below and above the threshold, from the policy; a human then approves the final wording of the apology.",
        "Claude handles all four steps end to end, and a team lead reviews a random sample of closed complaints at the end of each month.",
        "Claude drafts the reply and summarizes the complaint; a human decides refunds above the threshold and personally handles the sensitive apology.",
        "Humans keep all four steps because complaints involve customers, and Claude is used only to check spelling in the final replies."
      ],
      "answer": 2,
      "explanation": "C is right because Claude handles the language work, while the consequential refund decision and the empathy-dependent apology stay with people.\n\nA fails because it hands Claude the refund decision above the threshold, which is consequential and needs human accountability.\n\nB fails because it over-delegates and checks only a sample after the fact.\n\nD fails because it under-delegates drafting and summarizing that Claude can do safely with review.",
      "sources": []
    },
    {
      "id": "associate-foundations-practica-1-48",
      "scenario": "",
      "domain": 1,
      "stem": "A business analyst is using Claude to prepare a quarterly performance deck. In step 1 Claude produces a metrics summary from the attached spreadsheet. She spots that two regions were mislabeled but proceeds anyway and asks for the narrative, charts and recommendations in the same chat. What is the problem with her sequencing?",
      "options": [
        "She should have asked for the recommendations first, so that the metrics summary could then be organized around the points the deck needs to make.",
        "She skipped a validation checkpoint: the known step-1 error will carry into every later step, so it should be fixed before continuing.",
        "She should have asked for the full deck before the metrics summary, so the summary would match the slides.",
        "She should request the narrative and charts in a separate new chat, so the mislabeling does not affect them."
      ],
      "answer": 1,
      "explanation": "B is right because errors in an early stage propagate, so checkpoints between steps exist to stop that.\n\nC fails because the summary is the foundation for the deck, so ordering it first was reasonable.\n\nD fails because a new chat neither fixes the mislabeled data nor keeps the shared context that carries decisions forward.\n\nA fails because fitting numbers to conclusions reverses the analysis and is a Diligence problem.",
      "sources": []
    },
    {
      "id": "associate-foundations-practica-1-49",
      "scenario": "",
      "domain": 3,
      "stem": "A sales manager wants Claude to answer questions using the latest version of a pricing document that the finance team updates weekly in Google Drive. Which two choices make sense? (Choose two.)",
      "options": [
        "Upload the document once to a Project and never touch it again.",
        "Confirm the connected file is the approved, current version and that she has access to it.",
        "Ask Claude to answer from what it remembers of last month's prices to save time.",
        "Copy the figures from a colleague's forwarded email, whatever date it was sent.",
        "Connect Google Drive so Claude can read the current file within her access."
      ],
      "answer": [
        1,
        4
      ],
      "explanation": "E is right because a connector gives live access to the current document.\n\nB is right because the connected source must be current and permitted, since Claude can only use what the user can access.\n\nA fails because a one-time upload becomes stale.\n\nC fails because remembered prices will be outdated.\n\nD fails because an undated email is unreliable.",
      "sources": []
    },
    {
      "id": "associate-foundations-practica-1-50",
      "scenario": "",
      "domain": 2,
      "stem": "A learning designer asks Claude to draft a compliance training quiz based on an attached policy. Which review best confirms the output is fit for purpose?",
      "options": [
        "Run the quiz past a second Claude chat and keep only the questions that both chats agree are correct and clear.",
        "Ask Claude to rate its own quiz from one to ten against the policy and revise anything below eight.",
        "Check that the quiz has the requested number of questions, clear grammar and a consistent format.",
        "Compare each question and its answer key to the policy text, and confirm the difficulty and wording suit the learners."
      ],
      "answer": 3,
      "explanation": "D is right because fitness is judged against the source and the audience requirements.\n\nC fails because style checks do not test accuracy.\n\nB fails because a self-rating is not independent evidence.\n\nA fails because another Claude chat shares the same weaknesses and has not checked the policy text unless given it, so agreement is not verification.",
      "sources": []
    },
    {
      "id": "associate-foundations-practica-1-51",
      "scenario": "",
      "domain": 3,
      "stem": "An executive assistant needs a list of every open commitment the company made to one supplier by email over the past month. The threads are spread across her Gmail inbox. Which capability fits best?",
      "options": [
        "An Artifact, which can show the commitments as a tracker she can share.",
        "Memory, since Claude may recall the supplier from earlier chats with her.",
        "Plain chat, pasting in the few most recent emails she can find quickly.",
        "A Gmail connector, so that Claude can search the threads within her access."
      ],
      "answer": 3,
      "explanation": "D is right because a connector lets Claude search and read the relevant email threads directly, within the user's own access.\n\nA fails because an Artifact is an output form and does not retrieve the emails.\n\nB fails because memory holds preferences and context, not the content of a month of email threads.\n\nC fails because pasting only the most recent emails misses commitments made in older threads.",
      "sources": []
    },
    {
      "id": "associate-foundations-practica-1-52",
      "scenario": "",
      "domain": 2,
      "stem": "A policy coordinator at a housing nonprofit asks Claude for a briefing on a proposed rent-stabilization ordinance before a council hearing. Every argument and quotation in the briefing comes from landlord associations; tenant groups and the city's own analysis are not mentioned. What is the right response?",
      "options": [
        "Use it as written, since landlord associations are the most directly affected party and their views matter most at the hearing.",
        "Treat it as one-sided: ask for each side's main positions with sources, check those sources, and balance the briefing before use.",
        "Ask Claude whether the briefing is balanced and treat its answer as the review, since it can see which sources it drew on.",
        "Drop the briefing and rely on her own knowledge of the ordinance, since the slant shows Claude cannot be used for policy work."
      ],
      "answer": 1,
      "explanation": "B is right because a briefing that draws on only one group of interested parties shows bias through one-sided framing, so the missing perspectives must be requested and every source checked independently before use.\n\nA fails because one party being directly affected does not make its view the full picture a hearing needs.\n\nC fails because Claude's own judgment of its balance is not an independent review.\n\nD fails because the gap can be fixed with targeted direction and source checks, and dropping the draft loses its useful, supported content.",
      "sources": []
    },
    {
      "id": "associate-foundations-practica-1-53",
      "scenario": "",
      "domain": 4,
      "stem": "A stakeholder with little AI experience asks whether Claude can read thousands of contracts and 'flag all risky clauses with certainty'. What should the response be?",
      "options": [
        "Yes: with the most capable model and extended thinking switched on, it can flag risky clauses reliably enough for the team to skip legal review.",
        "No: AI cannot reliably interpret legal language, so contract review has to stay fully manual until the firm buys specialist legal tools.",
        "Yes, provided the contracts are uploaded as searchable PDFs: it will find every risky clause, because it reads each word of every contract.",
        "It can speed up a first-pass review and surface likely risky clauses, but a lawyer must verify them; set expectations on coverage and accuracy."
      ],
      "answer": 3,
      "explanation": "D is right because it describes a realistic benefit, the limits on coverage and accuracy, and the lawyer's retained oversight.\n\nA fails because model capability does not provide certainty or remove legal review.\n\nB fails because it understates a real first-pass benefit.\n\nC fails because reading every word does not guarantee that every risky clause is recognized.",
      "sources": []
    },
    {
      "id": "associate-foundations-practica-1-54",
      "scenario": "",
      "domain": 3,
      "stem": "A sales director has memory turned on and wants to stop repeating herself at the start of new chats. Which of these is the best fit to leave to memory?",
      "options": [
        "This quarter's sales targets for each of the twelve account managers on her team.",
        "The exact wording of the contract clause that a key client approved last week.",
        "Her standing preference for British spelling and short bullet-point summaries.",
        "The latest exchange rates she uses when quoting prices to overseas clients."
      ],
      "answer": 2,
      "explanation": "C is right because memory suits stable preferences that apply across many chats and do not need to be exact or current.\n\nA fails because targets change each quarter and must be exact, so they belong in a maintained source such as Project knowledge.\n\nB fails because approved wording must be reproduced exactly, so it should be kept in a document and supplied, not recalled from memory.\n\nD fails because exchange rates change constantly and need a current source.",
      "sources": []
    },
    {
      "id": "associate-foundations-practica-1-55",
      "scenario": "",
      "domain": 2,
      "stem": "An HR coordinator used Claude to draft this year's internal benefits enrollment guide, including premium amounts and the eligibility rules for dependants. Employees will make their enrollment choices based on it. Which two review steps fit the risk? (Choose two.)",
      "options": [
        "A quick skim for tone, since the guide is internal and employees can ask HR if something looks wrong.",
        "Asking Claude to recheck every premium amount in its own draft and confirm that the totals are correct.",
        "Checking each premium amount against the insurer's current rate sheet before the guide is circulated.",
        "Adding a footer that says the guide was drafted with AI and may contain errors, then circulating it.",
        "Having the benefits lead confirm the dependant eligibility rules, since an error would affect people's cover."
      ],
      "answer": [
        2,
        4
      ],
      "explanation": "C is right because exact figures that people act on must be checked against an authoritative source.\n\nE is right because an interpretation of eligibility rules with consequences for people's cover needs a qualified human, so it is escalated.\n\nA fails because an internal audience does not make the stakes low when people make financial decisions from the guide.\n\nB fails because Claude checking its own draft is not independent verification.\n\nD fails because a disclaimer does not remove the accountability for accurate figures and rules.",
      "sources": []
    },
    {
      "id": "associate-foundations-practica-1-56",
      "scenario": "",
      "domain": 1,
      "stem": "A training coordinator asks Claude for a one-page onboarding checklist for new warehouse staff. The structure, tone and length are right, but two items use the company's old shift names. What is the best next step?",
      "options": [
        "Reply in the same chat with the current shift names and ask Claude to update only those two items.",
        "Start a new chat with a fully rewritten prompt, since any error means the first prompt was poorly specified.",
        "Switch to a more capable model and regenerate the checklist so that it picks up the current shift names.",
        "Regenerate the checklist in the same chat a few times and keep the version that happens to use the new names."
      ],
      "answer": 0,
      "explanation": "A is right because the direction is right and only one detail is wrong, so a targeted follow-up in the same chat fixes the cause, which is missing context about the new names.\n\nB fails because restarting throws away a draft that is already fit for purpose; a restart suits a conversation built on wrong assumptions.\n\nC fails because no model can know internal shift names it was not given.\n\nD fails because regenerating without the new names leaves the gap in place and relies on luck.",
      "sources": []
    },
    {
      "id": "associate-foundations-practica-1-57",
      "scenario": "",
      "domain": 5,
      "stem": "A team is setting up a Project for drafting grant applications. They have a 12-page funder guideline, a standing rule that every draft must follow a specific five-section structure, and a tone preference of plain, confident language. Where should each requirement go?",
      "options": [
        "The guideline into Project instructions; the structure and tone rules into a memory entry Claude can recall.",
        "All three into one document uploaded as knowledge, with a line in it telling Claude to apply the rules.",
        "The guideline into knowledge; the structure and tone rules pasted into the first message of each chat.",
        "The guideline into Project knowledge; the structure and tone rules into Project instructions."
      ],
      "answer": 3,
      "explanation": "D is right because reference documents belong in knowledge and standing behavior belongs in instructions.\n\nA fails because a 12-page guideline is reference material, not instructions, and memory is not where standing rules are reliably kept.\n\nB fails because rules buried in a reference document are followed less reliably than instructions.\n\nC fails because pasting the rules into each chat depends on every user remembering, so outputs vary.",
      "sources": []
    },
    {
      "id": "associate-foundations-practica-1-58",
      "scenario": "",
      "domain": 6,
      "stem": "A department uses Claude to screen internal job applicants. A manager notices the shortlists consistently favor candidates from one background. Which two actions best address the ethical risk? (Choose two.)",
      "options": [
        "Pause automated shortlisting and have people review the process for bias.",
        "Run the shortlisting several more times and average the results to smooth out the bias.",
        "Require human decision makers and check outcomes against fairness criteria.",
        "Ask Claude whether its shortlists are biased and rely on its assessment.",
        "Stop telling applicants that AI is involved in the shortlisting process."
      ],
      "answer": [
        0,
        2
      ],
      "explanation": "A is right because the risk should be stopped and examined.\n\nC is right because humans decide and outcomes are monitored against fairness criteria.\n\nD fails because self-assessment is not independent.\n\nE fails because hiding AI involvement adds a transparency failure.\n\nB fails because repetition does not remove a systematic bias.",
      "sources": []
    },
    {
      "id": "associate-foundations-practica-1-59",
      "scenario": "",
      "domain": 2,
      "stem": "A product manager notices that Claude's competitor summary says Company X has 'about 40% market share' in one paragraph and describes it as 'a small niche player' in another. What does this most likely indicate, and what should she do?",
      "options": [
        "A formatting glitch from combining two drafts, which can be fixed by deleting one of the two sentences.",
        "An internal inconsistency, so the content is unreliable: trace each claim to a source and fix or drop what is unsupported.",
        "A sign that the model is weak at market analysis, so she should rerun the same summary on a more capable model and compare.",
        "Proof that the summary is unreliable throughout, so every statement in it should be treated as false."
      ],
      "answer": 1,
      "explanation": "B is right because contradictions are a red flag requiring source checks.\n\nA fails because contradictory facts are a content problem, not formatting.\n\nD fails because inconsistency does not prove all content wrong.\n\nC fails because swapping models does not resolve which claim is true.",
      "sources": []
    },
    {
      "id": "associate-foundations-practica-1-60",
      "scenario": "",
      "domain": 2,
      "stem": "Between meetings, a project manager asks Claude for a polite two-sentence way to decline a vendor's lunch invitation. She will paste it into a reply on her phone. Which output form fits best?",
      "options": [
        "An inline chat reply with the two sentences, ready to copy.",
        "An Artifact containing the message, so that she can refine it later.",
        "A formatted document produced by the team's letter-writing Skill.",
        "A table comparing three versions of the message by tone and length."
      ],
      "answer": 0,
      "explanation": "A is right because a short, one-off message is best returned inline, where she can copy it straight into her reply.\n\nB fails because an Artifact suits standalone content that will be iterated on or shared, not two sentences.\n\nC fails because a Skill's formatted document is built for recurring documents with a set structure.\n\nD fails because a comparison table adds work and does not fit the channel she will paste into.",
      "sources": []
    },
    {
      "id": "associate-foundations-practica-1-61",
      "scenario": "",
      "domain": 4,
      "stem": "An operations analyst built a Claude workflow that only she understands, and she is about to move teams. Which two actions best support a smooth handover? (Choose two.)",
      "options": [
        "Keep her prompts in her personal notes and send them to the successor when asked.",
        "Share the Project instructions, knowledge and Skill with the new owner, with permission to edit them.",
        "Tell her successor to ask Claude in the Project how the workflow was set up and why.",
        "Delete the Project and have the successor rebuild it from scratch to avoid confusion.",
        "Document the workflow's purpose, inputs, the review checks, and its known limits."
      ],
      "answer": [
        1,
        4
      ],
      "explanation": "E is right because a colleague needs the purpose, inputs, checks and limits.\n\nB is right because the configuration and edit rights must transfer.\n\nC fails because Claude does not hold the setup history in a reliable way.\n\nD fails because it destroys the workflow.\n\nA fails because private notes cannot be used by the new owner.",
      "sources": []
    },
    {
      "id": "associate-foundations-practica-1-62",
      "scenario": "",
      "domain": 4,
      "stem": "A foundation's grants team is redesigning its review cycle with Claude. The steps include formatting the applicant summary table, scoring applications against published criteria and deciding who is funded, and writing decline letters to unsuccessful applicants. Which assignment best follows the delegation criteria?",
      "options": [
        "Claude formats the table and decides funding from its scores; staff review the decline letters before they are sent.",
        "Claude formats the table and writes the decline letters, which are sent automatically once the funding decision is entered.",
        "Claude formats the table; staff decide funding; Claude drafts decline letters that staff review before they are sent.",
        "Staff keep all three steps, since every step touches applicants, and Claude only proofreads the final letters."
      ],
      "answer": 2,
      "explanation": "C is right because formatting is low-stakes and reversible (AI-executed), the funding decision is consequential and needs accountable people (human-retained), and decline letters go to applicants, so Claude drafts and staff review them (human-reviewed).\n\nA fails because it hands Claude the funding decision.\n\nB fails because sensitive letters to applicants go out with no review.\n\nD fails because it under-delegates formatting and drafting that Claude can do safely.",
      "sources": []
    },
    {
      "id": "associate-foundations-practica-1-63",
      "scenario": "",
      "domain": 6,
      "stem": "A procurement analyst receives an unlabelled spreadsheet from the treasury team and wants code-executed analysis of supplier payment timing. Besides dates and amounts, it holds supplier bank account numbers and contact names. The analysis needs only supplier IDs, invoice dates, payment dates and amounts. What should she do first?",
      "options": [
        "Upload the full file, since supplier bank details are company data rather than personal data and need no special handling.",
        "Confirm the file's classification with treasury under the data policy, then upload only the columns the analysis needs.",
        "Keep the contact names so results can be followed up, but replace each bank account number with its last four digits.",
        "Ask treasury to send the file password-protected, then upload it unchanged once she has opened it on her laptop."
      ],
      "answer": 1,
      "explanation": "B is right because data protection starts with classification under policy, and the analysis needs only four columns, so the rest should not be shared.\n\nA fails because the file is unlabelled and holds contact names and account numbers, so she cannot assume it needs no handling.\n\nC fails because the analysis needs neither contact names nor bank details, so sharing them in any form is more than the minimum.\n\nD fails because protecting the file in transit does not change what is uploaded to the AI tool.",
      "sources": []
    },
    {
      "id": "associate-foundations-practica-1-64",
      "scenario": "",
      "domain": 3,
      "stem": "Which statement about model and effort choice is most accurate for a team that handles both quick formatting jobs and complex analysis?",
      "options": [
        "Match tier and effort to each task's complexity and stakes, keeping the stronger, higher-effort option for complex work.",
        "Move every task to the newest model as soon as it is released, since newer versions handle all kinds of work better.",
        "Use the most capable model for every task, so that output quality is not the limiting factor for anyone on the team.",
        "Use the lightest model for every task and rely on human review to catch whatever it gets wrong."
      ],
      "answer": 0,
      "explanation": "A is right because matching to complexity and stakes balances quality, speed and cost.\n\nC fails because it spends more than routine work needs.\n\nD fails because complex analysis may suffer, and review cannot supply missing reasoning depth.\n\nB fails because release date is not a selection criterion.",
      "sources": []
    },
    {
      "id": "associate-foundations-practica-1-65",
      "scenario": "",
      "domain": 6,
      "stem": "A support lead wants to analyze a batch of customer chat transcripts for common issues. They contain names, phone numbers and sometimes health details typed by customers. Which approach best fits good practice?",
      "options": [
        "Ask the support leads to sign a confidentiality note, then upload the raw transcripts so that the analysis can start later today.",
        "Upload the transcripts with an instruction telling Claude to ignore names, phone numbers and any health details.",
        "Redact or anonymize identifiers and sensitive details first, including in free text, and share only what the analysis needs.",
        "Remove the names column from the export and upload the rest, since phone numbers alone do not identify anyone."
      ],
      "answer": 2,
      "explanation": "C is right because minimizing and anonymizing before upload, including free text, is the protective step.\n\nA fails because an internal confidentiality note does not change that identifiers and health details are disclosed to the tool.\n\nB fails because an instruction to ignore data does not stop it being disclosed.\n\nD fails because phone numbers are identifiers, and names and health details typed in the free text remain.",
      "sources": []
    },
    {
      "id": "associate-foundations-practica-1-66",
      "scenario": "",
      "domain": 4,
      "stem": "An analyst used Claude's research capability to compile market context for a plan. The report is well structured with many claims and some inline citations, but several claims have no source. What should she do before using it in her deliverable?",
      "options": [
        "Ask Claude to add citations to the uncited claims, then use the report in the deliverable, since every claim would then have a source.",
        "Rerun the research asking for more citations, and use whichever of the two reports cites more sources overall.",
        "Use the report as is, with a footnote saying the market context was compiled with AI research and may contain errors.",
        "Keep cited claims after spot-checking the sources, and either find a source for the uncited claims or remove or flag them."
      ],
      "answer": 3,
      "explanation": "D is right because cited claims still need their sources checked, and unsupported claims need a source or must be removed or flagged.\n\nA fails because citations added after the fact may be invented or may not support the claim.\n\nB fails because more citations is not the same as verified citations.\n\nC fails because a disclaimer does not verify anything, and she remains accountable for the deliverable.",
      "sources": []
    },
    {
      "id": "associate-foundations-practica-1-67",
      "scenario": "",
      "domain": 2,
      "stem": "A grants officer uses Claude's research capability to build a background section. The report contains a direct quotation attributed to a named city official, with a link. Before putting the quote in a funding application, what should she do?",
      "options": [
        "Trust it, because research reports link each claim to the source it was drawn from.",
        "Open the linked source and confirm the quote and its attribution appear there, adjusting or removing it if not.",
        "Ask Claude to re-read its research report and confirm whether the quotation and the attribution are accurate.",
        "Paraphrase the quotation in her own words and keep the attribution to the official."
      ],
      "answer": 1,
      "explanation": "B is right because a quote and link are checked by opening the source.\n\nA fails because the presence of a link does not mean the page supports the claim.\n\nC fails because self-confirmation is not independent verification.\n\nD fails because paraphrasing a quote that may not exist still attributes words to a real person.",
      "sources": []
    },
    {
      "id": "associate-foundations-practica-1-68",
      "scenario": "",
      "domain": 1,
      "stem": "A facilities manager must choose between two cleaning contractors. She asks Claude to 'write a strong case for Contractor A', then uses the result to brief her director. The director points out that the brief ignores A's higher cost and weaker references. What is the most accurate diagnosis?",
      "options": [
        "Missing context: she should have attached both contractors' bids so that Claude could make a stronger case for A.",
        "An ambiguous instruction: 'strong' was undefined, so Claude made the case longer rather than more persuasive.",
        "Wrong strategy for the task: she asked for advocacy when she needed a balanced comparison against her criteria.",
        "The model was too weak for procurement work, so a more capable model would have flagged the cost difference."
      ],
      "answer": 2,
      "explanation": "C is right because a decision needs a side-by-side evaluation against stated criteria, while a request for a persuasive case tells Claude to present one side, which it did.\n\nA fails because more source material would only strengthen the one-sided case she asked for.\n\nB fails because the brief did what 'a strong case' asks; the problem is the kind of task requested, not an undefined word.\n\nD fails because the output followed the request, so another model would also argue for A.",
      "sources": []
    },
    {
      "id": "associate-foundations-practica-1-69",
      "scenario": "",
      "domain": 4,
      "stem": "A team finishes the research and analysis stages for a market-entry plan and now needs a synthesis. Which request best turns the work into an actionable plan?",
      "options": [
        "Summarize every research finding and analysis result in one long document, grouped by source, so that leadership can draw its own conclusions.",
        "Using the confirmed findings and stated constraints, propose a phased plan with owners, timing, risks and open decisions, and flag assumptions.",
        "Recommend the single best market to enter and forecast its first-year revenue to the dollar, so that the board has one clear number to approve.",
        "Write an executive narrative that makes the strongest possible case for entry, leaving out the risks so the message stays clear."
      ],
      "answer": 1,
      "explanation": "B is right because it ties the synthesis to verified inputs and produces an actionable structure with owners, timing, risks and assumptions.\n\nA fails because a summary of findings is not a plan.\n\nC fails because a point revenue forecast overstates what the analysis can support.\n\nD fails because leaving out risks makes the plan one-sided and hides the decisions leadership must make.",
      "sources": []
    },
    {
      "id": "associate-foundations-practica-1-70",
      "scenario": "",
      "domain": 3,
      "stem": "A communications manager uses memory and has a Project for formal investor updates. Drafts in that Project have started using the casual tone and nicknames she uses in everyday chats outside projects. Which two actions best restore memory quality for the investor work? (Choose two.)",
      "options": [
        "Delete the old everyday chats where she used the casual tone, which removes what was remembered from them.",
        "Turn off 'Use account memory' for the investor Project so that it draws only on its own Project memory.",
        "Switch the investor Project to a more capable model, which keeps the formal tone apart from her other work.",
        "Use incognito chats for her everyday work from now on, which also clears what memory already holds.",
        "Review the investor Project's own memory and edit or delete any entries that record a casual style."
      ],
      "answer": [
        1,
        4
      ],
      "explanation": "B is right because a Project uses its own memory together with account memory from chats outside projects, and turning off 'Use account memory' keeps the investor Project separate.\n\nE is right because maintaining memory quality means reviewing stored entries and editing or deleting those that do not fit the work.\n\nA fails because deleting a conversation does not remove the memory entries generated from it.\n\nC fails because the tone comes from stored memory, which a model change does not fix.\n\nD fails because incognito chats only keep new chats out of memory; they do not remove what is already stored.",
      "sources": []
    }
  ]
};
