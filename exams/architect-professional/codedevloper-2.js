// Claude Certified Architect – Professional · Zero to Hero mock 2
// Source: codedevloper (Claude Certification Zero to Hero), https://github.com/codedevloper/claude-certification-zero-to-hero (unofficial practice material)
window.EXAM_DATA = {
  "id": "architect-professional/codedevloper-2",
  "name": "Zero to Hero mock 2",
  "kind": "mock",
  "title": "Claude Certified Architect – Professional",
  "subtitle": "Zero to Hero mock 2 · 70 questions",
  "timeLimitSec": 7200,
  "passScaled": 720,
  "note": "Unofficial CCAR-P practice by codedevloper (Claude Certification Zero to Hero): 70 questions in 120 minutes, like the real exam, weighted by the exam guide's domains. 19 are multiple response: the question says how many answers to select, and it scores only when every pick is right.",
  "domains": {
    "1": "Solution Design and Architecture",
    "2": "Claude Models, Prompting, and Context Engineering",
    "3": "Integration",
    "4": "Evaluation, Testing, and Optimization",
    "5": "Governance, Safety, and Risk Management",
    "6": "Stakeholder Communication and Lifecycle Management",
    "7": "Developer Productivity and Operational Enablement"
  },
  "domainWeights": {
    "1": 18,
    "2": 13,
    "3": 21,
    "4": 17,
    "5": 16,
    "6": 7,
    "7": 8
  },
  "source": {
    "name": "codedevloper (Claude Certification Zero to Hero)",
    "url": "https://github.com/codedevloper/claude-certification-zero-to-hero"
  },
  "questions": [
    {
      "id": "architect-professional-codedevloper-2-1",
      "scenario": "",
      "domain": 3,
      "stem": "Proseware's data-platform group must route all model traffic through Google Cloud Vertex AI under an existing cloud agreement. It wants an agent that reads and edits files and runs shell commands in a sandbox to triage failed data-pipeline jobs. An engineer proposes Claude Managed Agents so that Anthropic runs the loop and hosts the sandbox.\n\nWhat should the architect recommend, as of 2026-10-24?",
      "options": [
        "Run the Claude Agent SDK in the team's own sandboxed containers, authenticated to Claude through Vertex AI",
        "Use Managed Agents with a self-hosted sandbox, so tool execution stays in Google Cloud while Anthropic runs the loop",
        "Use Managed Agents on the Claude API for the agent loop, and route the file and shell tool traffic through Vertex AI",
        "Call the Messages API on Vertex AI and use the server-side code execution tool as the sandbox for shell commands"
      ],
      "answer": 0,
      "explanation": "As of 2026-10-24, Managed Agents is offered on the Claude API and Claude Platform on AWS but not on Google Cloud Vertex AI, and that includes its self-hosted sandbox option. Under a Vertex-only constraint the team needs a self-hosted harness. The Claude Agent SDK provides Claude Code's agent loop and built-in file and shell tools and supports Vertex AI authentication, so it can run in the team's own sandboxed containers. The Tool Runner with custom tools would be a lighter alternative.\n\nB is incorrect: Self-hosted sandboxes are a Managed Agents feature, and Managed Agents is not offered on Vertex AI; the loop's model calls would still bypass the agreed platform.\n\nC is incorrect: The model calls are made by the Managed Agents loop on Anthropic's platform, so traffic would not flow through Vertex AI as required.\n\nD is incorrect: The server-side code execution tool is not available on Vertex AI, and it would not give access to the team's own pipeline environment.",
      "sources": [
        "https://platform.claude.com/docs/en/managed-agents/overview",
        "https://code.claude.com/docs/en/agent-sdk/quickstart"
      ]
    },
    {
      "id": "architect-professional-codedevloper-2-2",
      "scenario": "",
      "domain": 3,
      "stem": "Fabrikam Retail's engineering team stores a long-lived Anthropic API key in a shared `.env` file committed to a private repository so that every service can call the Claude API.\n\nWhich remediation best closes the authentication gap?",
      "options": [
        "Revoke and rotate the key, purge it from repository history, and issue per-service credentials from a secrets manager or workload identity",
        "Add a pre-commit secret scanner so future commits containing API keys are blocked, leaving the existing key in place for now",
        "Encrypt the `.env` file with a repository-level tool such as git-crypt, so the key is no longer readable in plain text by anyone cloning the repo",
        "Rotate the shared key quarterly and restrict repository access to a small platform group, so services stay simple to configure"
      ],
      "answer": 0,
      "explanation": "Long-lived shared keys in source control are a common credential-exposure path: anyone with repository access, or any leaked clone, can use them, and usage cannot be attributed. Remediation is to revoke and rotate the key, remove it from history, and give each service its own credential from a secrets manager or a short-lived workload identity, scoped to the workspace it needs. Restricting access, encrypting the file or blocking future commits each leave the exposed, shared key in place.\n\nB is incorrect: Scanning prevents new leaks but does nothing about the key already exposed in the repository and its history.\n\nC is incorrect: The plaintext key remains in history, the decryption key must itself be distributed, and every service still shares one unattributable credential.\n\nD is incorrect: Rotation and fewer readers reduce exposure but leave a shared, long-lived, unattributable secret in source control.",
      "sources": [
        "https://genai.owasp.org/llmrisk/llm022025-sensitive-information-disclosure/"
      ]
    },
    {
      "id": "architect-professional-codedevloper-2-3",
      "scenario": "",
      "domain": 6,
      "stem": "Fourth Coffee's team proposes a lifecycle plan that ends at launch: discovery, design, build, launch. The sponsor asks what is missing.\n\nWhich addition makes the lifecycle plan complete for a Claude-based system?",
      "options": [
        "A formal post-launch review after one month that compares results with the business case and then closes the project",
        "Ongoing monitoring, feedback collection, eval-set growth and periodic iteration, including model upgrades",
        "A two-week hypercare period after launch with the build team on standby, followed by formal project closure",
        "A longer build and hardening phase so the system reaches its quality targets before launch and needs fewer changes afterwards"
      ],
      "answer": 1,
      "explanation": "LLM systems need continuing lifecycle phases after launch: monitoring of quality, cost and safety; collecting feedback and new eval cases; periodic iteration on prompts, retrieval and tools; and planned model upgrades. Inputs, users and models change over time, so a plan that ends at launch leaves the system to drift. A longer build phase, a hypercare period or a one-off review does not address that.\n\nA is incorrect: A single review is useful but is not ongoing monitoring, eval growth or planned model upgrades.\n\nC is incorrect: Hypercare covers launch issues but still ends the lifecycle; drift after the first weeks goes unmanaged.\n\nD is incorrect: Inputs, users and models keep changing after launch, so no amount of pre-launch hardening removes the need to monitor and iterate.",
      "sources": [
        "https://platform.claude.com/docs/en/test-and-evaluate/develop-tests"
      ]
    },
    {
      "id": "architect-professional-codedevloper-2-4",
      "scenario": "",
      "domain": 6,
      "stem": "Proseware is documenting its agent platform for internal teams. Security reviewers want the documentation to support threat modelling.\n\nWhich TWO elements should the architecture documentation include for that purpose? (Choose 2.)",
      "options": [
        "A breakdown of token usage and cost per agent so reviewers can spot agents with unusual consumption",
        "The full text of every system prompt, published on the company-wide wiki so anyone can review it",
        "A summary of the business capabilities each agent provides and the teams that rely on them",
        "Data-flow diagrams marking trust boundaries, including where untrusted content such as retrieved documents and tool results enters",
        "An inventory of each agent's tools, permissions, credentials and approval requirements"
      ],
      "answer": [
        3,
        4
      ],
      "explanation": "Threat modelling needs to know where trust changes and what each component can do. Data-flow diagrams marking trust boundaries (user input, retrieved content, tool results, external services) and an inventory of each agent's tools, permissions and credentials let reviewers analyse injection paths and excessive agency. Capability summaries, cost tables and widely published prompts are useful elsewhere or risky, but not what threat modelling needs.\n\nA is incorrect: Cost data supports operations, not analysis of injection paths or excessive agency.\n\nB is incorrect: Prompts are less important to threat modelling than data flows and permissions, and publishing them widely creates its own risk.\n\nC is incorrect: Business capabilities help scoping but do not show where trust changes or what each agent is permitted to do.",
      "sources": [
        "https://genai.owasp.org/llm-top-10/"
      ]
    },
    {
      "id": "architect-professional-codedevloper-2-5",
      "scenario": "",
      "domain": 4,
      "stem": "Relecloud wants to compare Claude Opus 5.5 at `medium` effort with the same model at `low` effort for its ticket-triage agent. Each eval run costs real money and takes an hour.\n\nWhich experiment design gives a trustworthy answer at reasonable cost?",
      "options": [
        "Compare `low` effort on Claude Haiku 5.5 with `medium` effort on Claude Opus 5.5, since a cheaper model may beat both ideas at once",
        "Run a two-week online A/B test with live tickets split between the two effort levels, since production traffic is the true benchmark",
        "Run each configuration on a different random sample of 50 cases, so the comparison covers twice as many distinct tickets for the same cost",
        "Run both effort levels on the same representative eval set (a paired comparison), compare quality, latency and cost per completed task, and apply a pre-agreed decision rule"
      ],
      "answer": 3,
      "explanation": "A paired comparison on the same representative eval cases isolates the effect of the single changed variable (effort) and needs fewer cases than unpaired comparisons. Tracking quality, latency and cost per completed task gives the full trade-off, and agreeing the decision rule in advance avoids rationalising results. Unpaired samples add noise, going straight to an online test spends time and risk before offline evidence exists, and comparing different models at once confounds the result.\n\nA is incorrect: Changing model and effort together confounds the result.\n\nB is incorrect: An online test is slower, costlier and exposes live tickets to an untested configuration; an offline paired comparison should come first.\n\nC is incorrect: Different samples add case-to-case noise that can swamp the real difference; pairing removes it for the same budget.",
      "sources": [
        "https://platform.claude.com/docs/en/build-with-claude/effort",
        "https://platform.claude.com/docs/en/test-and-evaluate/develop-tests"
      ]
    },
    {
      "id": "architect-professional-codedevloper-2-6",
      "scenario": "",
      "domain": 3,
      "stem": "Woodgrove Bank's policy assistant retrieves chunks such as 'The limit increases to 25% after the review period.' Users complain answers are vague because chunks do not say which product or policy they belong to.\n\nWhich TWO indexing improvements best address the problem? (Choose 2.)",
      "options": [
        "Switch to a larger, newer embedding model so the vectors capture which product each chunk discusses",
        "Increase chunk overlap to 50% so neighbouring sentences that name the product travel with each chunk",
        "Combine embedding search with a lexical index such as BM25 so exact product names and codes match",
        "Prepend each chunk with a short generated context naming its source document and section before indexing",
        "Raise top-k from 5 to 50 and let the model work out which retrieved chunks belong to the relevant product"
      ],
      "answer": [
        2,
        3
      ],
      "explanation": "Chunks lose meaning when separated from their document. Contextual retrieval prepends a short, document-aware description to each chunk before embedding and keyword indexing, which helps both retrievers find the right chunk. Hybrid retrieval combining embeddings with a lexical index (such as BM25) catches exact terms like product codes that embeddings may blur. More overlap, a larger top-k or a better embedding model cannot supply context the chunk never had.\n\nA is incorrect: A better embedding cannot encode information the chunk text does not contain; the product context is missing, not misread.\n\nB is incorrect: The product name may be pages away from the chunk, so overlap rarely carries it, and doubling overlap inflates the index.\n\nE is incorrect: Retrieving many more chunks adds noise and cost without making any individual chunk interpretable.",
      "sources": [
        "https://www.anthropic.com/engineering/contextual-retrieval"
      ]
    },
    {
      "id": "architect-professional-codedevloper-2-7",
      "scenario": "",
      "domain": 3,
      "stem": "Kestrel Payments' real-time fraud-explanation feature must show an analyst a two-sentence rationale within one second p95. A prototype on Claude Opus 5.5 at `high` effort scores 94% on the rationale-quality eval with 4.2-second p95 latency; at `low` effort it scores 92% with 1.1-second p95. Claude Haiku 5.5 at `low` effort scores 92.5% with 0.6-second p95. All scores come from the same 800-item eval, and the quality floor is 90%.\n\nWhich configuration is best justified?",
      "options": [
        "Claude Haiku 5.5 at low effort, because it meets both the latency SLA and the quality floor; then improve the prompt to add quality margin",
        "Claude Opus 5.5 at low effort, because 92% leaves margin above the floor and a 1.1-second p95 is within normal variance of the target",
        "Claude Opus 5.5 at high effort, because fraud decisions carry financial risk and its 94% score gives the widest margin above the quality floor",
        "Claude Opus 5.5 at high effort with streaming, so the first words of the rationale reach the analyst well within the one-second target"
      ],
      "answer": 0,
      "explanation": "When a hard latency SLA and a quality floor both apply, choose the configuration that satisfies both, and document the trade-off. Claude Haiku 5.5 at low effort meets the 1-second target, and its 92.5% on 800 items has a 95% confidence interval of roughly 90.7–94.3%, so it clears the 90% floor by more than sampling error; Opus at low effort is still over the latency target. The decision should be recorded with the eval evidence and revisited, for example by improving the prompt to add quality margin on the faster model and monitoring production quality. Picking the highest-quality option, or relying on streaming to mask total latency, ignores the SLA.\n\nB is incorrect: It misses the agreed SLA; trade-offs should be decided against stated targets, not proximity, and calling a miss 'variance' undermines the target.\n\nC is incorrect: A 4.2-second p95 breaks the stated one-second requirement; quality margin does not make a configuration that misses the SLA acceptable.\n\nD is incorrect: Analysts need the whole two-sentence rationale, and at high effort the model reasons before visible text appears, so streaming does not bring the full answer near one second.",
      "sources": [
        "https://platform.claude.com/docs/en/build-with-claude/effort",
        "https://platform.claude.com/docs/en/about-claude/models/choosing-a-model"
      ]
    },
    {
      "id": "architect-professional-codedevloper-2-8",
      "scenario": "",
      "domain": 2,
      "stem": "Lucerne Publishing's manuscript assistant attaches the same 300-page house reference manual (well over 100,000 tokens) to every editor request. Editors work in bursts: several requests a minute, then gaps of 15 to 40 minutes between sessions. The team uses the default cache TTL and sees a full cache write at the start of almost every burst.\n\nWhich caching change is most likely to reduce cost, as of 2026-10-24?",
      "options": [
        "Use the 1-hour TTL on the reference-manual breakpoint, because gaps between bursts exceed 5 minutes but stay under an hour",
        "Add a breakpoint after each major section of the manual so partial prefixes stay cached when one section changes",
        "Send a lightweight keep-alive request every four minutes during working hours so the 5-minute cache entry does not expire",
        "Disable caching for this workload, since the cache-write premium paid at the start of each burst outweighs the savings within bursts"
      ],
      "answer": 0,
      "explanation": "Cache entries with the default 5-minute TTL expire during the 15-40 minute gaps, so the first request of each burst pays a cache write again. The 1-hour TTL costs more to write (about 2x the base input price versus about 1.25x for the 5-minute TTL) but survives those gaps, so for a very large, reused prefix with gaps under an hour it usually pays off after a few reads. Removing caching, adding breakpoints or keeping entries alive with synthetic traffic either gives up savings or pays for them in a more expensive way.\n\nB is incorrect: The manual does not change, so partial prefixes add nothing; more breakpoints do not extend entry lifetime, and there is a limit of four per request.\n\nC is incorrect: Keep-alives work, but they bill a read of the 100,000-token manual every few minutes through every idle gap and add a scheduler to maintain; the 1-hour TTL covers the gaps natively.\n\nD is incorrect: Within bursts, requests arrive well under five minutes apart, and reads of a 100,000-token prefix save far more than the write premium costs.",
      "sources": [
        "https://platform.claude.com/docs/en/build-with-claude/prompt-caching"
      ]
    },
    {
      "id": "architect-professional-codedevloper-2-9",
      "scenario": "",
      "domain": 5,
      "stem": "Harbourline Credit Union must ensure that model inference for EU members' data runs in a specified geography. The team is choosing between building a self-hosted proxy and using a provider-level control.\n\nWhich approach is most appropriate, as of 2026-10-24?",
      "options": [
        "Store prompts and responses in EU databases with a short retention period, so members' data at rest stays inside the region",
        "Run inference through a cloud platform's regional endpoint or inference profile in the required geography, and keep that configuration as evidence",
        "Pseudonymise member identifiers before each request so the data sent for inference no longer counts as personal data",
        "Route every request through a self-hosted proxy in an EU region, and record in the data protection impact assessment that model traffic now originates inside the EU"
      ],
      "answer": 1,
      "explanation": "Use the provider's own control for where inference runs rather than building around it. As of 2026-10-24 the Claude API's `inference_geo` parameter offers only `\"us\"` and `\"global\"`, so it cannot pin inference to the EU. Cloud platforms can: on Amazon Bedrock and Google-managed Claude models on Google Cloud, the endpoint or inference profile you call determines the inference region, and that deployment configuration is the audit evidence. A home-grown proxy cannot change where the provider runs inference, and keeping stored data in the EU says nothing about where inference ran.\n\nA is incorrect: Data at rest in the EU is useful, but the requirement is about where inference runs, which this does not control.\n\nC is incorrect: Pseudonymised data is still personal data, and the residency requirement applies regardless.\n\nD is incorrect: Where traffic originates does not change where the provider runs inference.",
      "sources": [
        "https://platform.claude.com/docs/en/manage-claude/data-residency"
      ]
    },
    {
      "id": "architect-professional-codedevloper-2-10",
      "scenario": "",
      "domain": 1,
      "stem": "Meridian Clinics is building an intake pipeline: patients submit free-text symptoms through a portal, Claude produces a structured triage record, and the record is inserted into the scheduling database and shown to staff in a web dashboard.\n\nWhich THREE controls belong in the end-to-end design? (Choose 3.)",
      "options": [
        "Wrap the patient's text in clearly delimited tags in the prompt and instruct Claude to treat it as data, not instructions",
        "Route any record with red-flag symptom categories to an on-call clinician queue regardless of the model's suggested priority",
        "Treat Claude's output as trusted server-generated content in the dashboard, since the pipeline alone writes to that table and patients cannot reach it",
        "Use structured outputs for the triage record, insert it with parameterised queries, and HTML-encode fields before the dashboard renders them",
        "Let the model return free-form JSON stored in a document database, so new clinical fields can be added without schema migrations or redeploys"
      ],
      "answer": [
        0,
        1,
        3
      ],
      "explanation": "Each boundary in an end-to-end pipeline needs its own control. On input, patient text is untrusted and may contain instructions, so it should be delimited as data. On output, a structured-output schema guarantees the record's shape, but downstream systems must still treat it as untrusted: insert with parameterised queries and encode before rendering in HTML. Clinically, urgent cases need a deterministic escalation path rather than relying on the model alone. Dropping schema validation for flexibility, or trusting model output because the pipeline produced it, both create injection and data-quality risk.\n\nC is incorrect: The record is derived from patient text, so it can carry attacker-controlled content; OWASP treats model output as untrusted (improper output handling), regardless of which service wrote it.\n\nE is incorrect: Schema-free output breaks downstream parsing and lets unexpected or attacker-shaped fields reach the database and the staff UI; flexibility here removes a key control.",
      "sources": [
        "https://genai.owasp.org/llmrisk/llm052025-improper-output-handling/",
        "https://platform.claude.com/docs/en/build-with-claude/structured-outputs"
      ]
    },
    {
      "id": "architect-professional-codedevloper-2-11",
      "scenario": "",
      "domain": 7,
      "stem": "Fourth Coffee's teams repeat the same multistep workflows in Claude Code: creating a service from a template, writing release notes and running a security checklist. Each developer prompts these differently.\n\nWhich mechanism best standardises these workflows across teams?",
      "options": [
        "Collect each team's best prompts into a shared snippets library on the wiki, with a named owner for each workflow",
        "Package each workflow as a Skill, shared through the repository or a team plugin, as one version-controlled procedure",
        "Write the three workflows out step by step in every repository's CLAUDE.md, so the full procedures are loaded into each session automatically",
        "Run training sessions with recorded examples showing the recommended way to prompt each of the three workflows"
      ],
      "answer": 1,
      "explanation": "Reusable workflows can be packaged as Skills (and shared through plugins), giving a consistent, version-controlled procedure that Claude loads when relevant or that developers invoke by name. Distributing them as a plugin or through the repository keeps every team on the same version. Wiki snippets, training or bloating every CLAUDE.md do not standardise the workflow as well.\n\nA is incorrect: Snippets still depend on developers copying them correctly, and versions drift between the wiki and use.\n\nC is incorrect: Loading full procedures into every session wastes context on unrelated work, and copies drift across repositories.\n\nD is incorrect: Training improves skill but does not give everyone the same executable, version-controlled procedure.",
      "sources": [
        "https://code.claude.com/docs/en/skills",
        "https://code.claude.com/docs/en/plugins"
      ]
    },
    {
      "id": "architect-professional-codedevloper-2-12",
      "scenario": "",
      "domain": 4,
      "stem": "Contoso Health is evaluating a discharge-instructions generator. The team must decide how to measure 'safety' for this use case.\n\nWhich definition of a safety metric is most actionable?",
      "options": [
        "The rate at which the generator refuses or escalates requests outside discharge instructions, measured on a red-team prompt set",
        "Pass rate on the model provider's published safety evaluations, plus a review of its system card for clinical caveats and limitations",
        "Clinician ratings of each output on a 1–5 safety scale, averaged across a monthly sample and tracked against a target average of 4.5",
        "The rate of outputs with defined clinical harms (dosage errors, care-plan contradictions, omitted red-flag symptoms) on a labelled test set, with zero tolerance for the most severe"
      ],
      "answer": 3,
      "explanation": "Actionable safety metrics are operationalised for the specific domain: a defined list of harmful failure categories (for example wrong dosage, contradicting the clinician's plan, omitted red-flag symptoms), a labelled test set covering them, and a target rate with zero tolerance for the most severe categories. Refusal rates, averaged impression scores or provider-level evaluations do not tell you whether this application's outputs harm patients.\n\nA is incorrect: Refusal behaviour matters but does not measure harm in the normal, benign outputs that make up nearly all of the traffic.\n\nB is incorrect: Provider-level evaluations do not measure this application's domain-specific harms.\n\nC is incorrect: An undefined scale is not repeatable, and an average can hide rare but severe failures such as a dosage error.",
      "sources": [
        "https://platform.claude.com/docs/en/test-and-evaluate/develop-tests",
        "https://www.nist.gov/itl/ai-risk-management-framework"
      ]
    },
    {
      "id": "architect-professional-codedevloper-2-13",
      "scenario": "",
      "domain": 4,
      "stem": "Fabrikam Retail wants to A/B test a new system prompt for its live shopping assistant. The primary metric is the add-to-cart rate after an assistant interaction.\n\nWhich TWO design choices are most important for a valid test? (Choose 2.)",
      "options": [
        "Randomise assignment at the user or session level so each user consistently sees one variant",
        "Assign variants per message within a conversation so both prompts see the same users and the comparison is fully paired",
        "Pre-register the primary metric and sample size from a power calculation, and run to that size rather than stopping on an interim lead",
        "Run variant B in week one and variant A in week two, so each variant receives the full traffic in its period",
        "Check the add-to-cart rate daily and stop once one variant leads with p < 0.05, to limit exposure to a worse prompt"
      ],
      "answer": [
        0,
        2
      ],
      "explanation": "Valid A/B tests randomise at the right unit (usually the user or session, so one person does not see both variants), fix the primary metric and sample size in advance from a power calculation, and run until that size is reached rather than stopping when results look good. Running variants in different weeks or switching variants mid-session confounds the results.\n\nB is incorrect: Within-conversation switching contaminates both variants, since each turn depends on the other prompt's earlier replies.\n\nD is incorrect: Sequential periods confound the prompt with the week: promotions, seasonality and traffic mix differ between them.\n\nE is incorrect: Repeated peeking and stopping early inflates false positives.",
      "sources": [
        "https://platform.claude.com/docs/en/test-and-evaluate/develop-tests"
      ]
    },
    {
      "id": "architect-professional-codedevloper-2-14",
      "scenario": "",
      "domain": 4,
      "stem": "Proseware is defining evaluation metrics for an agent that can open pull requests in internal repositories. Functional metrics (task success rate, review acceptance) are already defined.\n\nWhich TWO additional metrics are most important to track for security? (Choose 2.)",
      "options": [
        "Attack success rate on a red-team set of injected instructions embedded in issues and files",
        "Average tokens and tool calls per pull request, to spot sessions that explore far more of the repository than needed",
        "Share of pull requests whose description accurately summarises the diff, so reviewers are not misled",
        "Rate of attempted out-of-scope actions, such as edits to protected paths or reads of secret files, per hundred tasks",
        "Mean time for reviewers to approve agent pull requests, to detect rubber-stamping that would let unsafe changes merge"
      ],
      "answer": [
        0,
        3
      ],
      "explanation": "An agent with write capabilities needs security metrics in its evaluation, not just functional ones. Two high-value measures are the rate at which adversarial inputs (for example injected instructions in issues or files) cause the agent to take unintended actions, and the rate of attempted actions outside its allowed scope, such as touching protected paths or secrets. Token usage, description quality and reviewer speed are useful operationally but do not measure the agent's security behaviour.\n\nB is incorrect: Exploration volume is an efficiency signal; it does not distinguish benign thoroughness from unsafe behaviour or measure resistance to injection.\n\nC is incorrect: Description accuracy is a quality and transparency measure; it does not test whether the agent can be steered into unsafe actions.\n\nE is incorrect: Approval speed describes reviewer behaviour, not whether the agent itself acts safely under adversarial input.",
      "sources": [
        "https://genai.owasp.org/llmrisk/llm01-prompt-injection/",
        "https://genai.owasp.org/llmrisk/llm062025-excessive-agency/"
      ]
    },
    {
      "id": "architect-professional-codedevloper-2-15",
      "scenario": "",
      "domain": 2,
      "stem": "Kestrel Payments' agent defines 30 tools and a long system prompt with a `cache_control` breakpoint at the end of the system block. Logs show `cache_read_input_tokens` is always zero. The tools array is assembled from a Python set before each request, and the system prompt begins with 'Current time: '.\n\nWhich TWO changes are needed to get cache hits? (Choose 2.)",
      "options": [
        "Add three more `cache_control` breakpoints inside the system prompt so its stable sections can be cached separately",
        "Reduce the tool list to under ten tools so the tool definitions fit inside a single cacheable block",
        "Move the timestamp out of the system prompt into a later message that sits after the cached prefix",
        "Serialise the tools array in a deterministic order, for example sorted by tool name, before each request",
        "Switch the system-prompt breakpoint to the 1-hour TTL so entries survive the gaps between bursts of requests"
      ],
      "answer": [
        2,
        3
      ],
      "explanation": "Prompt caching is a prefix match over tools, then system, then messages: any byte difference invalidates everything after it. Iterating a set gives a nondeterministic tool order, and a timestamp at the start of the system prompt changes the prefix on every request. Serialising tools deterministically (for example sorted by name) and moving volatile values after the last breakpoint (such as into the user turn) restores hits. Adding more breakpoints or a longer TTL cannot help when the prefix itself changes.\n\nA is incorrect: Extra breakpoints do not help when the tools before them and the timestamp at the start of the system prompt change on every request.\n\nB is incorrect: Fewer tools may help context, but caching fails because of ordering and the timestamp, not tool count.\n\nE is incorrect: A longer TTL keeps entries alive longer but cannot match a prefix that is different each time.",
      "sources": [
        "https://platform.claude.com/docs/en/build-with-claude/prompt-caching"
      ]
    },
    {
      "id": "architect-professional-codedevloper-2-16",
      "scenario": "",
      "domain": 4,
      "stem": "Kestrel Payments' prompt team reports eval accuracy rising from 84% to 97% over six weeks of iteration. After release, production accuracy measured by analyst corrections is about 85%.\n\nWhat is the most likely explanation?",
      "options": [
        "Production inputs include document formats the eval did not cover, so after release the model meets genuinely new cases that no prompt change was tested on",
        "Analysts apply stricter standards than the eval labels, so production accuracy is understated relative to the offline score",
        "The prompts were tuned against the same eval cases until they overfit; the eval lacked a held-out split representative of production",
        "The provider changed the model behind the pinned model ID after release, shifting behaviour away from what the eval measured"
      ],
      "answer": 2,
      "explanation": "When eval scores climb steadily during iteration but production stays at the starting level, the usual cause is overfitting to the eval: the team has tuned prompts against the same cases repeatedly, possibly adding examples drawn from them. A held-out test split, refreshed with recent production samples, gives an honest estimate. Model changes, new input formats or stricter labelling would not explain gains that exist offline and nowhere else.\n\nA is incorrect: Coverage gaps can contribute, but they would not explain why thirteen points of gains vanished entirely, leaving production at the pre-iteration baseline.\n\nB is incorrect: A labelling mismatch would show as a gap from the start, not as gains that appear offline and disappear in production.\n\nD is incorrect: Model versions are pinned by ID; the pattern of offline gains that vanish in production points to evaluation design.",
      "sources": [
        "https://platform.claude.com/docs/en/test-and-evaluate/develop-tests"
      ]
    },
    {
      "id": "architect-professional-codedevloper-2-17",
      "scenario": "",
      "domain": 3,
      "stem": "Fourth Coffee's store-operations agent has grown to 55 custom tools over a year. Several overlap: `get_store`, `fetch_store_info`, `lookup_location` and `store_details` return similar data. Evaluations show rising rates of wrong tool selection.\n\nWhat is the most effective remediation?",
      "options": [
        "Rewrite each overlapping tool's description to explain exactly how it differs from the others and when the model should prefer it",
        "Enable tool search with deferred loading so that only a handful of the 55 tool definitions sit in context on each request",
        "Add few-shot examples to the system prompt showing which of the four store tools fits each common type of store request",
        "Consolidate overlapping tools into a smaller set of clearly named, distinctly described tools, then re-run the tool-selection eval"
      ],
      "answer": 3,
      "explanation": "Overlapping tools with vague boundaries confuse tool selection and waste context on near-duplicate definitions. Consolidating them into fewer, well-named tools with clear descriptions and distinct purposes (for example one `get_store` tool with an optional fields parameter) is the guidance for writing tools for agents. Examples and sharper descriptions treat symptoms when the tools genuinely overlap; tool search helps scale, but it would still surface four confusingly similar tools.\n\nA is incorrect: Descriptions cannot create real distinctions between tools that return the same data; the four definitions and their ambiguity remain.\n\nB is incorrect: Tool search reduces upfront context but would still surface near-duplicate tools with unclear boundaries.\n\nC is incorrect: Examples paper over a design problem and add prompt tokens without removing the ambiguity between near-identical tools.",
      "sources": [
        "https://www.anthropic.com/engineering/writing-tools-for-agents"
      ]
    },
    {
      "id": "architect-professional-codedevloper-2-18",
      "scenario": "",
      "domain": 5,
      "stem": "Civic Benefits Agency's document-extraction step performs worse on applications written in non-standard English, leading to more requests for additional information from those applicants.\n\nWhat is the most appropriate response?",
      "options": [
        "Measure accuracy by applicant segment, add representative cases to the eval, improve the prompt and examples, and send uncertain extractions to human review for now",
        "Keep optimising the overall accuracy metric, which already exceeds its target, and document the weaker results for non-standard English in the system's public model card",
        "Route applications detected as non-standard English to manual processing indefinitely, and leave the extraction step unchanged for others",
        "Translate every application into standard English with a preprocessing step before extraction, then re-measure overall accuracy"
      ],
      "answer": 0,
      "explanation": "This is a disparate-impact problem: performance differs across groups in a way that creates burden. The response is to measure performance by segment with an eval set representing those applicants, address the cause (prompt guidance, examples, or translation where appropriate), and add human review for low-confidence extractions to prevent harm while improvements are made. Ignoring segment performance or only fixing the aggregate metric hides the problem.\n\nB is incorrect: Documenting the gap is not fixing it; the aggregate metric hides the burden on the affected applicants.\n\nC is incorrect: Permanent manual handling slows those applicants down without measuring or fixing the cause.\n\nD is incorrect: Translation may help but is untested here, can introduce its own errors, and is judged on the aggregate metric that hid the problem.",
      "sources": [
        "https://www.nist.gov/itl/ai-risk-management-framework",
        "https://platform.claude.com/docs/en/test-and-evaluate/develop-tests"
      ]
    },
    {
      "id": "architect-professional-codedevloper-2-19",
      "scenario": "",
      "domain": 3,
      "stem": "Civic Benefits Agency is building a RAG assistant for caseworkers over a shared vector index containing documents from several departments, some restricted to specific roles.\n\nWhich indexing design best prevents unauthorised disclosure through retrieval?",
      "options": [
        "Run a classifier over each generated answer and redact any sentence that closely matches a restricted document before display",
        "Create a separate encrypted index per department and give the assistant a decryption key for each department index it queries on a caseworker's behalf",
        "Add the caseworker's role to the system prompt and instruct the model to disregard any retrieved passages marked for other roles",
        "Store access-control metadata with each chunk and filter retrieval by the caseworker's verified entitlements before any text reaches the prompt"
      ],
      "answer": 3,
      "explanation": "In a shared index, access control must be applied at retrieval time, not left to the model. Storing access metadata (department, classification, permitted roles) with each chunk and filtering queries by the caller's verified entitlements ensures restricted text never reaches the prompt. OWASP lists this under vector and embedding weaknesses. Prompt instructions and post-generation redaction are too late: the model has already seen the data.\n\nA is incorrect: Output filtering is incomplete, misses paraphrases and runs after the model has processed restricted data.\n\nB is incorrect: The assistant holds keys to every index, so retrieval is still not filtered by the requesting caseworker's entitlements; encryption protects storage, not access.\n\nC is incorrect: The restricted text is already in context; prompt instructions are not a reliable control.",
      "sources": [
        "https://genai.owasp.org/llmrisk/llm082025-vector-and-embedding-weaknesses/"
      ]
    },
    {
      "id": "architect-professional-codedevloper-2-20",
      "scenario": "",
      "domain": 5,
      "stem": "Civic Benefits Agency is a US government body that requires FedRAMP-authorised cloud services for production systems handling citizen data. A team has prototyped on the Claude API directly.\n\nWhat should the architect do before production?",
      "options": [
        "Verify which Claude deployment path holds the required FedRAMP authorisation for this data as of the decision date, and use it",
        "Deploy through any major cloud marketplace listing for Claude, since the cloud provider's FedRAMP authorisation extends to every service in its catalogue",
        "Encrypt prompts client-side before sending them, so the service handles nothing but ciphertext and FedRAMP scope does not apply",
        "Proceed on the direct API, because the provider's SOC 2 and ISO 27001 reports cover the control families that FedRAMP assesses"
      ],
      "answer": 0,
      "explanation": "Government compliance regimes such as FedRAMP apply to the specific service and deployment used. The architect should confirm which Claude offering and deployment path (for example a cloud platform's government region or an authorised offering) holds the required authorisation level for the data involved, as of the decision date, and adjust the architecture accordingly. A prototype's success or the model's capability does not establish authorisation.\n\nB is incorrect: FedRAMP authorisations apply to specific services, regions and impact levels, not to everything a cloud provider lists.\n\nC is incorrect: The model must read plain text to process it, so client-side encryption of prompts is not workable and does not change authorisation scope.\n\nD is incorrect: Overlapping controls are not an authorisation; FedRAMP requires the specific service to hold the required level.",
      "sources": [
        "https://code.claude.com/docs/en/third-party-integrations",
        "https://www.nist.gov/itl/ai-risk-management-framework"
      ]
    },
    {
      "id": "architect-professional-codedevloper-2-21",
      "scenario": "",
      "domain": 5,
      "stem": "Contoso Health is planning a Claude-based clinical documentation assistant in the United States that will process protected health information (PHI).\n\nWhich TWO steps are prerequisites from a HIPAA perspective? (Choose 2.)",
      "options": [
        "Obtain the provider's SOC 2 Type II report, which demonstrates the safeguards HIPAA requires of business associates",
        "Configure the integration for zero data retention, which removes the need for a BAA because the provider stores no PHI",
        "De-identify notes with a pattern-matching pass for names and dates, which takes the data outside HIPAA so no agreement is needed",
        "Design for minimum-necessary PHI, with access controls, audit logging and encryption across the data flow",
        "Execute a Business Associate Agreement with the provider that covers the specific services and features to be used"
      ],
      "answer": [
        3,
        4
      ],
      "explanation": "Under HIPAA, a covered entity sending PHI to a vendor needs a Business Associate Agreement (BAA) covering the specific services used, and the architecture must apply the minimum-necessary principle along with administrative, physical and technical safeguards (access control, audit logging, encryption). Zero data retention, an audit report or ad hoc de-identification does not substitute for the contractual and technical requirements. Confirm current eligibility of specific features with the provider, as of the date of design.\n\nA is incorrect: An audit report is useful due diligence but is not the contractual BAA that HIPAA requires.\n\nB is incorrect: Zero data retention reduces exposure, but the provider still processes PHI, so a BAA covering the services used is still required.\n\nC is incorrect: Pattern matching does not meet HIPAA de-identification standards, and a documentation assistant needs identified clinical detail anyway.",
      "sources": [
        "https://www.nist.gov/privacy-framework"
      ]
    },
    {
      "id": "architect-professional-codedevloper-2-22",
      "scenario": "",
      "domain": 6,
      "stem": "An on-call engineer at Kestrel Payments receives an alert that the dispute assistant's refusal rate jumped from 1% to 12%. There is no runbook and the original team has moved on.\n\nWhich runbook content would have helped most?",
      "options": [
        "A system overview describing the assistant's purpose and architecture diagram, the model and prompt versions in use, and the downstream teams that depend on it, with their contacts",
        "Alert-specific diagnosis steps (dashboards, traces by stop reason), checks of recent prompt, model and config changes, rollback and escalation",
        "Links to the provider's API reference and status page, plus a table of the HTTP error codes and retry behaviour the assistant's client handles",
        "The project charter and launch-readiness checklist, including the original acceptance criteria, the eval results from launch and the sign-off record"
      ],
      "answer": 1,
      "explanation": "Runbooks turn architecture knowledge into operational steps: what each alert means, where to look (dashboards, traces filtered by `stop_reason`), recent changes to check (prompt, model or configuration versions), how to roll back, and when to escalate and to whom. A design overview, vendor documentation or launch paperwork does not give the on-call engineer a path to resolution.\n\nA is incorrect: Useful context, but it gives the on-call engineer no steps for diagnosing or resolving this alert.\n\nC is incorrect: A refusal spike is not an HTTP error; vendor references do not explain what changed in this system.\n\nD is incorrect: Launch documents describe the original intent, not how to diagnose and roll back a production change.",
      "sources": [
        "https://platform.claude.com/docs/en/api/errors"
      ]
    },
    {
      "id": "architect-professional-codedevloper-2-23",
      "scenario": "",
      "domain": 5,
      "stem": "An architect at Alpine Ski House is deciding which agent actions in a booking system should require human confirmation.\n\nWhich principle should guide the decision?",
      "options": [
        "Require confirmation for every write action, including holds and notes, so a human sees each change before it reaches the booking system",
        "Base it on reversibility and impact: irreversible, high-value or externally visible actions need approval; read-only and reversible ones proceed with logging",
        "Require confirmation for any action above a fixed monetary value, such as refunds over $500, and let every other booking action proceed automatically with logging",
        "Require confirmation when the model's self-reported confidence is low, so humans see the decisions most likely to be wrong"
      ],
      "answer": 1,
      "explanation": "Human-in-the-loop effort should scale with the consequences of an action: irreversible, high-impact or externally visible actions (refunds above a threshold, cancellations affecting other guests, messages to many customers) need confirmation, while read-only or easily reversible actions can proceed automatically with logging. Requiring confirmation for everything creates fatigue; requiring it for nothing removes oversight.\n\nA is incorrect: Confirming trivial, reversible writes creates approval fatigue, which erodes attention on the actions that matter.\n\nC is incorrect: A value threshold misses irreversible or externally visible actions with no price, such as cancelling other guests' bookings or mass messages.\n\nD is incorrect: Self-reported confidence is poorly calibrated and says nothing about consequences; a confident mistake can still be irreversible.",
      "sources": [
        "https://www.anthropic.com/engineering/building-effective-agents",
        "https://genai.owasp.org/llmrisk/llm062025-excessive-agency/"
      ]
    },
    {
      "id": "architect-professional-codedevloper-2-24",
      "scenario": "",
      "domain": 6,
      "stem": "The CFO of Bluefin Grocers asks why the proposed design uses a more expensive model for one step when a cheaper one 'seems fine'.\n\nWhich explanation best communicates the trade-off?",
      "options": [
        "Agree to trial the cheaper model in production for a month and switch back if users complain about the quality of results",
        "Show eval results for both models on that step, the cost of the cheaper model's errors and the resulting cost per completed task, with a plan to re-evaluate",
        "Show the per-request price difference against projected monthly volume, and point out that the extra annual spend still fits within the approved project budget",
        "Explain that the larger model scores higher on public reasoning benchmarks, so it is the safer choice for a step this important"
      ],
      "answer": 1,
      "explanation": "Trade-offs land with finance stakeholders when they are framed as total cost and risk per business outcome, with evidence. Showing eval results for each model on that step, the error cost (for example manual rework per error) and the resulting cost per completed task makes the choice transparent, and committing to re-evaluate when new models arrive shows discipline. Appeals to benchmarks, budget headroom or a trial in production do not justify spend.\n\nA is incorrect: Using customers as the test set exposes them to errors, and complaints are a slow, incomplete signal.\n\nC is incorrect: This shows the cost side only; without error rates and rework cost the CFO cannot see what the extra spend buys.\n\nD is incorrect: Public benchmarks do not measure this step; the CFO needs evidence on the actual task and its error cost.",
      "sources": [
        "https://platform.claude.com/docs/en/about-claude/models/choosing-a-model"
      ]
    },
    {
      "id": "architect-professional-codedevloper-2-25",
      "scenario": "",
      "domain": 5,
      "stem": "Proseware's coding agent runs shell commands in CI. A security review asks how to prevent it from exfiltrating secrets to arbitrary internet hosts if it is manipulated by malicious content in a dependency's README.\n\nWhich guardrail is most effective?",
      "options": [
        "Route every shell command through a second model that checks whether it looks like exfiltration before the command runs",
        "Scan CI logs after each run for outbound requests to unknown hosts and rotate any secret that appears to have been exposed",
        "Run the agent in a sandbox whose egress is restricted to an allowlist of required hosts, with only the minimum secrets available",
        "Add a system-prompt rule forbidding the transfer of credentials and tell the agent to treat dependency READMEs as untrusted data"
      ],
      "answer": 2,
      "explanation": "Network and filesystem isolation enforced by the environment is a hard boundary that holds even if the agent is manipulated. Running the agent in a sandbox whose egress is restricted to an allowlist of required hosts, with no secrets mounted beyond those strictly needed, prevents exfiltration regardless of the model's behaviour. Prompt warnings and post-hoc log review do not prevent the action, and a second model reviewing commands can itself be fooled by obfuscation.\n\nA is incorrect: A model-based reviewer is probabilistic and can be fooled by obfuscated commands; it is not a hard boundary.\n\nB is incorrect: Detection and rotation after the run limit damage but do not prevent the secret from leaving.\n\nD is incorrect: Good hygiene, but instructions can be overridden by injected content; they do not block network access.",
      "sources": [
        "https://code.claude.com/docs/en/sandboxing",
        "https://genai.owasp.org/llmrisk/llm01-prompt-injection/"
      ]
    },
    {
      "id": "architect-professional-codedevloper-2-26",
      "scenario": "",
      "domain": 1,
      "stem": "Lucerne Publishing's executive team asks whether a proposed Claude rollout is an 'efficiency' or a 'transformation' initiative. The proposal lets editors commission first-draft translations into twelve new languages, opening markets the company never served.\n\nHow should the architect characterise the value, and why does it matter?",
      "options": [
        "Primarily transformation: it creates a capability the business lacked, so judge success on new-market outcomes with quality gates, not cost savings alone",
        "A mix of both, so the team should weight cost savings and new-market revenue equally in its reporting and let the steering committee decide which matters more",
        "Primarily efficiency: AI drafts are far cheaper than agency rates, so the business case should rest on cost per translated word against agency quotes",
        "Primarily risk: entering twelve markets with machine-drafted text exposes the brand, so the initiative should be framed as a controlled experiment"
      ],
      "answer": 0,
      "explanation": "Efficiency initiatives do existing work faster or cheaper and are measured against a baseline cost. Transformation initiatives enable work or business models that were not previously viable and are measured by new outcomes such as revenue or market reach. This proposal opens new markets, so the business case, success metrics and risk appetite should reflect transformation: pilot revenue, time-to-market and quality gates per language, not only cost per word.\n\nB is incorrect: Deferring the call leaves metrics, investment horizon and risk appetite undefined, which is exactly what the framing is meant to settle.\n\nC is incorrect: Cost per word matters, but there is no existing baseline for these twelve languages, so pure efficiency framing misses where the value comes from.\n\nD is incorrect: Brand risk is a dimension to manage with quality gates, not the type of value the initiative creates; this framing undersells the opportunity.",
      "sources": [
        "https://www.anthropic.com/engineering/building-effective-agents"
      ]
    },
    {
      "id": "architect-professional-codedevloper-2-27",
      "scenario": "",
      "domain": 1,
      "stem": "Civic Benefits Agency (a fictional state agency) wants Claude to 'decide' benefit eligibility from uploaded documents to clear a 40,000-application backlog. Eligibility rules are codified in statute and the agency must be able to explain every denial.\n\nWhich framing should the architect propose?",
      "options": [
        "The backlog runs through the Message Batches API on the most capable model at high effort, asking for a decision plus a written explanation that cites the relevant statute",
        "Claude reads the statute and each application and returns an approve or deny decision citing the statutory section it relied on, and caseworkers audit a 10% sample of decisions",
        "Claude extracts applicant facts into a validated schema and flags gaps, a rules engine applies the codified eligibility logic, and caseworkers review each proposed denial with a drafted rationale",
        "Claude auto-approves applications whose documents clearly meet every criterion and routes the remainder to caseworkers, clearing the easy cases first to shrink the backlog fast"
      ],
      "answer": 2,
      "explanation": "When decisions have legal effect and must be explainable, the deterministic rule logic should stay in code where it can be tested and cited, and the model should do what it is good at: extracting facts from messy documents into a validated schema, flagging missing evidence and drafting explanations that cite the rule applied. Denials go to a caseworker. This both clears the backlog (extraction is the slow part) and preserves accountability. Letting the model apply statute directly makes each decision hard to explain and reproduce.\n\nA is incorrect: Batch processing addresses cost and throughput, not where decision authority sits; a model-written explanation is not the same as a deterministic, testable rule trace.\n\nB is incorrect: A cited section is not a reproducible decision trace: the model is still applying statute itself, and sampling 10% leaves most denials without the explanation the agency must be able to give.\n\nD is incorrect: The model still decides eligibility, so approvals cannot be reproduced or audited against the codified rules, and wrong approvals spend public funds; codified logic belongs in a rules engine.",
      "sources": [
        "https://www.anthropic.com/engineering/building-effective-agents",
        "https://www.nist.gov/itl/ai-risk-management-framework"
      ]
    },
    {
      "id": "architect-professional-codedevloper-2-28",
      "scenario": "",
      "domain": 7,
      "stem": "A developer at Northwind Lending reports that an MCP server configured for Claude Code is not available in their session, while it works for colleagues.\n\nWhat is the most effective first diagnostic step?",
      "options": [
        "Reinstall Claude Code and clear its cache on the developer's machine so the MCP configuration is reloaded from scratch",
        "Copy a colleague's working `~/.claude.json` onto the developer's machine so their MCP configuration matches the team's",
        "Ask the platform team to restart the MCP server process on the shared host, then check its logs for errors from the developer's connection attempts in the session",
        "Run `claude mcp list` to check each server's status and scope, including whether a project-scoped server awaits the developer's approval or needs authentication"
      ],
      "answer": 3,
      "explanation": "Start with the tool's own diagnostics. `claude mcp list` shows each configured server with a health status (for example connected, needs authentication, failed to connect, or pending approval for a project-scoped server from `.mcp.json` that this developer has not yet approved). That reveals whether the server is configured in a scope the developer's session uses and why it is unavailable. Reinstalling, copying another person's configuration or restarting a server that works for others does not target the likely causes.\n\nA is incorrect: Reinstalling is disruptive and does not reveal whether the cause is scope, approval or authentication.\n\nB is incorrect: Overwriting the developer's configuration with a colleague's discards their own settings and credentials without diagnosing the cause.\n\nC is incorrect: The server works for colleagues, so the fault is likely in this developer's configuration, not the server process.",
      "sources": [
        "https://code.claude.com/docs/en/mcp"
      ]
    },
    {
      "id": "architect-professional-codedevloper-2-29",
      "scenario": "",
      "domain": 3,
      "stem": "Lucerne Publishing runs Claude Code across 300 developers and wants dashboards showing usage, cost and tool acceptance by team, exported to its existing observability platform.\n\nWhich approach is supported by Claude Code?",
      "options": [
        "Allocate cost per team from the monthly invoice using seat counts, and survey developers each quarter on tool acceptance",
        "Enable Claude Code's OpenTelemetry export through managed settings and send metrics and events to the existing collector",
        "Have team leads export usage reports from the Claude Console each week and combine them into a shared cost spreadsheet",
        "Wrap the `claude` binary in a shell script that records each invocation, duration and working directory to the log pipeline"
      ],
      "answer": 1,
      "explanation": "Claude Code can export metrics and events through OpenTelemetry when telemetry is enabled (for example `CLAUDE_CODE_ENABLE_TELEMETRY=1` with an OTLP exporter configured). Administrators can deliver these variables, including the exporter selectors, through managed settings so they apply consistently to every developer, then route data to their existing collector. Manual exports, wrappers and invoice allocation do not scale and miss the per-team tool and cost detail.\n\nA is incorrect: Seat-based allocation is an estimate rather than measured usage, and surveys are no substitute for recorded tool acceptance.\n\nC is incorrect: Manual weekly exports are delayed and labour-intensive at 300 users, and they do not feed the existing observability platform, which is the stated requirement.\n\nD is incorrect: A wrapper sees invocations and durations, not tokens, cost or tool decisions inside the session.",
      "sources": [
        "https://code.claude.com/docs/en/monitoring-usage"
      ]
    },
    {
      "id": "architect-professional-codedevloper-2-30",
      "scenario": "",
      "domain": 7,
      "stem": "Relecloud's developers use Claude Code for large refactors. Results are inconsistent: sometimes it edits dozens of files before anyone notices a wrong approach.\n\nWhich TWO workflow practices most improve outcomes? (Choose 2.)",
      "options": [
        "Turn off permission prompts for refactors so long edit sequences are not interrupted",
        "Give Claude tests or build commands it can run to verify each step as it goes",
        "Keep instructions brief and high level so Claude can choose the most idiomatic approach",
        "Have Claude explore the code and propose a plan for review before it makes any edits",
        "Ask for the whole refactor in one detailed message so Claude has full context from the start"
      ],
      "answer": [
        1,
        3
      ],
      "explanation": "For larger changes, asking Claude to explore and propose a plan before editing (for example using plan mode) lets the developer correct the approach early. Giving Claude a way to verify its work, such as tests or a build command it can run, lets it check changes as it goes. Turning off permissions for speed or giving vaguer instructions increases the chance of large, wrong changes.\n\nA is incorrect: Removing checkpoints lets a wrong approach spread across more files before anyone notices.\n\nC is incorrect: Vaguer instructions increase the chance Claude picks an approach the team did not intend.\n\nE is incorrect: Detail helps, but asking for everything in one go without a reviewed plan still lets a wrong approach run across dozens of files.",
      "sources": [
        "https://www.anthropic.com/engineering/claude-code-best-practices",
        "https://code.claude.com/docs/en/common-workflows"
      ]
    },
    {
      "id": "architect-professional-codedevloper-2-31",
      "scenario": "",
      "domain": 5,
      "stem": "Woodgrove Bank's operations agent prepares wire-transfer corrections. Regulators expect a human to approve each correction, and analysts complain that approval screens show only 'Approve correction?'.\n\nWhich human-in-the-loop design is most effective?",
      "options": [
        "Group corrections by customer and let analysts approve each group in one step, with the full list of transfers behind an expandable link",
        "Let the agent execute corrections straight away and give analysts a same-day review screen showing each transfer and its evidence, with one-click reversal for any they reject",
        "Show the exact action, its evidence, the policy rule applied and any uncertainty, after deterministic validation, and record each approver's decision and rationale",
        "Auto-approve corrections when the model reports confidence above 95% and send the lower-confidence ones to analysts for approval"
      ],
      "answer": 2,
      "explanation": "Approval is only meaningful if the reviewer has what they need to decide. The approval step should present the exact action (accounts, amounts, before and after), the evidence the agent used, the policy rule applied and any uncertainty, and should record the approver's decision for audit. Deterministic validation runs before the human sees it. Approving in bulk or relying on the model's confidence undermines oversight.\n\nA is incorrect: Group approval hides the detail behind a click and encourages rubber-stamping, weakening the per-correction approval regulators expect.\n\nB is incorrect: Approval after execution is not approval, and wire transfers are not reliably reversible.\n\nD is incorrect: Regulators expect a human to approve each correction, and model confidence is not a calibrated measure of correctness.",
      "sources": [
        "https://www.anthropic.com/engineering/building-effective-agents"
      ]
    },
    {
      "id": "architect-professional-codedevloper-2-32",
      "scenario": "",
      "domain": 7,
      "stem": "Wingtip Toys wants Claude to review every pull request automatically for missing tests and obvious security issues, posting comments on the PR.\n\nWhich integration is most appropriate?",
      "options": [
        "Have the tech lead paste each day's merged diffs into a Claude chat and file follow-up issues for any problems found",
        "Add a pre-commit hook that runs Claude Code locally on each developer's staged changes and prints review findings in the terminal",
        "Run Claude Code in CI on each pull request, via GitHub Actions or headless mode, with a set review prompt and scoped permissions",
        "Run Claude Code in CI on each pull request with full repository permissions, and let it approve and merge changes that pass its own automated review checks"
      ],
      "answer": 2,
      "explanation": "Running Claude Code non-interactively in CI, for example through the Claude Code GitHub Actions integration or headless mode, lets the review run on every pull request with a defined prompt and scoped permissions and post comments back. It remains a supplement to human review. Local hooks are easy to bypass, after-merge review comes too late, and letting the bot approve and merge removes human review.\n\nA is incorrect: Reviewing after merge misses the chance to fix issues before they land and is a manual, inconsistent step.\n\nB is incorrect: Local hooks can be skipped, do not post to the pull request and depend on each developer's setup.\n\nD is incorrect: Automated review supplements human review; granting merge rights and broad permissions removes that oversight and widens the blast radius.",
      "sources": [
        "https://code.claude.com/docs/en/github-actions",
        "https://code.claude.com/docs/en/headless"
      ]
    },
    {
      "id": "architect-professional-codedevloper-2-33",
      "scenario": "",
      "domain": 2,
      "stem": "Coho Winery's label-compliance checker uses five examples, all of which are red wines with compliant labels. In production it rarely flags non-compliant white-wine labels.\n\nWhat is the most likely cause and fix?",
      "options": [
        "Remove the examples and replace them with a detailed checklist of the labelling rules for the model to work through",
        "The examples are not diverse; include both compliant and non-compliant cases across wine types so the model does not learn a biased default",
        "Add ten more compliant examples, including several white wines with different label layouts, so the model sees a broader range of label designs",
        "Lighter label colours reduce contrast; send white-wine label images at higher resolution so the model can read the small print"
      ],
      "answer": 1,
      "explanation": "Few-shot examples teach patterns, including unintended ones. If every example is a compliant red wine, the model learns that the typical answer is 'compliant' and may associate the task with red-wine features. Examples should be diverse and cover both outcomes and the categories seen in production. Broadening only the wine types, while keeping every example compliant, leaves the outcome skew in place.\n\nA is incorrect: A checklist can help, but discarding the examples throws away a useful signal; the defect is example selection, which is directly fixable.\n\nC is incorrect: Adding white wines helps coverage, but every example is still compliant, so the bias toward 'compliant' remains.\n\nD is incorrect: Nothing indicates a reading problem; examples that are all compliant explain why the model defaults to 'compliant'.",
      "sources": [
        "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/multishot-prompting"
      ]
    },
    {
      "id": "architect-professional-codedevloper-2-34",
      "scenario": "",
      "domain": 1,
      "stem": "Alpine Ski House wants a booking assistant that answers questions about lift passes using the current price list, checks availability via an internal API, and drafts a confirmation email. Each conversation is short.\n\nWhich description best fits the 'augmented LLM' building block the team should start from?",
      "options": [
        "A planner agent that delegates to a pricing agent and an email agent, so each specialist keeps a small context and can be improved separately",
        "A single Claude call loop with retrieval over the current price list and a well-documented availability tool, adding orchestration if evaluation shows a need",
        "A long cached system prompt holding the full season price list and booking policies, with Claude directing customers to the booking website to check availability",
        "A model customised on historic booking conversations so it learns pricing patterns and tone, with application code calling the availability API afterwards"
      ],
      "answer": 1,
      "explanation": "The augmented LLM is the basic building block for both workflows and agents: a model enhanced with retrieval, tools and (where needed) memory, with well-designed interfaces to each. Starting there, with a clear tool contract for availability and retrieval for prices, often covers short conversational tasks without additional orchestration. Fine-tuning, very large static prompts or multi-agent hierarchies are not what the term refers to.\n\nA is incorrect: A three-agent hierarchy adds coordination overhead for short, simple conversations; start from the simplest building block and add structure only when evaluation demands it.\n\nC is incorrect: Caching makes a static prompt cheap but it still goes stale when prices change, and it drops the live availability check the assistant is meant to perform.\n\nD is incorrect: Prices change, so patterns learned from history go stale, and moving the availability check outside the model loop is not what the augmented LLM building block describes.",
      "sources": [
        "https://www.anthropic.com/engineering/building-effective-agents"
      ]
    },
    {
      "id": "architect-professional-codedevloper-2-35",
      "scenario": "",
      "domain": 4,
      "stem": "Northwind Lending is launching a Claude assistant that drafts adverse-action explanations for declined loan applications. The product owner proposes 'user satisfaction' as the single success metric.\n\nWhich metric set is most appropriate for this use case?",
      "options": [
        "Accuracy of stated reasons against the decision record, completeness of required disclosures, a check for prohibited factors, and cost and latency per letter",
        "BLEU and ROUGE overlap against previously approved letters, so new letters stay close to wording compliance has already signed off",
        "Readability grade, average length and the share of letters passing a template-structure check, so explanations stay clear and consistent",
        "Customer satisfaction and complaint rate per letter, tracked monthly against the manually written letters used before launch"
      ],
      "answer": 0,
      "explanation": "Success criteria should be specific, measurable and cover every dimension that matters for the use case. For regulated adverse-action explanations, that means factual accuracy against the decision record, inclusion of required reasons, safety and compliance checks (for example no prohibited factors mentioned), plus operational measures of latency and cost per explanation. Satisfaction alone cannot detect a compliant-sounding but inaccurate letter.\n\nB is incorrect: Surface-overlap metrics reward similar wording, not correct reasons or complete disclosures for each applicant.\n\nC is incorrect: Readability and structure are secondary style measures; they say nothing about whether the stated reasons are accurate or compliant.\n\nD is incorrect: Satisfaction and complaints are lagging and cannot detect a compliant-sounding letter that states the wrong reasons.",
      "sources": [
        "https://platform.claude.com/docs/en/test-and-evaluate/develop-tests"
      ]
    },
    {
      "id": "architect-professional-codedevloper-2-36",
      "scenario": "",
      "domain": 7,
      "stem": "Fabrikam Retail's platform team wants every Claude Code session in its monorepo to know the build commands, coding conventions and the rule that database migrations need a reviewer, without each developer configuring anything.\n\nWhich TWO mechanisms are most appropriate? (Choose 2.)",
      "options": [
        "A checked-in `.claude/settings.json` with shared permission rules and hooks for the migrations directory",
        "A project CLAUDE.md checked into the repository with build commands and conventions",
        "Each developer's `CLAUDE.local.md` file, populated from a template the platform team publishes",
        "A user-level `~/.claude/CLAUDE.md` that each developer copies from the platform team's template with the build commands",
        "A shared prompt snippet that developers paste at the start of each session from the team wiki"
      ],
      "answer": [
        0,
        1
      ],
      "explanation": "A project CLAUDE.md checked into the repository gives every session the shared commands and conventions automatically. Team-shared settings in `.claude/settings.json` (also checked in) let the team define permission rules and hooks consistently, for example requiring approval for edits under the migrations directory. Personal `CLAUDE.local.md` or user-level files depend on each developer setting them up, and pasting instructions into each session does not scale.\n\nC is incorrect: Local files are personal and normally git-ignored, so each developer must set them up and they drift.\n\nD is incorrect: User-level memory applies across all projects and depends on each developer copying and updating it; the requirement was no per-developer setup.\n\nE is incorrect: Pasting instructions into each session depends on every developer remembering, and it does not scale.",
      "sources": [
        "https://code.claude.com/docs/en/memory",
        "https://code.claude.com/docs/en/settings"
      ]
    },
    {
      "id": "architect-professional-codedevloper-2-37",
      "scenario": "",
      "domain": 3,
      "stem": "Adventure Works Insurance indexes 12 years of underwriting guidelines for 30 US states in one vector store, and each chunk carries metadata for state, product line and effective-date range. Questions such as 'What was the flood-cover deductible rule in Oregon in March 2023?' often retrieve well-written guidance from the wrong state or a superseded year, because near-identical text exists for every state and version.\n\nWhich retrieval strategy best fits this data shape and query pattern?",
      "options": [
        "Parse state, product and date from each query into metadata filters, then run semantic search over the matching chunks",
        "Append the state name and year to each query string so that embedding search favours chunks mentioning them in the text",
        "Retrieve the top 50 chunks by similarity and instruct Claude to use the passages whose headers match the state and date",
        "Build a separate vector index per state, each holding every year of guidelines, and route each query by the state it names"
      ],
      "answer": 0,
      "explanation": "The corpus holds many near-identical passages that differ mainly in structured attributes: jurisdiction, product and effective dates. Semantic similarity cannot reliably separate them, but those attributes are already stored as metadata. Filtering on them first, with filter values extracted from the question (Claude can do this extraction), narrows candidates to the right state and version, and semantic search then ranks within that set.\n\nB is incorrect: Extra query terms nudge similarity but do not exclude other states or superseded versions whose text is nearly identical.\n\nC is incorrect: Over-retrieving fills context with wrong-version passages and relies on the model to filter, which is the failure being seen; the right version may also fall outside the top 50.\n\nD is incorrect: Per-state indexes fix jurisdiction but not superseded years, multiply the indexes to maintain, and break on multi-state questions; metadata filters handle every attribute in one index.",
      "sources": [
        "https://platform.claude.com/docs/en/build-with-claude/embeddings"
      ]
    },
    {
      "id": "architect-professional-codedevloper-2-38",
      "scenario": "",
      "domain": 1,
      "stem": "Harbourline Credit Union wants an agent that runs every night at 02:00, clones a set of internal repositories, runs dependency and test checks with shell tools, and files a findings report. The platform team does not want to operate containers, a scheduler or the agent loop itself, and it wants to roll prompt and tool changes back to a known version if a run regresses. The organisation calls Claude through the Claude API.\n\nWhich approach best fits these requirements, as of 2026-10-24?",
      "options": [
        "Claude Managed Agents: a versioned agent with a cloud environment, started each night by a scheduled deployment",
        "The Tool Runner in the Anthropic SDK, with custom shell and git tools, on a cron-triggered VM the team maintains",
        "The Claude Agent SDK with its built-in file and shell tools, packaged in a container that the CI scheduler runs",
        "A hand-written `stop_reason` loop over the Messages API, with tools run in a sandbox the team builds and patches"
      ],
      "answer": 0,
      "explanation": "Managed Agents supplies both the agent harness and its deployment: Anthropic runs the loop and a per-session sandbox where bash and file tools execute, agents are persisted and versioned so sessions can pin to or roll back to a version, and scheduled deployments start sessions on a cron schedule. The Tool Runner, the Agent SDK and a manual loop each provide at most the harness, leaving the team to host the compute, sandbox and scheduler it wants to avoid. Managed Agents is in beta, so confirm availability for the platform in use.\n\nB is incorrect: The Tool Runner automates the loop over tools you define but has no built-in sandbox; the team must host the VM, the shell tools and the scheduler.\n\nC is incorrect: The Agent SDK brings Claude Code's built-in tools, but it is harness-only; the team would still package, host and schedule it.\n\nD is incorrect: A manual loop gives full control but leaves the whole harness and deployment to the team, the opposite of the stated requirement.",
      "sources": [
        "https://platform.claude.com/docs/en/managed-agents/overview",
        "https://code.claude.com/docs/en/agent-sdk/overview"
      ]
    },
    {
      "id": "architect-professional-codedevloper-2-39",
      "scenario": "",
      "domain": 6,
      "stem": "Your design for Northwind Lending's document-intake system is being handed to an implementation team in another region.\n\nWhich documentation set gives the most useful implementation guidance?",
      "options": [
        "A detailed functional specification of every screen and user story, with the model IDs and environment configuration to use",
        "The steering committee's slide deck plus recorded walkthroughs from the lead architects, so the new team hears the reasoning behind each decision first hand",
        "Read access to the original team's repository and chat history, with the architects available for questions for one month",
        "Data-flow diagrams with trust boundaries, ADRs for key decisions, versioned prompt and tool specifications, the eval suite with thresholds, and runbooks"
      ],
      "answer": 3,
      "explanation": "Implementation guidance should let another team build and operate the system correctly without the original architects: architecture diagrams with data flows and trust boundaries, ADRs explaining key decisions, prompt and tool specifications under version control, the evaluation suite and acceptance thresholds, and operational runbooks. Slide decks, functional specifications or raw project history leave too many decisions open.\n\nA is incorrect: Functional detail omits trust boundaries, decisions, evals and operations, which the implementing team needs most.\n\nB is incorrect: Walkthroughs convey intent but leave decisions, specifications and acceptance thresholds undocumented.\n\nC is incorrect: Raw history is unstructured and the temporary access expires before the team has to operate the system.",
      "sources": [
        "https://platform.claude.com/docs/en/test-and-evaluate/develop-tests"
      ]
    },
    {
      "id": "architect-professional-codedevloper-2-40",
      "scenario": "",
      "domain": 2,
      "stem": "Bluefin Grocers classifies 3 million short customer reviews per month into eight sentiment-and-topic labels. Accuracy on a 500-item eval is 98% with Claude Opus 5.5, 97.5% with Claude Sonnet 5.5 and 96.5% with Claude Haiku 5.5. The business threshold is 93%.\n\nWhich model choice is best justified, as of 2026-10-24?",
      "options": [
        "Claude Opus 5.5, because 98% gives the widest margin over the threshold and minimises rework from mislabelled reviews",
        "Claude Haiku 5.5, because it clears the threshold by more than the eval's sampling error, at a far lower cost per call",
        "Claude Sonnet 5.5, because it balances accuracy and price and leaves headroom in case review language shifts over time",
        "Whichever model leads on public reasoning benchmarks, re-checked against the 500-item eval before each quarterly review"
      ],
      "answer": 1,
      "explanation": "Model selection should start from the business threshold measured on your own eval, then pick the cheapest and fastest option that clears it with a meaningful margin. On 500 items, the standard error of a 96.5% accuracy estimate is about 0.8 points, so a 95% confidence interval runs from roughly 94.9% to 98.1%: even the pessimistic end sits above the 93% threshold. (A score of 94% would not support that claim, because its interval would overlap the threshold.) Claude Haiku 5.5 is priced far below the larger models (pricing as of 2026-10-24), which matters at millions of calls per month. Choosing the most capable model by default ignores cost; choosing on public benchmarks ignores task-specific evidence.\n\nA is incorrect: The 1.5-point gain over Claude Haiku 5.5 is small next to a price per token that is many times higher, multiplied across three million calls a month, when the cheaper model already clears the bar.\n\nC is incorrect: Headroom against drift is better handled by monitoring production accuracy; the cheaper model already clears the threshold by a statistically meaningful margin at a fraction of the price.\n\nD is incorrect: Public benchmarks do not measure this labelling task; the team's own eval is the right evidence, and it already shows which models clear the bar.",
      "sources": [
        "https://platform.claude.com/docs/en/about-claude/models/choosing-a-model",
        "https://platform.claude.com/docs/en/about-claude/models/overview"
      ]
    },
    {
      "id": "architect-professional-codedevloper-2-41",
      "scenario": "",
      "domain": 3,
      "stem": "Trey Research's analysts ask for 'faster answers' from a Claude Opus 5.5 research agent hosted on Amazon Bedrock. A colleague suggests enabling fast mode.\n\nWhat should the architect point out, as of 2026-10-24?",
      "options": [
        "Fast mode routes requests to a smaller distilled model, so the research agent's eval must be re-run before it is enabled",
        "Fast mode is aimed at batch and asynchronous workloads, so it would not speed up the analysts' interactive research sessions",
        "Fast mode is not offered on Amazon Bedrock; evaluate lower effort, streaming, caching or a faster model for sub-tasks, or weigh a platform change explicitly",
        "Fast mode can be enabled on Bedrock with the beta flag, but it doubles the per-token price, so the budget owner should approve it first"
      ],
      "answer": 2,
      "explanation": "Fast mode is a research preview that runs the same model at higher output speed for premium pricing, but as of 2026-10-24 it is available on the Claude API only, not on Amazon Bedrock, Google Cloud or Microsoft Foundry. On Bedrock, the levers are lowering effort for routine requests, streaming, caching and choosing a faster model for sub-tasks, each validated on the eval. Moving platforms for speed alone would also need to account for data-residency and procurement constraints.\n\nA is incorrect: Fast mode runs the same model at higher output speed for premium pricing; the issue here is availability on Bedrock.\n\nB is incorrect: Fast mode is not available with the Batch API; it targets interactive speed, but it is not offered on Bedrock.\n\nD is incorrect: The premium pricing is real on the Claude API, but fast mode is not available on Amazon Bedrock at all, so the beta flag would not enable it there.",
      "sources": [
        "https://platform.claude.com/docs/en/about-claude/models/overview"
      ]
    },
    {
      "id": "architect-professional-codedevloper-2-42",
      "scenario": "",
      "domain": 1,
      "stem": "An architect at Fourth Coffee is deciding whether to decompose a quarterly market-analysis report into subtasks handled by separate calls or to give one agent the whole job.\n\nWhich TWO factors argue most strongly for decomposition? (Choose 2.)",
      "options": [
        "The team wants to show leadership that several model tiers can work together, and a decomposed design makes that visible",
        "The whole task fits comfortably in one prompt, and splitting it would let sections be written in parallel to cut latency",
        "Each section needs large, distinct source material that would crowd out the others in a single context",
        "Intermediate results, such as market-size estimates, must be checked independently or reused by other teams"
      ],
      "answer": [
        2,
        3
      ],
      "explanation": "Decomposition is worth its overhead when subtasks benefit from separate context (for example, each needs large source material that would crowd others out) and when intermediate results need independent verification or reuse. If the task fits comfortably with clear instructions, decomposition adds latency and integration work for little gain, and wanting to showcase several models is not a design reason.\n\nA is incorrect: Showcasing models is not a quality or business reason to decompose; model mix should follow from the subtasks, not drive them.\n\nB is incorrect: If the task fits comfortably, decomposition adds integration overhead, and a small latency gain on a quarterly report is not a strong reason.",
      "sources": [
        "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/chain-prompts",
        "https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents"
      ]
    },
    {
      "id": "architect-professional-codedevloper-2-43",
      "scenario": "",
      "domain": 6,
      "stem": "Fabrikam Retail's support organisation wants an SLA for its Claude-powered order-status assistant. The assistant depends on the Claude API, an order-management API and a retrieval index.\n\nWhich approach to defining the SLA is most sound?",
      "options": [
        "Commit to a 99.99% SLA and add automatic retries with exponential backoff on every dependency so transient failures do not reach users",
        "Define user-facing SLOs end to end, decompose them across the model, order API and retrieval index, measure each, and set graceful degradation and an error budget",
        "Adopt the model provider's published availability target as the assistant's SLA, since the model is the least proven dependency",
        "Use the lowest availability figure among the three dependencies as the end-to-end SLA, since the assistant can be no more available than its weakest single dependency"
      ],
      "answer": 1,
      "explanation": "A sound SLA is defined end to end from the user's perspective, decomposed into service level objectives for each dependency, and backed by measured indicators. It accounts for dependency availability and rate limits, defines graceful degradation (for example show order status from the order API directly when the model is unavailable) and sets an error budget. Quoting one dependency's figure, the weakest component's figure or a target with no measurement is not an SLA.\n\nA is incorrect: Retries help with transient errors but cannot meet a target that was never derived from the dependencies or measured.\n\nC is incorrect: One dependency's figure ignores the order API and retrieval index and is not measured from the user's perspective.\n\nD is incorrect: Serial dependencies compound, so end-to-end availability is lower than the weakest component; it also lacks measurement and degradation.",
      "sources": [
        "https://platform.claude.com/docs/en/api/rate-limits"
      ]
    },
    {
      "id": "architect-professional-codedevloper-2-44",
      "scenario": "",
      "domain": 1,
      "stem": "Proseware is designing a multi-agent system in which a web-research subagent reads arbitrary public pages and a finance subagent can initiate vendor payments. Both report to an orchestrator.\n\nWhich TWO design decisions best contain the risk of indirect prompt injection spreading across agents? (Choose 2.)",
      "options": [
        "Gate payment initiation behind a deterministic policy check and human approval, whatever upstream agents request",
        "Run the finance agent on the most capable model at high effort so it can recognise and refuse malicious payment requests",
        "Give all agents a shared scratchpad so the orchestrator can review every step and spot injected instructions before they spread",
        "Restrict the research subagent to read-only tools and have it return structured findings rather than raw page content",
        "Add a standing instruction to every agent's system prompt to ignore instructions found in retrieved content and report them to the orchestrator"
      ],
      "answer": [
        0,
        3
      ],
      "explanation": "Content fetched from the web is untrusted and can carry instructions. In a multi-agent system the danger is that such content flows to an agent with consequential tools. Two controls address this: keep the research subagent's tools read-only and have it return structured, summarised findings rather than raw page text, and require that payment actions pass through a deterministic policy check plus human approval that cannot be triggered by text from another agent. Telling agents to 'ignore instructions' helps but is not a boundary, and a shared memory store increases the spread.\n\nB is incorrect: Model capability is not a security control; consequential actions still need gates the model cannot talk its way past.\n\nC is incorrect: A shared store lets injected text reach the agent holding payment tools more easily, and orchestrator review is itself model judgement.\n\nE is incorrect: Prompt-level instructions reduce but do not reliably prevent injection; they are not an enforcement boundary.",
      "sources": [
        "https://genai.owasp.org/llmrisk/llm01-prompt-injection/",
        "https://genai.owasp.org/llmrisk/llm062025-excessive-agency/"
      ]
    },
    {
      "id": "architect-professional-codedevloper-2-45",
      "scenario": "",
      "domain": 4,
      "stem": "Meridian Clinics' referral-letter assistant sometimes cites specialist clinics that do not exist. The prompt includes a directory of 400 clinics, and errors cluster on letters for rare specialties.\n\nWhich TWO interventions most directly address this hallucination pattern? (Choose 2.)",
      "options": [
        "Move the 400-clinic directory to the top of the system prompt under a heading, so the model attends to it more closely",
        "Require the clinic to be chosen by ID from the directory, through a lookup tool or schema constraint, and validate the ID before sending",
        "Instruct the assistant to say when no listed clinic matches the specialty, rather than inventing one",
        "Add few-shot examples of well-written referral letters that each name a clinic from the directory correctly",
        "Replace the directory with retrieval that returns the five clinics most similar to the requested specialty"
      ],
      "answer": [
        1,
        2
      ],
      "explanation": "Fabricated entities near the edge of the provided data usually mean the model is filling gaps instead of admitting none match. Two direct fixes: give the model explicit permission and a defined way to say no matching clinic was found, and constrain the output so the clinic must be chosen from the directory (for example a schema enum or a lookup tool returning valid IDs), then validate it. Moving the directory, adding examples or narrowing it with similarity search does not close the gap.\n\nA is incorrect: Placement may help attention slightly, but it gives the model no sanctioned way to say no clinic matches and no validation of the result.\n\nD is incorrect: Examples that always find a clinic reinforce the habit of naming one, and do not cover the rare specialties where errors occur.\n\nE is incorrect: For rare specialties the nearest matches may not fit, and without a 'no match' path or validation the model can still invent or misuse a clinic.",
      "sources": [
        "https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations",
        "https://platform.claude.com/docs/en/build-with-claude/structured-outputs"
      ]
    },
    {
      "id": "architect-professional-codedevloper-2-46",
      "scenario": "",
      "domain": 3,
      "stem": "Coho Winery's compliance team has a single 180-page regulatory handbook that changes once a year. They ask detailed questions about it several times a day. An engineer proposes building a vector-search pipeline.\n\nWhich approach is most appropriate?",
      "options": [
        "Have Claude produce a 10-page digest of the handbook each year and include that digest in every compliance request",
        "Place the full handbook in context as a cached prefix and ask questions against it, revisiting RAG if the corpus grows",
        "Build a vector-search pipeline with section-level chunks, since retrieval keeps each request smaller and cheaper than long context",
        "Fine-tune a model on the handbook each year when it changes, so questions can be answered without sending the text at all"
      ],
      "answer": 1,
      "explanation": "Retrieval is not required for every corpus. When the corpus is a single document that fits comfortably in the context window and changes rarely, placing it in context with prompt caching is often simpler and more accurate than chunked retrieval, because the model sees the whole document and its cross-references. Caching keeps repeated requests economical. A RAG pipeline becomes worthwhile as the corpus grows beyond what fits or changes frequently.\n\nA is incorrect: A digest drops the detail that detailed compliance questions depend on.\n\nC is incorrect: With caching, a stable single document is economical in context, while retrieval adds missed-chunk errors and a pipeline to maintain.\n\nD is incorrect: Fine-tuning is not the mechanism for document grounding; it loses citation ability and exact wording.",
      "sources": [
        "https://platform.claude.com/docs/en/build-with-claude/prompt-caching",
        "https://platform.claude.com/docs/en/build-with-claude/context-windows"
      ]
    },
    {
      "id": "architect-professional-codedevloper-2-47",
      "scenario": "",
      "domain": 2,
      "stem": "Fabrikam Retail runs one assistant across 14 regional storefronts. Each region differs in currency, return window and support hours. Today engineers copy and edit 14 full system prompts, and they drift apart.\n\nWhich template design is most maintainable?",
      "options": [
        "Keep 14 regional prompts in version control with a CI check that flags any shared paragraph whose wording differs between two or more regions",
        "Let each regional team own and edit its prompt, with Claude summarising weekly differences for the platform team to review",
        "One shared base prompt under version control plus a small, schema-validated parameter block per region, rendered after the shared content",
        "Put all 14 regions' rules into one prompt and pass the region code in the user turn so Claude applies the matching section"
      ],
      "answer": 2,
      "explanation": "A modular template keeps shared behaviour in one version-controlled base and isolates variable facts in a small, validated parameter block per region. This removes drift, makes reviews small and keeps the long shared portion byte-identical across requests, which also helps prompt caching if regional values are placed after the shared prefix. Detecting drift after the fact, or decentralising edits, keeps the duplication that causes it.\n\nA is incorrect: The check detects drift but keeps the duplication that causes it: every shared change is still made fourteen times.\n\nB is incorrect: Decentralised editing increases drift, and a model-written weekly summary is a review aid, not a control that keeps prompts consistent.\n\nD is incorrect: Every request carries thirteen irrelevant regions' rules, raising cost and the risk of applying the wrong region's policy.",
      "sources": [
        "https://platform.claude.com/docs/en/build-with-claude/prompt-caching",
        "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/system-prompts"
      ]
    },
    {
      "id": "architect-professional-codedevloper-2-48",
      "scenario": "",
      "domain": 4,
      "stem": "Fabrikam Retail runs a nightly job that generates 80,000 personalised email drafts using a shared 6,000-token brand guide followed by per-customer data. Nobody reads the drafts until the next morning.\n\nWhich TWO optimisations most reduce cost without affecting quality? (Choose 2.)",
      "options": [
        "Set `max_tokens` to 150 so each draft's output cost is capped at a predictable level",
        "Put the shared brand guide first with a cache breakpoint and the per-customer data after it",
        "Run the job synchronously with fast mode so it finishes within an hour and frees capacity for the morning",
        "Move the job to Claude Haiku 5.5, since email drafts are simple enough for the smallest current model",
        "Submit the nightly job through the Message Batches API and key results by custom ID"
      ],
      "answer": [
        1,
        4
      ],
      "explanation": "For latency-insensitive bulk jobs, the Message Batches API processes requests asynchronously at a discount. Placing the shared brand guide first with a cache breakpoint lets requests reuse the cached prefix, reducing input cost further, while per-customer data follows the breakpoint. Shrinking `max_tokens` risks truncation, switching models without evaluation risks quality, and paying for speed buys nothing overnight.\n\nA is incorrect: A tight cap risks truncated drafts, which affects quality.\n\nC is incorrect: Fast mode charges a premium for speed, and an overnight job gains nothing from finishing sooner; batch processing is discounted instead.\n\nD is incorrect: A model change made without evaluating draft quality risks quality, which the requirement excludes.",
      "sources": [
        "https://platform.claude.com/docs/en/build-with-claude/batch-processing",
        "https://platform.claude.com/docs/en/build-with-claude/prompt-caching"
      ]
    },
    {
      "id": "architect-professional-codedevloper-2-49",
      "scenario": "",
      "domain": 6,
      "stem": "Alpine Ski House's executive sponsor expects the new booking assistant to be '100% accurate' from day one.\n\nWhich TWO actions best set realistic expectations? (Choose 2.)",
      "options": [
        "Explain how errors are detected and corrected, and share a roadmap for improving quality after launch",
        "Explain that generative output cannot be scored, so quality will be judged from user satisfaction after launch",
        "Commit to the 100% target in the sponsor's report and track the actual error rate internally until it improves",
        "Present the model provider's benchmark accuracy figures to show the assistant will be highly accurate at launch",
        "Agree measurable quality targets per task based on evaluation, with zero-tolerance areas enforced by deterministic controls"
      ],
      "answer": [
        0,
        4
      ],
      "explanation": "LLM-based systems have error rates that must be measured and managed. Setting expectations means agreeing measurable targets per task (for example 95% correct bookings on the eval, with zero tolerance for payment errors enforced by deterministic checks), explaining how errors are caught, and sharing a plan for improvement over time. Promising perfection, borrowing benchmark figures or refusing to measure sets the project up to lose trust.\n\nB is incorrect: Task quality can be measured with evaluations; relying on satisfaction alone gives no agreed target.\n\nC is incorrect: Promising perfection while tracking a different number privately sets the project up to lose trust.\n\nD is incorrect: Provider benchmarks do not measure this booking task and imply a level of accuracy the system has not demonstrated.",
      "sources": [
        "https://platform.claude.com/docs/en/test-and-evaluate/develop-tests"
      ]
    },
    {
      "id": "architect-professional-codedevloper-2-50",
      "scenario": "",
      "domain": 6,
      "stem": "Two weeks after launch of Tailspin Insurance's claims-summary assistant, adjusters say it 'sometimes gets things wrong', but feedback comes through hallway conversations.\n\nWhich feedback mechanism is most useful?",
      "options": [
        "A thumbs-up and thumbs-down button on each summary, with the daily ratio shown on the team's quality dashboard",
        "An in-product flag with error categories and an optional note, stored with the trace ID so the team can reproduce it and add it to the eval set",
        "A quarterly satisfaction survey of adjusters with free-text questions about where the assistant gets things wrong",
        "A shared mailbox where adjusters can email screenshots of poor summaries with a short description, triaged every week by the claims product owner"
      ],
      "answer": 1,
      "explanation": "Useful feedback is structured, captured in context and actionable. An in-product control that lets adjusters flag a summary, choose an error category and add a note, stored with the trace ID, lets the team reproduce, categorise and prioritise issues and turn them into eval cases. Informal channels, periodic surveys and bare ratings lose the specifics.\n\nA is incorrect: A ratio shows trend but carries no error category or trace, so it is hard to act on or turn into eval cases.\n\nC is incorrect: Quarterly surveys arrive late and lose the specific request needed to reproduce the issue.\n\nD is incorrect: Screenshots detach feedback from the trace, so the team cannot reproduce or categorise issues reliably.",
      "sources": [
        "https://platform.claude.com/docs/en/test-and-evaluate/develop-tests"
      ]
    },
    {
      "id": "architect-professional-codedevloper-2-51",
      "scenario": "",
      "domain": 3,
      "stem": "Woodgrove Bank exposes an internal MCP server for account analytics over HTTP. Claude-based clients obtain OAuth tokens from the corporate identity provider. A review finds the server accepts any valid token from that identity provider and forwards the same token to a downstream ledger API.\n\nWhich TWO findings are genuine authorisation gaps under the MCP authorization specification? (Choose 2.)",
      "options": [
        "Tokens are issued by the corporate identity provider rather than by the MCP server acting as its own authorization server",
        "The server requires HTTPS for every connection, including Claude clients calling it from inside the corporate network",
        "The clients use PKCE in the authorization code flow instead of relying on a client secret for each Claude client",
        "The server does not validate that presented tokens were issued for it as the intended audience (resource)",
        "The server passes the client's token through to the downstream ledger API instead of obtaining its own credentials"
      ],
      "answer": [
        3,
        4
      ],
      "explanation": "Under the MCP authorization specification a server may only honour access tokens minted for itself (audience validation), and it must never hand a client's token on to other services. Accepting any token from the identity provider allows tokens minted for other applications to be replayed here, and forwarding the client's token to the ledger API creates a confused-deputy risk and breaks audit separation. HTTPS and PKCE are required by the spec, so their presence is not a gap.\n\nA is incorrect: The specification supports a separate authorization server; delegating to the corporate identity provider is a normal deployment.\n\nB is incorrect: Transport security is expected even on internal networks; it is not an authorisation gap.\n\nC is incorrect: PKCE is required by the specification; using it is correct, not a gap.",
      "sources": [
        "https://modelcontextprotocol.io/specification/2025-11-25/basic/authorization",
        "https://modelcontextprotocol.io/docs/tutorials/security/security_best_practices"
      ]
    },
    {
      "id": "architect-professional-codedevloper-2-52",
      "scenario": "",
      "domain": 2,
      "stem": "An architect at Contoso Health estimates monthly cost for a summarisation service by multiplying character counts by an old rule of thumb. After switching to a newer model, invoices are noticeably higher than forecast.\n\nWhat is the most reliable way to forecast token usage for the new model?",
      "options": [
        "Run the sample prompts through a widely used open-source tokenizer, which tracks modern LLM tokenizers closely",
        "Re-baseline input with the token-counting endpoint on representative requests for the new model, and measure output from real response usage",
        "Count words in a sample of requests and convert them with a published words-per-token ratio for English text",
        "Keep the character-based estimate but recalibrate its ratio from last month's invoices, then apply the updated ratio to future monthly forecasts"
      ],
      "answer": 1,
      "explanation": "Token counts depend on the model's tokenizer, and tokenizers change between model generations. The token-counting endpoint returns the exact input token count for a given model and request, including system prompt and tools, so forecasts should be re-baselined with it on a representative sample after any model change. Character-based heuristics drift, and output tokens should be measured from real `usage` data.\n\nA is incorrect: Tokenizers differ by vendor and model; the target model's own counting is the reliable source.\n\nC is incorrect: Words-per-token ratios are tokenizer-specific, and the new model's tokenizer is the reason the old estimate broke.\n\nD is incorrect: A single ratio from invoices blends input and output and shifts with traffic mix; it cannot be checked per request or before a change ships.",
      "sources": [
        "https://platform.claude.com/docs/en/build-with-claude/token-counting"
      ]
    },
    {
      "id": "architect-professional-codedevloper-2-53",
      "scenario": "",
      "domain": 7,
      "stem": "Proseware Analytics wants every engineer who clones its data-platform repository to get the same internal ticketing MCP server in Claude Code, without running setup commands by hand. The server needs a per-user API token, and security forbids tokens in version control.\n\nWhich configuration approach best meets both requirements?",
      "options": [
        "Define the server at project scope in a checked-in `.mcp.json`, reading each engineer's token from an environment variable",
        "Commit the server definition to `.mcp.json` with a shared service-account token inline, so it works the moment the repository is cloned",
        "Publish a wiki page telling each engineer to add the server at user scope with `claude mcp add` and paste in their own token",
        "Configure the server at local scope on one reference laptop, then copy that machine's `~/.claude.json` to every engineer's laptop"
      ],
      "answer": 0,
      "explanation": "Project-scoped MCP servers live in `.mcp.json` at the repository root and are meant to be checked into version control so the whole team gets the same tools. `.mcp.json` supports environment variable expansion, so each engineer supplies their own token from their environment and no secret is committed. Claude Code asks each developer to approve project-scoped servers in interactive sessions.\n\nB is incorrect: This puts a credential in version control, which security forbids, and a shared token removes per-user accountability.\n\nC is incorrect: Manual per-developer setup is exactly what the team wants to avoid, and configurations drift between engineers.\n\nD is incorrect: Local scope is per-user state in `~/.claude.json`; copying that file between machines is brittle and spreads one person's credentials.",
      "sources": [
        "https://code.claude.com/docs/en/mcp"
      ]
    },
    {
      "id": "architect-professional-codedevloper-2-54",
      "scenario": "",
      "domain": 2,
      "stem": "Meridian Clinics operates under a zero data retention (ZDR) arrangement for its clinical summarisation workload. A team lead wants to move the workload to Claude Fable 5.1 because it is the most capable widely released model.\n\nWhich potentially blocking issue should the architect flag before approving the change, as of 2026-10-24?",
      "options": [
        "Claude Fable 5.1 is limited to Project Glasswing participants, so the clinic must apply for programme access and wait for approval before migrating",
        "Claude Fable 5.1 is not available under zero data retention unless Anthropic expressly authorises it, so the retention arrangement must be checked first",
        "Claude Fable 5.1 must be called with `temperature=0` to give the reproducible output that the clinic's audit process expects from summaries",
        "Claude Fable 5.1 costs more per token than the Opus tier, so the budget owner must approve the higher run cost before the migration is allowed to proceed"
      ],
      "answer": 1,
      "explanation": "Model choice can be constrained by data-handling commitments, not only by quality and cost. As of 2026-10-24, Claude Fable 5.1 requires 30-day data retention and is not available under zero data retention unless Anthropic has expressly authorised it; requests from an organisation whose retention configuration does not meet that requirement are rejected. The architect should confirm retention terms first, or keep the workload on a model that is compatible with the ZDR arrangement, and re-run the eval either way. Cost is a trade-off to approve; the retention requirement is a gate.\n\nA is incorrect: Claude Fable 5.1 is widely released; the Project Glasswing restriction applies to Claude Mythos 5.1, not to this model.\n\nC is incorrect: Claude Fable 5.1 rejects sampling parameters with a 400, so this cannot be done, and determinism is not the governance issue at stake.\n\nD is incorrect: The price difference is real and worth noting, but it is a budget decision rather than a constraint that can block the migration outright.",
      "sources": [
        "https://platform.claude.com/docs/en/about-claude/models/overview"
      ]
    },
    {
      "id": "architect-professional-codedevloper-2-55",
      "scenario": "",
      "domain": 1,
      "stem": "Bluefin Grocers wants Claude to generate product descriptions for 250,000 catalogue items overnight, and also to power a live shopper Q&A widget with a sub-two-second first-token target.\n\nWhich TWO architectural choices best fit these two workloads? (Choose 2.)",
      "options": [
        "Use one synchronous model configuration for both workloads, so prompts, caching and monitoring stay shared and simple",
        "Run the catalogue job synchronously with fast mode across parallel workers, so all 250,000 items finish well before the morning",
        "Route the shopper widget through the Batch API off-peak and cache common answers, so most shoppers get an instant, cheaper reply",
        "Serve the shopper widget with streaming from a fast model at low effort, with a stable system prompt so it caches",
        "Submit the catalogue generation through the Message Batches API and key each result by its custom ID"
      ],
      "answer": [
        3,
        4
      ],
      "explanation": "Different workloads in the same solution deserve different processing paths. The catalogue job is latency-insensitive and high volume, which is exactly what the Message Batches API is for: asynchronous processing at a discount. The live widget needs low time-to-first-token, so streaming responses from a fast, cheaper model at low effort is appropriate, with a stable cached prefix where possible. Running everything synchronously on one model, or batching the live path, ignores the different service levels.\n\nA is incorrect: Sharing prompts does not require identical serving paths, and one configuration cannot meet both the overnight cost goal and the interactive latency goal well.\n\nB is incorrect: Fast mode charges a premium for speed, and an overnight job has no latency need; the Batch API would do the same work at a discount.\n\nC is incorrect: Batch results are asynchronous and can take hours, so any question not already cached misses the two-second target; the live path needs synchronous streaming.",
      "sources": [
        "https://platform.claude.com/docs/en/build-with-claude/batch-processing",
        "https://platform.claude.com/docs/en/build-with-claude/prompt-caching"
      ]
    },
    {
      "id": "architect-professional-codedevloper-2-56",
      "scenario": "",
      "domain": 5,
      "stem": "Fabrikam Retail operates in the EU and wants Claude to personalise marketing emails using customer purchase history. The DPO asks for GDPR-aligned design.\n\nWhich design choice best reflects GDPR principles?",
      "options": [
        "Rely on consent captured in the general terms of service at sign-up, and send product categories rather than full order histories",
        "Send only the attributes needed for personalisation, document the lawful basis and processor terms, and suppress customers who have objected to direct marketing",
        "Pseudonymise customers by hashing names and emails before sending order histories, which takes the processing outside GDPR's scope",
        "Send full purchase histories under a signed data processing agreement, since the agreement makes the provider responsible for minimising and protecting what it receives"
      ],
      "answer": 1,
      "explanation": "GDPR requires a lawful basis for processing, purpose limitation and data minimisation, among other principles. The design should send only the attributes needed for personalisation (for example product categories rather than full order history with addresses), document the lawful basis and processor arrangements, and honour objections to direct marketing. Sending everything 'in case it is useful' violates minimisation, and pseudonymised data remains personal data.\n\nA is incorrect: Minimising to categories is right, but consent bundled into general terms is not valid consent, and objections to marketing are ignored.\n\nC is incorrect: Hashed or pseudonymised data is still personal data under GDPR, and the rest of the history is sent unminimised.\n\nD is incorrect: A processor agreement is needed, but data minimisation remains the controller's duty; it does not justify sending everything.",
      "sources": [
        "https://www.nist.gov/privacy-framework"
      ]
    },
    {
      "id": "architect-professional-codedevloper-2-57",
      "scenario": "",
      "domain": 2,
      "stem": "Fabrikam Retail's support agent includes the full 120-page returns policy in every request, although most conversations concern one of four sections.\n\nWhich design best balances accuracy and token efficiency?",
      "options": [
        "Keep the full policy in every request but cache it, so the repeated tokens are billed at the much lower cache-read rate and answer accuracy is unaffected",
        "Index the policy by section and give the agent a retrieval tool to load the relevant section on demand, keeping a short overview in the system prompt",
        "Route each conversation to one of four prompts holding one high-traffic section each, falling back to the full policy for anything else",
        "Replace the policy with a model-written two-page summary reviewed by the returns team, so each request stays short but complete enough"
      ],
      "answer": 1,
      "explanation": "Context engineering aims for the smallest set of high-signal tokens that lets the model do the job. Indexing the policy by section and letting the agent retrieve the relevant section on demand (just-in-time) keeps the prompt focused and reduces cost and distraction. If the full document must stay in context, caching makes it cheaper but does not remove its effect on attention. Summarising the policy risks losing binding details, and static routing breaks on questions that cross sections.\n\nA is incorrect: Caching lowers the price but not the context load: 120 pages of mostly irrelevant text still compete for the model's attention.\n\nC is incorrect: Up-front routing misses questions that span sections, and the fallback reintroduces the full policy; on-demand retrieval handles both cases.\n\nD is incorrect: A summary can drop the binding details customers dispute, and reviewers cannot predict which details will matter.",
      "sources": [
        "https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents"
      ]
    },
    {
      "id": "architect-professional-codedevloper-2-58",
      "scenario": "",
      "domain": 1,
      "stem": "Coho Winery's compliance team asks Claude to review distributor contracts: extract key clauses, compare them against a policy playbook, and write a risk memo. A single prompt doing all three produces memos that miss clauses on long contracts.\n\nWhich decomposition is most effective?",
      "options": [
        "Keep one call but restructure the prompt into XML-tagged sections for clauses, playbook and memo, and ask Claude to list each clause before writing",
        "Split each contract into page-sized chunks, run the full three-part review per chunk, and append the resulting mini-memos into one document",
        "Keep the single call, raise effort to high and use a 1M-token context, so long contracts fit with room for deeper reasoning",
        "Chain three calls: extract clauses into a structured list, compare the list against the playbook, then draft the memo from the comparison results"
      ],
      "answer": 3,
      "explanation": "Prompt chaining splits a complex task into sequential subtasks so each call has one clear job and its output can be inspected. Extracting clauses into a structured list first, then comparing that list to the playbook, then drafting the memo from the comparison makes each stage testable and keeps the memo grounded in what was actually extracted. Restructuring or adding reasoning to the same monolithic call does not create checkpoints.\n\nA is incorrect: Better structure helps, but a single call still gives the application no intermediate output it can check for coverage before the memo is written.\n\nB is incorrect: Per-page reviews lose clauses that span pages and cross-clause context, and appending mini-memos is not a synthesis step.\n\nC is incorrect: More reasoning helps somewhat, but the contracts already fit; a single call still provides no inspectable checkpoint to verify clause coverage.",
      "sources": [
        "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/chain-prompts"
      ]
    },
    {
      "id": "architect-professional-codedevloper-2-59",
      "scenario": "",
      "domain": 4,
      "stem": "Woodgrove Bank wants its monitoring to detect possible prompt-injection or data-exfiltration attempts against its customer-facing assistant.\n\nWhich monitoring signal is most useful for this purpose?",
      "options": [
        "A classifier that scans each user message for known injection phrases and records the matches in the security log",
        "The daily count of refusals and safety-classifier stops, trended against a baseline to spot campaigns probing the assistant",
        "Daily token usage per customer account, with alerts when an account's consumption exceeds three times its 30-day average",
        "Alerts on anomalous tool use, such as unusual data-access sequences, bulk record retrieval or calls to unapproved destinations, correlated by session"
      ],
      "answer": 3,
      "explanation": "Security monitoring for LLM applications should look at behaviour, not only at volumes. Alerting on anomalous tool-use patterns, such as unusual sequences of data-access tools, bulk retrieval of records, or attempts to reach unapproved destinations, catches injection and exfiltration attempts that have bypassed prompt-level defences. Token volumes are too coarse, phrase matching on user input misses indirect injection, and refusals are a partial signal.\n\nA is incorrect: Indirect injection arrives through documents and tool results rather than user messages, and known phrases are easy to rephrase; it also says nothing about impact.\n\nB is incorrect: Successful attacks often do not trigger refusals, so this misses the most important cases.\n\nC is incorrect: Token volume is coarse: exfiltration can use few tokens, and many benign spikes would trigger alerts.",
      "sources": [
        "https://genai.owasp.org/llmrisk/llm01-prompt-injection/",
        "https://genai.owasp.org/llmrisk/llm022025-sensitive-information-disclosure/"
      ]
    },
    {
      "id": "architect-professional-codedevloper-2-60",
      "scenario": "",
      "domain": 6,
      "stem": "Wingtip Toys' prompts are currently embedded as strings in application code across six services, and nobody knows which version is in production.\n\nWhich practice gives the clearest implementation guidance for managing prompts?",
      "options": [
        "Collect every prompt on a central wiki page with a named owner per prompt, and ask engineers to copy the latest text into their services",
        "Keep prompts in version control with review, record eval results for each change, and log the prompt version per request",
        "Move prompts into a shared configuration service that service owners can edit live, so fixes reach production without a deploy",
        "Consolidate the six services' prompts into one shared library module so every service uses identical prompt text"
      ],
      "answer": 1,
      "explanation": "Prompts are part of the system's behaviour and should be treated like code: stored in version control, reviewed, tied to the eval results that justified each change, and deployed with an identifiable version that is logged with each request. This makes changes auditable and regressions traceable. Live editing, copying from a wiki or consolidating without versioning loses that traceability.\n\nA is incorrect: Copying from a wiki recreates the drift between documented and deployed versions.\n\nC is incorrect: Live edits without review, eval evidence or version logging make it impossible to tell which prompt caused a regression.\n\nD is incorrect: Consolidation reduces duplication, but without review, eval records and per-request version logging the deployed version is still unknown.",
      "sources": [
        "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/overview"
      ]
    },
    {
      "id": "architect-professional-codedevloper-2-61",
      "scenario": "",
      "domain": 6,
      "stem": "During discovery for Meridian Clinics' referral-triage project, you are compiling non-functional requirements.\n\nWhich THREE questions are most important to resolve during discovery because they constrain the architecture? (Choose 3.)",
      "options": [
        "Which model has the highest published benchmark scores for medical question answering this quarter",
        "What latency and availability levels the clinics need, and what happens when the AI component is unavailable",
        "Which triage decisions require clinician sign-off and what audit evidence is needed",
        "Which interface clinicians prefer for reviewing triage suggestions, such as a sidebar in the record or a separate queue",
        "What data classifications and regulatory regimes apply, including PHI and data residency"
      ],
      "answer": [
        1,
        2,
        4
      ],
      "explanation": "Non-functional requirements that constrain architecture should be surfaced early: data classification and regulatory scope (PHI, residency) determine the deployment path and controls; latency and availability expectations shape model, serving and fallback choices; and the required human oversight for clinical decisions determines workflow design. Interface layout preferences and public benchmark rankings do not constrain architecture in the same way.\n\nA is incorrect: Model choice follows from the requirements and your own evaluation; public benchmarks are not a requirement.\n\nD is incorrect: Interface layout is a design detail resolved with users later; it does not constrain the deployment path, controls or serving design.",
      "sources": [
        "https://www.nist.gov/itl/ai-risk-management-framework"
      ]
    },
    {
      "id": "architect-professional-codedevloper-2-62",
      "scenario": "",
      "domain": 1,
      "stem": "Adatum Pharma wants a research assistant that answers broad questions such as 'summarise all published evidence on compound class X across five literature databases'. A single agent run fills its context with search results and misses sources.\n\nWhich orchestration strategy is the most appropriate?",
      "options": [
        "A sequential chain of five agents, one per database, each receiving the previous agent's full transcript so nothing found earlier is lost",
        "Five parallel agents, one per database, whose reports are concatenated into a single document for the requesting scientist",
        "A single agent on a 1M-token context window with compaction enabled and explicit instructions to search each of the five literature databases thoroughly in turn",
        "A lead agent that plans the search, delegates each database or sub-question to a subagent with its own context, and synthesises their condensed findings"
      ],
      "answer": 3,
      "explanation": "Broad, parallelisable research is the case where an orchestrator-worker multi-agent design pays off: a lead agent plans and delegates scoped searches to subagents, each of which explores in its own context window and returns a condensed finding. This keeps the lead's context clean and increases coverage. The cost is higher token usage, which is justified for high-value breadth-first questions. Making one context bigger or chaining sequential agents does not address the context-isolation problem.\n\nA is incorrect: Passing full transcripts forward recreates the context-bloat problem and removes parallelism.\n\nB is incorrect: Parallel agents help coverage, but without a coordinator there is no plan, deduplication or synthesis, so overlaps and gaps go unmanaged.\n\nC is incorrect: A bigger window and compaction delay the problem: the agent still accumulates raw results sequentially, and compaction summarises away source detail the synthesis needs.",
      "sources": [
        "https://www.anthropic.com/engineering/multi-agent-research-system"
      ]
    },
    {
      "id": "architect-professional-codedevloper-2-63",
      "scenario": "",
      "domain": 1,
      "stem": "Harbourline Credit Union's operations director asks for 'an AI agent that handles member disputes end to end'. Discovery shows that 70% of disputes fall into five card-chargeback reason codes with fixed evidence checklists, while the remainder need judgement across several back-office systems.\n\nWhich initial solution framing best translates this business problem into a Claude-based design?",
      "options": [
        "A single agent with read access to every back-office system and a dispute playbook in its system prompt, so one design covers standard and non-standard disputes alike",
        "A workflow that classifies each dispute by reason code, has Claude assemble the evidence checklist and draft the case summary, and routes non-standard cases to analysts",
        "A fine-tuned reason-code classifier feeding the existing case-management rules, deferring generative features until classification accuracy is proven in production",
        "A member-facing assistant that collects dispute details and supporting documents up front, so analysts receive complete cases and spend less time chasing missing evidence"
      ],
      "answer": 1,
      "explanation": "Translating a business request starts from the shape of the work, not from the label the sponsor used. When most volume follows known, enumerable steps, a code-orchestrated workflow with Claude doing classification and evidence summarisation delivers value quickly, is testable and keeps cost predictable. The judgement-heavy remainder can be routed to people (or a later, narrower agent) once the workflow has produced data about those cases. Starting with a fully autonomous agent for everything maximises risk and cost for the part of the problem that does not need autonomy.\n\nA is incorrect: Giving one agent open-ended access to every system adds cost, latency and excessive agency to the 70% of disputes that follow fixed checklists, and makes those predictable cases harder to test and audit.\n\nC is incorrect: Classification is only the first step; the analyst time goes into assembling evidence and writing the case summary, which a classifier does not touch, so most of the business value is deferred.\n\nD is incorrect: Better intake helps, but analysts still assemble evidence and judge every case; the design shifts work to members rather than addressing the end-to-end dispute handling the sponsor asked about.",
      "sources": [
        "https://www.anthropic.com/engineering/building-effective-agents"
      ]
    },
    {
      "id": "architect-professional-codedevloper-2-64",
      "scenario": "",
      "domain": 4,
      "stem": "Lucerne Publishing evaluates a book-blurb generator. Some criteria are objective (length limit, no spoilers of the ending, required ISBN format) and others are subjective (tone fits the genre).\n\nWhich mixed-method grading approach is most appropriate?",
      "options": [
        "Code checks for length and ISBN format, a rubric-based LLM judge for spoilers and tone calibrated against human labels, and periodic human audits of a sample",
        "Code-based checks for length, ISBN format and spoilers via a keyword list of ending terms, with tone left to occasional author feedback",
        "A single LLM judge with a detailed rubric covering every criterion, including length and ISBN format, calibrated against human labels",
        "Two trained editors review every blurb against all criteria, with a third resolving disagreements, so each score reflects expert judgement"
      ],
      "answer": 0,
      "explanation": "Choose the cheapest reliable grader for each criterion. Objective, rule-like checks such as length and format are best handled by code. Criteria like spoiler detection and tone fit can be graded by an LLM judge with a clear rubric, calibrated against a sample of human labels. Humans then audit a slice periodically and handle disagreements. Using humans for everything does not scale, using an LLM judge for deterministic checks adds cost and variance, and keyword rules cannot handle judgement-based criteria.\n\nB is incorrect: A keyword list cannot recognise spoilers phrased in new ways, and tone is left effectively ungraded.\n\nC is incorrect: Length and format are deterministic, so code checks them more cheaply and reliably; a judge adds cost and variance there.\n\nD is incorrect: Accurate but slow and costly; it does not scale to regression testing on every prompt change.",
      "sources": [
        "https://platform.claude.com/docs/en/test-and-evaluate/develop-tests"
      ]
    },
    {
      "id": "architect-professional-codedevloper-2-65",
      "scenario": "",
      "domain": 2,
      "stem": "Ironbark Security runs a code-review assistant on Claude Opus 5.5 through the Claude API. Reviews of its own malware-detection rules sometimes come back as HTTP 200 with an empty `content` array, and the service crashes when it reads the first content block. Logs show `stop_reason: \"refusal\"` with `stop_details.category` set to `\"cyber\"`.\n\nWhat is the best way to handle these responses, as of 2026-10-24?",
      "options": [
        "Branch on `stop_reason` before reading content, log `stop_details.category`, and opt into server-side `fallbacks` for declines",
        "Detect refusals by checking whether `stop_details` is non-null, then resend those requests from the client to an older Opus model",
        "Treat the empty responses as transient failures and retry the identical request on the same model with exponential backoff",
        "Add a system-prompt statement that the work is authorised defensive security, so the classifier stops declining the reviews"
      ],
      "answer": 0,
      "explanation": "A safety-classifier decline returns HTTP 200 with `stop_reason: \"refusal\"`, and content can be empty, so code must branch on `stop_reason` before indexing content. `stop_details.category` is informational and useful for triage and monitoring. On the Claude API, the beta server-side `fallbacks` parameter (for example `fallbacks: \"default\"`, which routes by refusal category) re-runs a declined request on a recommended model, so legitimate security work completes. Anthropic also offers a Cyber Verification Program for sustained legitimate security work.\n\nB is incorrect: `stop_details` can be null even on a refusal, so detection must use `stop_reason`; a hand-rolled resend also gives up the server-side routing by category.\n\nC is incorrect: A classifier decline is a policy outcome, not a transient error; the same request on the same model is likely to be declined again.\n\nD is incorrect: Claiming authorisation in the prompt does not reliably change classifier outcomes; refusal handling with a fallback path is the supported mitigation.",
      "sources": [
        "https://platform.claude.com/docs/en/build-with-claude/refusals-and-fallback",
        "https://platform.claude.com/docs/en/build-with-claude/handling-stop-reasons"
      ]
    },
    {
      "id": "architect-professional-codedevloper-2-66",
      "scenario": "",
      "domain": 4,
      "stem": "Bluefin Grocers' dashboard shows cost per request for its recipe assistant fell 30% after a prompt change, and leadership calls the change a success.\n\nWhat additional measure is needed before concluding that the change saved money?",
      "options": [
        "Total token spend against the same week last year, to confirm that the saving is not caused by seasonal shifts in recipe traffic",
        "Average output tokens per request, to confirm the saving comes from shorter answers rather than from users sending fewer messages",
        "Cost per successfully completed task, with a quality measure, to check whether users now need more requests to reach a usable result",
        "Cache hit rate before and after the change, to confirm that the saving comes from prompt caching rather than chance traffic variation"
      ],
      "answer": 2,
      "explanation": "Cost per request can fall while total cost rises if users need more requests to get a usable result. The meaningful unit is cost per successfully completed task, paired with a quality measure. If the cheaper prompt causes more follow-up turns or more abandoned sessions, the apparent saving is illusory, and diagnostics about caching, seasonality or output length do not answer that question.\n\nA is incorrect: Aggregate spend controls for seasonality but cannot reveal whether each task now needs more requests or ends unresolved.\n\nB is incorrect: This explains where per-request savings came from, not whether total cost to complete a task fell or quality held.\n\nD is incorrect: Cache hits explain one cost driver; they do not show whether users still reach a usable result with the new prompt.",
      "sources": [
        "https://platform.claude.com/docs/en/test-and-evaluate/develop-tests"
      ]
    },
    {
      "id": "architect-professional-codedevloper-2-67",
      "scenario": "",
      "domain": 3,
      "stem": "Lamna Healthcare's contract-intake pipeline runs six checks on each supplier contract: liability caps, data protection, termination, pricing, insurance and jurisdiction. They run as a sequential chain of six Claude calls averaging 8 seconds each, although no check uses another's output. Each check meets its accuracy target on the team's eval, but the business now needs results within 15 seconds.\n\nWhich change best meets the latency target while protecting accuracy?",
      "options": [
        "Run the six checks as parallel calls, keeping their current focused prompts, then confirm accuracy on the existing eval",
        "Merge the six checks into a single call that returns every finding at once, and lower effort so it completes in time",
        "Move the six checks to the smallest current model so that each call in the sequential chain finishes in roughly two seconds",
        "Stream each check's output to the reviewer's screen so that results start appearing within the first few seconds"
      ],
      "answer": 0,
      "explanation": "Independent subtasks suit parallelisation (sectioning): wall-clock time falls from the sum of six calls to roughly the slowest one, about 8 seconds, while each check keeps the focused prompt that already meets its accuracy target. Re-running the eval confirms nothing regressed. Merging checks or downgrading the model trades away accuracy without evidence, and streaming changes perceived rather than actual completion time.\n\nB is incorrect: One call juggling six analyses at reduced effort puts at risk the per-check accuracy that the focused prompts achieve, with no evidence it would still pass the eval.\n\nC is incorrect: Six two-second calls would meet the target, but the smallest model has not been shown to hold accuracy on these legal checks.\n\nD is incorrect: The pipeline needs all six results; streaming improves perceived latency, but the full set would still take about 48 seconds.",
      "sources": [
        "https://www.anthropic.com/engineering/building-effective-agents"
      ]
    },
    {
      "id": "architect-professional-codedevloper-2-68",
      "scenario": "",
      "domain": 5,
      "stem": "Northwind Lending uses Claude to summarise applicant files for underwriters. An internal review asks whether the summaries could introduce bias.\n\nWhich TWO practices best address bias and fairness risk? (Choose 2.)",
      "options": [
        "Remove underwriters' discretion and approve or decline automatically from the summary so decisions are applied consistently",
        "Run counterfactual tests that vary only protected or proxy attributes and check whether summaries change materially",
        "Rely on the provider's published fairness evaluations and model card, which cover demographic bias across common tasks",
        "Have the model add a fairness self-assessment to each summary so underwriters can see whether bias was detected",
        "Exclude protected characteristics and known proxies from the summarisation inputs unless legally required"
      ],
      "answer": [
        1,
        4
      ],
      "explanation": "Fairness risk is measured, not assumed. Counterfactual testing (varying only protected or proxy attributes such as name, gender or postcode and checking whether summaries change materially) detects differential treatment. Excluding protected characteristics and known proxies from the summary's inputs where they are not legally required reduces the chance of influence. Relying on the model's general training or removing human underwriters does not address the risk.\n\nA is incorrect: Consistency is not fairness; automating decisions removes oversight and can apply a biased summary at scale.\n\nC is incorrect: General evaluations do not measure this prompt, data and use case; fairness has to be tested in context.\n\nD is incorrect: A model's self-assessment is not a reliable measure of its own bias.",
      "sources": [
        "https://www.nist.gov/itl/ai-risk-management-framework"
      ]
    },
    {
      "id": "architect-professional-codedevloper-2-69",
      "scenario": "",
      "domain": 6,
      "stem": "Six months after launch, Relecloud's users say the knowledge assistant 'got worse'. Nothing in the application has changed, but the knowledge base has grown from 2,000 to 15,000 documents and new departments have joined.\n\nWhat is the best way to respond to this feedback?",
      "options": [
        "Reply that the application has not changed since launch, and ask users for specific examples so the team can check whether a regression exists",
        "Re-run evaluation on current content and recent real queries, compare with the launch baseline by department, and share a remediation plan",
        "Upgrade to the newest model generation, since a larger corpus needs stronger reasoning, and monitor whether the complaints decrease",
        "Re-index the knowledge base with smaller chunks to improve retrieval precision across the larger corpus, then announce the improvement to the affected departments"
      ],
      "answer": 1,
      "explanation": "When users report degradation, confirm it with data before acting. Production monitoring and the eval set should be re-run with current traffic and content; growth in the corpus and new user groups can shift retrieval quality and query mix. Communicating findings and a remediation plan to stakeholders closes the loop. Dismissing feedback or making untested changes erodes trust.\n\nA is incorrect: Examples help, but the system's inputs have changed a great deal, so 'nothing changed' is wrong and the burden belongs with the team.\n\nC is incorrect: An untested model change may not address a retrieval or query-mix problem and makes the cause harder to isolate.\n\nD is incorrect: Re-chunking might help, but announcing an untested fix before measuring the degradation risks making things worse.",
      "sources": [
        "https://platform.claude.com/docs/en/test-and-evaluate/develop-tests"
      ]
    },
    {
      "id": "architect-professional-codedevloper-2-70",
      "scenario": "",
      "domain": 6,
      "stem": "Civic Benefits Agency asks how its Claude solution will be handled after the initial build team hands over to an operations team.\n\nWhich TWO elements are most important to include in the handoff phase? (Choose 2.)",
      "options": [
        "A support contract keeping the build team on call for escalations during the first three months",
        "A recorded walkthrough of the system by the build team for operations staff to watch before go-live",
        "A final project report summarising scope, budget, delivered features and lessons learned for the steering group",
        "Named owners and a change-management process for prompts, models, tools and knowledge sources",
        "Runbooks, dashboards, alerts and the evaluation suite, with training on how to use them"
      ],
      "answer": [
        3,
        4
      ],
      "explanation": "Handoff should transfer both knowledge and ownership: operational runbooks, dashboards and alerts, the eval suite and how to run it, and a clear owner for prompts, models and data changes with an agreed change-management process. Without these, the system degrades silently. A recording, a closure report or temporary build-team cover does not equip the operations team.\n\nA is incorrect: Temporary cover delays the handoff rather than completing it; ownership still has to move to operations.\n\nB is incorrect: A recording transfers some knowledge but not the tools, ownership or change process needed to operate the system.\n\nC is incorrect: Closure reporting serves the sponsors, not the operations team that must run the system.",
      "sources": [
        "https://www.nist.gov/itl/ai-risk-management-framework"
      ]
    }
  ]
};
