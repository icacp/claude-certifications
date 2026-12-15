<p align="center">
  <img src="site/icons/apple-touch-icon.png" alt="Anthropic" width="64">
</p>

# Claude Certifications Prep

Practice exams for Anthropic's five Claude certifications, in a small local web app.

## Run it

Needs [Git](https://git-scm.com/downloads) and [Node.js](https://nodejs.org/) 18+. One command clones the repo into your temp folder, starts the app and opens your browser. Press `Ctrl+C` to stop.

**macOS / Linux**

```bash
curl -fsSL https://raw.githubusercontent.com/icacp/claude-certifications/master/scripts/run.sh | bash
```

**Windows (PowerShell)**

```powershell
irm https://raw.githubusercontent.com/icacp/claude-certifications/master/scripts/run.ps1 | iex
```

Already cloned? Run `npm start` and open <http://localhost:12345>. Set `PORT` to change the port.

![Question in study mode with explanation](docs/images/exam-question.png)

## What's inside

| Certification | Code | Exam | Full mocks | Extra sets |
| --- | --- | --- | --- | --- |
| Associate – Foundations | CCAO-F | 70 questions · 120 min | 11 | official samples |
| Developer – Foundations | CCDV-F | 70 questions · 120 min | 9 | official samples, practice set |
| Developer – Professional | CCDV-P | 70 questions · 120 min | 9 | official samples |
| Architect – Foundations | CCAR-F | 60 questions · 120 min | 20 | official samples |
| Architect – Professional | CCAR-P | 70 questions · 120 min | 22 | official samples, practice set |

Full mocks match the real exam's length and time limit. Every certification also has Anthropic's official sample questions from its exam guide. You can take any set in study mode with explanations or in timed exam mode, and you get a 100–1,000 score with a breakdown by domain. Each exam shows how many of its questions are official, cite Anthropic docs, or cite no source, and each answer is labeled the same way.

To add an exam, create `exams/<certification>/<name>.js` (copy an existing one) and run `npm run index`.

## Credits

Official sample questions are from Anthropic's [exam guides](https://anthropic-partners.skilljar.com/page/partner-certifications), the authoritative source. All other questions are unofficial community practice material by [Szymon Paluch](https://szymonpaluch.com/claude-certification-practice-exams), [Timo Labs](https://www.timolabs.dev/mock-exams), [AI Certificates](https://aicertificates.study/), [Cred Farmer](https://credfarmer.com/), [Your AI Department](https://youraidept.com/), [Practica](https://certprep.practica.asia/), [CertSafari](https://www.certsafari.com/), [Claude Mock Exams](https://claudemockexams.com/), [Preporato](https://github.com/preporato/claude-certification-guide), [Utkarsh Agarwal](https://github.com/utkarsh1agarwal/claude-architect-exam-guide), [Suraj Adsul](https://github.com/SurajAdsul/ccarp-practice-exams), [Victor V. Souto](https://github.com/vsouto/ccaf-practice), [Zero to Hero](https://github.com/codedevloper/claude-certification-zero-to-hero), [Levante Labs](https://github.com/levantelabs/claude-certified-architect-professional), [CertifyDeck](https://github.com/JordiiSM/claude-certified-architect-professional-practice-questions) and [Anurag Sirish](https://github.com/anuragsirish/claude-certified-architect-prep). This project is not affiliated with Anthropic.

<p align="center">
  <img src="dario.png" alt="Dario Amodei" width="320">
</p>
