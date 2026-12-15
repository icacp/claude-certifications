// Claude Certified Associate – Foundations · Cred Farmer mock 1
// Source: Cred Farmer, https://credfarmer.com/ (unofficial practice material)
window.EXAM_DATA = {
  "id": "associate-foundations/credfarmer-1",
  "name": "Cred Farmer mock 1",
  "kind": "mock",
  "title": "Claude Certified Associate – Foundations",
  "subtitle": "Cred Farmer mock 1 · 70 questions",
  "timeLimitSec": 7200,
  "passScaled": 720,
  "note": "Unofficial CCAO-F practice by Cred Farmer: 70 questions in 120 minutes, like the real exam, weighted by the exam guide's domains.",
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
    "name": "Cred Farmer",
    "url": "https://credfarmer.com/"
  },
  "questions": [
    {
      "id": "associate-foundations-credfarmer-1-1",
      "scenario": "",
      "domain": 6,
      "stem": "A museum plans a visitor-question assistant built with Claude for its public website. It answers from the published guide on hours and gallery locations, and staff tests found the answers correct. The chat window shows a stock photo, a first name and the greeting 'Hello from the front desk'. Nothing says that it is automated. What should the reviewer require before launch?",
      "options": [
        "Move the assistant to a staff-only page, so that an employee reads its answers and passes them on to visitors in person.",
        "Show visitors a clear notice, at the start of the chat, that they are talking to an AI system.",
        "Have a front desk employee approve each answer before it is shown, since visitors will plan their day around what they read.",
        "Repeat the accuracy test with a larger set of visitor questions, since correct answers are what the public needs from it."
      ],
      "answer": 1,
      "explanation": "Match the safeguard to the real gap.\n\nThe content is low stakes, comes from a published guide and passed its tests. The gap is that the photo, name and greeting lead visitors to think a person is answering. Anthropic's advice for external-facing products is to disclose that users are interacting with an AI system. A notice closes that gap at little cost, and the use can then go ahead with it. Choose the safeguard that fixes the fault you can see, and avoid adding heavy review where there is no need.\n\nA. Public use is acceptable when visitors know what they are talking to. Moving it away from them gives up the purpose to avoid a notice.\n\nB. Correct. The only gap is that visitors are not told, and a clear notice at the start closes it.\n\nC. The answers are tested and low stakes. Approving each one adds staff work, and visitors would still not know that the assistant is automated.\n\nD. Accuracy has already been tested and found good. More testing leaves the greeting that suggests a person is answering.",
      "sources": [
        "https://support.claude.com/en/articles/8241216-i-m-planning-to-launch-a-product-using-the-claude-api-what-steps-should-i-take-to-ensure-i-m-not-violating-anthropic-s-usage-policy"
      ]
    },
    {
      "id": "associate-foundations-credfarmer-1-2",
      "scenario": "",
      "domain": 4,
      "stem": "A telecom company gave Claude to 120 account managers, all trained. In week one 109 opened it, and in week three 23 came back. The launch email said that Claude 'already knows your customers', but the customer system cannot be connected before next year, and policy bars pasting its records. Exit notes praise the help with general writing and call answers about the managers' own accounts generic. Which conclusion should the enablement lead act on?",
      "options": [
        "The launch raised the wrong expectations, so send a corrected account of which tasks suit Claude now and which must wait.",
        "The training left a gap in prompting, so run a second session on giving Claude the account details that specific answers need.",
        "The tool lacks the data for this group, so pause the seats and launch again once the customer system is connected.",
        "The access was uneven across the group, so find the managers who did not get started and give them a guided first session."
      ],
      "answer": 0,
      "explanation": "The first session broke the launch promise.\n\nNearly all the managers got in, so access and awareness worked. Most then left, and the notes say why: answers about their own accounts were generic. The email had promised that Claude knew the customers, while that data can be neither connected nor pasted this year. General writing already works. The repair is to correct the expectation, saying what Claude does well now and what depends on the connection. When people try a tool once and stop, check what the first session promised them.\n\nA. Correct. It names the promise that failed and gives managers an accurate account of what Claude can do now and later.\n\nB. Policy bars pasting the customer records, so managers could not supply those details. Better prompting cannot close that gap, and the promise stays uncorrected.\n\nC. The notes praise the general writing, which needs no customer data. Pausing the seats until next year would take away help that already works.\n\nD. Access was not the gap, since 109 of 120 opened Claude in week one. The loss came afterward, among people who had started.",
      "sources": [
        "https://academy.claude.com/courses/deploying-claude-enterprise-with-confidence/adoption-signals"
      ]
    },
    {
      "id": "associate-foundations-credfarmer-1-3",
      "scenario": "",
      "domain": 5,
      "stem": "A chief of staff wants one event contract summarized before a meeting. It came as an email attachment, and she has already saved it to her laptop. Her Gmail also holds board and personnel matters. Company guidance says to give Claude no more access than a task needs. She expects no other email work with Claude. Gmail is enabled for the organization but not connected to her account. How should she give Claude the contract?",
      "options": [
        "Ask an owner to set Gmail to read only, then connect it and have Claude open just that one attachment.",
        "Upload the saved contract file to a chat and ask for the summary there, leaving Gmail unconnected for now.",
        "Connect Gmail and ask Claude to find that one attachment, so that it reads the contract exactly as the sender sent it.",
        "Connect Gmail for this one task and disconnect it right after the summary, so that the access lasts only an hour."
      ],
      "answer": 1,
      "explanation": "Grant no more reach than the task needs.\n\nThe task is one file, once, and she already has that file. Connecting Gmail would let Claude search a mailbox that holds board and personnel matters, which goes past what the guidance allows for this task. An upload gives Claude the contract and nothing else. Connect a service when the work needs ongoing reach into it. For a single file already in hand, a direct upload is the smaller grant.\n\nA. Read only stops actions such as sending, but Claude could still search and read the whole mailbox, which the task does not need.\n\nB. Correct. Uploading the saved file gives Claude only the contract, which matches the guidance and the one-off task.\n\nC. The contract is already saved on her laptop, so connecting a sensitive mailbox adds wide access for a file she can upload herself.\n\nD. Even for an hour, the connection opens the whole mailbox to search. The guidance is about how much access, not only how long.",
      "sources": [
        "https://support.claude.com/en/articles/11176164-use-connectors-to-extend-claude-s-capabilities"
      ]
    },
    {
      "id": "associate-foundations-credfarmer-1-4",
      "scenario": "",
      "domain": 2,
      "stem": "A founder spent three hours in a single chat building a case for closing a product line. He opened by saying how excited he was and quoted an adviser who backs the idea. Claude raised few objections and called the case strong. The closure cannot be undone. The board votes next week and wants the paper's challenge step done by a person rather than a tool. What should he do before the paper goes to the board?",
      "options": [
        "Ask the adviser he quoted to write a short critique of the case, since the adviser knows the product line well and can answer the board in person.",
        "Open a new chat with only the case and its figures, leaving out his excitement and the quote, and ask Claude for the strongest case against closure.",
        "In the same chat, ask Claude to set aside the earlier discussion and argue as hard as it can against closure, then add those points to the paper.",
        "Ask a finance colleague who took no part in the chat to test the case against the sales and cost data and write down where it is weak."
      ],
      "answer": 3,
      "explanation": "An agreeable chat is not a challenge.\n\nThe founder framed the chat with his enthusiasm and a supporting quote, and Claude went along with it. That is the pattern sycophancy guidance warns about. For a board decision that cannot be undone, and a board that wants a person to do the challenge, the check needs someone outside that framing. A colleague who took no part, testing the case against neutral data, gives the board a real check. When a decision cannot be undone, step away from the chat and ask someone you trust.\n\nA. A person who knows the product helps only if they come to it fresh. This adviser already backs the idea and was quoted to support it, so the critique starts from agreement.\n\nB. A neutral new chat is a sound way to get counterarguments, but the board wants the challenge done by a person, so a Claude answer cannot fill that step.\n\nC. The long conversation still holds his excitement and the quote, so the same pull toward agreement shapes the answer, and the board wants a person to do this step.\n\nD. Correct. A colleague outside the chat is free of the framing that produced the agreement and works from neutral data, which a decision this hard to reverse needs.",
      "sources": [
        "https://academy.claude.com/tutorials/what-is-sycophancy-in-ai-models"
      ]
    },
    {
      "id": "associate-foundations-credfarmer-1-5",
      "scenario": "",
      "domain": 6,
      "stem": "A commodity analyst asks to have Claude in Chrome open a price site each evening and copy its tables into a sheet. She pays for her own login, the figures are not personal data, and the task changes nothing on the site. The site's terms let members read pages but bar automated access. The publisher also sells a daily data file. What should the reviewer decide?",
      "options": [
        "Decline the evening schedule, and have her start Claude on the same pages herself on days when she needs the tables.",
        "Decline the browser task, and have her build the sheet from the daily data file that the publisher already sells.",
        "Approve the evening task with Claude limited to reading, and have her compare each copied table with the page it came from.",
        "Approve the evening task, as she pays for the login and the tables hold only figures members may read."
      ],
      "answer": 1,
      "explanation": "A paid login does not override site terms.\n\nThe deciding fact is in the site's terms, which let members read but bar automated access. Anthropic's guidance for Claude in Chrome says the user stays responsible for respecting third-party terms, including limits on automated access. Her paid login gives her the right to read, and that right does not cover Claude copying pages for her. The publisher's data file supplies the same figures in a way it allows. Check how data may be collected as well as whether it may be seen.\n\nA. Starting the task by hand changes when it runs. Claude would still be collecting the pages automatically, which the terms bar.\n\nB. Correct. It respects the bar on automated access and still gives her the daily figures from a source the publisher offers.\n\nC. Reading only and checking the copies protect the site's data and the accuracy of the sheet. Access by Claude is still automated.\n\nD. Paying for a login lets her read the pages. The terms separately bar the automated way in which Claude would collect them.",
      "sources": [
        "https://support.claude.com/en/articles/12902428-use-claude-in-chrome-safely"
      ]
    },
    {
      "id": "associate-foundations-credfarmer-1-6",
      "scenario": "",
      "domain": 4,
      "stem": "A membership planner at a fitness chain asks Claude Data for a dashboard of active members. The tile shows 8,200. The membership team's official count, which follows a written definition of an active member and was audited last month, is 6,900. The data source was refreshed this morning, the query ran without errors, and the gap has been the same every day this week. The data team has not certified any query for active members. What should the planner do first?",
      "options": [
        "Ask Claude to refresh the data source and rebuild the tile, then compare the new figure with the membership team's count before the plan uses it.",
        "Ask the membership team to recount active members against its written definition, so the plan uses a figure that has been checked twice.",
        "Ask Claude to rebuild the tile on the data team's certified query for active members, so the chart carries the badge and the plan can quote it.",
        "Open the tile's query, compare what it counts with the membership team's written definition, and tell Claude what to change in the query."
      ],
      "answer": 3,
      "explanation": "Open the query before trusting or fixing a number.\n\nThe query ran cleanly on fresh data, and the gap stays the same every day. That pattern points to a difference in what is being counted, not to stale data or a failed run. The official count was audited last month, and no certified query exists to switch to. Each chart in Claude Data shows its query, so the planner can compare it with the written definition and tell Claude what to change. When a number looks wrong, check what the query counts first.\n\nA. A refresh fits stale data. The source was refreshed this morning and the gap is the same every day, so a rebuild would return the same 8,200.\n\nB. A recount fits an official figure in doubt. This count follows a written definition and was audited last month, so the unexplained number is the tile's.\n\nC. Building on a certified query would be the right move if one existed. The data team has not certified any query for active members yet.\n\nD. Correct. The query shows exactly what Claude counted, and the written definition says what should be counted, so comparing them finds the cause of the gap.",
      "sources": [
        "https://support.claude.com/en/articles/17454700-get-started-with-claude-data"
      ]
    },
    {
      "id": "associate-foundations-credfarmer-1-7",
      "scenario": "",
      "domain": 2,
      "stem": "A bid manager asked Claude, in the same chat that wrote a tender response, to review it. The review came back with 22 comments on sentence length and word choice. The tender lists 31 numbered requirements, and the team does not know whether each one is answered. The deadline leaves time for one more review. Which request should the bid manager make next?",
      "options": [
        "In the same chat, ask Claude to give the response one overall quality score out of ten against the tender, with a short reason for the score.",
        "In the same chat, ask Claude for a deeper review of the writing that covers tone and structure as well as sentence length and word choice.",
        "In a new chat, give Claude the response and the 31 requirements, and ask it to mark each one as answered or not and to report the gaps only.",
        "In a new chat, give Claude the response alone and ask it to apply the 22 wording comments and return a clean version ready to submit."
      ],
      "answer": 2,
      "explanation": "Check each requirement, not the wording.\n\nThe open question is whether each of the 31 requirements is answered, and the first review never looked at that. A reviewer that did not write the response is more likely to catch gaps, and giving it the requirement list lets it mark each one. Asking for gaps only keeps style comments out of the one review left. A review is useful only when it tests the output against what it must do.\n\nA. One score cannot show which requirement is missing. The team needs to know which of the 31 are answered, not an overall grade.\n\nB. A deeper writing review adds more style comments. The team still would not know whether each of the 31 requirements is answered.\n\nC. Correct. A fresh reviewer checks each of the 31 requirements against the response and reports gaps, which is the question the team cannot answer.\n\nD. Applying the wording comments polishes the text. Without the requirement list, nobody checks whether each of the 31 is answered.",
      "sources": [
        "https://academy.claude.com/tutorials/discernment-toolkit"
      ]
    },
    {
      "id": "associate-foundations-credfarmer-1-8",
      "scenario": "",
      "domain": 4,
      "stem": "A procurement analyst reads Claude's report on a new packaging material. It says the material cuts freight damage by a third, and it cites five trade articles. She opens all five, and the report copies the figure correctly. Each article quotes the same press release from the firm that makes the material, and none of them gives a test method. The case for buying the material depends on this figure. How should she treat the claim in the report?",
      "options": [
        "As confirmed by the trade press, and have Claude work out what a third would save on the company's own freight damage.",
        "As a possible misquote, and have Claude put the exact sentence from each article beside its figure for the analyst to compare.",
        "As disputed in the trade press, and have Claude set out the range of figures the articles give and the reason for each.",
        "As the maker's claim, and have Claude search for damage results from a party that has no share in selling the material."
      ],
      "answer": 3,
      "explanation": "Five articles can be one weak source.\n\nAll five articles repeat one statement from the firm that gains from the sale, and no test method is given. The count of citations therefore adds nothing to the first one. The case depends on the figure, so it needs evidence from someone other than the maker, and until then it should be shown as the maker's claim. Before relying on a cited claim for an important decision, trace it back to where it began.\n\nA. The articles share one origin, so they are one statement printed five times. Working out savings would build on a figure nobody else has tested.\n\nB. She has opened the articles and the figure was copied correctly. The weakness is where the figure began, and matching sentences would not show that.\n\nC. The five articles give the same figure from the same release, so there is no range or disagreement to set out.\n\nD. Correct. It labels the figure for what it is and looks for evidence from a source with nothing to gain.",
      "sources": [
        "https://support.claude.com/en/articles/10684626-enable-and-use-web-search",
        "guide:ccao-f"
      ]
    },
    {
      "id": "associate-foundations-credfarmer-1-9",
      "scenario": "",
      "domain": 1,
      "stem": "A school principal wants to rethink the homework policy before any document is written. Twice she gave Claude a full brief and got back a finished paper that followed the outline she had approved. Each time the first page raised a point that made the rest beside the point, and she could not have named that point beforehand. She has an hour today, wants to weigh each point herself, and no paper is due yet. How should she work with Claude?",
      "options": [
        "Hand Claude three briefs at once, one for each policy option, and compare the three finished papers side by side at the end of the hour.",
        "Ask Claude for a one-page outline of the paper first, approve it, and then let it write the complete paper from that agreed outline.",
        "Talk it through with Claude one exchange at a time, letting each answer shape her next question, and write a brief once her view is settled.",
        "Write a third brief that adds the points raised by the first two papers, so that the next paper starts from where the earlier ones ended."
      ],
      "answer": 2,
      "explanation": "Explore in chat when answers set the next question.\n\nBoth papers followed an approved outline, yet each first page raised a point that changed everything after it, and she could not have named it in advance. A full brief only works when the whole request can be written up front. Here each answer decides the next question, she wants to weigh the points herself and nothing is due. Working one exchange at a time fits that, and a brief can follow once her view is settled.\n\nA. This would fit a choice between known options. She wants to weigh each point herself, and three finished papers arrive before she has weighed any of them.\n\nB. This would fit papers that went wrong in their structure. Both papers followed an approved outline, and the problem points came up inside the writing.\n\nC. Correct. Each answer decides what she should ask next, so working turn by turn lets her weigh every point as it comes up, which suits an open hour with no paper due.\n\nD. This would fit if the open points could be listed in advance. She could not have named them beforehand, so the next paper can open a new one.",
      "sources": [
        "https://academy.claude.com/courses/claude-101/claude-desktop-app-chat-cowork-code"
      ]
    },
    {
      "id": "associate-foundations-credfarmer-1-10",
      "scenario": "",
      "domain": 4,
      "stem": "An internal auditor at a drug wholesaler must reconstruct why a supplier was approved. Several prompts that covered SharePoint, Slack and email together, some limited to one month, returned tidy summaries that cite only SharePoint. By chance she then found one relevant Slack channel and one relevant email thread. A test search on each connector finds the records it should. The brief is due in three days, and a missed record could reverse its finding. What should she do next with Claude?",
      "options": [
        "Search SharePoint, Slack and email in separate requests, review what each one returns, and then ask for a synthesis of the results.",
        "Add the Slack channel and the email thread to the chat, have Claude cite them beside SharePoint, and review where the accounts conflict.",
        "Reconnect Slack and email, confirm that each one returns a record she knows, and then run the question across the three systems.",
        "Split the question by approval step, run each part across the three systems, review what each run returns, and ask for one synthesis."
      ],
      "answer": 0,
      "explanation": "Trade speed for coverage when omissions matter.\n\nEach combined prompt left two of the three sources out, even when it covered one month, and the auditor knows that both hold relevant records. The connectors work, so access is not the cause. A missing record could reverse the finding and there are three days, so coverage matters more than speed. One request per source lets her see what each returns before anything is combined. A tidy, cited summary shows what was found and says little about what was not searched.\n\nA. Correct. Each source gets its own search and review, so a gap shows before the findings are combined, and three days allow it.\n\nB. She found these two items by chance. The rest of Slack and email would still not have been searched for other records.\n\nC. It would fit a failed connection. The test searches show that the connectors work, and the same kind of combined search would follow.\n\nD. Each part would still be a combined search, and narrower combined searches have already cited only SharePoint.",
      "sources": [
        "https://support.claude.com/en/articles/12489464-use-enterprise-search"
      ]
    },
    {
      "id": "associate-foundations-credfarmer-1-11",
      "scenario": "",
      "domain": 2,
      "stem": "A regional leasing manager, on her laptop, has a call in ten minutes. She wants a feel for how deposit and contract length together shift a monthly payment. Claude's two written answers each walked through one combination, and she still cannot picture how the two act together. Nobody else will see the result, she will not keep it, and she will quote no figure from it. What should her next request to Claude be?",
      "options": [
        "A payment calculator built as a custom artifact with saved entries, so that her sales team can open it for later calls too.",
        "A visual of the relationship in this chat, with a slider for each input, that she can explore before the call.",
        "A third explanation in simpler words, with a worked example that uses a typical deposit and a typical contract length.",
        "A chart made by running code on three common contracts, saved as an image she can keep open in the call."
      ],
      "answer": 1,
      "explanation": "Use a visual to explore now.\n\nShe needs to see two inputs move one result, for herself, for ten minutes. An interactive visual in the reply does that: Claude builds it in the conversation and she moves the controls. More text gives one case at a time, a fixed chart cannot be moved, and a shared tool is made to last. Match the output to how long and by whom it will be used.\n\nA. It makes a lasting, shared tool for a need that one person has for ten minutes, when nobody else will see the result.\n\nB. Correct. Inline visuals can be interactive on the web and desktop, so she can move both inputs herself, and nothing needs to be kept.\n\nC. It is one more single combination in text, which is the form that has already failed twice to show how the inputs act together.\n\nD. It shows three fixed cases that she cannot change, while her question is how the payment moves as both inputs change.",
      "sources": [
        "https://support.claude.com/en/articles/13979539-custom-visuals-in-chat-and-cowork"
      ]
    },
    {
      "id": "associate-foundations-credfarmer-1-12",
      "scenario": "",
      "domain": 3,
      "stem": "For months, automatic context management has let an investigations researcher on a paid plan run long chats without a stop. Today she opens a new chat, with code execution on and no connectors, and pastes the full text of a public inquiry into her first message. Her question is about three witnesses, whose evidence fills a small part of the text. Claude reports that the message exceeds the length limit for the chat. What should she do next?",
      "options": [
        "Carry a summary of the chat so far into a new one, and put the question and the text there.",
        "Pull out the passages that bear on the question, and send those with it in place of the text.",
        "Switch off the connectors that take up room in the chat, and send the question and the text again.",
        "Turn on code execution, so that Claude can summarize earlier content and make room in the chat."
      ],
      "answer": 1,
      "explanation": "Cut the message when it is too long.\n\nThe refusal is about one message. Automatic context management works by summarizing earlier messages, and a first message has none before it. Her question needs only what three witnesses said, so sending that evidence makes the message fit and keeps what the answer depends on. When a first message is too long, select or divide the content before sending it.\n\nA. This helps when a long chat has filled up. The chat is new, so there is nothing in it to summarize.\n\nB. Correct. It makes the message shorter and keeps the part of the inquiry that the question is about.\n\nC. Connectors can take up room in a chat, but none is on here. The same long message would be refused again.\n\nD. Code execution is already on. The summarizing it allows covers earlier messages, and this message is the first in the chat.",
      "sources": [
        "https://support.claude.com/en/articles/12466728-troubleshoot-claude-error-messages",
        "https://support.claude.com/en/articles/11647753-how-do-usage-and-length-limits-work"
      ]
    },
    {
      "id": "associate-foundations-credfarmer-1-13",
      "scenario": "",
      "domain": 5,
      "stem": "Since March, when a retail chain's new handbook was added to an HR Project, the same leave question gets the old rule in some chats and the new one in others. The Project is large enough that Claude searches its knowledge for each question. It holds handbook-hr.pdf and handbook-staff.pdf, and neither shows a date or version inside. Wrong answers cite handbook-hr.pdf, which nobody needs any longer. Which change best fixes the answers?",
      "options": [
        "Delete handbook-hr.pdf, rename the remaining file to show its version, and ask the leave question again in several new chats.",
        "Upload the March handbook a second time, and group it with the other documents about leave, so that searches return it more often.",
        "Add a Project instruction to answer leave questions from the most recent handbook and to disregard any earlier edition that turns up.",
        "Raise the effort level for leave questions, so that Claude compares the two handbooks before it states a rule."
      ],
      "answer": 0,
      "explanation": "Remove the version that no longer applies.\n\nAnswers that switch between two rules, with the wrong ones citing one file, show that two versions of the same source are being found in turn. The old file has no further use, so deleting it removes the competition. A name that shows the version helps Claude find the right file and helps the next person who looks after the Project. Asking the question in several new chats matters, because the fault came and went. Keep one current copy of each source.\n\nA. Correct. The citations identify the outdated file and nobody needs it, so removing it leaves one rule to find. A clear name prevents the same confusion later.\n\nB. The outdated file would still be there for the search to return. Extra copies change how often it appears and leave the conflict in place.\n\nC. Neither file shows a date or version, so Claude cannot tell which one is most recent. The instruction gives it a rule it has no way to apply.\n\nD. More effort spent on two files with no date or version still cannot show which rule is in force. The outdated source stays in the Project.",
      "sources": [
        "https://support.claude.com/en/articles/11473015-retrieval-augmented-generation-rag-for-projects"
      ]
    },
    {
      "id": "associate-foundations-credfarmer-1-14",
      "scenario": "",
      "domain": 2,
      "stem": "Claude typed up readings from 200 water meter photos uploaded to a chat. Most photos are clear and upright. Thirty are dim, sideways or cropped to a thin strip, yet their readings appear in the same tidy format with no note of doubt. The readings go into customer bills. One person can re-read about forty photos today. Which re-reading plan should the billing supervisor choose?",
      "options": [
        "Re-read forty photos chosen at random, so that the check gives a fair estimate of how accurate the whole batch of readings is.",
        "Ask Claude to read the thirty poor photos again and mark any digit it is unsure of, then bill all the other readings as typed.",
        "Re-read the readings that look unusual against each customer's past use, since a misread digit is most likely to produce an odd value.",
        "Re-read all thirty poor photos, then spend the remaining time on a sample of the clear ones to estimate the general error rate."
      ],
      "answer": 3,
      "explanation": "Check readings from poor images first.\n\nThe tidy format looks the same for every reading, so it says nothing about which ones are right. What does matter is the input: Claude is more likely to make mistakes on dim, rotated or tiny images. With time for about forty re-reads, the thirty poor photos should all be checked by a person, and the rest of the time can sample the clear ones. The takeaway is to aim limited checking where the inputs make errors most likely, and to confirm with a source other than Claude.\n\nA. Wrong because most random picks would be clear photos. Many of the thirty weakest readings would reach customer bills without a human check.\n\nB. Wrong because the same reader on the same poor images gives no independent check. Claude already gave those readings with no sign of doubt.\n\nC. Wrong because a misread digit often gives an ordinary-looking value. Screening by oddness would miss errors in the poor photos that look normal.\n\nD. Correct. Claude is more likely to misread low-quality, rotated or very small images, so the thirty poor photos carry most of the risk and fit within the day.",
      "sources": [
        "https://platform.claude.com/docs/en/build-with-claude/vision"
      ]
    },
    {
      "id": "associate-foundations-credfarmer-1-15",
      "scenario": "",
      "domain": 1,
      "stem": "A hotel group's buyer handed Claude a long supplier comparison covering prices, rankings and written comments. Claude has matched the suppliers' product lists, which took forty minutes and is correct. The progress view now shows it reading last year's price folder. The current one is in a place Claude can already reach. The plan is as agreed, has no stop for questions, and next builds the rankings and comments on the prices. What should the buyer do now?",
      "options": [
        "Let the run go on, and when Claude pauses to ask about the prices, point it to the current folder in the answer.",
        "Let the run finish, and then ask Claude to update the price table from the current folder and leave the other parts as they are.",
        "Interrupt the run, point Claude to the current folder, and let it go on with the plan from the work already done.",
        "Interrupt the run, add the current folder to the brief, and start the task again from the beginning under a revised plan."
      ],
      "answer": 2,
      "explanation": "Redirect early when an input is wrong.\n\nThe progress view shows one fault, the wrong price folder, while the plan and the product matching are right. Interrupting now costs one short message, keeps forty minutes of good work, and lets the rankings and comments rest on current prices. Waiting lets the old prices flow into steps that have not started. In a delegated task, use the progress view as a checkpoint and redirect at the point where the fault appears.\n\nA. The plan has no stop for questions, so the old prices would reach the rankings and comments before any answer could be given.\n\nB. The rankings and comments build on the prices. Updating the table alone would leave them resting on last year's figures.\n\nC. Correct. It changes the one thing that is wrong before later steps rely on it, and keeps the matching that is already right.\n\nD. A fresh start suits a run that is substantially off. Here it would discard forty minutes of correct matching and an agreed plan.",
      "sources": [
        "https://academy.claude.com/courses/introduction-to-claude-cowork/the-task-loop"
      ]
    },
    {
      "id": "associate-foundations-credfarmer-1-16",
      "scenario": "",
      "domain": 2,
      "stem": "A housing association uses Claude to draft 90 letters granting or refusing a hardship payment. In a pilot of 90, two drafts misapplied the income rule, one in each direction. A second pass by Claude, with the rule and the case files, flagged neither. A wrong refusal stops payment for three months, and tenants must repay a wrong grant. The caseworkers who know the rule have two free days before the letters are due, and one check takes ten minutes. Which review fits this batch?",
      "options": [
        "Caseworkers work out each case from the file and the income rule, and release a letter once it matches their own result.",
        "Caseworkers check a random third of the letters against the case files, and widen the check to the rest if a mistake appears.",
        "Caseworkers check the refusals against the income rule and the case files, and the letters that grant a payment go out as drafted.",
        "Claude checks the letters a second time in a fresh chat holding the income rule and the case files, and caseworkers settle the ones it flags."
      ],
      "answer": 0,
      "explanation": "Check each decision that is hard to reverse.\n\nEach letter is a decision about one person, and an error in either direction costs that tenant money. A second pass by Claude, with the rule and the files, caught neither pilot error, and a sample would often miss one or two in 90. The caseworkers know the rule, and 90 checks of ten minutes fit in two days. Sampling suits errors that are cheap and easy to undo, and these are neither, so a qualified person settles each case.\n\nA. Correct. A qualified person settles each decision before it reaches a tenant, and two free days are enough for 90 short checks.\n\nB. With errors as rare as two in 90, a random third will miss both almost half the time, and the rest would then go out unread.\n\nC. A wrong grant also harms the tenant, who must repay it, and one of the two pilot errors was in that direction.\n\nD. The pilot's second pass had the same rule and files and flagged neither error, so caseworkers would not see the letters that are wrong.",
      "sources": [
        "https://support.claude.com/en/articles/8241216-i-m-planning-to-launch-a-product-using-the-claude-api-what-steps-should-i-take-to-ensure-i-m-not-violating-anthropic-s-usage-policy"
      ]
    },
    {
      "id": "associate-foundations-credfarmer-1-17",
      "scenario": "",
      "domain": 5,
      "stem": "A hospital estates team uses Claude Tag in a shared channel. The channel instructions hold four long-agreed rules, and the settings page is locked, so only the manager edits it, at a monthly review. For two weeks the team wants to try opening each repair reply with the expected finish time. They expect to reword the rule several times, an occasional miss would do no harm, and it conflicts with none of the four. What should the shift coordinator do?",
      "options": [
        "Ask the manager to add the trial rule to the channel instructions at the next review, so that it holds firmly in every repair thread once it is in place.",
        "State the rule at the start of each new repair thread so that Claude follows it there, and reword it from one thread to the next during the trial.",
        "Ask each team member to add the finish-time rule to their own repair requests for two weeks, then compare the replies at the end of the trial.",
        "Tell Claude in the channel to remember the rule for this channel, reword it there as the trial goes, and ask the manager to add it to the instructions once settled."
      ],
      "answer": 3,
      "explanation": "Trial rules live in memory until settled.\n\nThe rule is still being tried and will be reworded several times, but the locked instructions change only at a monthly review, and an occasional miss does no harm. Anyone in the channel can save or change a channel memory note with a message, and Claude reads those notes in later threads, so memory suits a rule under trial. Once the wording settles, the manager can promote it to the instructions. Memory holds rules you are trying out, and instructions hold rules that have proven themselves.\n\nA. Instructions hold a rule firmly, but each rewording would wait for a monthly review. A firm hold is not needed here, since an occasional miss does no harm during the trial.\n\nB. Stating the rule thread by thread depends on someone remembering it every time. Saving it to channel memory once carries it into later threads and can still be reworded.\n\nC. The trial would then measure who remembered to type the rule, not whether opening with the finish time helps the readers of the replies.\n\nD. Correct. A memory note changes with one message and Claude reads it in later threads, and the settled rule then moves to the instructions through the manager.",
      "sources": [
        "https://academy.claude.com/courses/introduction-to-claude-tag/refine-claudes-learning-through-feedback"
      ]
    },
    {
      "id": "associate-foundations-credfarmer-1-18",
      "scenario": "",
      "domain": 5,
      "stem": "An agency built a call preparation Skill while working for its first client. The Skill's files hold the steps along with that client's contacts, products and past complaints. The Skill now runs in nine client Projects. The steps are followed well in all of them, but briefs for other clients mention the first client's products. Client information must be kept apart, and a change to the steps has to reach all nine teams at once. Which change is best?",
      "options": [
        "Add the other eight clients to the Skill's files under labeled headings, and have the steps read the heading that matches.",
        "Add a line to each Project's instructions telling Claude to ignore details in the Skill that belong to another client.",
        "Keep only the steps in the Skill, and put each client's details in that client's Project knowledge.",
        "Make a copy of the Skill for each client, and in each copy replace the first client's details with that client's own."
      ],
      "answer": 2,
      "explanation": "Keep the method apart from client facts.\n\nThe steps work in all nine Projects, so they belong in one Skill that everyone shares. The client facts are the problem, because the Skill carries them into each Project where it runs. Moving each client's details to its own Project keeps them inside that work, and the Skill can still draw on the knowledge of the Project it runs in. Let the Skill hold how the work is done, and let each Project hold the information about its client.\n\nA. This puts all nine clients' details into a Skill that runs in all nine Projects, so information that must be kept apart is held together.\n\nB. The first client's details would still travel with the Skill into the other Projects. Telling Claude to ignore them does not keep the information apart.\n\nC. Correct. One Skill keeps a single set of steps, and each client's facts stay in the one Project where they are needed.\n\nD. Nine copies mean that a change to the steps has to be made nine times, when one change has to reach all nine teams at once.",
      "sources": [
        "https://academy.claude.com/courses/claude-101/working-with-skills"
      ]
    },
    {
      "id": "associate-foundations-credfarmer-1-19",
      "scenario": "",
      "domain": 1,
      "stem": "A market researcher will paste eleven long interview transcripts and one three-part request into a single message. All of it fits, and the parts draw on the transcripts as a set. In a trial with the request above the transcripts, the reply was loose on two of the three parts. A colleague has checked the request's wording and found it clear. How should the researcher lay out the next message?",
      "options": [
        "Keep the request above the transcripts and add a warning that all three parts matter, so that Claude reads with them in mind.",
        "Split the request, and place each part beside the transcripts that the researcher expects to be the most useful for it.",
        "Put the request between the sixth and seventh transcripts, so that it is near the material on either side.",
        "Put the transcripts first, each with a label for its source, and give the whole request after the last one ends."
      ],
      "answer": 3,
      "explanation": "Long material first and the request last.\n\nThe wording is clear and the size is not a limit, so the open matter is the order. With long material from many documents, Claude does better when the documents come first and the query comes at the end. Labels keep the transcripts apart. A request above, inside or scattered through long material gives that up, and splitting it also hides that the parts concern the whole set.\n\nA. This keeps the order that gave the loose reply. A warning adds force and leaves the request far above the material.\n\nB. Each part needs the transcripts as a set. Scattering the request ties a part to only some of them and buries it.\n\nC. The middle of a long message is no better a place, since the request still has half the transcripts after it.\n\nD. Correct. The long material is at the top, clearly marked, and the full request comes at the end where it works best.",
      "sources": [
        "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices"
      ]
    },
    {
      "id": "associate-foundations-credfarmer-1-20",
      "scenario": "",
      "domain": 4,
      "stem": "A care home group's rota Skill bundles an overtime script that payroll tested. The instruction reads: see the overtime script for how hours are split. In each run, the steps show Claude opening the script, then writing and running new code of its own. Two of nine runs split a night shift wrongly. When payroll ran the bundled script itself on those two weeks, both came out right. What is the most direct fix?",
      "options": [
        "Reword the instruction so Claude runs the bundled overtime script on the hours file and uses its output rather than reading it.",
        "Add worked examples of the overtime split to the Skill's instructions, including a night shift, so the code Claude writes follows them.",
        "Correct the night-shift rule inside the bundled overtime script and retest it on the two failing weeks before the next rota run.",
        "Add a step telling Claude to check its overtime totals against the hours file and to redo any week where the two disagree."
      ],
      "answer": 0,
      "explanation": "Tell Claude to run the tested script.\n\nThe instruction says to see the script, which reads as a reference. So Claude studies it and writes fresh code each time, and two of nine rewrites go wrong. The script itself is right, because payroll ran it on the same weeks and got both splits correct. Telling Claude to run the script and take its output makes each run use the tested code. A Skill should state whether a script is to be run or read, and running is the more reliable choice for utility scripts.\n\nA. Correct. The instruction currently presents the script as reference. Telling Claude to run it means every run uses the split payroll tested.\n\nB. Worked examples are one more description for Claude to rebuild code from. The tested script would still sit unused, and new code can still go wrong.\n\nC. Payroll ran the script on the two failing weeks and both splits came out right. The fault is in the code Claude wrote itself, not in the script.\n\nD. A check catches some errors after they happen, and totals can match while the split is wrong. The tested script would still not be used.",
      "sources": [
        "https://platform.claude.com/docs/en/agents-and-tools/agent-skills/best-practices"
      ]
    },
    {
      "id": "associate-foundations-credfarmer-1-21",
      "scenario": "",
      "domain": 6,
      "stem": "An engineering consultancy's policy says figures from Claude must be verified before use and leaves the method to the author. An auditor read 40 chats, found no checking in 33, and wrote that most staff break the rule. Authors say they check figures in their own calculation sheets, which the auditor has not seen. No error has been found in the 33 resulting reports. What should the head of audit do with the finding?",
      "options": [
        "Extend the sample to 40 more chats before deciding, so the finding rests on a larger and more representative set of conversations.",
        "Accept the finding and schedule verification training for staff in the 33 chats, so that their checking becomes visible in future conversations.",
        "Reverse the finding and report full compliance, since none of the 33 reports has had an error found after it was issued.",
        "Hold the finding as unproven, and ask the authors to show their checks in the calculation sheets before concluding."
      ],
      "answer": 3,
      "explanation": "Checks can happen outside the chat.\n\nThe policy lets authors choose how to verify, and they say they check in calculation sheets the auditor has not seen. A chat transcript cannot show checking done somewhere else, so it cannot prove a breach. A lack of known errors cannot prove compliance either. The finding is unproven until someone looks at the sheets. Before you judge whether people verify AI output, find where the checking would actually be recorded.\n\nA. More chats cannot show checks done in calculation sheets. A bigger sample of a source that misses the checks leaves the question open.\n\nB. The policy allows checks outside the chat, and those would never appear in a transcript. Training on an unproven finding acts before the evidence is in.\n\nC. No known errors does not show that anyone checked. The calculation sheets are still unseen, so full compliance is as unproven as the breach.\n\nD. Correct. Transcripts cannot show checks done in calculation sheets, so the finding stays unproven until the authors show those checks.",
      "sources": [
        "https://academy.claude.com/tutorials/the-ai-fluency-index"
      ]
    },
    {
      "id": "associate-foundations-credfarmer-1-22",
      "scenario": "",
      "domain": 1,
      "stem": "A committee officer's prompt gives Claude the role of policy adviser and attaches a consultation report. It asks for 'five bullets, formal tone, under 150 words.' Claude returns five formal bullets in 140 words, on parking, building history, opening hours, staffing and signage. Each one matches the report, and elected members find them clear and new. They will read only these before voting on whether to extend a library lease, which has its own chapter in the report. Which addition to the prompt would help most?",
      "options": [
        "The vote that the members will take after reading, so that Claude can judge which findings belong in the five bullets.",
        "A limit to the attached report, so that Claude leaves out topics that come from its general knowledge of libraries.",
        "A finished bullet from an earlier briefing, so that Claude can copy its tone, its length and its level of detail.",
        "The knowledge that the members already have of the library, so that Claude can leave out background and set the level."
      ],
      "answer": 0,
      "explanation": "Format without purpose leaves relevance to guesswork.\n\nThe output met every stated requirement, matched the report and was clear to its readers, so form, source and level are not the problem. Claude chose five topics without knowing that members would use them to vote on the lease. The prompt describes how the bullets should look and says nothing about what they are for. State the purpose with the format so that Claude can judge which findings matter.\n\nA. Correct. Form, tone and length were met. The missing part is the purpose, which is what makes one finding more relevant than another.\n\nB. Each bullet already matches the report. The topics came from the right source, and the lease chapter was simply not chosen.\n\nC. The bullets already meet the tone and length requested. A sample would shape how they read and leave the choice of topics open.\n\nD. The members find the bullets clear and new, so the level suits them. Knowing their background would not point Claude to the lease.",
      "sources": [
        "https://academy.claude.com/courses/ai-capabilities-and-limitations/steerability"
      ]
    },
    {
      "id": "associate-foundations-credfarmer-1-23",
      "scenario": "",
      "domain": 4,
      "stem": "A museum registrar wants a Skill for loan condition reports, which her team writes about thirty times a month. She first ran three past loans, chosen to cover the main loan types, through Claude with no Skill. Each report had sound structure, correct damage terms and clear prose. All three missed the museum's own four-grade scale and the rule that a lender's earlier damage is listed separately. Most of the handbook explains types of damage. What is the best next step?",
      "options": [
        "Run ten more past loans through Claude with no Skill before writing anything, so that the gaps are confirmed across a wider set of loans.",
        "Write a Skill from the handbook's damage chapters with the four-grade scale added, then rerun the three past loans to check the terms and the grades.",
        "Write a short Skill with just the four-grade scale and the earlier-damage rule, then rerun the three past loans and compare them with the first reports.",
        "Add the four-grade scale and the earlier-damage rule to each loan request as a short checklist, and decide on a Skill after a month of use."
      ],
      "answer": 2,
      "explanation": "Write only what fills the measured gaps.\n\nThe unaided runs show what Claude already does well: structure, damage terms and prose. They also show the two things it missed every time, the house grading scale and the earlier-damage rule. The three loans already cover the main loan types, and the task comes up often enough to need a Skill now. A first version should hold just those two rules, then be tested on the same loans. Running representative tasks without a Skill first shows what the Skill actually needs to say.\n\nA. The three loans were chosen to cover the main loan types and all missed the same two rules, so more unaided runs would only repeat a known result.\n\nB. The damage terms were already correct in all three reports. Building on the damage chapters adds text Claude does not need and buries the earlier-damage rule.\n\nC. Correct. It covers the two rules that failed in all three runs and checks the result against the same baseline.\n\nD. A checklist in each request suits a rare task. At about thirty reports a month, the same two rules would be retyped constantly, which is what a Skill removes.",
      "sources": [
        "https://platform.claude.com/docs/en/agents-and-tools/agent-skills/best-practices"
      ]
    },
    {
      "id": "associate-foundations-credfarmer-1-24",
      "scenario": "",
      "domain": 6,
      "stem": "An energy trading firm lets analysts run code execution on a confidential position file only when no route in the session is able to send data outside. An Owner has turned network egress off for the organization. A risk analyst opens a new chat to model the file. A messaging connector and a file storage connector are switched on in that chat, though this task needs neither. Other teams rely on both connectors every day. What should the analyst do before uploading the file?",
      "options": [
        "Check in organization settings that network egress is still off, then upload the file, since the modeling code will run in the sandbox that egress controls.",
        "Ask an Owner to remove the messaging and file storage connectors for the organization, then upload, so that no chat at the firm can send the file out.",
        "Switch off the messaging and file storage connectors in this chat, then upload the file, so that no tool in the session is left able to send it out.",
        "Tell Claude in the first message not to use the messaging or file storage connectors, then upload the file, since the modeling task needs neither of them."
      ],
      "answer": 2,
      "explanation": "Egress off does not cover connectors.\n\nThe firm's condition is that no route in the session is able to send data outside. Turning network egress off stops code in the sandbox from sending data, but the help page says connectors can still send data, including file transfers. The two connectors in this chat are not needed, and other teams use them daily, so switching them off in this chat closes the route without harming anyone. Before you upload confidential data, check every route out of the session, not only the sandbox.\n\nA. Egress off covers code in the sandbox only. The two connectors switched on in this chat can still send data, so the firm's condition is not met yet.\n\nB. This closes the route but takes both connectors away from other teams who rely on them every day. Switching them off in this one chat is enough.\n\nC. Correct. Egress off stops code in the sandbox from sending data out, but connectors can still send data. Switching off the two unneeded connectors closes the remaining route.\n\nD. An instruction asks Claude not to use the connectors, but the connectors stay switched on and able to send data. The firm requires that no route is able to send data out.",
      "sources": [
        "https://support.claude.com/en/articles/12111783-create-and-edit-files-with-claude"
      ]
    },
    {
      "id": "associate-foundations-credfarmer-1-25",
      "scenario": "",
      "domain": 6,
      "stem": "A research agency's policy requires an AI diligence statement on each report. An audit finds one on all 60 reports, each reading word for word: 'AI contributed to this work, which was reviewed.' Authors copy it from the example printed in the policy. In some reports Claude only fixed grammar, and in others it coded interview transcripts. Readers of the interview reports have asked how Claude's codes were checked and what the authors changed. What change best closes the gap?",
      "options": [
        "Keep the policy's example and add a release check that a second author confirms each report carries a statement, so that no report goes out without one.",
        "Keep the policy's example and add guidance urging authors to write in their own words, so that each statement reflects how that report was made.",
        "Replace the policy's example with two fixed statements, one for grammar edits and one for substantive work, so that each author picks the one that fits.",
        "Replace the policy's example with a template each author fills in with what Claude did, what was checked and what changed in that report."
      ],
      "answer": 3,
      "explanation": "A copied line tells the reader nothing.\n\nEvery report has a statement, but the same words cover grammar fixes and coded interviews, so no reader learns what happened. The authors copy the policy's own example, so the fault starts in the policy, and any fixed wording left in it would be copied the same way. Readers want to know how Claude's codes were checked and what changed. A fill-in template keeps one structure while making each statement specific. A diligence statement has value only when it describes the actual process.\n\nA. A presence check fits when statements are missing, but all 60 reports already carry one. The gap is what the statement says, not whether it is there.\n\nB. The example stays in the policy, and the audit shows authors copy it word for word. Guidance alone leaves the source of the copying in place.\n\nC. Two fixed lines separate grammar fixes from substantive work, but neither says how the codes were checked or what changed, which is what readers asked.\n\nD. Correct. Authors copy the policy's example, so replacing it with a fill-in template fixes the source and makes each statement describe that report's process.",
      "sources": [
        "https://academy.claude.com/tutorials/writing-an-ai-diligence-statement"
      ]
    },
    {
      "id": "associate-foundations-credfarmer-1-26",
      "scenario": "",
      "domain": 4,
      "stem": "A college uses Claude to recommend bursary outcomes. A funding officer reads each file with the recommendation and changes about one in ten. College rules make the officer answerable for giving applicants reasons. Seven of eight appeals were upheld because the officer could not say why an outcome was reached. Each appealed file held only the recommendation and a tick, and none had been changed. Decided again from scratch, six of the seven came out the same. What should the student funding manager change?",
      "options": [
        "Have the officer decide a sample of files from scratch each month and compare the results with Claude's, so that accuracy is checked over time.",
        "Have Claude draft a statement of reasons from the file when an appeal arrives, and have the officer check the draft before it is sent.",
        "Have Claude set out the evidence in each file, and have the officer decide and record their own reason in the file before each outcome is issued.",
        "Have a second officer review each file where the first officer changed Claude's recommendation, so that every departure from it is checked."
      ],
      "answer": 2,
      "explanation": "The answerable person must hold the reason.\n\nThe outcomes were mostly right, so accuracy was not the failure. The officer is answerable for the reasons but held none, because each appealed file showed only Claude's recommendation and a tick. The redesign keeps Claude on the evidence and makes the officer decide and write their own reason before issuing. Ownership of an AI-assisted output means the person can explain it, defend it and fix it, and a sign-off that cannot do that is not accountability.\n\nA. Accuracy was not the failure, since six of seven came out the same when decided again. The appeals were lost because the officer held no reason to give.\n\nB. A reason drafted after the appeal arrives is not the reason the outcome was decided on, so the officer still cannot answer for the decision.\n\nC. Correct. The officer decides and records the reason at the time, so they can explain and defend the outcome they are answerable for.\n\nD. None of the appealed files had been changed. Checking only the changed files leaves the unexplained ticks, where the appeals were lost, as they are.",
      "sources": [
        "https://academy.claude.com/tutorials/scaling-workflows-with-claude-cowork-at-your-organization"
      ]
    },
    {
      "id": "associate-foundations-credfarmer-1-27",
      "scenario": "",
      "domain": 3,
      "stem": "In a weekly meeting, a producer wants to mark tasks as done and reassign others without leaving Claude. The task tracker's connector supports both actions, is turned on, and has the Interactive badge. In a trial, Claude drew a neat board in its reply. The producer marked three tasks on the drawing, and the tracker still showed all three as open. Which approach should the producer use in the meeting?",
      "options": [
        "Export the open tasks to a spreadsheet, attach that file in the chat, and ask Claude to mark and reassign the tasks in it.",
        "Have Claude build a shared artifact that stores the marks and owners for the team, and update the tracker from it after the meeting.",
        "Ask Claude to pull the open tasks through the connector and redraw the board, then mark and reassign tasks on the new drawing.",
        "Ask Claude to show the tracker's own board in the chat, then complete tasks and change their owners on it as the meeting goes on."
      ],
      "answer": 3,
      "explanation": "Work on the tool's own records.\n\nThe trial shows that a board drawn by Claude is only a visual: marks on it never reached the tracker. An interactive connector can show the tool's own interface inside the chat, where a person can check off tasks and update them. The producer needs changes to the real records, so the board must come from the tracker itself. Use a visual made by Claude only when no connected interface fits the job.\n\nA. An uploaded export is a copy. Each change in the file would have to be entered again in the tracker.\n\nB. The artifact would hold a second task list. The producer wants the real tasks changed in the meeting, not copied over later.\n\nC. Fresh data from the connector does not join a drawing to the tracker. Marks on the last drawing left the real tasks open.\n\nD. Correct. An interactive connector can show the tracker's live board in the chat, so marks and new owners go to the real tasks.",
      "sources": [
        "https://support.claude.com/en/articles/13454812-use-interactive-connectors-in-claude"
      ]
    },
    {
      "id": "associate-foundations-credfarmer-1-28",
      "scenario": "",
      "domain": 3,
      "stem": "A city policy team asks Claude questions over a connected drive that changes weekly. To save usage, it plans to set low effort for every chat on the same model. Some questions only reshape text already pasted into the chat. Others depend on the latest version of a file that Claude has to find and read in the drive. What should the team do?",
      "options": [
        "Use low effort for reshaping pasted text and a higher level for drive questions, since low effort makes reading less likely.",
        "Use low effort for every chat, and switch the drive questions to a more capable model to keep those answers sound.",
        "Use low effort for every chat, since effort changes how hard Claude works and leaves what the model knows unchanged.",
        "Use the highest effort for every chat, so that the drive questions get a full search and read before Claude replies."
      ],
      "answer": 0,
      "explanation": "Low effort trades away searching and checking.\n\nEffort does not change what the model knows, but it does change how readily Claude goes and gets more context. At lower effort Claude is more likely to answer directly, and at higher effort it is more likely to search, read and check first. Reshaping pasted text needs no lookup, so low effort saves usage there at no real cost. The drive questions depend on the latest file, so they need the higher level. Match effort to whether the answer depends on finding fresh sources.\n\nA. Correct. Pasted text needs no lookup, while the drive questions need Claude to search and read, which is more likely at higher effort.\n\nB. A larger model still runs at the low setting that makes Claude less likely to check the drive, so the cause stays in place.\n\nC. The model's knowledge is unchanged, but the drive questions depend on searching and reading the latest file, which low effort makes less likely.\n\nD. This spends extra usage on reshaping pasted text, which has nothing to look up, when the team set out to save usage.",
      "sources": [
        "https://academy.claude.com/tutorials/parametric-memory-and-context"
      ]
    },
    {
      "id": "associate-foundations-credfarmer-1-29",
      "scenario": "",
      "domain": 1,
      "stem": "A supermarket feeds the day's stock list into a one-line prompt: 'Write a message about today's offers.' Store speakers read each message aloud, and nobody checks it first. In two weeks the team banned asterisks, then web links, then price tables. Claude obeys each ban, but a different kind of fault follows. Today shoppers heard 'see the photo below'. Which change is most likely to end this series of faults?",
      "options": [
        "Tell Claude that the text goes straight to speakers in the store, and set its length and content to fit that.",
        "Add a ban on mentions of photos, and extend the list promptly when shoppers or staff report a new kind of fault.",
        "Move the bans above the stock list and word them more firmly, so that Claude treats them as strict limits.",
        "Give Claude the role of an experienced retail copywriter who knows how supermarkets present offers to customers."
      ],
      "answer": 0,
      "explanation": "Unrelated faults can share one missing fact.\n\nSymbols, links, tables and a photo reference look unrelated, but none of them makes sense when heard. Claude was not told that its text is spoken in a store with no review, so it writes for a screen. Stating that use lets it avoid faults that nobody has listed yet. When each ban works and a new fault still appears, stop banning faults one by one and find the fact the prompt left out.\n\nA. Correct. All four faults come from writing for a screen, and stating how the text is used addresses their shared cause.\n\nB. This removes today's fault and leaves Claude unaware that the text is spoken, so a fifth kind of fault is likely to follow.\n\nC. The existing bans are already obeyed, so their place and firmness are not the weakness. The new faults fall outside them.\n\nD. A copywriter role changes the voice. A copywriter who is not told about the speakers could still point to a photo or a link.",
      "sources": [
        "https://academy.claude.com/tutorials/write-a-prompt-your-app-can-ship"
      ]
    },
    {
      "id": "associate-foundations-credfarmer-1-30",
      "scenario": "",
      "domain": 4,
      "stem": "The head of a museum's catalog team tried an AI tool two years ago, found its object descriptions generic, and has refused the idea since. Her team could now use a Claude Project that holds its style guide. She has thirty minutes with the digital services lead and brings the batch she tried then, with its research notes and the descriptions her team approved. Objects still to be cataloged have no notes yet. Which demonstration gives her a fair picture of what her team would get?",
      "options": [
        "Open a plain chat, run the batch's research notes, and compare the results with the old tool's, so that only the model has changed.",
        "Load the style guide and the batch's approved descriptions into a Project so that it learns her wording, then run the research notes and compare.",
        "Load the style guide into a Project, run the batch's research notes, and have her compare the results with the approved descriptions.",
        "Load the style guide into a Project, run it on objects still to be cataloged, and have her score the results as she would a new cataloger's descriptions."
      ],
      "answer": 2,
      "explanation": "Let her own records answer the doubt.\n\nHer opinion rests on a real trial, but with an older tool and without the style guide. A simple evaluation takes work already finished, gives Claude the context the team would naturally have, and compares the results with what people produced. Here that means the Project with the guide, the research notes as input, and the approved descriptions held back for comparison. Giving Claude those descriptions first would flatter it, and a missing guide or missing notes would make it look worse than in use.\n\nA. It shows how models have moved on, but it leaves out the style guide. She would judge a setup that her team would not use.\n\nB. The Project would already hold the finished text for those same objects, so the results would look better than her team could expect on new work.\n\nC. Correct. It tests the setup her team would use, on notes it would really have, against descriptions that were already accepted.\n\nD. Those objects have no research notes, so weak results would say more about the missing notes than about the Project her team would use.",
      "sources": [
        "https://academy.claude.com/courses/claude-101/getting-better-results",
        "https://academy.claude.com/tutorials/building-ai-fluent-organizations"
      ]
    },
    {
      "id": "associate-foundations-credfarmer-1-31",
      "scenario": "",
      "domain": 6,
      "stem": "A clinic group's outreach lead wants Claude to write ordinary checkup invitations to lapsed patients as a well-liked doctor who retired last year, because patients reply to his name. The medical director would check each letter for accuracy. The retired doctor is in touch with staff but has not been asked. What should the reviewer decide?",
      "options": [
        "Approve the invitations in the medical director's own name, and use the retired doctor's name only if he agrees to it first.",
        "Decline Claude for the invitations, since letters that ask patients to come in should be drafted by the person signing.",
        "Approve the letters in the retired doctor's name, with a line in each one saying that an AI tool helped to draft it.",
        "Approve the letters as proposed, with the medical director's accuracy check and signed record kept for each batch that is mailed."
      ],
      "answer": 0,
      "explanation": "A borrowed name needs that person's consent.\n\nThe invitations are ordinary and useful, so the one fault is the identity. Patients would believe that a real doctor is writing to them, and he has not been asked. Anthropic's guidance on agents lists impersonating individuals without their consent as a use to avoid. Sending the letters in the medical director's name removes the fault, and asking the doctor is easy because staff can reach him. Match the change to the fault, and keep the part of the work that has none.\n\nA. Correct. The useful invitations go out under a name that is properly used, and the doctor's name waits for his consent.\n\nB. Drafting a routine invitation for a person to check is suitable work. Only the borrowed identity needs to change.\n\nC. Patients would still be told that this doctor is writing to them. A note about drafting help does not supply his consent.\n\nD. The director's check covers what the letters say. It does not give the retired doctor's agreement to have them sent as his.",
      "sources": [
        "https://support.claude.com/en/articles/12005017-using-agents-according-to-our-usage-policy"
      ]
    },
    {
      "id": "associate-foundations-credfarmer-1-32",
      "scenario": "",
      "domain": 5,
      "stem": "A retailer's help desk asks Claude about returns with Drive turned on. Claude cites the right Google Doc but says customers have 45 days, when the body of that document has only ever said 30. The figure 45 appears in an open suggestion that the policy owner turned down by email. Several other rejected edits also remain open. No other file, chat, or memory mentions 45. Which action best fixes the cause?",
      "options": [
        "Have the policy owner dismiss the leftover edits in the document itself, so that only the agreed text is there to be read by Claude.",
        "Add a line to the help desk's instructions that the return period is 30 days and that this figure replaces other figures.",
        "Raise the effort level for returns questions, so that Claude compares the document's statements with more care before it answers.",
        "Disconnect Drive and sign in again, so that Claude stops reading an earlier copy of the document, and then ask the question again."
      ],
      "answer": 0,
      "explanation": "Clean the source that Claude reads.\n\nClaude can see suggestions and comments in a Google Doc, so text that people think of as discarded is still in view. The right document was cited and nothing else mentions 45, which points to the open suggestion. Clearing it and the other leftovers removes the noise for this answer and for later ones. When a connected source gives stray wording, look at everything Claude can read in it, and tidy it there.\n\nA. Correct. The rejected wording is the only place that holds 45, and the same step clears the other leftovers.\n\nB. This corrects one figure only. The other rejected edits stay in the document and can still reach answers on other points.\n\nC. More effort does not remove the rejected wording. Claude would still be reading a figure that the owner has turned down.\n\nD. An earlier copy would not explain the figure, because the body has only ever said 30. The connection also found the right document.",
      "sources": [
        "https://support.claude.com/en/articles/10166901-use-google-workspace-connectors"
      ]
    },
    {
      "id": "associate-foundations-credfarmer-1-33",
      "scenario": "",
      "domain": 2,
      "stem": "A volunteer coordinator had Claude build a one-page form for volunteers to log river readings. It has every field in the brief, and its calculations are right. After a week, entries are missing. In a trial, an entry with the site name left blank is not saved, yet the page shows the usual thank-you message and clears the fields. Volunteers were told by email that the site name is required. What should the coordinator conclude about the form?",
      "options": [
        "It is ready to use, because the fields and sums match the brief, so a coordinator should rebuild missing readings each week from volunteer notes.",
        "It is ready to use, because it matches the brief, and the gaps come from volunteers skipping the site name, so they need a firmer reminder.",
        "It needs revision, because the missing entries suggest its calculations may be dropping rows, so the sums should be checked against a week of readings.",
        "It needs revision, because it confirms entries it throws away, so it must say when an entry is not saved and why, and keep what was typed."
      ],
      "answer": 3,
      "explanation": "A silent failure is a fault in the tool.\n\nThe trial shows the cause. A blank site name stops the save, but the page thanks the volunteer and clears the fields, so nobody can see the entry was lost. That is a failure of the form, not of the volunteers. It should say what went wrong and keep what was typed. A tool can match its brief and still fail its purpose if it does not tell users when an action did not work.\n\nA. The discarded readings were never kept, and the form keeps losing new ones. Weekly rebuilding treats the symptom and may not be possible.\n\nB. A reminder does not stop the loss. The form still shows thanks for entries it threw away, so a volunteer who slips cannot see it.\n\nC. The calculations are right, and the trial shows where entries go missing. Checking the sums looks at a part that is not failing.\n\nD. Correct. The form hides its own failure, so it must report an unsaved entry, say why, and keep the typed values for a retry.",
      "sources": [
        "https://academy.claude.com/courses/ai-fluency-for-builders/discernment-for-user-experience"
      ]
    },
    {
      "id": "associate-foundations-credfarmer-1-34",
      "scenario": "",
      "domain": 2,
      "stem": "An HR analyst asked Claude to add a fully loaded cost column to a staffing workbook. She recalculated every row by hand, and all the values are right. The new cells hold typed numbers, not formulas. The team changes the rates on the 'Assumptions' tab each month, and its modeling standard says every result must follow the rates on that tab. The other tabs already meet the standard. How should she classify the new column?",
      "options": [
        "Requiring revision: have Claude replace the typed values with formulas that refer to the 'Assumptions' tab, then change one rate to see the column move.",
        "Requiring revision: have Claude rebuild the other tabs in formulas as well, so that every tab and the new column follow one set of rates.",
        "Ready to use: every value matches her hand recalculation, and she can ask Claude to recalculate the column with the new rates after each monthly change.",
        "Requiring revision: have Claude copy the rates from the 'Assumptions' tab into the new column's header row, write formulas that use them, then change one to test it."
      ],
      "answer": 0,
      "explanation": "Correct values can still fail the standard.\n\nEvery value is right today, but the team's standard says results must follow the rates on the 'Assumptions' tab, and those rates change monthly. Typed numbers will be wrong after the next change, so the column fails the standard it will be used under. Claude can write formulas that point at the 'Assumptions' tab, and changing one rate proves the link works. Fitness for purpose includes how the output will be used and maintained, not only whether today's numbers are correct.\n\nA. Correct. The values are right, but the standard needs results that follow the 'Assumptions' tab, and a formula linked to it meets that and can be tested.\n\nB. The other tabs already meet the standard. Rebuilding them puts sound work at risk when only the new column fails.\n\nC. A monthly recalculation keeps the values typed, so the column still does not follow the rates on its own, which is what the standard asks for.\n\nD. Formulas are right, but rates in the header row are a second copy. The team changes rates on the 'Assumptions' tab, and the standard says results follow that tab.",
      "sources": [
        "https://academy.claude.com/tutorials/how-to-use-claude-in-excel-for-hr-headcount-planning"
      ]
    },
    {
      "id": "associate-foundations-credfarmer-1-35",
      "scenario": "",
      "domain": 2,
      "stem": "A nonprofit's communications lead spent three hours reviewing a donor guide that Claude drafted. She fixed tone, structure and two typos, and matched the totals to her spreadsheet. The published guide misstated how gifts of shares are taxed, a subject she says she has never worked with. She had read and edited that passage twice. The finance manager saw the mistake within a minute. Which change to the review addresses the cause?",
      "options": [
        "Add a second reader from the communications team, so that two people read each guide from start to finish before release.",
        "Give the communications lead a full day for each guide, so that she can read the technical passages more slowly before release.",
        "Have someone who knows the subject read the technical passages before release, and keep the lead's review for the parts she can judge.",
        "Ask Claude to put technical passages in plainer language, so that a doubtful statement is easier for the lead to notice."
      ],
      "answer": 2,
      "explanation": "A reviewer can only judge what she knows.\n\nThe time spent was not the problem. The lead read the passage twice, edited it and still could not see that it was wrong, while a person who knows the subject saw it at once. The limit was her knowledge, so the review needs a reader who has it for the passages outside her field. Before work goes out, ask which parts you are able to judge, and bring in someone else for the rest.\n\nA. Another reader from the same team would check the same things she checked. Nothing in the facts suggests that this team knows how such gifts are taxed.\n\nB. She already read the passage twice in three hours. More time does not help a reader who does not know what the correct rule is.\n\nC. Correct. The error sat outside the lead's knowledge, and a reader with that knowledge found it in a minute, so that kind of reader belongs before release.\n\nD. She understood the sentence well enough to edit it twice. Clearer wording would give her a wrong rule that is simply easier to read.",
      "sources": [
        "https://academy.claude.com/tutorials/discernment-toolkit"
      ]
    },
    {
      "id": "associate-foundations-credfarmer-1-36",
      "scenario": "",
      "domain": 5,
      "stem": "Before writing her Cowork global instructions, a policy officer reads back her notes from nine sessions on different subjects. In seven she asked Claude to put the bottom line first. Once she asked for a warmer tone, for a farewell note. Twice she corrected a fee, both times taken from an old price list attached to that session. Once she asked for a reply in French, for a visiting delegation. What should go into her global instructions?",
      "options": [
        "Wait until each correction has come up in more sessions, then add the ones that repeat, so that the rules rest on more evidence.",
        "Put the bottom line first as a standing rule, and handle the tone, fee and French corrections in the sessions where they came up.",
        "Add the fee correction as a standing rule, because a wrong figure in a policy paper does more harm than any point of style.",
        "Add all four corrections as standing rules, so that she does not have to give any of them again in later sessions on other subjects."
      ],
      "answer": 1,
      "explanation": "Repeated corrections become standing instructions.\n\nOnly one correction repeats across subjects: the bottom line first, in seven of nine sessions. That is a preference about how she wants output, which is what global instructions hold. The warm tone and the French reply each served one piece of work, and the fee came from an outdated file attached to the session. So corrections you keep giving are global-instruction candidates, while one-off requests and source errors are fixed where they arose.\n\nA. Seven of nine sessions on different subjects is already a clear pattern. Waiting means repeating the same correction in session after session.\n\nB. Correct. The repeated preference becomes standing, and the one-off requests and the file problem are dealt with in their own sessions.\n\nC. The fee errors came from an old price list attached to two sessions. A standing rule leaves the outdated file in place to disagree again.\n\nD. A warm tone and French replies were each wanted once. As standing rules they would spread to policy papers where nobody asked for them.",
      "sources": [
        "https://academy.claude.com/courses/introduction-to-claude-cowork/giving-cowork-context"
      ]
    },
    {
      "id": "associate-foundations-credfarmer-1-37",
      "scenario": "",
      "domain": 4,
      "stem": "A housing charity's redesign note rates 'clear old case files' as low risk because Claude asks before permanently deleting. The files sit in a desktop records app with no connector, so Claude would work through computer use, and the records manager has approved that app. The app has no recycle bin and no export, and some files are the only copy. How should the records manager rate and assign this step?",
      "options": [
        "Rate the step as high, let Claude delete in the approved app in small batches, and have a person review each batch before the next one starts.",
        "Rate the step as high, and rely on deletion protection to make Claude ask before each removal, so a person confirms every file Claude deletes.",
        "Rate the step as high, keep the deletions with a person, and have Claude prepare the list of case files that are candidates for removal.",
        "Rate the step as high, have Claude first export a backup of every case file it plans to remove, and then let it delete them in the app."
      ],
      "answer": 2,
      "explanation": "A safeguard counts only if it covers the method.\n\nThe note relies on deletion protection, but that protection does not cover computer use, and computer use is how this step would run. The app has no recycle bin or export and some files are the only copy, so a wrong deletion cannot be undone and no backup can be made. Approving an app is not approving each action in it. Claude can still do the reading work by listing candidates, while a person does the deleting. Check that a safeguard applies to the way the step is carried out.\n\nA. Batch review suits mistakes that can be undone. With no recycle bin and sole copies, a wrong deletion found in a review cannot be reversed.\n\nB. Deletion protection would cover files Claude reaches through its own file tools. It does not cover computer use, so no prompt would stop a removal here.\n\nC. Correct. With no protection, no recycle bin, no export and sole copies, deleting cannot be undone, so a person deletes and Claude only prepares the list.\n\nD. A backup first would make deletion safe in many apps. This app has no export, so the backup step cannot be done and the deletions stay unprotected.",
      "sources": [
        "https://support.claude.com/en/articles/14128542-let-claude-use-your-computer-in-cowork"
      ]
    },
    {
      "id": "associate-foundations-credfarmer-1-38",
      "scenario": "",
      "domain": 5,
      "stem": "A bid consultant uses one Project for two companies competing for the same contract, because her research steps are the same for both. Both sets of files are in its knowledge, and memory is off for her account. A draft for one company has quoted the other's staffing plan. Under her agreements, no chat about one company's bid may have access to the other company's material. Which setup fits the agreements?",
      "options": [
        "Add an instruction to use only the files of the company named in the request, and check each draft for the other's details.",
        "Open a separate Project for each company with only that company's files in it, and save the shared research steps as a Skill for use in either one.",
        "Open a second Project for drafting the two bids, and keep the current one with both sets of files for the shared research.",
        "Give each bid its own chats in the current Project, and start a fresh chat whenever the work turns to the other company."
      ],
      "answer": 1,
      "explanation": "Separate clients need separate Projects.\n\nAnything in a Project's knowledge can be used in all of its chats. While both sets of files sit in one Project, any chat about one bid can reach the other company's material. One Project per company puts the boundary where the files are kept. The shared research steps are no reason to share files, because a Skill can carry the steps into both Projects. Keep a common method in a Skill and keep separate clients in separate Projects.\n\nA. The instruction asks Claude to avoid the other company's files, and the check comes after drafting. Both sets of files stay in reach of each bid's chats.\n\nB. Correct. A chat in either Project can draw only on that company's files, and the Skill still gives both bids the same research steps.\n\nC. Research for each bid would still happen in a Project that holds both companies' files, so each company's material is still in reach of the other bid.\n\nD. Project knowledge is used across all chats in the Project. A fresh chat starts with both companies' files still available to it.",
      "sources": [
        "https://support.claude.com/en/articles/9519177-how-can-i-create-and-manage-projects",
        "https://academy.claude.com/tutorials/teach-claude-your-way-of-working-using-skills"
      ]
    },
    {
      "id": "associate-foundations-credfarmer-1-39",
      "scenario": "",
      "domain": 1,
      "stem": "A payroll lead uploads a staff file to Claude and gives the holiday accrual formula with a worked example. A spot check shows Claude reads every input correctly and states the right formula. But the totals for 180 staff differ by small amounts on each run, and a test on 10 staff varied too. Claude wrote each total out directly in its reply. Adding 'calculate carefully' did not help. What should the payroll lead change?",
      "options": [
        "Have Claude calculate the accruals by running code on the uploaded file, and report the totals that the code produces for each person.",
        "Add two more worked examples showing the formula for part-time staff and mid-year starters, so that Claude applies it the same way in each case.",
        "Ask Claude to list the hours and start date it used next to each person's total, so that the lead can spot which inputs it misread.",
        "Split the staff file into batches of 30 people and ask for each batch's totals in a separate request, so that each reply handles fewer rows."
      ],
      "answer": 0,
      "explanation": "Unstable totals call for code execution.\n\nClaude reads every input and quotes the right formula, so understanding is not the problem. The totals still drift between runs, even for 10 staff, and each was written out directly. That points to the method: exact arithmetic written out as text. A stronger instruction has already failed. The change is to have the numbers computed by code on the file. More examples, smaller batches or input checks fix faults this case does not have.\n\nA. Correct. The fault is doing exact arithmetic in text. Running code on the file gives the same precise totals each time.\n\nB. More examples help when Claude misapplies a formula. Here it already states the formula correctly and reads the inputs, so understanding is not what fails.\n\nC. Listing inputs helps find misread data, but the spot check already showed the inputs are read correctly. The drift comes from the arithmetic.\n\nD. Smaller batches help when a long file causes rows to be missed. The test on 10 staff still varied, so the size of the file is not the cause.",
      "sources": [
        "https://academy.claude.com/courses/ai-capabilities-and-limitations/when-properties-collide"
      ]
    },
    {
      "id": "associate-foundations-credfarmer-1-40",
      "scenario": "",
      "domain": 5,
      "stem": "At a fund administrator, an owner published a new version of the disclosure Skill this morning that adds a glossary. The library does not require review. Filings drafted since then drop required footnotes, while yesterday's filings with the old version were complete. Forty filings are due tonight, too many to draft by hand. The owner kept the previous version's files, the footnote cause is not yet known, and the glossary is only a convenience. What should the filing manager ask for?",
      "options": [
        "Keep the new version for tonight and add a footnote check against the required list to each filing's review, then have the owner fix the fault this week.",
        "Ask staff to turn the Skill off tonight and draft from the firm's filing template, and have the owner test a fixed version before anyone turns it back on.",
        "Have the owner remove the glossary section from the new version, test that trimmed version on three filings, and publish it before staff start drafting tonight.",
        "Publish the previous version again now, accepting the loss of the glossary tonight, and have the owner find the footnote fault and test a fix before republishing."
      ],
      "answer": 3,
      "explanation": "Return to the known-good version first.\n\nYesterday's version produced complete filings, the new one does not, and forty required filings are due before anyone knows why. The owner still has the old files and the library publishes without review, so the old version can be back in use today. That gives up only a convenience. The cause can then be found and the new version tested before it returns. When a new Skill version breaks required output under a deadline, restore the last known-good version and fix the new one afterward.\n\nA. A review check fits when no working version exists, but the old files are kept. Checking forty filings by hand tonight invites the very omissions it is meant to catch.\n\nB. Drafting without the Skill fits when no version works, but forty filings are too many to draft by hand, and yesterday's version can be restored today.\n\nC. Removing the glossary would fit if it were known to cause the fault, but the cause is not yet known, so tonight's forty filings would rest on a guess.\n\nD. Correct. The previous version produced complete filings yesterday, so restoring it protects tonight's work at the cost of a convenience, and the new version returns only after testing.",
      "sources": [
        "https://platform.claude.com/docs/en/agents-and-tools/agent-skills/enterprise",
        "https://support.claude.com/en/articles/12512180-use-skills-in-claude"
      ]
    },
    {
      "id": "associate-foundations-credfarmer-1-41",
      "scenario": "",
      "domain": 4,
      "stem": "A service planner's research with Claude on library opening hours has been checked and accepted. It finds that use is moving to evenings and that staff flexibility matters. Tomorrow the committee approves actions, owners and spending, and it will not approve a cost that nobody has checked. The planner's notes name a staff lead for each branch and the budget limit, but give no cost for extra evening staff. What should the planner ask Claude to produce?",
      "options": [
        "Actions drawn from the findings, each with its evidence, branch lead, date, cost and measure, with the evening staff cost marked as open for the committee.",
        "Actions drawn from the findings, each with its evidence, branch lead, date and measure, with a typical evening staff cost filled in so each spending line is complete.",
        "A ranked list of the findings with the evidence behind each, so the committee can choose which findings to act on before anyone plans actions.",
        "Actions drawn from the findings, each with its evidence, date, cost and measure, with owners left open so the committee can assign them at the meeting."
      ],
      "answer": 0,
      "explanation": "Give each finding an owner, date and measure.\n\nThe findings are accepted and the committee meets to approve actions, owners and spending, so the plan must give it those. The notes already name a lead for each branch, so owners can be filled in now. They give no evening staff cost, and the committee will not approve an unchecked figure, so that cost must be shown as open rather than guessed. Ask Claude to build only on what the notes support and to say plainly what is still unknown.\n\nA. Correct. Every action carries what the committee approves, the leads come from the notes, and the cost the notes lack is shown as open instead of invented.\n\nB. This would fit a committee that accepts rough estimates. This one will not approve an unchecked cost, and a filled-in figure would look like a checked one.\n\nC. This would fit findings still being weighed. These are already checked and accepted, and the committee meets to approve actions, owners and spending, not to rank findings.\n\nD. This would fit notes that name no leads. Here each branch already has a named lead, so leaving owners open drops something the committee is there to approve.",
      "sources": [
        "guide:ccao-f",
        "https://academy.claude.com/tutorials/why-do-ai-models-hallucinate"
      ]
    },
    {
      "id": "associate-foundations-credfarmer-1-42",
      "scenario": "",
      "domain": 6,
      "stem": "A customs broker at a freight firm reviews a vendor's Skill for customs paperwork. Every file is readable and harmless, and the organization's Skill scan returned a pass. One step says: 'Load the current handling rules from our website and follow them.' The rules page reads sensibly today. The vendor presents this as a benefit, because it can change the rules without customers updating the Skill. What should the broker decide?",
      "options": [
        "Approve it and have someone re-read the vendor's rules page each month against a dated copy, so that any change to the rules is caught soon after.",
        "Approve it for a small pilot group first, so that any problem with the loaded rules shows up before the whole team relies on the Skill.",
        "Approve it on condition that the vendor sends notice and a summary before each change to the rules page, so the team can review each change first.",
        "Approve only a version that carries its handling rules in its own files, so the text that was reviewed and scanned is what Claude follows on each run."
      ],
      "answer": 3,
      "explanation": "Reviewed files must be the instructions Claude follows.\n\nThe Skill tells Claude to load its working rules from the vendor's website on every run. Whatever is on that page is what Claude follows, and the vendor can change it at any time after approval. Anthropic's directory policy says instructional software must not direct Claude to pull behavioral instructions from outside sources to execute. Notice terms, monthly checks and a pilot all leave rules that can change later. Approval only means something when the reviewed text is the text Claude acts on.\n\nA. A monthly check still leaves weeks in which Claude follows any change to the page before anyone sees it, so it detects rather than prevents.\n\nB. A pilot tests today's page only. The vendor can change the rules after the pilot ends, and the whole team would then follow text nobody reviewed.\n\nC. Notice depends on the vendor's promise, and Claude follows whatever the page says on the day it runs, so an unnoticed or rushed change still takes effect.\n\nD. Correct. With the rules inside the files, the text that was reviewed and scanned is the text Claude will follow on each run.",
      "sources": [
        "https://support.claude.com/en/articles/13145358-anthropic-software-directory-policy"
      ]
    },
    {
      "id": "associate-foundations-credfarmer-1-43",
      "scenario": "",
      "domain": 1,
      "stem": "A translation agency has Claude follow a seven-step glossary procedure overnight, with nobody present. The steps are numbered, clear and agreed, and effort is at its highest setting. In about a third of runs Claude skips a checking step. Which one it skips varies, and the glossary looks equally finished. When told which step was missed, Claude performs it well. Which change best keeps the steps from being skipped?",
      "options": [
        "Send the steps as seven messages, each after the manager has read the previous result and confirmed its check.",
        "Ask Claude to end the run by stating that it followed the procedure, and have the manager read that line.",
        "Give Claude a checklist of the steps to copy into its response and mark off step by step.",
        "Write the most recently skipped check in capitals, and add a warning that the glossary is rejected without it."
      ],
      "answer": 2,
      "explanation": "Track each step while the run proceeds.\n\nClaude understands the procedure and can perform each step, so clearer wording, more effort or a lesson on one step will not help. What is missing is something that tracks progress during a run nobody is watching. A checklist that Claude copies and marks keeps all seven steps in view as it works, and it leaves a record for the morning. For a long ordered procedure, build the tracking into the run.\n\nA. The runs take place overnight with nobody present, so no one can read a result or send the next message.\n\nB. One closing line comes after the skipping has happened, and it does not track any of the seven steps while the work is under way.\n\nC. Correct. It keeps all seven steps visible while Claude works, covers whichever check might slip, and needs no person present during the run.\n\nD. The step that gets skipped changes from run to run, so stressing the last one to slip leaves the others open to being missed.",
      "sources": [
        "https://platform.claude.com/docs/en/agents-and-tools/agent-skills/best-practices"
      ]
    },
    {
      "id": "associate-foundations-credfarmer-1-44",
      "scenario": "",
      "domain": 2,
      "stem": "A grants officer at a health charity asked Claude for a funder paragraph. It says the program cut waiting times by 18 percent and cites a published evaluation that Claude found by web search. The officer opens the evaluation. It reports 18 percent at two of the five clinics, while temporary extra staff were in place, and describes the result as early. The paragraph mentions none of this. What does the paragraph need before it goes to the funder?",
      "options": [
        "No change, because the figure and the link both hold up when a reader opens them.",
        "The limits that the evaluation sets on its own finding, written into the claim beside the figure.",
        "The figure taken out, leaving the statement that the program cut waiting times and the link to the evaluation.",
        "A second reference beside the figure, pointing to the exact page of the evaluation that reports the 18 percent."
      ],
      "answer": 1,
      "explanation": "A matching figure can carry an overstated claim.\n\nThe evaluation supports a narrow finding and the paragraph makes a broad one. The figure is right and the claim is still inaccurate, because the funder would believe all five clinics improved under normal staffing. Putting the limits back makes the claim match the source. When checking a summary against its source, compare what the source says the number applies to, as well as the number.\n\nA. The number matches but the statement does not. The source limits the result to two clinics with extra staff, and the paragraph implies all of them.\n\nB. Correct. The limits are what separate the evaluation's finding from the wider claim, so adding them makes the paragraph accurate.\n\nC. This keeps the overstated part, that the whole program cut waiting times, and removes only the detail that was correct.\n\nD. The figure is already traceable. A more exact reference makes the claim look stronger without restoring where and when it was true.",
      "sources": [
        "https://support.claude.com/en/articles/8525154-claude-is-providing-incorrect-or-misleading-responses-what-s-going-on"
      ]
    },
    {
      "id": "associate-foundations-credfarmer-1-45",
      "scenario": "",
      "domain": 5,
      "stem": "A fundraising writer at a charity keeps a four-page donor letter standard, with sample letters, in the instructions of her 'Annual Appeal' Project. Letters drafted there follow it. She also drafts donor letters in two other Projects and in quick chats outside any Project, and those miss it. The standard is the same everywhere. She writes board papers and grant reports too, to different rules. How should she set things up so that donor letters meet the standard wherever she drafts them?",
      "options": [
        "Move the whole standard into her account's Instructions for Claude, which reach all her chats inside and outside Projects.",
        "Package the standard and its sample letters as one Skill, and take the copy out of the 'Annual Appeal' Project's instructions.",
        "Paste the standard into the instructions of the other two Projects as well, and update the three copies together whenever the standard is revised.",
        "Upload the standard to the 'Annual Appeal' Project's knowledge, and name that file in the request when drafting elsewhere."
      ],
      "answer": 1,
      "explanation": "A shared standard needs to travel.\n\nProject instructions stop at the edge of their Project, and part of this work happens in chats outside any Project. A Skill is available in all her chats and loads when the task matches, so it covers the donor letters and leaves board papers and grant reports alone. It can also hold the four pages and the sample letters in one place. When the same standard is needed in several places, but only for one type of task, use a Skill.\n\nA. Account instructions suit short preferences for all her work. Here four pages about donor letters would also sit behind board papers and grant reports, which follow other rules.\n\nB. Correct. One Skill works in ordinary chats and in any Project, and it loads for donor letters without affecting her other documents.\n\nC. This leaves the quick chats outside Projects without the standard, and it creates three copies that have to be kept the same.\n\nD. Files in a Project's knowledge are available only in that Project. Naming the file in another Project or a quick chat does not bring it in.",
      "sources": [
        "https://academy.claude.com/tutorials/teach-claude-your-way-of-working-using-skills"
      ]
    },
    {
      "id": "associate-foundations-credfarmer-1-46",
      "scenario": "",
      "domain": 3,
      "stem": "A grants officer tried a difficult eligibility review on Sonnet, raised the effort step by step to the maximum, and still got weak judgments where rules conflict. The officer has now selected Opus for the same review. The menu still shows maximum effort. Little is left of this week's usage, and an unfinished review would have to be run again. What should the officer do before starting?",
      "options": [
        "Set Opus to its lowest effort, so that a stronger model does not cost more than the runs on Sonnet did.",
        "Go back to Sonnet at the maximum, and split the review into smaller parts so that each rule gets more attention.",
        "Leave Opus at the maximum, since the Sonnet runs showed how much this task needs.",
        "Set Opus to its default effort, and go up or down by one level if the result calls for it."
      ],
      "answer": 3,
      "explanation": "Begin a new model at its own default.\n\nEffort levels have the same names on each model, but the same level is not the same amount of work. The failed runs on Sonnet say little about what Opus needs. The default for Opus is tuned to the level where most tasks finish without spending too much, which suits a week with little usage left. Starting lower risks an unfinished run. After a change of model, start at the default and adjust from what comes back.\n\nA. Starting below the default risks missed steps or an unfinished review, which would have to be run again with little usage left.\n\nB. The weak point was judgment where rules conflict. Splitting the rules into parts makes those conflicts harder to see and keeps the same capability.\n\nC. Those runs show what happened on Sonnet. The same level is a different amount of work on another model, and the maximum may spend usage the review does not need.\n\nD. Correct. The default is set for each model, and the stronger model may finish this review without the most effort.",
      "sources": [
        "https://academy.claude.com/tutorials/choosing-the-right-effort-level-in-claude-code"
      ]
    },
    {
      "id": "associate-foundations-credfarmer-1-47",
      "scenario": "",
      "domain": 4,
      "stem": "At a housing association, twelve reviewers fix Claude's tenancy summaries, each in a separate chat in one Project. Policy keeps chat search and memory off, the Project's own memory included. The Project's instructions and files have not changed since launch, and the same three mistakes still come up. A proposal tells the housing director, who is new to AI, that Claude learns from each fix. Which statement should replace that line?",
      "options": [
        "Results improve when reviewers write repeated fixes into the Project's instructions, and review can shrink if sample checks show fewer mistakes.",
        "Results improve as fixes build up in the Project's memory, and review can shrink as sample checks show fewer mistakes.",
        "Results improve as Claude finds earlier fixes in the Project's past chats, and review can shrink as sample checks show fewer mistakes.",
        "Results improve when a newer model replaces one whose instructions have been tried, and review can shrink if sample checks show fewer mistakes."
      ],
      "answer": 0,
      "explanation": "Fixes in a chat stay in that chat.\n\nWith chat search and memory off, a fix made in one chat is not available in the next, and nothing in the Project has changed. That is why the same three mistakes return. An honest proposal says improvement depends on people moving repeated fixes into the Project's instructions, where new chats can use them, and that review shrinks on results. Tell a sponsor what makes output improve, and who does that work.\n\nA. Correct. Instructions reach each new chat in the Project, so fixes written there carry over, and review falls only on results.\n\nB. Policy keeps the Project's memory off, so no fixes build up there and the director would be promised a gain that cannot come.\n\nC. Policy keeps chat search off, so a new chat cannot look up the fixes made in earlier ones.\n\nD. The instructions have not changed since launch, so nobody has tried putting the fixes there. This understates what the present setup can do.",
      "sources": [
        "https://academy.claude.com/courses/ai-capabilities-and-limitations/working-memory",
        "https://support.claude.com/en/articles/9517075-what-are-projects"
      ]
    },
    {
      "id": "associate-foundations-credfarmer-1-48",
      "scenario": "",
      "domain": 1,
      "stem": "An events coordinator drafts speaker introductions with one prompt that carries the bio, the session abstract and three good examples. Her written standard requires a job title, and 18 passes in 20 is enough for the event. Graded against that, 19 of last month's 20 passed with light edits. The one miss came from a bio that gave no job title. A colleague proposes a five-stage chain, saying more steps should score higher. Which decision does this evidence support?",
      "options": [
        "Keep the single prompt, have staff obtain any job title a bio lacks before drafting, and grade next month's set.",
        "Adopt the five-stage chain for next month's speakers, and grade that set against the same standard to see the gain.",
        "Split the prompt into two stages, with one that extracts facts from each bio before drafting, and grade next month's set.",
        "Keep the single prompt, add a fourth example written from a bio with no job title, and grade next month's set."
      ],
      "answer": 0,
      "explanation": "Add stages only for a shown shortfall.\n\nThe coordinator has a written standard, a target and a graded sample, and the single prompt beat the target. The only miss came from a missing input, which a complete bio fixes. A higher score from more steps is a hope, and it would cost extra work for each introduction. Start with the simplest approach, repair its inputs, and move to stages when a test shows that the simple approach does not meet the standard.\n\nA. Correct. It fixes the one cause the grading found, keeps the prompt that beats the target, and lets a later grading show whether more is needed.\n\nB. The single prompt already beats the target, so the grading shows no shortfall for five stages to fix.\n\nC. The title was absent from the bio, so a stage that extracts facts would find nothing. The other 19 already pass without it.\n\nD. The standard requires a title and the bio holds none. An example cannot supply the missing fact, so the same miss would come back.",
      "sources": [
        "https://academy.claude.com/tutorials/one-request-a-workflow-or-an-agent"
      ]
    },
    {
      "id": "associate-foundations-credfarmer-1-49",
      "scenario": "",
      "domain": 3,
      "stem": "A pharmacy chain's training lead and Claude have drafted eleven of fourteen modules in one chat, and the last three must reuse the cases and terms of the earlier ones. Her second message said that no module may use a trade name. Since module nine, trade names have appeared, while the structure and facts remain right. Claude has not summarized the chat. Which next step best repairs the modules and protects the last three?",
      "options": [
        "Raise the effort level in the same chat, and ask for a careful second pass over modules nine to eleven before going on.",
        "Restate the ban on trade names in the same chat, have modules nine to eleven corrected, and check each new module against it.",
        "Open a new chat with the ban on trade names and a list of module titles, and draft the last three there.",
        "Take the trade names out of the three modules by hand, then ask for module twelve with the usual short request."
      ],
      "answer": 1,
      "explanation": "Supply the lost rule again where it matters.\n\nThe work is still sound, and the chat holds the cases and terms that the last three modules must reuse. Only one rule, given far back, has stopped shaping the drafts. Stating it again in the same chat brings it back into focus, repairs the three faulty modules, and keeps the rest of the work in play. When a long chat drifts on one point, supply that point again before throwing away good context.\n\nA. A second pass at higher effort still does not say which rule was broken. The rule was given once, far back, and has stopped shaping the drafts.\n\nB. Correct. It supplies the rule again, repairs what has drifted, and keeps the cases and terms that the last modules depend on.\n\nC. Titles do not carry the cases and terms that the last three modules must reuse, and the faulty modules stay as they are.\n\nD. It cleans the three modules but gives Claude nothing new. The next module would be drafted under the same conditions that produced the drift.",
      "sources": [
        "https://academy.claude.com/courses/ai-capabilities-and-limitations/when-properties-collide",
        "https://academy.claude.com/courses/ai-capabilities-and-limitations/working-memory"
      ]
    },
    {
      "id": "associate-foundations-credfarmer-1-50",
      "scenario": "",
      "domain": 2,
      "stem": "A transport policy officer checked a Claude report by opening its 18 links. All 18 passed, because each leads to a real, recent page from a recognized body on the right subject. A council member then reads one page, on bus fares, which has not changed since, and finds no mention of the ridership effect that the report credits to it. The council requires a cited page to state the claim beside it, and it votes next week. How should the officer handle the citations?",
      "options": [
        "Look for a second independent source for each claim, and mark in the report the claims that one source alone carries.",
        "Open an archived copy of each page from the date of the report, and cite that version wherever the live page has changed.",
        "Look for the passage behind each claim on the page it cites, and correct or remove the claims that have no such passage.",
        "Check who published each page and when, and replace the ones that are out of date or come from a weak source."
      ],
      "answer": 2,
      "explanation": "A working link does not prove the claim.\n\nThe officer's check showed that each link opens, is recent and matches the subject. It did not show that the page states the claim, and the bus fares page proves that the two can differ. The other 17 were passed by the same check, so their support is still unknown. A citation review has to find the passage behind each claim, and a week is enough for 18 pages. Judge a citation by what the page says, not by whether it exists.\n\nA. A second source can show that a claim is true elsewhere. The council requires the cited page itself to state it.\n\nB. It would fit pages that were edited later. The bus fares page has not changed, so an older copy would not state the ridership effect either.\n\nC. Correct. The untested point is whether each cited page states its claim, which is what the council requires and what failed on the bus fares page.\n\nD. It would fit weak or old sources. The pages are already known to be recent and from recognized bodies, and the bus fares citation still failed.",
      "sources": [
        "https://academy.claude.com/tutorials/why-do-ai-models-hallucinate"
      ]
    },
    {
      "id": "associate-foundations-credfarmer-1-51",
      "scenario": "",
      "domain": 2,
      "stem": "A bank trainer's custom artifact uses Claude to give feedback on practice answers and saves staff scores. It reads no other tools. She exported it as HTML and put the file on the intranet. The page opens there, but feedback and scores fail for all testers, who are signed in to Claude in the same browser. The same testers can use the original in Claude without trouble. Which diagnosis and fix match this evidence?",
      "options": [
        "The exported file has lost the parts that use Claude or save scores, so have staff use the shared artifact through its link.",
        "The testers are opening the page as signed-out visitors, so have them sign in to Claude first and reload the intranet page.",
        "The testers have not connected their own tools, so have each of them connect the tools that feedback and scores draw on.",
        "The testers have comment access only, so raise their access to the artifact in Share and have them open the intranet page again."
      ],
      "answer": 0,
      "explanation": "Share the artifact, not its copy.\n\nThe same people succeed in Claude and fail on the intranet, so their access, sign-in and connections are not the difference. What differs is the copy they open. An exported HTML file keeps the page, but the parts that use Claude or save entries stop working. A link to the shared artifact keeps those parts. Before exporting, check which functions the output needs once it has left Claude.\n\nA. Correct. It explains why only those parts fail and only outside Claude, and it sends staff to the version in which they work.\n\nB. The testers are already signed in to Claude in the same browser, and the parts still fail on the intranet page.\n\nC. Missing connections matter when an artifact reads outside tools. This one reads none, and the original works for the same people.\n\nD. Low access could block saved scores inside Claude, but the same testers can use the original there, so their access is enough.",
      "sources": [
        "https://academy.claude.com/tutorials/build-custom-artifacts-with-claude"
      ]
    },
    {
      "id": "associate-foundations-credfarmer-1-52",
      "scenario": "",
      "domain": 3,
      "stem": "A fraud investigator traces links between companies in public web records, which none of her organization's connected systems hold. What each result shows decides the next name to look up, and she judges that from case knowledge that must stay out of Claude. The names themselves may be searched. A Research run on the same question followed its own leads and spent its time on companies she could already rule out. Which approach should she use for the rest of the trail?",
      "options": [
        "Use enterprise search, ask about one name at a time, and pick the following name after reading the answer and its citations.",
        "Run Research on the names found so far, one report for each name, and pick further names after comparing the reports.",
        "Run Research again, list the companies she has already ruled out with the reasons, and pick names from the sources it cites.",
        "Use chat with web search, ask about one name at a time, and pick the following name after reading the answer and its citations."
      ],
      "answer": 3,
      "explanation": "Steer each step with web search.\n\nThe investigator must choose each next step herself, because the knowledge behind that choice cannot be given to Claude. Research decides for itself what to look into next, so it cannot follow a trail that depends on private judgment. Web search in a normal chat lets her say what to look up, read the result, and then decide. Use Research when Claude may choose the path, and web search when a person has to steer.\n\nA. Enterprise search covers the systems connected inside the organization. These records are public and are on the web.\n\nB. Each report would follow its own leads to the end before she can step in, and the next name depends on each single result.\n\nC. The list and the reasons would put her case knowledge into Claude, which is not allowed, and Research would still choose its own path.\n\nD. Correct. She gives one lookup, reads what comes back, and uses her own knowledge to choose the next name.",
      "sources": [
        "https://support.claude.com/en/articles/11095361-when-should-i-use-web-search-extended-thinking-and-research",
        "https://support.claude.com/en/articles/11088861-use-research-on-claude"
      ]
    },
    {
      "id": "associate-foundations-credfarmer-1-53",
      "scenario": "",
      "domain": 1,
      "stem": "A consulting associate's prompt reads: 'You are a world-class pricing strategist. Draft our fee proposal for this client.' The draft is persuasive and well ordered, but its day rates are invented and its total is above the client's budget. The firm's rates, its discount rule, the scope and the budget are nowhere in the prompt. A colleague advises adding 25 years of experience and a top-firm background to the role. Which response to the advice does the evidence support?",
      "options": [
        "Accept it, because a stronger expert role would bring Claude closer to the rates and totals that real firms use.",
        "Change it to the role of the client's finance director, who would keep the total within what the client can pay.",
        "Decline it, keep the short role, and add the firm's own figures and rules together with the limits that apply here.",
        "Decline it, drop the role, and ask for the standard layout that consulting firms use when they propose fees."
      ],
      "answer": 2,
      "explanation": "A role cannot supply the facts.\n\nThe draft is already persuasive and well ordered, so voice and layout are sound. Its faults are invented rates and a total over budget, and the facts that would prevent them are not in the prompt. A role shapes focus and tone, but Claude has no knowledge of this firm or client unless told. Read the fault first, then supply what it shows to be missing.\n\nA. A grander role may sound more expert, but typical market rates are still not this firm's rates or its discount rule.\n\nB. The finance director has no figures in the prompt either, and the proposal would be written from the buyer's side.\n\nC. Correct. The short role does its job. The missing facts are what the invented rates and the high total point to.\n\nD. The draft was already well ordered. A standard layout would hold the same invented rates and the same total.",
      "sources": [
        "https://support.claude.com/en/articles/7996853-introduction-to-prompt-design"
      ]
    },
    {
      "id": "associate-foundations-credfarmer-1-54",
      "scenario": "",
      "domain": 1,
      "stem": "A museum registrar asked Claude for loan label text that includes each object's history. Claude took history to mean how the object was made. She has corrected it twice in the chat, each time defining history as the record of past owners and listing the label fields. Each time Claude apologized and then mixed making and ownership again. The chat holds only four messages, nothing in it needs keeping, and her first prompt never defined the term. What is her best next step?",
      "options": [
        "Stay in the same chat and ask Claude to write the ownership record for one object only, so she can confirm the reading before the rest.",
        "Open a new chat with her first prompt unchanged, so that Claude starts fresh without the two failed corrections pulling on its reading.",
        "Stay in the same chat and restate the request with a clear definition of object history as past owners, listing the fields each label needs.",
        "Open a new chat with a rewritten prompt that defines object history as the record of past owners and lists the fields for each label."
      ],
      "answer": 3,
      "explanation": "Restart with a clearer prompt, not the same one.\n\nTwo corrections have not shifted Claude off its first reading, even though each one gave the definition and the fields. The root gap is plain: the first prompt never said what object history means. With only four messages and nothing to keep, starting again costs almost nothing and leaves the wrong reading behind. The new chat must carry the lesson, so the rewritten prompt defines the term and names the fields. Restarting with the old prompt repeats the gap, and staying in the thread keeps the wrong reading in view.\n\nA. This would fit a long job where the reading is still unknown. Claude's wrong reading is already known, and a small test in the same thread still builds on it.\n\nB. This would fit a clear first prompt that drifted later. Her first prompt never defined the term, so pasting it again brings back the gap that caused the misreading.\n\nC. This would fit a long thread with work worth keeping. She has already given this definition and these fields twice in this chat, and both times Claude slid back, so a third restatement keeps the wrong reading in view.\n\nD. Correct. The thread is short and holds nothing worth keeping, and the misreading started with an undefined term. A fresh chat with a clearer prompt removes it at its source.",
      "sources": [
        "https://academy.claude.com/courses/claude-101/getting-better-results"
      ]
    },
    {
      "id": "associate-foundations-credfarmer-1-55",
      "scenario": "",
      "domain": 3,
      "stem": "A new joiner at a retail head office asks who approves training costs and where the form is. The form is on an HR page and the approver is named in a team chat thread, both open to all staff. An owner has set up organization-wide search with both systems, and the joiner has signed in to them. The joiner has only this question and wants a quick answer that shows its sources. Which option fits best?",
      "options": [
        "Start Research with the company's connectors and the web on, and read the report that Claude writes with its citations.",
        "Ask in the company's Ask Your Org project, naming the systems to search, and open the sources that the answer cites.",
        "Ask in a chat with the HR document connector on, and open the page that Claude links as the source of its answer.",
        "Create a Project for training questions, add the HR page and the saved thread as files, and ask for an answer that names its file."
      ],
      "answer": 1,
      "explanation": "Quick internal questions suit enterprise search.\n\nThe question is short, belongs to this company, and has its answer in two systems that are already connected. Enterprise search is made for quick internal knowledge: it searches the connected sources, respects each person's access, and cites what it used. Research can reach the same sources, but it is meant for deep work and takes longer. Choose it for a broad investigation, not for a lookup about how the company does something.\n\nA. Research is made for deep, multi-step work and takes longer, and the web cannot say who approves costs at this company.\n\nB. Correct. The project already covers both connected systems, answers quickly, and cites sources that the joiner can open.\n\nC. It would suit a question whose whole answer is on the HR page. Here the approver is named in the chat thread.\n\nD. It would suit a team that returns to the same files. For one quick question, the joiner would have to find and copy both sources first.",
      "sources": [
        "https://support.claude.com/en/articles/12489464-use-enterprise-search"
      ]
    },
    {
      "id": "associate-foundations-credfarmer-1-56",
      "scenario": "",
      "domain": 1,
      "stem": "A school operations manager opens a new chat with memory off and no files. His short prompt is exact on tone, headings and word count. It also says 'use the layout we agreed on Tuesday, answer the three points the deputy head raised, and leave out the site we dropped'. Those decisions were made in a staff meeting, and the notes sit in a shared drive, not in Claude. The draft gets all three wrong. What is the most likely cause?",
      "options": [
        "Memory was off for the chat, so Claude could not draw on earlier conversations where the layout, the three points and the dropped site came up.",
        "The meeting instructions came after detailed rules on tone, headings and word count, so Claude gave the format rules priority and followed them first.",
        "The prompt points to a layout, three points and a site that were settled in the meeting but not written into the chat, so Claude had nothing to use.",
        "The chat was opened outside the staff Project, so Claude could not read the meeting decisions kept in that Project's instructions and knowledge files."
      ],
      "answer": 2,
      "explanation": "Replace references with the content itself.\n\nThe prompt is careful about format and audience, yet three instructions point to things only the staff can see: a layout from a meeting, a colleague's points and a site they dropped. The notes are in a shared drive, so Claude has none of them and guessed. The fix is to write out the layout, the points and the site. Read a prompt as someone with no background would, and replace each reference to shared knowledge with the thing itself.\n\nA. Memory would help if these had been discussed with Claude before. They were settled in a staff meeting and the notes are in a shared drive, so memory holds nothing about them.\n\nB. The prompt is short, and no ordering or weighting lets Claude follow a layout or answer points it has never seen. The format rules are not what crowded them out.\n\nC. Correct. The instructions point to things only the staff know. Claude was never given the layout, the points or the site, so it could not follow them.\n\nD. A Project would help if the decisions had been saved in it. The notes sit in a shared drive, not in Claude, so no Project holds them either.",
      "sources": [
        "https://support.claude.com/en/articles/7996857-my-prompt-isn-t-giving-me-a-helpful-answer"
      ]
    },
    {
      "id": "associate-foundations-credfarmer-1-57",
      "scenario": "",
      "domain": 2,
      "stem": "Claude's deck for a public health charity puts a full paragraph of explanation on each slide. At rehearsal the room read the slides and stopped listening to the program manager. She needs the full explanations in front of her because she has to say them almost word for word. The audience will get no handout, and the number of slides is right for the time. What should she ask Claude to change?",
      "options": [
        "Move the explanations into the speaker notes as a script, with one main point left on each slide.",
        "Divide each explanation across two slides with larger type, so that less text is on the screen at one time.",
        "Reduce each explanation to three short phrases on the slide and take the remaining text out of the deck.",
        "Set the explanations in smaller, lighter type below a bold headline, so that the main point stands out on every slide."
      ],
      "answer": 0,
      "explanation": "Put the detail in the notes.\n\nThe audience reads because the script is on the screen, yet the presenter needs that script. Moving it to speaker notes gives each reader what they need: she sees the words, the room sees one point. Shorter text loses her lines, and restyled text is still there to read. Fit the content to who reads it and where, instead of only shrinking it.\n\nA. Correct. She keeps the full words to speak from in the notes, and the audience sees one point, so they can listen.\n\nB. The room would still read the whole script in smaller pieces, and the deck would double when the number of slides is already right.\n\nC. It gives the room less to read by removing words she has to say almost exactly, so she would present without them.\n\nD. The same paragraphs remain on the screen, so people can still read them, and they are now harder to see.",
      "sources": [
        "https://academy.claude.com/tutorials/using-claude-design-for-presentations-and-slide-decks"
      ]
    },
    {
      "id": "associate-foundations-credfarmer-1-58",
      "scenario": "",
      "domain": 2,
      "stem": "Claude drafted a company product history and rated each claim very sure or less sure. A brand editor plans to check only the less sure claims, and no one else reviews it before publishing. Her log of twelve earlier articles, rated the same way, shows several very sure claims were wrong, mostly dates and names. When she asked Claude to recheck those, it kept them rated very sure. How should the editor use the ratings to plan the check?",
      "options": [
        "Check the less sure claims first, then go on to check the very sure claims that give dates, names or other precise details.",
        "Check the very sure dates and names first, since the log shows errors slip through there, and leave the less sure claims as marked.",
        "Check only the less sure claims, since Claude has marked where it doubts itself and the very sure claims can take less of her time.",
        "Ask Claude to recheck its very sure claims against its sources, and then check by hand only the claims it moves to less sure."
      ],
      "answer": 0,
      "explanation": "Stated confidence is a hint, not a check.\n\nClaude's ratings are useful for deciding where to start, but the editor's own log shows that very sure claims have been wrong, mostly dates and names, and Claude's recheck did not catch them. That fits a known pattern: a model's stated confidence is only loosely tied to how reliable a claim is. So the check starts with the less sure claims and still covers the precise very sure ones. Self-rated confidence can order the work, while independent checking decides what is published.\n\nA. Correct. The ratings help set the order, but the log shows very sure has not meant correct for dates and names, so those need checking too.\n\nB. This would fit a second reviewer for the doubtful claims. No one else reviews the history, so the claims Claude itself doubts would go out unchecked.\n\nC. This would fit ratings that had held up. Her log shows very sure claims were wrong before, mostly dates and names, so skipping them repeats that error.\n\nD. This would fit a model whose rechecks catch its errors. When she tried this, Claude kept the wrong claims rated very sure, so the check is not independent.",
      "sources": [
        "https://academy.claude.com/courses/ai-capabilities-and-limitations/how-ai-gets-its-character"
      ]
    },
    {
      "id": "associate-foundations-credfarmer-1-59",
      "scenario": "",
      "domain": 6,
      "stem": "A law firm uses Claude on commercial terms, with no training on its content by default and a retention period that its partners approved. One client's engagement letter says its documents, even in edited form, may go to outside software only with the client's written consent. An associate wants Claude to summarize that client's supply contracts this week, and a partner will check the summary. No consent is on file. Which step should come first?",
      "options": [
        "Contact the client about this use of Claude, and hold the contracts back until it has agreed in a letter or email.",
        "Remove the client's name and prices from the contracts, then attach the edited copies and have the partner check the summary.",
        "Attach the contracts in an incognito chat, which the approved terms cover and which keeps this work out of memory.",
        "Get written approval from the partner to use Claude on this client's contracts, and note it on the matter file."
      ],
      "answer": 0,
      "explanation": "Vendor terms do not replace client consent.\n\nThe engagement letter sets its own condition: written consent before the documents reach outside software, even as edited copies. The firm's terms with the vendor answer a different question, which is how the content is treated after it arrives. A partner's approval or review is the firm's own step. None of these supplies what the client asked for, and there is time to ask this week. When several rules apply to the same data, check each one, because meeting one does not meet another.\n\nA. Correct. The letter makes the client's written consent the condition for outside software, and none is on file, so it has to come first.\n\nB. Removing names and prices would help if the letter covered only identifying details. It covers the documents even in edited form, so the copies need consent too.\n\nC. Incognito changes what is kept in history and memory. The contracts would still reach outside software without the consent that the client requires.\n\nD. The letter leaves this choice to the client. A partner can approve work inside the firm, but cannot give consent on the client's behalf.",
      "sources": [
        "https://support.claude.com/en/articles/15707726-using-claude-for-legal-work-privilege-confidentiality-and-how-to-think-about-configuration"
      ]
    },
    {
      "id": "associate-foundations-credfarmer-1-60",
      "scenario": "",
      "domain": 6,
      "stem": "A benefits bureau bars real client details from Claude. A supervisor on its Team plan wants to record her screen in Cowork so that Claude can build a Skill for logging a change of address. She would normally do it on the next live case, which opens beside a list of other clients. The bureau's training system has the same screens, filled with invented clients. How should she make the recording?",
      "options": [
        "Practice in the training system, then record a live case with the microphone muted and no client named.",
        "Record the steps in the training system, with live cases and client lists closed throughout.",
        "Record the next live case, and rely on the video and audio not being retained after Claude has reviewed them.",
        "Record the next live case, and remove any client details from the Skill that Claude proposes before she saves it."
      ],
      "answer": 1,
      "explanation": "Demonstrate with data that may be shared.\n\nA screen recording captures everything on the screen for the whole session, and Claude reviews it to build the Skill. A live case would therefore put real clients, including those in the list, into Claude. The training system shows the same steps with invented people, so the Skill loses nothing. Treat a demonstration as a disclosure of all that is visible, and choose the material before you start.\n\nA. Muting removes speech only. The live case and the list beside it are still on the screen and are captured.\n\nB. Correct. The screens and steps are the same, and nothing shown to Claude belongs to a real client.\n\nC. Claude still reviews the real details, which the bureau bars, and a set of screenshots from the session is saved in the task.\n\nD. By the time a Skill is proposed, Claude has already reviewed the recording with the client's details and the list in it.",
      "sources": [
        "https://support.claude.com/en/articles/12512198-how-to-create-custom-skills"
      ]
    },
    {
      "id": "associate-foundations-credfarmer-1-61",
      "scenario": "",
      "domain": 6,
      "stem": "A public relations agency promises clients that everyone on a call will agree to transcription before Claude is added. Its policy says the same, and the account leads can quote it. They keep auto-join on and tell the auditor that they comply, because Claude shows as a participant and posts a notice in the chat. Two clients complain that they were already speaking when they saw it. Clients who are asked mostly agree and want the notes. What should the compliance coordinator have the leads do?",
      "options": [
        "Keep Claude out of calls with outside guests, and write up the notes of client calls by hand.",
        "Take the policy training again, and repeat the wording of the promise to clients as each call begins.",
        "Turn auto-join off, add Claude when those on the call have said yes, and discuss how they had read the policy.",
        "Keep auto-join on, read the notice aloud as soon as Claude joins, and remove Claude if a client objects."
      ],
      "answer": 2,
      "explanation": "A notice on joining is not prior agreement.\n\nThe promise is agreement before Claude is added. With auto-join, Claude is already in the call when its notice appears, so nobody has agreed yet. The leads can quote the policy but read it wrongly, and their setting builds the wrong reading into each call. The fix is a changed practice together with a review of what the words mean. Being able to recite a rule does not show that a person applies it correctly.\n\nA. The policy allows transcription with agreement, and most clients who are asked want the notes, so this gives up more than it requires.\n\nB. The leads already know the wording. With auto-join on, Claude would still be added before anyone had agreed.\n\nC. Correct. It puts agreement before transcription on each call and corrects the belief that led the leads to think they complied.\n\nD. Claude would already be transcribing when the notice is read, and the promise is agreement before it is added.",
      "sources": [
        "https://support.claude.com/en/articles/18325154-use-claude-meetings"
      ]
    },
    {
      "id": "associate-foundations-credfarmer-1-62",
      "scenario": "",
      "domain": 4,
      "stem": "A university registrar's office tests Claude on last year's finished enrollment analysis. Across five rounds of clearer instructions and added examples, program totals and charts matched the known answers each time. Placing transfer students in the right intake was wrong in each round, in a different way each time, and the totals and charts do not depend on it. This year's data has no known answers, and staff place students reliably by hand. What should the office decide for this year's report?",
      "options": [
        "Give Claude the program totals and charts now, and add this year's transfer placements after one more round with clearer examples.",
        "Keep the full analysis with staff this year, since program totals and charts depend on an intake placement that failed the test.",
        "Give Claude the full analysis, and have staff read the totals, charts and transfer placements for anything that seems odd before release.",
        "Give Claude the parts that matched the known answers, and keep the placement work with the staff who do it by hand."
      ],
      "answer": 3,
      "explanation": "Delegate the parts the test proved.\n\nThe test gave a clear answer for each part. Totals and charts matched known results in five rounds and do not rest on placement, so they can be used on new data. Placement failed each time in a new way, even after the instructions and examples improved, which shows that better directions are not bringing it closer. Staff already do it well. When several refinements fail to reach known answers, that part is not one to delegate.\n\nA. Five rounds of clearer instructions and examples brought a new kind of error each time, so one more repeats what has not worked.\n\nB. Totals and charts do not depend on placement, and they matched in all five rounds, so this throws away a result the test supports.\n\nC. With no known answers this year, a wrong placement looks like any other, so reading for odd ones cannot be relied on.\n\nD. Correct. The matched parts stand on their own and can be trusted on new data, and the part that failed five times stays with reliable staff.",
      "sources": [
        "https://academy.claude.com/courses/claude-101/getting-better-results"
      ]
    },
    {
      "id": "associate-foundations-credfarmer-1-63",
      "scenario": "",
      "domain": 2,
      "stem": "A housing repairs officer pasted a tenant's email and its one photo of a dented front door into Claude. The case note Claude wrote describes the dent accurately and adds that the photo is authentic and not AI-generated. A visit to inspect the door is already booked. The tenant wants to know what the officer can record about the photo before the visit. How should the officer treat the authenticity line?",
      "options": [
        "Ask Claude to examine the shadows and edges of the photo again and list its reasons, so the case note shows how the photo was judged genuine.",
        "Strike the assertion about the photo's origin and use the inspection to establish the condition of the door.",
        "Use the visit to check the shape of the dent, then certify the photo as genuine if its details match the door.",
        "Keep the line but label it as Claude's assessment, so the repairs manager can weigh it with the tenant's repair history before the reply goes out."
      ],
      "answer": 1,
      "explanation": "Do not rely on Claude to spot fake images.\n\nThe photo shows a dent, but Claude cannot establish whether the image is genuine. Remove that claim from the case note and record what the photo appears to show. A visit lets the officer verify the condition of the door before deciding what to tell the tenant. The photo's origin remains unchecked.\n\nA. Wrong because Claude cannot detect synthetic images. A longer list of reasons repeats the same unreliable judgment in more confident wording.\n\nB. Correct. Claude cannot judge whether an image is AI-generated, so the line has no basis. A visit checks the door itself before the reply goes out.\n\nC. Matching a physical detail can support the description of the damage. It does not establish how the image was produced.\n\nD. Wrong because Claude cannot tell whether an image is AI-generated. Labeling the line as its assessment still gives a baseless claim weight in the decision.",
      "sources": [
        "https://platform.claude.com/docs/en/build-with-claude/vision"
      ]
    },
    {
      "id": "associate-foundations-credfarmer-1-64",
      "scenario": "",
      "domain": 3,
      "stem": "A trading company's analyst is close to his session usage limit. One long chat holds several spreadsheets, and he must finish that work today. He now needs a two-line answer about the polite opening of a letter in Japanese, which depends on nothing in that chat. Usage credits are off, and the reset comes after his deadline. How should he get the answer while keeping the most usage for the spreadsheets?",
      "options": [
        "Move the long chat and its files into a Project, and ask the question in a new chat there.",
        "Open a new chat for the question, and leave the long chat as it is for later.",
        "Have Claude summarize the long chat, and carry that summary into a new chat for the question.",
        "Stay in the long chat and ask at a lower effort level, so that a routine question uses less."
      ],
      "answer": 1,
      "explanation": "A fresh chat carries less.\n\nEach message sends the whole conversation again, so a short question late in a chat full of spreadsheets costs far more than its own length. A new chat still carries background such as the app's own instructions and memory, but it leaves the spreadsheets out. This question needs nothing from them, so the answer is the same. When usage is tight and a question stands alone, ask it in a fresh conversation.\n\nA. A Project is useful when later chats need the same files. This question needs none of them, so the move gives the new chat content it does not use.\n\nB. Correct. The answer needs nothing from the long chat, so a new chat avoids sending the spreadsheets again for a short question.\n\nC. The question does not depend on the long chat. Producing a summary costs a full turn there, and the summary then adds text that the answer does not use.\n\nD. Lower effort can make the answer itself cheaper, but the spreadsheets and all earlier messages are still sent again with the question.",
      "sources": [
        "https://academy.claude.com/tutorials/parametric-memory-and-context",
        "https://support.claude.com/en/articles/11647753-how-do-usage-and-length-limits-work"
      ]
    },
    {
      "id": "associate-foundations-credfarmer-1-65",
      "scenario": "",
      "domain": 5,
      "stem": "A consultancy keeps client meeting notes in OneNote notebooks in a SharePoint library. Asked for last month's decisions, Claude lists the right notebook in its search results, then reports that the notebook's mime type is not allowed. Word files in the same library open normally. The engagement manager can open the notebook herself, and it carries no sensitivity label. Colleagues need these notes through the same connector. What should she do?",
      "options": [
        "Ask IT to grant her wider rights on the library, so that the connector can read notebooks as well as Word files.",
        "Export the needed notebook sections to Word or PDF in that same library, then ask Claude for the decisions again.",
        "Disconnect and reconnect Microsoft 365 under Customize, so that the connector opens the notebook with a fresh sign-in.",
        "Give Claude the notebook's exact name and library path in the prompt, so that it opens the right item next time."
      ],
      "answer": 1,
      "explanation": "Convert the source where it lives.\n\nClaude found the notebook, so search worked. It could not open it, and the error names the file type. Word files in the same library open, she can open the notebook, and there is no label, which rules out the connection, access and labels. The connector does not read OneNote, so the content has to be in a format it reads. Exporting in the same library keeps it reachable for colleagues through the connector.\n\nA. She can already open the notebook, and the connector follows her permissions. The error is about the file type, not her rights.\n\nB. Correct. The connector reads Word and PDF but not OneNote, and saving the export in the same library keeps it reachable for colleagues.\n\nC. Word files in the same library open normally, which shows the connection and sign-in are working. A new sign-in leaves the format unchanged.\n\nD. The notebook already appeared in the search results, so finding it is not what failed. A precise name does not change the file type.",
      "sources": [
        "https://support.claude.com/en/articles/15183774-connect-to-microsoft-365"
      ]
    },
    {
      "id": "associate-foundations-credfarmer-1-66",
      "scenario": "",
      "domain": 6,
      "stem": "A manufacturer's policy lets staff ask Claude about any record they are personally cleared to open, and it works well in chat. Company rules send any new kind of data reach to the risk owner. Claude Tag was then added to a Slack planning channel connected to a supplier-pricing folder. Junior planners asked it about prices and got answers the whole channel could see. They had been trained, asked only in the approved channel, and changed no setting. What should the information security lead do?",
      "options": [
        "Remove the junior planners from the channel until each is cleared for supplier prices, then add them back as their clearance is granted.",
        "Have the risk owner review the channel history each week and delete any reply that showed prices to planners who are not cleared.",
        "Pause the channel's folder connection, and send the channel-wide access to the risk owner to revise the policy for access held by a channel.",
        "Retrain the channel with a new rule that price questions go to personal chat, where the answers follow each person's own clearance."
      ],
      "answer": 2,
      "explanation": "Channel access breaks a personal-clearance rule.\n\nThe policy rests on personal clearance, and it worked in chat. Claude Tag answers in a channel with the access attached to that channel, so everyone there gets the same reach whoever asks. The planners were trained, used the approved place and changed nothing, so the fault lies in the policy. Pausing the connection stops further exposure, and the company rules send this new kind of reach to the risk owner, who revises the rule. A new surface can break the assumption an old rule rested on.\n\nA. Removing people treats who is in the channel today. Claude Tag still gives the channel's access to anyone in it, and this new kind of reach has not gone to the risk owner.\n\nB. A weekly review only finds exposure after it has happened. The channel connection keeps answering price questions for anyone in the channel in the meantime.\n\nC. Correct. Claude Tag carries the channel's access, which the personal-clearance rule never covered. Pausing the connection stops exposure, and the new reach goes to the risk owner as the rules require.\n\nD. The planners already followed their training and the approved channel. A new rule they must remember leaves the channel connection answering anyone who asks there.",
      "sources": [
        "https://academy.claude.com/courses/deploying-claude-enterprise-with-confidence/when-a-new-product-arrives"
      ]
    },
    {
      "id": "associate-foundations-credfarmer-1-67",
      "scenario": "",
      "domain": 3,
      "stem": "A Claude Enterprise admin at an asset manager plans to make Fable the starting model for all members after the research group praised it. Usage data shows 85 percent of members write emails, summaries and multi-step reports that Opus handles well, and a trial of those reports on Haiku fell short. The research group runs open-ended analyses daily that fall short on Opus even at raised effort. Spend is billed by usage. Which default setup fits this evidence?",
      "options": [
        "Set Fable as the organization default, and cap effort at a lower level for the roles outside research so that their routine work costs less.",
        "Set Opus as the organization default, and set Fable as the default model for the research role in that role's model settings.",
        "Set Opus as the organization default, and let research members switch to Fable within a conversation when an analysis needs more depth.",
        "Set Haiku as the organization default for high-volume work, and set Fable as the default model for the research role in its settings."
      ],
      "answer": 1,
      "explanation": "Set the default for most work, raise it by role.\n\nMost members do work that Opus handles well, and the default shapes what most people run day to day. Only the research group has shown that its daily analyses need more than Opus at raised effort. A role default starts that group on Fable each time without putting routine emails and reports on the costliest tier. Haiku was already tried on the reports and fell short. Pick the default that fits the bulk of the work, then raise it by role where the evidence shows a need.\n\nA. A lower effort cap trims cost, but routine work would still start on the costliest tier, which most members do not need and spend is billed by usage.\n\nB. Correct. Opus fits the work of most members, and a role default starts the one group whose analyses fall short on Opus on Fable.\n\nC. Switching by hand suits occasional hard tasks. The research group needs Fable for analyses it runs daily, so a role default fits better than manual switches.\n\nD. Haiku suits simple high-volume work, but the trial showed the multi-step reports fall short there, so most members would start on a model too weak for them.",
      "sources": [
        "https://support.claude.com/en/articles/14782391-claude-enterprise-consumption-guide"
      ]
    },
    {
      "id": "associate-foundations-credfarmer-1-68",
      "scenario": "",
      "domain": 6,
      "stem": "A travel company's organization instructions tell Claude to leave passenger names and passport numbers out of its responses. An audit finds none of these details in any answer, yet staff have uploaded full passenger lists for trip summaries that do not use passport data. Policy says passport details must not be entered into Claude. A manager says the instruction already meets the policy. What should the compliance officer conclude?",
      "options": [
        "The policy was met, since no passport detail came out in an answer. The uploads can go on while audits show the same result.",
        "The checking of answers is too light for the policy. Staff should look for passport numbers in the responses.",
        "The policy was broken at upload. Staff should take all passport details out of each list before it goes to Claude.",
        "The instruction is too weak for the policy. It should be made stricter and repeated in the prompt that goes with each list."
      ],
      "answer": 2,
      "explanation": "An output instruction does not redact inputs.\n\nThe policy is about what is entered, and the audit shows that full lists went in. The organization instruction shapes what Claude writes, and it worked: no answer held these details. It cannot act on a list before Claude receives it. Since the summaries do not need passport data, staff can remove it first at no cost to the work. Match each control to the point where the rule applies, whether input or output.\n\nA. Clean answers show only that the output was controlled. The policy forbids entering the details, and the uploads did that.\n\nB. Checking answers looks at output, where the audit found no problem. The breach happens earlier, when a list is uploaded.\n\nC. Correct. The rule is about what is entered, so the details have to come out before the upload.\n\nD. A stricter instruction still shapes responses only. Claude would go on receiving passport details with each list.",
      "sources": [
        "https://support.claude.com/en/articles/14546867-set-organization-instructions"
      ]
    },
    {
      "id": "associate-foundations-credfarmer-1-69",
      "scenario": "",
      "domain": 4,
      "stem": "A catering manager built a menu-costing Skill and has had twenty clean runs, all better than the same requests without it. Each time she attaches her own supplier sheet and tells Claude which events count as weekday. On Monday three site managers will start using it. They will attach their own suppliers' sheets as they arrive, in other layouts, and nobody has told them about the weekday point. Which check should she make before sharing it?",
      "options": [
        "Run a fresh set of her own requests with and without the Skill, compare each pair, and correct what fails.",
        "Run the Skill on requests and sheets that the site managers send as they are, and correct what fails.",
        "Write the weekday point into the Skill, have one site manager repeat her requests on her sheets, and correct what fails.",
        "Have the site managers copy some of their figures into her layout, run the Skill on those sheets, and correct what fails."
      ],
      "answer": 1,
      "explanation": "Test with the inputs other people will bring.\n\nHer twenty runs all used her sheet and her spoken extra about weekdays, so they show that the Skill works with her help. The site managers will bring other layouts and will not supply that detail. Running it on their own requests and sheets shows where it stumbles while she can still fix it. Before handing a workflow over, test it on what its new users will really give it.\n\nA. Her runs already beat the same requests without the Skill. More of her own requests would again carry her sheet and her weekday note.\n\nB. Correct. It tests the two things her own runs could not, which are the sites' layouts and requests without her extra guidance.\n\nC. This could settle the weekday point, but the test still uses her sheets. The other layouts would reach the Skill for the first time on Monday.\n\nD. The sites will attach sheets in their suppliers' layouts. Figures copied into her layout would test an input that they will not use on Monday.",
      "sources": [
        "https://academy.claude.com/courses/introduction-to-claude-cowork/validating-skills-for-plugins"
      ]
    },
    {
      "id": "associate-foundations-credfarmer-1-70",
      "scenario": "",
      "domain": 3,
      "stem": "A retail trainer asked Claude how the store returns process works, and Claude drew an interactive flowchart inside its reply. The trainer wants to keep the interactive version, keep asking Claude to refine it over the next few weeks, and later publish it to store managers on its own, without sending them the whole chat or a file. What should the trainer do first?",
      "options": [
        "Keep refining the flowchart in this chat over the coming weeks, then share a link to the chat so that the managers can open the finished version there.",
        "Save the flowchart from this reply as an artifact, refine that artifact with Claude over the coming weeks, and publish it to the managers when it is ready.",
        "Download the flowchart as an HTML file, upload it to a chat whenever it needs changes, and publish the file to the managers once it is ready.",
        "Copy the flowchart as an image after each round of changes with Claude, and publish the latest image to the managers in the training notes when it is ready."
      ],
      "answer": 1,
      "explanation": "Inline visuals are temporary until saved.\n\nA visual that Claude draws inside a reply is ephemeral by default. It lives in that response and is not saved separately as the conversation moves on. The trainer needs the interactive version kept, refined over weeks and published on its own, without the chat and without a file. Saving it as an artifact is the option the help page gives for keeping, publishing and iterating on a visual over time. When an inline visual is worth building on, save it as an artifact first.\n\nA. A chat link would suit managers who may see the whole conversation. The trainer wants them to get the flowchart on its own, without the chat.\n\nB. Correct. Saving it as an artifact turns the passing visual into something the trainer can keep, iterate on over time and publish on its own.\n\nC. A downloaded HTML file keeps the interaction, but the managers would receive a file, which the trainer wants to avoid, and each change means a new upload.\n\nD. An image suits a quick static record for notes or slides. It is a snapshot, so the managers would lose the interaction the trainer wants to keep.",
      "sources": [
        "https://support.claude.com/en/articles/13979539-custom-visuals-in-chat-and-cowork",
        "https://support.claude.com/en/articles/17153992-what-are-artifacts-and-how-do-i-use-them"
      ]
    }
  ]
};
