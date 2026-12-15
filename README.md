<p align="center">
  <img src="site/icons/apple-touch-icon.png" alt="Anthropic" width="64">
</p>

## Claude Certified Prep

Practice exams for Anthropic's five Claude certifications, in a convenient local web app.

### Run it
Open a terminal and run a single command:

**macOS / Linux**

```bash
curl -fsSL https://raw.githubusercontent.com/icacp/claude-certifications/master/scripts/run.sh | bash
```

**Windows (PowerShell)**

```powershell
irm https://raw.githubusercontent.com/icacp/claude-certifications/master/scripts/run.ps1 | iex
```

Needs [Git](https://git-scm.com/downloads) and [Node.js](https://nodejs.org/) 18+. One command clones the repo into your temp folder, starts the app and opens your browser. Press `Ctrl+C` to stop.

Already cloned? Run `npm start` and open <http://localhost:12345>. Set `PORT` to change the port.

![Question in study mode with explanation](docs/images/exam-question.png)

### What's inside

| Certification | Code | Exam | Full mocks |
| --- | --- | --- | --- |
| Associate – Foundations | CCAO-F | 70 questions · 120 min | 4 |
| Developer – Foundations | CCDV-F | 70 questions · 120 min | 3 |
| Developer – Professional | CCDV-P | 70 questions · 120 min | 4 |
| Architect – Foundations | CCAR-F | 60 questions · 120 min | 4 |
| Architect – Professional | CCAR-P | 70 questions · 120 min | 6 |

Full mocks match the real exam's length and time limit, and at least 70% of each mock's questions cite Anthropic docs. Every certification also has Anthropic's official sample questions from its exam guide. You can take any set in study mode with explanations or in timed exam mode, and you get a 100–1,000 score with a breakdown by domain. Each exam shows how many of its questions are official, cite Anthropic docs, or cite no source, and each answer is labeled the same way.

To add an exam, create `exams/<certification>/<name>.js` (copy an existing one) and run `npm run index`.

### Credits

Official sample questions are from Anthropic's [exam guides](https://anthropic-partners.skilljar.com/page/partner-certifications), the authoritative source. All other questions are unofficial community practice material by [Szymon Paluch](https://szymonpaluch.com/claude-certification-practice-exams), [Timo Labs](https://www.timolabs.dev/mock-exams), [Cred Farmer](https://credfarmer.com/), [Zero to Hero](https://github.com/codedevloper/claude-certification-zero-to-hero) and [Levante Labs](https://github.com/levantelabs/claude-certified-architect-professional). This project is not affiliated with Anthropic.

<p align="center">
  <img src="dario.png" alt="Dario Amodei" width="320">
</p>
