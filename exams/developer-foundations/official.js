// Claude Certified Developer – Foundations · official sample questions from the exam guide
// Source: https://cc.sj-cdn.net/instructor/6nizmqk8tpzpfjvt6qmmav7rh/public/1794946771/Claude_Certified_Developer_-_Foundations_Exam_Guide_Updated_Dec_7.pdf
window.EXAM_DATA = {
  "id": "developer-foundations/official",
  "name": "Official sample questions",
  "kind": "samples",
  "title": "Claude Certified Developer – Foundations",
  "subtitle": "Official sample questions · 3 questions",
  "timeLimitSec": 300,
  "passScaled": 720,
  "note": "The 3 sample questions Anthropic publishes in the CCDV-F exam guide (v1.1, effective 7 December 2026), with Anthropic's own answers and rationale. They show the style and difficulty of the real exam but are not drawn from it. The time limit keeps the real exam's pace.",
  "domains": {
    "1": "Agents and Workflows",
    "2": "Applications and Integration",
    "3": "Claude Code",
    "4": "Eval, Testing, and Debugging",
    "5": "Model Selection and Optimization",
    "6": "Prompt and Context Engineering",
    "7": "Security and Safety",
    "8": "Tools and MCP"
  },
  "domainWeights": {
    "1": 17,
    "2": 20,
    "3": 8,
    "4": 10,
    "5": 12,
    "6": 15,
    "7": 8,
    "8": 10
  },
  "source": {
    "name": "Anthropic exam guide",
    "url": "https://cc.sj-cdn.net/instructor/6nizmqk8tpzpfjvt6qmmav7rh/public/1794946771/Claude_Certified_Developer_-_Foundations_Exam_Guide_Updated_Dec_7.pdf"
  },
  "questions": [
    {
      "id": "developer-foundations-official-1",
      "scenario": "",
      "domain": 2,
      "stem": "A developer integrates a streaming Messages API call into a customer-support web application. Users report that long answers sometimes end mid-sentence with no error shown. The handler appends the text from each content_block_delta event to the page and treats the first content_block_stop event as the end of the response; it never reads the stop reason. Which change most directly fixes the defect?",
      "options": [
        "Increase the maximum output tokens so that long answers are less likely to be cut off by the output limit before they finish.",
        "Treat message_stop as the terminal event and read the stop reason from message_delta, so that a response stopped at the output limit is flagged rather than shown as complete.",
        "Switch to a non-streaming request so that the full response arrives in a single payload once generation has finished.",
        "Retry the request with exponential backoff whenever a response arrives shorter than the length expected for the question."
      ],
      "answer": 1,
      "explanation": "In the streaming event sequence, content_block_stop closes a single content block, not the message; a response that contains more than one block is cut off after the first, and because the stop reason in message_delta is never read, a response that stopped at the output limit is presented as a complete answer. message_stop is the terminal event. Raising the output limit (A) reduces how often truncation occurs but does not detect it; abandoning streaming (C) hides the defect at the cost of the streaming experience; retrying (D) treats a deterministic stop condition as a transient failure.",
      "sources": []
    },
    {
      "id": "developer-foundations-official-2",
      "scenario": "",
      "domain": 5,
      "stem": "A document-review service sends every request with the same system prompt and tool definitions (several thousand tokens), followed by a per-customer policy document that changes a few times a day, followed by the user's question. The team enabled prompt caching by placing a single cache breakpoint after the user's question. Usage data shows almost no cache reads, and input tokens remain the dominant cost. Which change produces the largest cost reduction without changing the model's behavior?",
      "options": [
        "Extend the cache lifetime on the existing breakpoint so that cached entries survive longer between one request and the next from the same customer.",
        "Place one breakpoint after the system prompt and tool definitions and a second after the policy document, so each prefix is reused on its own schedule.",
        "Switch the review step to a smaller model tier so that the same input tokens are billed at a lower per-token rate.",
        "Shorten the system prompt and tool descriptions so that fewer input tokens are sent on each request, cached or not."
      ],
      "answer": 1,
      "explanation": "Prompt caching matches on an exact prefix up to a breakpoint. A breakpoint placed after the user's question makes every request's prefix unique, so nothing is ever reused. Layering breakpoints by change cadence, one after the content that never changes and one after the content that changes a few times a day, lets the static prefix be reused across every customer and the policy prefix across each customer's questions, with no change to what the model sees. A longer cache lifetime (A) cannot help entries that are never matched; a smaller tier (C) changes behavior and quality; trimming the prompt (D) yields a small saving and risks changing behavior.",
      "sources": []
    },
    {
      "id": "developer-foundations-official-3",
      "scenario": "",
      "domain": 8,
      "stem": "An order-support agent has a tool, get_order_status, with a single required parameter, order_id (string). Traces show that the model frequently calls the tool with the customer's name instead of the order identifier, receives an error, and then tells the customer that the order cannot be found. The tool description reads \"Looks up an order.\" Which revision most reliably corrects the behavior?",
      "options": [
        "Add a system prompt instruction telling the model to always use identifiers rather than names when it calls any tool, and to apologize to the customer whenever a lookup fails.",
        "Rewrite the description to state that order_id is the alphanumeric order identifier, not a name, with an example, and to ask for it when missing; return a structured error naming the expected format.",
        "Set tool_choice to force the tool to be called on every turn so that the model cannot skip the lookup or answer the customer from memory.",
        "Add a second tool, get_order_status_by_name, so that whichever value the model supplies, a name or an identifier, the lookup succeeds and returns the order."
      ],
      "answer": 1,
      "explanation": "The tool description and schema are what the model reads when deciding how to call a tool, so the fix belongs there: naming the expected identifier, its format, and an example disambiguates the parameter, instructing the model to ask for the identifier closes the path that produced the error, and a structured error with the expected format lets the model recover rather than report failure. A general system-prompt instruction (A) is weaker than guidance attached to the tool itself; forcing the tool call (C) does not change the argument the model supplies; a lookup by name (D) expands the tool surface, can return another customer's order on an ambiguous name, and masks the missing-identifier case.",
      "sources": []
    }
  ]
};
