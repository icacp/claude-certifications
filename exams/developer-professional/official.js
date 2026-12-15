// Claude Certified Developer – Professional · official sample questions from the exam guide
// Source: https://cc.sj-cdn.net/instructor/6nizmqk8tpzpfjvt6qmmav7rh/public/1794947325/Claude_Certified_Developer-Professional_Exam_Guide.pdf
window.EXAM_DATA = {
  "id": "developer-professional/official",
  "name": "Official sample questions",
  "kind": "samples",
  "title": "Claude Certified Developer – Professional",
  "subtitle": "Official sample questions · 3 questions",
  "timeLimitSec": 300,
  "passScaled": 720,
  "note": "The 3 sample questions Anthropic publishes in the CCDV-P exam guide (v1.0, effective November 2026), with Anthropic's own answers and rationale. They show the style and difficulty of the real exam but are not drawn from it. The time limit keeps the real exam's pace.",
  "domains": {
    "1": "Advanced Agent Architecture and Orchestration",
    "2": "Production Integration, Reliability, and Knowledge Grounding",
    "3": "Observability and Production Monitoring",
    "4": "Advanced Debugging and Incident Response",
    "5": "Evaluation Engineering and Quality Assurance",
    "6": "Cost and Latency Optimization at Scale",
    "7": "Runtime Guardrails and Production Security",
    "8": "Agent Fleet Operations for Software Delivery"
  },
  "domainWeights": {
    "1": 17,
    "2": 20,
    "3": 12,
    "4": 10,
    "5": 12,
    "6": 8,
    "7": 11,
    "8": 10
  },
  "source": {
    "name": "Anthropic exam guide",
    "url": "https://cc.sj-cdn.net/instructor/6nizmqk8tpzpfjvt6qmmav7rh/public/1794947325/Claude_Certified_Developer-Professional_Exam_Guide.pdf"
  },
  "questions": [
    {
      "id": "developer-professional-official-1",
      "scenario": "",
      "domain": 2,
      "stem": "A customer-facing Claude service runs with a fallback policy that retries any failed request against a second model with exponential backoff. After a model update, the team sees an unexpected cost spike and a cluster of fallback responses that are shorter than expected. Traces show three distinct stop conditions mixed in the same retry path: rate-limit errors, responses that stopped at the maximum output length, and responses in which the model declined the request. Which change best improves reliability?",
      "options": [
        "Increase the retry count and widen the backoff window so that more requests eventually succeed regardless of why they failed.",
        "Branch on the stop condition: back off and retry rate limits, raise the output budget on length stops, and route declined requests to a safety-handling path.",
        "Route all traffic to the fallback model permanently, since it is answering the retried requests and the primary model changed with the update.",
        "Disable the fallback entirely and return the first error to the caller so that the cost spike stops and failures become visible."
      ],
      "answer": 1,
      "explanation": "The three stop conditions are different failure classes and require different handling. Retrying a rate-limited request with backoff is correct; retrying a length-stopped response reproduces the truncation and wastes tokens; retrying a declined request repeats the refusal at additional cost and may be inappropriate. A single undifferentiated retry path is the root cause. Increasing retries A amplifies the cost spike; permanent rerouting C and disabling the fallback D trade one failure for another without addressing the classification problem.",
      "sources": []
    },
    {
      "id": "developer-professional-official-2",
      "scenario": "",
      "domain": 5,
      "stem": "A team gates prompt releases with an LLM-as-judge evaluator that compares the new response to the current production response and picks the better one. Over several weeks, every candidate prompt passes, yet user-reported quality has not improved. A sample of judge verdicts shows the judge agrees with human raters on only slightly more than half of the pairs, and it selects whichever response appears first far more often than the humans do. Which action should the team take first?",
      "options": [
        "Replace pairwise comparison with absolute scoring on a fixed rubric so the judge never sees two responses side by side.",
        "Switch the judge to a larger, more capable model, since a stronger model will agree with human raters more often.",
        "Randomize response order, re-measure agreement against the human labels, and withhold gating authority until agreement is acceptable.",
        "Lower the pass threshold so the gate becomes more sensitive to the small improvements each candidate prompt introduces."
      ],
      "answer": 2,
      "explanation": "The evidence describes a position bias and poor agreement with human labels, so the judge's verdicts are not yet trustworthy. The first step is to control the bias (randomized or swapped ordering), re-calibrate against the human-labeled set, and withhold gating authority until agreement is acceptable. Changing the scoring format A or the judge model B may help later but does not establish calibration; lowering the threshold D makes an uncalibrated gate more permissive.",
      "sources": []
    },
    {
      "id": "developer-professional-official-3",
      "scenario": "",
      "domain": 7,
      "stem": "An internal support agent reads customer tickets, has access to a CRM containing account details, and can send email through a tool. A red-team exercise shows that a ticket containing hidden instructions can cause the agent to look up another customer's record and email it to an external address. The team has already added a system prompt instruction telling the model to ignore instructions found in tickets. Which additional control most directly closes the exploit path?",
      "options": [
        "Enforce recipient allowlisting or human approval on the email tool, and scope CRM access to the ticket's own account.",
        "Add a stronger system prompt warning that exfiltrating customer data is prohibited and that ticket content must never be treated as instructions.",
        "Reduce the model's effort level so that it is less likely to follow multi-step instructions embedded in ticket content.",
        "Log every email the agent sends, including recipient and attachments, so that any exfiltration can be investigated after the fact."
      ],
      "answer": 0,
      "explanation": "The agent combines private data access, untrusted input, and an external communication channel, so prompt-level instructions alone cannot be relied on to prevent exfiltration. A deterministic control enforced outside the model, such as recipient allowlisting, approval gates for external sends, and least-privilege data scoping, closes the demonstrated path regardless of what the injected text says. A stronger prompt B is not an enforceable boundary; reducing effort C does not remove the capability; logging D detects rather than prevents.",
      "sources": []
    }
  ]
};
