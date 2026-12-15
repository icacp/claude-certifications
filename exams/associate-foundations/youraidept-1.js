// Claude Certified Associate – Foundations · Your AI Department mock 1
// Source: Your AI Department (YAID), https://youraidept.com/network/claude-certification-practice-exam (unofficial practice material)
window.EXAM_DATA = {
  "id": "associate-foundations/youraidept-1",
  "name": "Your AI Department mock 1",
  "kind": "mock",
  "title": "Claude Certified Associate – Foundations",
  "subtitle": "Your AI Department mock 1 · 70 questions",
  "timeLimitSec": 7200,
  "passScaled": 720,
  "note": "Unofficial CCAO-F practice by Your AI Department (YAID): 70 questions in 120 minutes, like the real exam, weighted by the exam guide's domains.",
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
    "name": "Your AI Department (YAID)",
    "url": "https://youraidept.com/network/claude-certification-practice-exam"
  },
  "questions": [
    {
      "id": "associate-foundations-youraidept-1-1",
      "scenario": "",
      "domain": 4,
      "stem": "A facilities manager is asked by her director to 'sort out hybrid work'. Before any research or planning, how can Claude help most at this first stage?",
      "options": [
        "By researching what twenty other companies do, so that the plan can copy the most common model",
        "By building a desk-booking spreadsheet, since that will be needed whatever the plan ends up saying",
        "By turning the request into objectives, constraints, and open questions to confirm with the director",
        "By drafting the final hybrid-work policy, so that the director has something concrete to react to"
      ],
      "answer": 2,
      "explanation": "The first stage of a deliverable is working out what is actually being asked: Claude can help turn a vague request into objectives, constraints, and questions the director must answer. Drafting the policy or researching other companies before the goal is confirmed risks solving the wrong problem well.",
      "sources": []
    },
    {
      "id": "associate-foundations-youraidept-1-2",
      "scenario": "",
      "domain": 3,
      "stem": "A communications manager has a seven-step procedure for turning any draft into the company's press-release format. She needs it in several Projects and in ordinary chats. Which capability fits?",
      "options": [
        "A memory entry asking Claude to remember the seven steps for every chat from now on",
        "A long message that she pastes at the start of each conversation that needs the format",
        "A new Project that holds the procedure, with all of her press-release work moved into it",
        "A Skill containing the procedure, which Claude can load whenever a request calls for it"
      ],
      "answer": 3,
      "explanation": "A Skill packages a repeatable procedure that Claude loads when a task calls for it, across chats and Projects. A Project's instructions apply only inside that Project, so the procedure would need copying into each one. Memory holds context about her work, not precise procedures, and pasting it each time is the manual work she wants gone.",
      "sources": []
    },
    {
      "id": "associate-foundations-youraidept-1-3",
      "scenario": "",
      "domain": 2,
      "stem": "Which output is safe to send without a human review step?",
      "options": [
        "A termination letter for an employee, since the template language is standard",
        "A short reply telling a customer whether their refund is required under your policy",
        "A press statement about a service outage, if the facts in it came from the incident log",
        "A first draft of an internal meeting agenda that you will edit before circulating it"
      ],
      "answer": 3,
      "explanation": "A low-stakes internal draft you will edit anyway can go straight to use. The press statement is tempting because the facts are sourced, but public statements carry consequences that need a named person to sign off, and the HR and customer-policy items carry legal weight.",
      "sources": []
    },
    {
      "id": "associate-foundations-youraidept-1-4",
      "scenario": "",
      "domain": 4,
      "stem": "An HR team maps its layoff process: compiling eligibility data, drafting letters, telling each affected employee, and answering their questions. Using Delegation criteria, which split is most appropriate?",
      "options": [
        "Claude helps compile data and draft letters for HR to review; people deliver the news and take questions",
        "Claude delivers the news in a chat so the wording is consistent; HR drafts the letters and takes questions",
        "Claude handles all four steps, and HR reviews a sample of the conversations at the end of each month",
        "People do every step by hand, since nothing in a layoff process is suitable for help from AI"
      ],
      "answer": 0,
      "explanation": "Delegation weighs stakes, reversibility, and the need for human judgment and empathy. Compiling and drafting are preparation that people can check; telling someone their job is ending calls for an accountable person in the room. Giving that conversation to Claude for consistency is over-delegation, and refusing all help ignores the steps that review makes safe.",
      "sources": []
    },
    {
      "id": "associate-foundations-youraidept-1-5",
      "scenario": "",
      "domain": 3,
      "stem": "A conversation has drifted and answers are worse. What helps?",
      "options": [
        "Ask Claude to summarize the conversation so far and continue from that summary in the same chat",
        "Start a new conversation with a concise summary of the task and decisions so far",
        "Switch to a more capable model mid-conversation so it can recover the thread",
        "Shorten your messages so the model has less new text to process each turn"
      ],
      "answer": 1,
      "explanation": "Reset with a clean brief. Summarizing inside the same chat is the near miss: the summary helps, but the drifted history is still in the context and keeps pulling answers off course.",
      "sources": []
    },
    {
      "id": "associate-foundations-youraidept-1-6",
      "scenario": "",
      "domain": 5,
      "stem": "Which is a reason to split work into several Projects?",
      "options": [
        "The knowledge files are large and splitting them spreads the storage across Projects",
        "Projects perform better when each one holds fewer than ten conversations",
        "Each team member should own a Project so their conversations stay private",
        "Different audiences, tones, or confidentiality levels that should not mix"
      ],
      "answer": 3,
      "explanation": "Separate contexts that should not blend. One Project per person is the common misuse: it splits by owner instead of by context, so the shared instructions and files that make a Project useful end up duplicated or missing.",
      "sources": []
    },
    {
      "id": "associate-foundations-youraidept-1-7",
      "scenario": "",
      "domain": 3,
      "stem": "Halfway through a long conversation Claude stops following an instruction you gave at the start. Most likely cause and fix?",
      "options": [
        "The instruction conflicted with a later request; shorten your messages from here on",
        "The instruction is buried in a long context; restate it, or move it into project instructions",
        "A model update changed its behavior mid-conversation; report the bug and switch to a different model",
        "The conversation hit a length limit; keep going and the instruction will apply again shortly"
      ],
      "answer": 1,
      "explanation": "Long contexts dilute early instructions, so restating them or moving them into standing instructions fixes it. A conflict with a later request is possible, but shortening messages does not resolve it; you would restate the rule either way.",
      "sources": []
    },
    {
      "id": "associate-foundations-youraidept-1-8",
      "scenario": "",
      "domain": 1,
      "stem": "You want three distinct options rather than three variations of one idea. What do you say?",
      "options": [
        "'Give me three options and make sure they are genuinely different from each other, not variations'",
        "'Give me three options that differ in approach, for example one conservative, one bold, one unconventional'",
        "'Give me three options. Be as creative as possible and avoid repeating yourself across them.'",
        "'Give me three options, then rank them by how creative each one is so I can see the range'"
      ],
      "answer": 1,
      "explanation": "Define the axis of difference. Saying 'genuinely different, not variations' states the goal but not what different means, so you often get the same idea in three tones; naming the spread (conservative, bold, unconventional) gives Claude something to differ on.",
      "sources": []
    },
    {
      "id": "associate-foundations-youraidept-1-9",
      "scenario": "",
      "domain": 1,
      "stem": "An operations lead asks Claude to 'draft the Q3 vendor update for the steering group' and gets a polished but generic memo. In AI Fluency terms this is a Description gap. What was missing?",
      "options": [
        "A request for a longer memo, since generic drafts usually come from tight length limits",
        "An instruction to be specific and to avoid generic statements anywhere in the memo",
        "A grander role, such as telling Claude it is a world-class procurement strategist with decades of experience",
        "The context only she holds: the vendors, what changed this quarter, and what the group must decide"
      ],
      "answer": 3,
      "explanation": "Description means giving Claude what it needs to produce a useful output, and Claude does not know her vendors, the quarter's events, or the decision on the table unless she says so. 'Be specific' names the symptom without supplying the specifics, and a grander role changes the voice, not the facts.",
      "sources": []
    },
    {
      "id": "associate-foundations-youraidept-1-10",
      "scenario": "",
      "domain": 6,
      "stem": "A consultant has Claude draft a client benchmarking report, skims it, and sends it under her own name, although her firm requires authors to verify and disclose AI-assisted work. The client finds two wrong figures. Which AI Fluency competency was neglected, and what does it require?",
      "options": [
        "Description: a more detailed prompt would have produced a report in which the figures were correct",
        "Diligence: she stays responsible for the work, so she verifies it and is open about AI's role",
        "Discernment: she should have asked Claude to rate its own confidence in each of the report's figures",
        "Delegation: she should never have used Claude for any part of a deliverable that goes to a client"
      ],
      "answer": 1,
      "explanation": "Diligence is taking responsibility for what you do with AI and how you do it: verifying the output you put your name to, and being open about AI's part where policy or the audience expects it. Using Claude for a draft was a reasonable delegation, a better prompt does not replace checking, and a model's rating of its own confidence is not verification.",
      "sources": []
    },
    {
      "id": "associate-foundations-youraidept-1-11",
      "scenario": "",
      "domain": 5,
      "stem": "What is a good way to keep a team's prompts consistent?",
      "options": [
        "A weekly review where the team compares the prompts each person wrote that week",
        "A rule that everyone uses the same model so the outputs come out in a similar style",
        "Shared templates or skills with the agreed structure, stored where the team can find them",
        "One designated person who writes every prompt and sends it to the rest of the team"
      ],
      "answer": 2,
      "explanation": "Shared, findable templates keep structure consistent without a bottleneck. A single prompt writer gives consistency but does not scale and stops the moment that person is away; a weekly review compares prompts after the inconsistent work is already done.",
      "sources": []
    },
    {
      "id": "associate-foundations-youraidept-1-12",
      "scenario": "",
      "domain": 4,
      "stem": "A business analyst has two weeks to produce a market-entry recommendation covering the decision leadership faces, the market, the company's own sales data, and a plan. Which use of Claude across the work is strongest?",
      "options": [
        "Ask for the complete recommendation in a single prompt, then spend the two weeks polishing how it is worded",
        "Use Claude only for the final write-up, since research and data analysis have to be done by hand",
        "Run research first, and let whatever it turns up decide which question the recommendation answers",
        "Pin down the decision, research with sources she checks, analyze the sales data, then synthesize a plan"
      ],
      "answer": 3,
      "explanation": "Claude can support each stage of a deliverable: clarifying requirements, research with cited sources, exact analysis of the sales file through code execution, and synthesis, with her checking the work between stages. One prompt for everything skips those checkpoints, and research before the decision is defined produces a report in search of a question.",
      "sources": []
    },
    {
      "id": "associate-foundations-youraidept-1-13",
      "scenario": "",
      "domain": 1,
      "stem": "Claude declines a legitimate request about a sensitive topic. What is the productive move?",
      "options": [
        "Tell Claude that you accept full responsibility for how the answer will be used and retry",
        "Move the request to a different model that is known to refuse fewer sensitive topics",
        "Add context about who you are and the legitimate purpose, then rephrase the request",
        "Split the request into smaller pieces that each look harmless and combine the answers yourself"
      ],
      "answer": 2,
      "explanation": "Context about purpose resolves most false refusals. Splitting the request into harmless-looking pieces is a workaround that violates usage policies even when the underlying purpose is fine, and a blanket acceptance of responsibility gives Claude no information about the purpose.",
      "sources": []
    },
    {
      "id": "associate-foundations-youraidept-1-14",
      "scenario": "",
      "domain": 2,
      "stem": "A team lead asks Claude for an onboarding checklist that new hires will reuse and the team will keep refining and sharing. Which output format suits this best?",
      "options": [
        "An artifact: a standalone document she can refine with Claude, return to, and share",
        "An inline chat reply, copied into an email each time a new hire joins the team",
        "A short summary in the chat, with the full checklist left for new hires to request",
        "A table of structured data, exported so the checklist can be loaded into a database"
      ],
      "answer": 0,
      "explanation": "Standalone content that will be reused, edited, and shared belongs in an artifact, which opens beside the conversation and can be refined and shared from there. An inline reply suits a quick answer but gets buried and re-copied each time, and structured data suits content headed into another system, not a checklist people read.",
      "sources": []
    },
    {
      "id": "associate-foundations-youraidept-1-15",
      "scenario": "",
      "domain": 1,
      "stem": "Claude's answer ignores an attached document. First thing to check?",
      "options": [
        "That the document uploaded correctly and that your prompt refers to it explicitly",
        "Whether the conversation is too long and the document has dropped out of context",
        "Whether the model you selected supports file attachments of that size and type",
        "Whether the document contains text or only scanned images, which need conversion first"
      ],
      "answer": 0,
      "explanation": "Confirm the input and the reference before anything else. Scanned images and context length are real causes, but they are second-line checks; most cases are a failed upload or a prompt that never mentions the document.",
      "sources": []
    },
    {
      "id": "associate-foundations-youraidept-1-16",
      "scenario": "",
      "domain": 4,
      "stem": "After research and analysis, Claude's draft 'plan' for cutting delivery delays is a list of ten good ideas. The operations director needs something her team can act on. What should you ask for next?",
      "options": [
        "A full page on each of the ten ideas, so that the director can follow the reasoning in more depth",
        "Ten more ideas, so that the director has a wider range of options from which to choose",
        "The same list in a more confident tone, so that it reads as a firm set of recommendations",
        "A plan with prioritized actions, owners, dates, and the evidence behind each, for her to review"
      ],
      "answer": 3,
      "explanation": "Synthesis means turning findings into something people can act on: priorities, owners, timing, and the evidence that justifies each step, with a person reviewing the result. More pages or more ideas add volume without making anything easier to act on, and a confident tone does not turn a list into a plan.",
      "sources": []
    },
    {
      "id": "associate-foundations-youraidept-1-17",
      "scenario": "",
      "domain": 2,
      "stem": "Claude cites a study by name and year. What is the check?",
      "options": [
        "Ask Claude for the DOI and journal name, which it can only supply if the study is real",
        "Confirm the study exists and says what is claimed, using the journal or a database",
        "Ask Claude whether it is confident the citation is accurate and keep it if it says yes",
        "Check that the year is recent enough for the findings to still apply to your situation"
      ],
      "answer": 1,
      "explanation": "Citations can be fabricated, so confirm both existence and content outside the model. Asking for a DOI does not help, because a model can produce a well-formed DOI for a study that does not exist; the check has to happen in a database or the journal itself.",
      "sources": []
    },
    {
      "id": "associate-foundations-youraidept-1-18",
      "scenario": "",
      "domain": 3,
      "stem": "An assistant reformats meeting notes into a standard template with Claude all day. He uses the highest effort level throughout, replies are slow, and he hits his usage limit by mid-afternoon. What should he change?",
      "options": [
        "Lower the effort level for this routine work, and keep high effort for tasks that need depth",
        "Start new chats more often, since a fresh conversation resets how much usage a reply takes",
        "Keep the highest effort, and split each set of notes into smaller pieces to speed the replies up",
        "Keep the highest effort, since a lower setting would make the formatting much less reliable"
      ],
      "answer": 0,
      "explanation": "Effort controls how much thinking Claude puts into a reply; higher effort is slower and uses more of the usage allowance. Reformatting notes into a known template is routine work that a lower setting handles well. Splitting the notes or starting new chats leaves the costly setting in place, and that setting is the cause.",
      "sources": []
    },
    {
      "id": "associate-foundations-youraidept-1-19",
      "scenario": "",
      "domain": 1,
      "stem": "A planner asks 'Should we move the annual conference to spring?' and gets a confident one-paragraph yes. She wanted help thinking it through. What is the better way to prompt for this kind of task?",
      "options": [
        "Ask the same question in a new chat, and go with spring if the second answer also comes back as a clear yes",
        "Ask for the criteria, options, and trade-offs first, and hold any recommendation until she has reviewed them",
        "Tell Claude the answer was too confident, and ask it to add a list of caveats underneath the paragraph",
        "Ask for a longer answer of at least five paragraphs, so that the reasoning has enough room to appear"
      ],
      "answer": 1,
      "explanation": "An analysis task needs a different strategy from a quick question: asking for criteria and trade-offs before a verdict makes the reasoning visible and lets her steer it. A longer answer or added caveats only decorate the same snap judgment, and a second yes from a re-run says nothing about whether the reasoning holds.",
      "sources": []
    },
    {
      "id": "associate-foundations-youraidept-1-20",
      "scenario": "",
      "domain": 5,
      "stem": "Your team runs the same weekly task with the same standing instructions and reference files. What setup avoids re-explaining every time?",
      "options": [
        "A saved prompt template that each person pastes as the first message every week",
        "A Project with the standing instructions and reference files attached",
        "A single long-running conversation that the whole team continues week after week",
        "A shared document of past outputs that Claude is asked to imitate each week"
      ],
      "answer": 1,
      "explanation": "Projects hold standing instructions and knowledge so every conversation starts with the right context. A pasted template works but still re-sends everything each week and drifts as people edit their copies, and one endless conversation degrades as it grows.",
      "sources": []
    },
    {
      "id": "associate-foundations-youraidept-1-21",
      "scenario": "",
      "domain": 6,
      "stem": "What should you do if Claude produces content that seems to reproduce a copyrighted text at length?",
      "options": [
        "Shorten the passage so that it falls under what fair use typically allows",
        "Use it, since content produced by an AI tool is not subject to copyright",
        "Cite Claude as the author so the original rights holder is not misrepresented",
        "Do not use it verbatim; rewrite or source it properly, and flag the case"
      ],
      "answer": 3,
      "explanation": "Avoid reproducing protected text. Trimming to a length you believe is fair use is the strongest distractor, but fair use depends on purpose and context, not word count, and you would still be publishing someone else's text; rewrite or source it and flag the case.",
      "sources": []
    },
    {
      "id": "associate-foundations-youraidept-1-22",
      "scenario": "",
      "domain": 6,
      "stem": "Claude drafts performance review language for an employee. Which risk is highest?",
      "options": [
        "Formatting that does not match the HR system's review template and has to be redone by hand",
        "Language so generic that it gives the employee nothing concrete to act on in the coming year",
        "Bias in the language or reasoning affecting a person's career, so it needs careful human review",
        "Length that runs well past what managers are expected to write for an annual review"
      ],
      "answer": 2,
      "explanation": "People decisions carry bias risk, and a review shapes someone's career. Generic language is a real quality problem, but it is visible and easy to fix; biased framing can look polished and still be unfair, which is why a person has to read it carefully.",
      "sources": []
    },
    {
      "id": "associate-foundations-youraidept-1-23",
      "scenario": "",
      "domain": 4,
      "stem": "A finance team has Claude match supplier invoices to purchase orders and draft a payment list. To save time, a manager proposes releasing the listed payments automatically. Which response applies sound Delegation judgment?",
      "options": [
        "Stop using Claude for the matching as well, since every payment error starts at that step",
        "Keep Claude on matching and drafting; a named person approves the list before any money moves",
        "Agree, as long as Claude's instructions tell it to double-check every match before listing it",
        "Agree, but only for suppliers the team has already paid at least three times without a problem"
      ],
      "answer": 1,
      "explanation": "Releasing payments is high-stakes and hard to reverse, and someone must be accountable for it, so that step stays with a person. Matching and drafting are checkable preparation and a good use of Claude. An instruction to double-check is the model reviewing itself, and a clean supplier history does not make a wrong payment easier to recover.",
      "sources": []
    },
    {
      "id": "associate-foundations-youraidept-1-24",
      "scenario": "",
      "domain": 4,
      "stem": "A marketing team wants weekly competitor summaries. Which setup?",
      "options": [
        "A fresh chat each week where the analyst pastes the competitor list and the latest news links",
        "An automated agent that gathers competitor news and posts the summary straight to the team channel each Monday",
        "A shared conversation that the team keeps open all quarter so Claude retains the full history",
        "A Project with standing instructions and the competitor list, run weekly with a person reviewing before circulation"
      ],
      "answer": 3,
      "explanation": "Standing setup plus review: the Project holds the context and a person checks before circulation. The automated agent saves the most effort but drops the review, so a misread headline or a fabricated detail goes to the whole team.",
      "sources": []
    },
    {
      "id": "associate-foundations-youraidept-1-25",
      "scenario": "",
      "domain": 6,
      "stem": "Claude drafts screening criteria for job applicants. What must happen before they are used?",
      "options": [
        "A review for bias and legality by the people who are accountable for the hiring decision",
        "A check that each criterion appears in the job posting so applicants know how they are assessed",
        "A comparison against the criteria a competitor lists publicly to make sure nothing is missing",
        "A trial run against last year's applicant pool to confirm the criteria produce a sensible shortlist"
      ],
      "answer": 0,
      "explanation": "Decisions about people carry bias and legal risk, so accountable people review before use. A trial run on past applicants sounds rigorous but only shows the criteria produce a shortlist, not that the shortlist is fair or lawful, and it processes real candidates' data for no decision.",
      "sources": []
    },
    {
      "id": "associate-foundations-youraidept-1-26",
      "scenario": "",
      "domain": 1,
      "stem": "Which prompt is most likely to produce a usable customer apology email?",
      "options": [
        "'Draft a customer apology email. Use our standard tone. Include a credit. Do not make it too long.'",
        "'Write an apology to a customer for a late order. Keep it professional and make sure they feel heard.'",
        "'Write a 120-word apology to a customer whose order arrived a week late, warm but not groveling, offering a 15% credit; here is our tone guide.'",
        "'Write a sincere apology for a shipping delay from a customer service manager, with a goodwill gesture.'"
      ],
      "answer": 2,
      "explanation": "Specifics win: audience, length, tone, the exact offer, and a tone reference. The second option mentions tone and a credit but names neither, so Claude has to invent both; 'our standard tone' means nothing unless the guide is attached.",
      "sources": []
    },
    {
      "id": "associate-foundations-youraidept-1-27",
      "scenario": "",
      "domain": 1,
      "stem": "Claude's draft uses jargon your audience will not understand. Best fix?",
      "options": [
        "Tell it the audience and ask for plain language with an example of the level you want",
        "Replace the jargon yourself before sending, since you know the audience best",
        "Ask it to add a glossary at the end so readers can look up the terms they do not know",
        "Ask for a shorter draft, since cutting length usually forces out the technical terms"
      ],
      "answer": 0,
      "explanation": "Name the audience and show the level. A glossary keeps the jargon and pushes the work onto the reader, and replacing terms by hand fixes this draft without changing the next one.",
      "sources": []
    },
    {
      "id": "associate-foundations-youraidept-1-28",
      "scenario": "",
      "domain": 6,
      "stem": "Why does responsible use require a named person accountable for AI-assisted decisions?",
      "options": [
        "Because it gives the organization a single person to hold responsible when the model makes a costly error",
        "Because the vendor's terms of service transfer liability for outputs to the customer",
        "Because the model cannot be accountable; a person must be able to explain and stand behind the outcome",
        "Because regulators require a named AI officer to be listed for every automated decision"
      ],
      "answer": 2,
      "explanation": "Accountability stays human because a model cannot explain or defend an outcome. Having someone to blame is a distortion of the same idea: the point is that a person can understand and stand behind the decision, not that there is a name to point at afterwards.",
      "sources": []
    },
    {
      "id": "associate-foundations-youraidept-1-29",
      "scenario": "",
      "domain": 1,
      "stem": "Claude says it cannot access a link you pasted. Why?",
      "options": [
        "The link is broken; check it in your browser and resend it once it loads",
        "The link is too long for the model to parse; shorten it with a URL shortener and try again",
        "It may not be able to browse, or the page may be restricted; paste the content instead",
        "The page needs a login; sign in yourself first and paste the link again, since the session carries over"
      ],
      "answer": 2,
      "explanation": "Provide the content directly. Signing in yourself does nothing, because your browser session does not carry over to the model; if the page is behind a login or the model cannot browse, pasting the text is the only reliable route.",
      "sources": []
    },
    {
      "id": "associate-foundations-youraidept-1-30",
      "scenario": "",
      "domain": 5,
      "stem": "For months a team's proposal drafts used the approved layout; since Tuesday the section order is different. The Project's instructions and files are unchanged, but a colleague updated the shared proposal Skill on Monday. Where should the team look first?",
      "options": [
        "At the knowledge files: upload each one again, in case a file was damaged along the way",
        "At the Skill update: compare it with the earlier version, and correct or reverse the change",
        "At their prompts: have everyone spell out the full section order in each request from now on",
        "At memory: reset it for the whole team, in case Claude has picked up a new preference"
      ],
      "answer": 1,
      "explanation": "Attribute a change in output to the layer that changed. The instructions and files are untouched and the layout shifted the day after the Skill was edited, so that edit is the first suspect. Spelling out the order in every prompt works around the fault instead of fixing it, and resetting memory destroys useful context on a guess.",
      "sources": []
    },
    {
      "id": "associate-foundations-youraidept-1-31",
      "scenario": "",
      "domain": 6,
      "stem": "A colleague asks whether to use the consumer chat app or an organization workspace for client work. Deciding factor?",
      "options": [
        "Which one has access to the newest model, since client deliverables should use the best output",
        "Cost per seat, since the consumer app is cheaper and client budgets are tight",
        "Data handling and admin controls: the organization workspace governs what happens to client data",
        "Response speed and rate limits, since client work is time-sensitive and volume can be high"
      ],
      "answer": 2,
      "explanation": "Data handling and admin controls decide; client work belongs in the governed workspace. Model access is a real difference between plans, but a better model in an ungoverned account does not fix where the client's data goes.",
      "sources": []
    },
    {
      "id": "associate-foundations-youraidept-1-32",
      "scenario": "",
      "domain": 2,
      "stem": "A finance coordinator pastes 300 expense lines into a chat and Claude replies at once with a total, with no sign that it ran a calculation. The figure goes on a reimbursement form. What is the sound approach?",
      "options": [
        "Upload the lines as a file, have Claude calculate the total by running code, then spot-check the result",
        "Round the figure to the nearest hundred, so that a small arithmetic slip would not matter on the form",
        "Ask Claude to add the lines again more carefully, and accept the total if it matches the first one",
        "Accept the figure, because adding up a single column of numbers is a simple task for any current AI model"
      ],
      "answer": 0,
      "explanation": "When a number must be exact, have Claude compute it by running code on the data instead of estimating in its reply, then check the result against lines you can verify. A long sum done without a calculation can be slightly off while looking right, a second attempt can repeat the slip, and rounding only hides the error.",
      "sources": []
    },
    {
      "id": "associate-foundations-youraidept-1-33",
      "scenario": "",
      "domain": 1,
      "stem": "You want Claude to turn twelve customer interview transcripts into a recommendations memo. Which sequence gives you the most control over quality?",
      "options": [
        "Draft the recommendations first so the direction is clear, then ask Claude to find quotes that support each one",
        "Summarize each transcript in its own chat, then paste the twelve summaries into a new chat and ask for the memo",
        "Ask for the full memo in one prompt, then ask Claude to list any quotes it is not sure about",
        "Extract themes with supporting quotes, check them against the transcripts, then draft from the approved themes"
      ],
      "answer": 3,
      "explanation": "Staging the work puts a checkpoint between extraction and drafting, so a misread theme is caught before the memo is built on it. Recommendations first and quotes afterwards invites cherry-picking, and separate summaries with no check pass any misreading straight into the memo.",
      "sources": []
    },
    {
      "id": "associate-foundations-youraidept-1-34",
      "scenario": "",
      "domain": 3,
      "stem": "A project manager moved from the retail team to the logistics team two months ago. Claude still opens drafts with retail examples and refers to his old manager. What is the most direct fix?",
      "options": [
        "Add a line to every new prompt reminding Claude that he now works in logistics",
        "Turn memory off for the whole account, so that Claude stops using any saved context",
        "Work only in incognito chats, so that the old details cannot appear in his drafts",
        "Review what Claude has saved in memory, and edit or delete the outdated entries"
      ],
      "answer": 3,
      "explanation": "Memory carries context between conversations, so stale entries keep resurfacing until they are corrected; reviewing them and editing or deleting what is out of date fixes the cause. A reminder in every prompt treats the symptom, and turning memory off or working in incognito throws away the useful context along with the outdated part.",
      "sources": []
    },
    {
      "id": "associate-foundations-youraidept-1-35",
      "scenario": "",
      "domain": 6,
      "stem": "A lender is reviewing four proposed uses of Claude. Which one is appropriate only with safeguards, such as review by a qualified person and telling the applicant that AI was involved?",
      "options": [
        "Producing a recommendation on whether to approve each applicant's loan",
        "Summarizing a newly published regulation for the team's training session",
        "Drafting internal meeting notes from the weekly credit committee's discussion",
        "Writing invented customer testimonials to publish on the lender's website"
      ],
      "answer": 0,
      "explanation": "Recommendations that affect a person's access to credit are high-risk under Anthropic's Usage Policy: a qualified person must meaningfully review them, and the individual must be told that AI was involved. Internal notes and a training summary are ordinary uses whose facts still deserve a check, and invented testimonials are deceptive and inappropriate under any safeguards.",
      "sources": []
    },
    {
      "id": "associate-foundations-youraidept-1-36",
      "scenario": "",
      "domain": 6,
      "stem": "A colleague wants to paste a customer's full medical file into a consumer chat account to summarize it. What is the right response?",
      "options": [
        "Paste it, get the summary, and delete the conversation from the account history afterwards",
        "Remove the customer's name and date of birth, then paste the rest into the consumer account",
        "Ask the customer for written consent by email first, then paste the file into the consumer account",
        "Check the data policy first and use an approved workspace with the right settings, if one exists"
      ],
      "answer": 3,
      "explanation": "Sensitive personal data is governed by policy and by the workspace's data handling, not by speed. Stripping the name still leaves a medical record that is often re-identifiable, consent from the customer does not change what the consumer account does with the data, and deleting afterwards is too late.",
      "sources": []
    },
    {
      "id": "associate-foundations-youraidept-1-37",
      "scenario": "",
      "domain": 6,
      "stem": "A project coordinator mentions a client's unannounced merger in a regular chat, against his firm's policy, then deletes the conversation. A week later Claude refers to the merger in a new chat. What does this show, and what should he do?",
      "options": [
        "The deletion failed, so he should delete the conversation a second time and then restart the app",
        "Memory cannot be changed once saved, so he should stop using Claude for that client's work",
        "Claude learned of the merger from public news, so no further action is needed on his side",
        "Memory kept the detail after the chat was deleted; remove that memory entry and report the slip"
      ],
      "answer": 3,
      "explanation": "Deleting a conversation does not remove memory entries that were generated from it, so the detail has to be deleted from memory itself, and a confidentiality slip should be reported under the firm's policy instead of quietly tidied away. Saved memory can be reviewed, edited, and deleted, so giving up on Claude for the client is unnecessary.",
      "sources": []
    },
    {
      "id": "associate-foundations-youraidept-1-38",
      "scenario": "",
      "domain": 6,
      "stem": "A vendor claims its AI tool 'never makes mistakes'. Your response?",
      "options": [
        "Ask the vendor for the accuracy benchmarks behind the claim and accept it if they look strong",
        "Include the claim in the contract so the vendor bears the cost of any mistakes",
        "Treat the claim as false and design review steps into the workflow anyway",
        "Run a two-week pilot and drop the review steps once the pilot shows no errors"
      ],
      "answer": 2,
      "explanation": "All models err, so design for it. A pilot is sensible but two clean weeks do not prove the tool is error-free, only that the errors did not show up yet; removing review on that basis is the mistake the claim was inviting you to make.",
      "sources": []
    },
    {
      "id": "associate-foundations-youraidept-1-39",
      "scenario": "",
      "domain": 2,
      "stem": "Which is the best signal that a summary is faithful to the source?",
      "options": [
        "It reuses the source's own terminology and section headings throughout",
        "Every key claim can be traced back to a specific passage in the source",
        "It was produced by the most capable model with the source attached to the chat",
        "It reads as balanced and does not add opinions that the source did not state"
      ],
      "answer": 1,
      "explanation": "Traceability is what faithfulness means: each claim has a passage behind it. Reusing the source's vocabulary makes a summary sound faithful without proving any claim, and the absence of added opinion says nothing about whether the facts were kept straight.",
      "sources": []
    },
    {
      "id": "associate-foundations-youraidept-1-40",
      "scenario": "",
      "domain": 1,
      "stem": "The first draft is close but not right. What is the efficient next step?",
      "options": [
        "Start a fresh conversation and rewrite the prompt with the lessons from the first attempt",
        "Edit the draft by hand, since explaining the changes takes longer than making them",
        "Ask for ten alternative drafts and combine the best paragraphs from each yourself",
        "Give specific feedback on what to change and iterate on the same draft"
      ],
      "answer": 3,
      "explanation": "Iterating with specific feedback converges faster than restarting, because the draft already carries most of what you want. Rewriting the prompt from scratch throws that away, and hand-editing works once but teaches Claude nothing for the next draft.",
      "sources": []
    },
    {
      "id": "associate-foundations-youraidept-1-41",
      "scenario": "",
      "domain": 2,
      "stem": "A brief asked for a 400-word customer notice covering five required points. Claude's draft reads well, runs to 650 words, and never says who is affected, one of the five. How should you classify it?",
      "options": [
        "Ready to use, because the writing quality is high and customers can ask if they are still unsure",
        "Requires revision against the brief: cut it to length and add the missing point before use",
        "Unusable, so discard it and write the notice by hand to make sure that nothing is missed",
        "Ready to use once the contact line is moved to the top, so that affected customers can ask"
      ],
      "answer": 1,
      "explanation": "Fitness for purpose is judged against the requirements, not the polish: the draft misses a required point and overshoots the length, both fixable in a revision. Sending it leaves customers guessing whether the change applies to them, and discarding a mostly right draft wastes work that needs two corrections.",
      "sources": []
    },
    {
      "id": "associate-foundations-youraidept-1-42",
      "scenario": "",
      "domain": 2,
      "stem": "Which output needs the most scrutiny?",
      "options": [
        "A list of medication interactions for a patient handout",
        "A draft tweet announcing a new feature to your followers",
        "A meeting agenda for the weekly product sync",
        "A brainstorm of twenty blog titles for the marketing team"
      ],
      "answer": 0,
      "explanation": "Consequence sets the review bar, and medical information that reaches patients sits at the top. The tweet is public and deserves a look, but a wrong feature announcement is embarrassing while a wrong interaction list can hurt someone.",
      "sources": []
    },
    {
      "id": "associate-foundations-youraidept-1-43",
      "scenario": "",
      "domain": 2,
      "stem": "What is a practical way to check a translated customer email before sending?",
      "options": [
        "Ask Claude to rate the translation's accuracy on a scale of one to ten before you send it",
        "Run the email through a second translation tool and send it if the two outputs match closely enough",
        "Ask Claude to confirm the tone is polite and appropriate for a customer in that market",
        "Ask for a back-translation into your language and compare meaning, or have a native speaker skim it"
      ],
      "answer": 3,
      "explanation": "Back-translation exposes meaning drift in a language you can read. A second tool agreeing is weaker than it looks, because two tools can share the same misreading, and a tone check does not catch a sentence that says the wrong thing politely.",
      "sources": []
    },
    {
      "id": "associate-foundations-youraidept-1-44",
      "scenario": "",
      "domain": 3,
      "stem": "A manager wants to draft notes about a personal career move. She does not want the topic to shape Claude's future answers at work, but she does want to reopen the chat next week. Which option fits?",
      "options": [
        "A regular chat, deleted as soon as the notes are finished and copied somewhere else",
        "An incognito chat, since it keeps the conversation out of memory and can be reopened later",
        "A chat inside her main work Project, where the notes sit beside her other material",
        "A regular chat with memory turned off for that chat before she sends the first message"
      ],
      "answer": 3,
      "explanation": "Turning memory off for a single chat stops it from using or adding to memory while the chat stays in her history. An incognito chat also stays out of memory, but it is not saved to history and cannot be reopened once closed. Deleting the chat fails her second requirement too, and a work Project is the wrong home for a personal topic.",
      "sources": []
    },
    {
      "id": "associate-foundations-youraidept-1-45",
      "scenario": "",
      "domain": 1,
      "stem": "Output is in the wrong format despite instructions. Fastest fix?",
      "options": [
        "Switch to a more capable model, since format compliance improves with model size",
        "Show a short example of the exact format you want",
        "Ask Claude to explain why it chose that format before trying again",
        "Repeat the same instruction more firmly and put it at the very end of the prompt"
      ],
      "answer": 1,
      "explanation": "Examples fix format faster than any description. Repeating the instruction more firmly sometimes works, but an example removes the ambiguity that caused the miss in the first place.",
      "sources": []
    },
    {
      "id": "associate-foundations-youraidept-1-46",
      "scenario": "",
      "domain": 3,
      "stem": "For quick drafting of routine emails, what is the sensible model choice?",
      "options": [
        "A faster, cheaper model, saving the most capable one for deep analysis",
        "Rotate between models on each email so you can compare their tone over time",
        "The most capable model for every email, since consistency of quality matters most",
        "Whichever model was released most recently, since newer models replace older ones"
      ],
      "answer": 0,
      "explanation": "Match the model to the job: routine drafting does not need the heaviest model. Using the most capable model everywhere is not wrong on quality, but it spends time and cost on work that a faster model handles just as well.",
      "sources": []
    },
    {
      "id": "associate-foundations-youraidept-1-47",
      "scenario": "",
      "domain": 5,
      "stem": "Your Project's knowledge files are out of date and answers reflect old policy. Fix?",
      "options": [
        "Add a line to the instructions telling Claude to prefer the most recent file when they conflict",
        "Replace the outdated files and tell the team that the source of truth has changed",
        "Add the new policy document alongside the old ones so Claude can see both versions",
        "Start a new Project from scratch and move the team over once it is set up"
      ],
      "answer": 1,
      "explanation": "Maintain the knowledge base: remove what is wrong and tell people. Keeping both versions with a 'prefer the newest' rule leaves the old policy available to be quoted, and Claude cannot reliably tell which file is newer from the content.",
      "sources": []
    },
    {
      "id": "associate-foundations-youraidept-1-48",
      "scenario": "",
      "domain": 5,
      "stem": "A recruiter uploaded a custom Skill for formatting interview scorecards. When he asks Claude to 'tidy up these interview notes', it replies in ordinary prose and never uses the Skill. What should he check first?",
      "options": [
        "Whether the Skill has to be uploaded again at the start of each and every conversation",
        "Whether the interview notes are too short for Claude to consider a Skill worth loading",
        "Whether he needs a more capable model, on the theory that smaller models cannot use Skills",
        "Whether the Skill is switched on, and whether its description says clearly when to use it"
      ],
      "answer": 3,
      "explanation": "Claude decides whether to load a Skill from its description, so a Skill that is switched off, or whose description does not say when it applies, will be skipped; naming the Skill in the request also helps. A Skill does not have to be uploaded again for each conversation, and the length of the notes is not what decides whether it is used.",
      "sources": []
    },
    {
      "id": "associate-foundations-youraidept-1-49",
      "scenario": "",
      "domain": 4,
      "stem": "What should you map before adding Claude to a process?",
      "options": [
        "The team's existing prompts and templates, so you can standardize them before rolling out anything new",
        "The steps, inputs, outputs, and where judgment happens, so you know which steps are drafting and which are decisions",
        "The list of available models and their costs, so you pick the cheapest one that works",
        "The budget and timeline, so you know how much automation you can afford to build"
      ],
      "answer": 1,
      "explanation": "Process clarity precedes automation: you need to know which steps are drafting or extraction and which are decisions. Standardizing prompts is worthwhile later, but it assumes you already know which steps Claude should touch.",
      "sources": []
    },
    {
      "id": "associate-foundations-youraidept-1-50",
      "scenario": "",
      "domain": 3,
      "stem": "Each Monday an account manager spends an hour copying the week's client emails and calendar entries into a chat so Claude can draft a status note. Which change uses Claude's capabilities best?",
      "options": [
        "Ask Claude to remember each week's emails, so that it builds up a history of the account",
        "Connect his email and calendar, so that Claude can retrieve the relevant items on request",
        "Switch to a more capable model, so that the pasted emails are summarized more accurately",
        "Upload a PDF export of his inbox each Monday, so that the emails arrive in a single file"
      ],
      "answer": 1,
      "explanation": "Connectors let Claude retrieve information from tools such as email and calendar when he asks, within the access his own account already has, which removes the copying. A weekly PDF export is the same manual work in another shape, memory is not a store for client correspondence, and a stronger model does not change how the information gets in.",
      "sources": []
    },
    {
      "id": "associate-foundations-youraidept-1-51",
      "scenario": "",
      "domain": 2,
      "stem": "You asked Claude to summarize a 30-page report. How do you check the summary is faithful?",
      "options": [
        "Ask Claude to grade its own summary for accuracy and revise anything it rates below confident",
        "Compare it with a summary from a different model and keep only the points the two share",
        "Read the report's executive summary and confirm the two versions cover the same themes",
        "Ask for the supporting passage behind each key claim and spot-check a few against the report"
      ],
      "answer": 3,
      "explanation": "Grounding each claim in a quoted passage makes the summary checkable in minutes. Matching themes against the executive summary only shows the topics line up, not that the specific claims are accurate, and two models agreeing is not evidence either was faithful.",
      "sources": []
    },
    {
      "id": "associate-foundations-youraidept-1-52",
      "scenario": "",
      "domain": 4,
      "stem": "A colleague builds a workflow where Claude's output goes straight into a customer-facing form. What is missing?",
      "options": [
        "A review or validation step before anything reaches the customer",
        "A more capable model so the output is accurate enough to send directly",
        "A log of every output so problems can be traced after customers report them",
        "A more detailed prompt so the output matches the form's fields exactly"
      ],
      "answer": 0,
      "explanation": "Customer-facing output needs a check before it goes out. Logging is good practice, but it only finds problems after a customer has seen them; a better prompt or model lowers the error rate without catching the errors that remain.",
      "sources": []
    },
    {
      "id": "associate-foundations-youraidept-1-53",
      "scenario": "",
      "domain": 4,
      "stem": "How do you measure whether Claude improved a workflow?",
      "options": [
        "Survey the team after a month on whether the work feels faster and less tedious",
        "Compare the tool's monthly cost against the hours the team estimates it saved",
        "Compare time, error rate, and rework before and after on the same kind of work",
        "Track how many prompts the team writes per week as a proxy for adoption"
      ],
      "answer": 2,
      "explanation": "Measure outcomes on comparable work: time, errors, and rework, before and after. The cost-versus-estimated-hours comparison looks quantitative, but estimated savings are an opinion with a number on it and it ignores whether quality held.",
      "sources": []
    },
    {
      "id": "associate-foundations-youraidept-1-54",
      "scenario": "",
      "domain": 2,
      "stem": "You ask for a summary of a document you attached, and the answer includes facts not in the document. What do you do?",
      "options": [
        "Ask Claude to use only the attached document and cite where each point comes from, then verify",
        "Re-upload the document in a new chat, since the extra facts suggest the upload was corrupted",
        "Remove the extra facts yourself and send the rest, since the document content is presumably fine",
        "Keep the extra facts if they are accurate, since they add useful context for the reader"
      ],
      "answer": 0,
      "explanation": "Constrain the source and demand citations, then check them. Removing the additions by hand assumes the rest of the summary is grounded, which is exactly what you have not verified; the additions are a sign the whole summary needs checking.",
      "sources": []
    },
    {
      "id": "associate-foundations-youraidept-1-55",
      "scenario": "",
      "domain": 2,
      "stem": "An analyst uploads a workbook with four regional tabs and asks for the company-wide average order value. Claude runs an analysis and returns a clean figure and chart. Which check best reflects Discernment?",
      "options": [
        "Ask Claude whether it is confident in the figure, and use the result if it says that it is confident",
        "Rerun the same request in a new chat, and accept the figure if the second run returns the same number",
        "Review which tabs and rows the analysis used, and test the figure against one tab she totals herself",
        "Confirm that the chart is clearly labeled and uses the company's colors before it goes in the report"
      ],
      "answer": 2,
      "explanation": "Discernment means judging both the output and how it was produced: a tidy figure can come from an analysis that read only the first tab or dropped blank rows. Checking the steps and testing against a number she can compute herself catches that. A matching rerun can repeat the mistake, and the model's confidence is not evidence.",
      "sources": []
    },
    {
      "id": "associate-foundations-youraidept-1-56",
      "scenario": "",
      "domain": 5,
      "stem": "What belongs in a Project's instructions?",
      "options": [
        "Every document the team has produced on the topic, so Claude has the fullest possible picture",
        "A log of past conversations that went well, so Claude can reproduce the pattern",
        "Standing context: who the audience is, tone, formats, and rules that apply to every conversation",
        "The specific request for this week, updated each time the task changes"
      ],
      "answer": 2,
      "explanation": "Standing rules, not everything. This week's request belongs in the conversation, not the instructions, because it changes; documents belong in knowledge files rather than instructions, and even then only the ones the project regularly needs.",
      "sources": []
    },
    {
      "id": "associate-foundations-youraidept-1-57",
      "scenario": "",
      "domain": 6,
      "stem": "Which practice supports transparency when AI helped produce a document?",
      "options": [
        "Keeping AI-assisted drafts out of the document history so reviewers see only the final",
        "Disclosing AI assistance where your organization's policy or the audience expects it",
        "Publishing under a team name rather than an individual so no one is misattributed",
        "Adding a footnote naming the model version used on every document you produce"
      ],
      "answer": 1,
      "explanation": "Disclose according to policy and audience expectation. A footnote on every document sounds maximally transparent, but blanket labels are noise on routine drafts and do not reflect where disclosure matters; policy and audience decide where it belongs.",
      "sources": []
    },
    {
      "id": "associate-foundations-youraidept-1-58",
      "scenario": "",
      "domain": 2,
      "stem": "Claude has written a detailed 1,200-word analysis of a pricing change. The chief executive wants it as a slide deck for Thursday's board meeting. What is the best way to adapt it?",
      "options": [
        "Send the board the full written analysis instead, since any slide deck would oversimplify the findings",
        "Ask Claude to shorten the analysis to 300 words, and paste the shorter text onto one summary slide",
        "Have Claude build a deck led by the decision and key numbers, then check each figure against the analysis",
        "Paste the analysis onto slides paragraph by paragraph, in the original order, so that none of the detail is lost"
      ],
      "answer": 2,
      "explanation": "Adapting an output means reshaping it for the audience and channel: a board needs the decision and the numbers behind it, in a presentation file Claude can produce directly. Pasting paragraphs onto slides keeps a report's structure in the wrong medium, and any adapted version still needs its figures checked against the original.",
      "sources": []
    },
    {
      "id": "associate-foundations-youraidept-1-59",
      "scenario": "",
      "domain": 4,
      "stem": "Which is a sign that a task should stay manual for now?",
      "options": [
        "It involves judgment calls that the team currently makes based on experience",
        "Errors are costly, the inputs are inconsistent, and there is no quick way to check outputs",
        "It runs weekly and the inputs arrive in slightly different formats each time",
        "It takes under an hour and the team already has a template that works well"
      ],
      "answer": 1,
      "explanation": "Hard-to-verify, high-cost tasks wait. Judgment calls sound like a stop sign, but many judgment-heavy tasks still benefit from Claude drafting options for the person deciding; it is the combination of costly errors and no quick check that rules a task out.",
      "sources": []
    },
    {
      "id": "associate-foundations-youraidept-1-60",
      "scenario": "",
      "domain": 4,
      "stem": "You propose Claude for drafting replies to routine customer questions. The service director, who has never used an AI tool, asks, 'Will the answers be right?' Which reply sets realistic expectations?",
      "options": [
        "It is impossible to say anything about accuracy until it has been running for at least a year",
        "Yes, because it will answer from our own help articles and therefore cannot give a wrong answer",
        "Most drafts will be usable, some will be wrong, and an agent checks each reply before it is sent",
        "The answers will always be right, as long as the agents write their prompts carefully enough"
      ],
      "answer": 2,
      "explanation": "A realistic answer names the expected outcome, the failure mode, and the oversight that covers it. Grounding replies in help articles reduces errors but does not eliminate them, so promising correctness overstates the tool; saying nothing can be known understates what a pilot and a review step can show.",
      "sources": []
    },
    {
      "id": "associate-foundations-youraidept-1-61",
      "scenario": "",
      "domain": 5,
      "stem": "A team's Project has collected 140 files in a year: final policies, superseded drafts, meeting notes, and duplicates. Answers have become vague and sometimes cite a superseded draft. What is the best maintenance step?",
      "options": [
        "Move everything into the instructions, so that Claude treats all of the content as rules",
        "Remove drafts and duplicates, keep the current sources, and name an owner to maintain them",
        "Add an index file listing all 140 documents, so that Claude can find the right one faster",
        "Leave the files as they are, and ask more specific questions that name the document to use"
      ],
      "answer": 1,
      "explanation": "Knowledge works when it is current, relevant, and free of noise: superseded drafts and duplicates compete with the real sources, so removing them and naming an owner fixes the cause. An index adds a 141st file without removing the conflict, and naming the document in every question shifts the curation onto each user, every time.",
      "sources": []
    },
    {
      "id": "associate-foundations-youraidept-1-62",
      "scenario": "",
      "domain": 5,
      "stem": "A training manager sets up a Project for course materials with three requirements: write for adult beginners, draw on the 80-page curriculum, and build every lesson plan with the same six-part procedure. Where does each belong?",
      "options": [
        "The curriculum in instructions, the audience rule as knowledge, and the procedure in each prompt",
        "All three as knowledge files, since Claude reads the knowledge before it reads anything else",
        "All three in the Project instructions, so that everything Claude needs sits in one place",
        "The audience rule in instructions, the curriculum as knowledge, and the procedure as a Skill"
      ],
      "answer": 3,
      "explanation": "Each requirement has a natural home: a standing rule about audience goes in instructions, reference material goes in knowledge, and a repeatable multi-step procedure fits a Skill. An 80-page curriculum pasted into instructions buries the rules, and a rule filed as knowledge may be treated as reference material instead of something to follow every time.",
      "sources": []
    },
    {
      "id": "associate-foundations-youraidept-1-63",
      "scenario": "",
      "domain": 5,
      "stem": "A support team's Project instructions say only 'Answer customer questions in a friendly tone.' Replies vary: some promise refunds, others guess at delivery dates. Which revision best produces uniform, safe replies?",
      "options": [
        "Ask each agent to add their own rules about refunds at the top of every prompt they write",
        "Add the full text of last week's fifty best replies to the instructions, as examples for Claude to copy",
        "Change the tone instruction to 'friendly and professional', so that replies sound more alike",
        "Add standing rules: what may be promised, what to do when information is missing, and the format"
      ],
      "answer": 3,
      "explanation": "Persistent instructions should anticipate the situations that recur and set constraints for them: limits on commitments, a rule for missing information such as saying so instead of guessing, and the expected format. A tone tweak does not touch refunds or dates, per-agent rules recreate the inconsistency, and fifty pasted replies bury the rules under examples.",
      "sources": []
    },
    {
      "id": "associate-foundations-youraidept-1-64",
      "scenario": "",
      "domain": 3,
      "stem": "You need a sourced overview of how a dozen competitors describe their pricing, drawn from their current public web pages. Which capability fits?",
      "options": [
        "A spreadsheet of competitor names, with Claude filling in the pricing column from memory",
        "A standard chat, asking Claude to recall each competitor's pricing from what it already knows",
        "A Project with last year's competitor deck attached, so Claude can update the figures in it",
        "Research, which runs many searches and returns a cited report whose sources you then check"
      ],
      "answer": 3,
      "explanation": "Gathering current information from many pages is what research is for: it runs multiple searches and cites what it found, and you still open the sources before relying on them. A standard chat answering from what the model already knows may be out of date or invented, and last year's deck gives Claude old figures to rephrase, not current ones.",
      "sources": []
    },
    {
      "id": "associate-foundations-youraidept-1-65",
      "scenario": "",
      "domain": 3,
      "stem": "A strategy analyst must weigh three acquisition targets from long financial and legal summaries for a board recommendation. A colleague suggests the fastest model at low effort 'because it saves time'. What is the best response?",
      "options": [
        "Disagree: nothing that an AI model produces is reliable enough to inform a recommendation to a board",
        "Disagree: complex, high-stakes analysis warrants a stronger model and higher effort, plus her review",
        "Agree, and make up for the lower depth by running the fast model three times and merging the answers",
        "Agree for the first draft only, and send that draft to the board with a note on how it was produced"
      ],
      "answer": 1,
      "explanation": "Match tier and effort to complexity and stakes: weighing long documents for a board decision is where deeper reasoning earns its slower pace and higher cost. Three shallow runs merged together are still shallow, and no choice of model removes the need for her to review the analysis before it goes anywhere.",
      "sources": []
    },
    {
      "id": "associate-foundations-youraidept-1-66",
      "scenario": "",
      "domain": 2,
      "stem": "Your team wants a rule of thumb for when to trust Claude's output without checking. Best rule?",
      "options": [
        "Trust output from the most capable model; verify output from faster, cheaper models",
        "Trust drafts you will edit anyway; verify anything factual, numeric, legal, medical, or public-facing",
        "Trust answers under 100 words; verify anything longer, since longer answers have more room for errors",
        "Trust answers that cite a source; verify only the answers that come with no citation at all"
      ],
      "answer": 1,
      "explanation": "Stakes and checkability decide, not model size or length. Citations are the strongest-looking distractor, but a cited answer still needs the citation opened, because models can produce plausible references that do not say what is claimed.",
      "sources": []
    },
    {
      "id": "associate-foundations-youraidept-1-67",
      "scenario": "",
      "domain": 4,
      "stem": "Which task is a poor fit for Claude in a finance workflow?",
      "options": [
        "Making the final approval decision on employee expense reports",
        "Drafting a memo that explains the monthly results to leadership",
        "Extracting figures from scanned invoices for a person to review",
        "Summarizing variance commentary from the business unit leads"
      ],
      "answer": 0,
      "explanation": "Approval decisions stay with accountable people. Invoice extraction is the one candidates sometimes pick because the numbers matter, but extraction feeding a human review is exactly the pattern that works; it is the decision that is the poor fit.",
      "sources": []
    },
    {
      "id": "associate-foundations-youraidept-1-68",
      "scenario": "",
      "domain": 2,
      "stem": "Claude produced a legal-sounding clause for a contract. What is the right next step?",
      "options": [
        "Compare it against a similar clause in a signed contract and use it if the wording matches",
        "Ask Claude to confirm the clause is enforceable in your jurisdiction before adding it",
        "Have counsel review it, treating the draft as a starting point rather than as advice",
        "Add it to the contract with a note that it was AI-drafted so the other party can review it"
      ],
      "answer": 2,
      "explanation": "Drafts with legal consequences need a qualified reviewer. Matching the wording of a signed contract feels like a check, but that clause was reviewed for a different deal and a different context; only counsel can say whether this one fits yours.",
      "sources": []
    },
    {
      "id": "associate-foundations-youraidept-1-69",
      "scenario": "",
      "domain": 6,
      "stem": "You connect Claude to your company's document store. What should you check first?",
      "options": [
        "Whether the connector supports write access so Claude can file its outputs back into the store",
        "Whether search results come back quickly enough for the team to use it in daily work",
        "Whether the document store vendor has published guidance on AI assistant integrations",
        "Which folders the connector can read and whether that matches the data's classification"
      ],
      "answer": 3,
      "explanation": "Integrations expose data, so the first question is what is reachable and whether policy allows it. Vendor guidance is useful background but does not tell you what your own connector can see, and write access or speed are secondary to scope.",
      "sources": []
    },
    {
      "id": "associate-foundations-youraidept-1-70",
      "scenario": "",
      "domain": 4,
      "stem": "An operations coordinator built a Claude-supported workflow for the weekly inventory report and is moving teams. A colleague will own it from Monday. What makes the hand-off most likely to succeed?",
      "options": [
        "Share his full chat history, so the colleague can scroll back and see how each weekly report was made",
        "Stay on as the only editor, and have the colleague send him a request whenever a change is needed",
        "Tell the colleague to rebuild the workflow in their own way, so that they understand it fully",
        "Give the colleague edit access, plus notes on inputs, steps, checks, and a sample of good output"
      ],
      "answer": 3,
      "explanation": "A workflow someone else will own has to be usable and maintainable without its author: access to change the configuration, plus the inputs it expects, the steps, the checks, and an example of a good result. Chat history shows what happened, not how to run it, and staying on as the only editor leaves the new owner unable to fix anything.",
      "sources": []
    }
  ]
};
