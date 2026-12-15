// Claude Certified Associate – Foundations · official sample questions from the exam guide
// Source: https://cc.sj-cdn.net/instructor/6nizmqk8tpzpfjvt6qmmav7rh/public/1794946609/Claude_Certified_Associate_-_Foundations_Exam_Guide_Updated_Dec_7.pdf
window.EXAM_DATA = {
  "id": "associate-foundations/official",
  "name": "Official sample questions",
  "kind": "samples",
  "title": "Claude Certified Associate – Foundations",
  "subtitle": "Official sample questions · 3 questions",
  "timeLimitSec": 300,
  "passScaled": 720,
  "note": "The 3 sample questions Anthropic publishes in the CCAO-F exam guide (v1.1, effective 7 December 2026), with Anthropic's own answers and rationale. They show the style and difficulty of the real exam but are not drawn from it. The time limit keeps the real exam's pace.",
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
    "name": "Anthropic exam guide",
    "url": "https://cc.sj-cdn.net/instructor/6nizmqk8tpzpfjvt6qmmav7rh/public/1794946609/Claude_Certified_Associate_-_Foundations_Exam_Guide_Updated_Dec_7.pdf"
  },
  "questions": [
    {
      "id": "associate-foundations-official-1",
      "scenario": "",
      "domain": 2,
      "stem": "A marketing manager asks Claude to draft a one-page competitive brief for a client meeting tomorrow, uploading two internal research PDFs as source material. The draft reads well and includes three market-share percentages with named analyst-firm citations, a quotation attributed to a competitor's CEO, and a summary of the client's own product line. The manager has not yet opened the PDFs. Which action should the manager take before the brief goes to the client?",
      "options": [
        "Send the brief as drafted; the named analyst citations and the uploaded source material make the figures trustworthy enough for a first meeting, and the client can request corrections.",
        "Check each cited percentage and the CEO quotation against the uploaded PDFs or an authoritative source, and remove or flag anything that cannot be confirmed.",
        "Ask Claude to confirm that all figures and quotations in the brief are accurate and to add a note stating that the content has been verified.",
        "Delete every number and quotation from the brief so that nothing in it can be wrong, and present the qualitative summary alone."
      ],
      "answer": 1,
      "explanation": "Precise figures with named citations and an attributed quotation are exactly the pattern in which fabricated or confidently invented detail appears, and the brief is an external deliverable for which the manager remains accountable. Independent verification against the uploaded sources or an authoritative external source separates verified claims from unverified ones. Sending the draft unchecked (A) relies on the presence of citations rather than their accuracy; asking Claude to confirm its own output (C) is not independent confirmation; stripping every specific (D) discards value without distinguishing what is supported from what is not.",
      "sources": []
    },
    {
      "id": "associate-foundations-official-2",
      "scenario": "",
      "domain": 5,
      "stem": "A team's Client Proposals Project has produced consistent, well-formatted drafts for six months. Over the past three weeks, drafts have begun citing a pricing schedule the company retired last quarter and occasionally use terminology from a different client's engagement. The Project instructions have not been edited, and the proposal-formatting Skill attached to the Project is unchanged. Which action should the team take first?",
      "options": [
        "Rewrite the Project instructions with stricter formatting and terminology rules, since instruction drift is the usual cause of inconsistent drafts.",
        "Remove the formatting Skill and rely on per-request prompting until a new version of the Skill is published.",
        "Replace the retired pricing document in the Project's knowledge and delete the memories that reference the other client.",
        "Switch to a more capable model, raise the effort level, and regenerate the recent drafts to see whether quality recovers."
      ],
      "answer": 2,
      "explanation": "The two symptoms point to two configuration layers. Citing a retired pricing schedule is the signature of a stale knowledge source; terminology from another client's engagement is the signature of memory accumulated across workstreams. Replacing the document and clearing the cross-client memories addresses both. The instructions (A) and the Skill (B) are unchanged, so they cannot explain a change in output; a different model or effort level (D) affects reasoning quality, not whether the Project is grounded in current, correctly scoped knowledge.",
      "sources": []
    },
    {
      "id": "associate-foundations-official-3",
      "scenario": "",
      "domain": 6,
      "stem": "An HR business partner wants to use Claude's code-executed analysis to identify attrition patterns in a spreadsheet export that contains employee names, home addresses, salaries, performance ratings, and free-text exit-interview comments. Organizational policy classifies employee personal data as confidential and permits AI analysis only on de-identified data. Which approach is consistent with policy?",
      "options": [
        "Upload the file as-is in an incognito chat, since incognito chats are excluded from conversation history and memory and leave no record after the session.",
        "De-identify the export before uploading — remove names and addresses, replace identifiers with codes, and screen the exit-interview comments — and set memory controls to match the sensitivity of the work.",
        "Upload the full file to a Project restricted to the HR team so that only authorized colleagues can see the data and the results.",
        "Ask Claude to anonymize the data itself after upload, then delete the original file from the conversation."
      ],
      "answer": 1,
      "explanation": "Policy requires de-identification before AI analysis, so the data must be transformed before it is shared, and free-text comments are a non-obvious source of identifying detail that must be reviewed. Incognito chats (A) control retention and memory but do not change what is disclosed. Restricting a Project to the HR team (C) controls who sees results but still uploads identifiable data. Asking Claude to anonymize after upload (D) shares the confidential data before any protection is applied.",
      "sources": []
    }
  ]
};
